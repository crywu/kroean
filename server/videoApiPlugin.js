import { execFile } from 'node:child_process';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

// In-memory LRU cache for Korean TTS MP3 audio buffers
const ttsCache = new Map();
const MAX_TTS_CACHE = 300;

function splitTtsChunks(text, maxLen = 150) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= maxLen) return [clean];

  const chunks = [];
  let rest = clean;
  while (rest.length > maxLen) {
    let cut = rest.lastIndexOf(' ', maxLen);
    if (cut < maxLen * 0.5) cut = rest.lastIndexOf(',', maxLen);
    if (cut < maxLen * 0.5) cut = maxLen;
    chunks.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) chunks.push(rest);
  return chunks;
}

async function synthesizeKoreanMp3(text) {
  const key = text.trim();
  if (ttsCache.has(key)) {
    return ttsCache.get(key);
  }

  const chunks = splitTtsChunks(key, 150);
  const buffers = [];

  for (const chunk of chunks) {
    const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ko&q=${encodeURIComponent(chunk)}`;
    const res = await fetch(ttsUrl, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) {
      throw new Error(`TTS upstream error (HTTP ${res.status})`);
    }
    const arrBuf = await res.arrayBuffer();
    buffers.push(Buffer.from(arrBuf));
  }

  const combined = Buffer.concat(buffers);
  if (ttsCache.size >= MAX_TTS_CACHE) {
    const firstKey = ttsCache.keys().next().value;
    ttsCache.delete(firstKey);
  }
  ttsCache.set(key, combined);
  return combined;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) {
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function formatDuration(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function extractYouTubeId(url) {
  const patterns = [
    /(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m) return m[1];
  }
  return null;
}

function extractBilibiliId(url) {
  const m = url.match(/(BV[0-9A-Za-z]{10})/);
  return m ? m[1] : null;
}

function cleanVtt(vttText) {
  const lines = vttText.split(/\r?\n/);
  const seen = new Set();
  const out = [];
  for (const line of lines) {
    const trimmed = line
      .replace(/<[^>]+>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .trim();
    if (
      !trimmed ||
      trimmed === 'WEBVTT' ||
      trimmed.startsWith('Kind:') ||
      trimmed.startsWith('Language:') ||
      /^\d+$/.test(trimmed) ||
      /^\d{2}:\d{2}/.test(trimmed) ||
      trimmed.includes('-->')
    ) {
      continue;
    }
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      out.push(trimmed);
    }
  }
  return out.join('\n').slice(0, 6000);
}

function runExecFile(cmd, args, timeoutMs = 15000) {
  return new Promise((resolve) => {
    execFile(cmd, args, { timeout: timeoutMs, windowsHide: true }, (err, stdout, stderr) => {
      resolve({ ok: !err, stdout: stdout || '', stderr: stderr || '' });
    });
  });
}

async function fetchYouTubeSubtitles(videoUrl) {
  let tempDir = null;
  try {
    tempDir = await mkdtemp(join(tmpdir(), 'klingo-sub-'));
    await runExecFile(
      'yt-dlp',
      [
        '--skip-download',
        '--write-subs',
        '--write-auto-subs',
        '--sub-langs',
        'ko,ko-KR,zh-Hant,zh-TW,zh-Hans,zh',
        '--sub-format',
        'vtt',
        '--no-playlist',
        '-o',
        join(tempDir, 'sub.%(ext)s'),
        videoUrl,
      ],
      18000
    );

    const files = await readdir(tempDir);
    const vttFiles = files.filter((f) => f.endsWith('.vtt'));
    if (vttFiles.length === 0) return '';

    // Prefer Korean subtitles first
    vttFiles.sort((a, b) => {
      const aKo = a.includes('.ko') ? 0 : 1;
      const bKo = b.includes('.ko') ? 0 : 1;
      return aKo - bKo;
    });

    const content = await readFile(join(tempDir, vttFiles[0]), 'utf-8');
    return cleanVtt(content);
  } catch {
    return '';
  } finally {
    if (tempDir) {
      await rm(tempDir, { recursive: true, force: true }).catch(() => {});
    }
  }
}

async function fetchYouTubeInfo(url, videoId) {
  const cleanUrl = `https://www.youtube.com/watch?v=${videoId}`;
  let title = `YouTube 韓文影片 (${videoId})`;
  let uploader = 'YouTube';
  let description = '';

  try {
    const oembedRes = await fetch(
      `https://www.youtube.com/oembed?url=${encodeURIComponent(cleanUrl)}&format=json`,
      { signal: AbortSignal.timeout(10000) }
    );
    if (oembedRes.ok) {
      const oembed = await oembedRes.json();
      if (oembed.title) title = oembed.title;
      if (oembed.author_name) uploader = oembed.author_name;
    }
  } catch {
    // Fallback below
  }

  try {
    const pageRes = await fetch(cleanUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept-Language': 'ko-KR,zh-TW;q=0.9,en;q=0.8',
      },
      signal: AbortSignal.timeout(10000),
    });
    if (pageRes.ok) {
      const html = await pageRes.text();
      const descMatch = html.match(/"shortDescription":"((?:[^"\\]|\\.)*)"/);
      if (descMatch) {
        description = JSON.parse(`"${descMatch[1]}"`).slice(0, 1200);
      }
    }
  } catch {
    // Optional metadata
  }

  const transcript = await fetchYouTubeSubtitles(cleanUrl);

  return {
    platform: 'youtube',
    videoId,
    title,
    uploader,
    description,
    transcript,
    sourceUrl: cleanUrl,
    parts: [
      {
        id: `${videoId}-p1`,
        platform: 'youtube',
        videoId,
        label: '完整影片',
        duration: '',
        hint: title,
      },
    ],
  };
}

async function fetchBilibiliInfo(url, bvid) {
  const cleanUrl = `https://www.bilibili.com/video/${bvid}/`;
  const res = await fetch(cleanUrl, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.8',
    },
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`無法讀取 Bilibili 頁面 (HTTP ${res.status})`);
  }

  const html = await res.text();
  const stateMatch = html.match(/window\.__INITIAL_STATE__\s*=\s*(\{.*?\});\s*\(function/);
  if (!stateMatch) {
    throw new Error('無法解析 Bilibili 影片資訊，請確認連結是否有效。');
  }

  const state = JSON.parse(stateMatch[1]);
  const vd = state.videoData || {};
  const title = vd.title || `Bilibili 影片 (${bvid})`;
  const uploader = vd.owner?.name || 'Bilibili';
  const description = (vd.desc || '').slice(0, 1200);

  // Build parts from current video's pages first
  const buildPartsFromVideo = (vidBvid, shortTitle, pagesArr, fallbackDur) => {
    const pages = Array.isArray(pagesArr) && pagesArr.length > 0
      ? pagesArr
      : [{ page: 1, cid: '', duration: fallbackDur || 0, part: shortTitle }];

    if (pages.length > 1) {
      return pages.map((pg) => ({
        id: `${vidBvid}-p${pg.page}`,
        platform: 'bilibili',
        bvid: vidBvid,
        p: pg.page,
        cid: String(pg.cid || ''),
        label: `${shortTitle} (P${pg.page})`,
        duration: formatDuration(pg.duration),
        durationSec: Number(pg.duration) || 0,
        hint: pg.part && pg.part !== String(pg.page) ? pg.part : `${shortTitle} 第 ${pg.page} 段`,
      }));
    }

    const pg = pages[0];
    return [
      {
        id: `${vidBvid}-p1`,
        platform: 'bilibili',
        bvid: vidBvid,
        p: 1,
        cid: String(pg.cid || ''),
        label: shortTitle || 'Part 1',
        duration: formatDuration(pg.duration || fallbackDur),
        durationSec: Number(pg.duration || fallbackDur) || 0,
        hint: pg.part || shortTitle || title,
      },
    ];
  };

  let parts = buildPartsFromVideo(bvid, 'Part', vd.pages, vd.duration);
  let seasonTitle = '';
  let sectionTitle = '';

  // If this video belongs to a Bilibili collection (ugc_season), include all sibling parts in the SAME section!
  const season = vd.ugc_season;
  if (season && Array.isArray(season.sections)) {
    seasonTitle = season.title || '';
    const matchingSection = season.sections.find(
      (sec) => Array.isArray(sec.episodes) && sec.episodes.some((ep) => ep.bvid === bvid)
    );
    if (matchingSection && matchingSection.episodes.length > 0) {
      sectionTitle = matchingSection.title || '';
      const combinedParts = [];
      for (const ep of matchingSection.episodes) {
        const epParts = buildPartsFromVideo(
          ep.bvid,
          ep.title || ep.bvid,
          ep.pages,
          ep.arc?.duration
        );
        combinedParts.push(...epParts);
      }
      if (combinedParts.length > 0) {
        parts = combinedParts;
      }
    }
  }

  return {
    platform: 'bilibili',
    bvid,
    title,
    uploader,
    description,
    transcript: '',
    sourceUrl: cleanUrl,
    seasonTitle,
    sectionTitle,
    parts,
  };
}

function buildLessonPrompt(videoInfo, userNotes, chapterNumber) {
  const transcriptSection = videoInfo.transcript
    ? `\n【影片實際字幕節錄】\n${videoInfo.transcript}\n`
    : '';
  const notesSection = userNotes?.trim()
    ? `\n【使用者補充的台詞／重點／筆記】\n${userNotes.trim()}\n`
    : '';

  return `你是一位專為「會讀韓文 40 音、正在累積單字與初級文法」的台灣學習者設計教材的韓文老師。
請根據以下韓國影片資訊，產出一份完整、道地、實用的繁體中文韓文學習章節（第 ${chapterNumber} 章）。

【影片資訊】
- 標題：${videoInfo.title}
- 頻道 / UP主：${videoInfo.uploader || '未知'}
- 平台：${videoInfo.platform}
- 分段數量：${videoInfo.parts?.length || 1} 段
- 簡介：${videoInfo.description || '無'}
${transcriptSection}${notesSection}
【製作要求】
1. 全程解說使用**繁體中文**，韓文句子必須自然道地、符合韓國真實口語或該影片情境；若有提供字幕或使用者補充台詞，請優先直接擷取其中的真實韓文句子教學！
2. 設計 **2 至 3 個主題單元 (scenes)**，每個單元包含 **3 至 4 句精選台詞 (dialogues)**。
3. 每句台詞都要提供：
   - \`pronunciation\`：實際韓文口語唸法（用韓文字母標出連音、鼻音化、硬音化、激音化、口蓋音化，例如「작년」標成「장년」、「같이」標成「가치」）。
   - \`pronunciationTip\`：簡潔說明這句裡最重要的 1～2 個發音變化。
   - \`grammar\`：抓出 1 個適合初級者的實用文法（\`pattern\` 與 \`explanation\`）。
   - \`words\`：拆出 2～3 個核心單字（\`word\` 原型、\`pos\` 僅限 noun/verb/adjective/adverb/greeting、\`meaning\` 繁中解釋、\`reading\` 實際唸法、動詞/形容詞請提供 \`conjugations\` [現在, 過去, 未來]、\`sentence\` 與 \`sentenceMeaning\`）。
4. 設計 **5 題互動小測驗 (quizzes)**，涵蓋發音規則、單字、文法填空、聽力理解，每題 4 個選項並附詳解。

請嚴格輸出合法 JSON（不要加 markdown 圍欄），結構如下：
{
  "showTitle": "節目或頻道名稱",
  "episodeLabel": "期數或日期標籤（例如 第 2 章 · YouTube 精選）",
  "title": "精煉有趣的章節標題（10～20字）",
  "guests": ["相關人物或主題標籤1", "標籤2"],
  "levelNote": "一句話說明本章學習重點",
  "scenes": [
    {
      "id": "scene-1",
      "partIndex": 0,
      "title": "單元標題（可附韓文副標）",
      "summary": "2 句話介紹這段的情境背景",
      "dialogues": [
        {
          "id": "d1",
          "speaker": "說話者",
          "speakerRole": "主持或來賓",
          "speechLevel": "敬語 (-요) 或 半語",
          "korean": "韓文原句",
          "pronunciation": "實際連音唸法",
          "pronunciationTip": "發音變化說明",
          "chinese": "繁體中文翻譯",
          "grammar": {
            "pattern": "文法公式",
            "explanation": "白話易懂的文法說明"
          },
          "words": [
            {
              "word": "韓文原型",
              "pos": "verb",
              "meaning": "繁中意思",
              "reading": "實際唸法",
              "conjugations": ["現在形", "過去形", "未來形"],
              "sentence": "實用韓文例句",
              "sentenceMeaning": "例句繁中翻譯"
            }
          ]
        }
      ]
    }
  ],
  "quizzes": [
    {
      "id": "q1",
      "type": "發音與連音",
      "question": "題目內容",
      "audioText": "要朗讀的韓文句子或單字",
      "options": ["選項A", "選項B", "選項C", "選項D"],
      "answerIndex": 0,
      "explanation": "清楚的繁體中文解析"
    }
  ]
}`;
}

async function generateWithGemini(videoInfo, apiKey, userNotes, chapterNumber) {
  const prompt = buildLessonPrompt(videoInfo, userNotes, chapterNumber);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: 'application/json',
      },
    }),
    signal: AbortSignal.timeout(60000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gemini API 呼叫失敗 (HTTP ${res.status})：${errText.slice(0, 200)}`);
  }

  const payload = await res.json();
  const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error('Gemini 回傳空白內容，請稍後再試。');
  }

  const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
  const parsed = JSON.parse(cleaned);

  // Normalize & assign unique numeric word IDs so Flashcards never collide
  const idSeed = Date.now() % 10000000;
  let wordCounter = 1;
  const maxPartIdx = Math.max(0, (videoInfo.parts?.length || 1) - 1);

  const normalizedScenes = (parsed.scenes || []).map((scene, sIdx) => ({
    id: scene.id || `scene-${sIdx + 1}`,
    partIndex: Math.min(maxPartIdx, Math.max(0, Number(scene.partIndex) || 0)),
    title: scene.title || `單元 ${sIdx + 1}`,
    summary: scene.summary || '',
    dialogues: (scene.dialogues || []).map((d, dIdx) => ({
      id: d.id || `s${sIdx + 1}-d${dIdx + 1}`,
      speaker: d.speaker || '講者',
      speakerRole: d.speakerRole || '',
      speechLevel: d.speechLevel || '敬語 (-요)',
      korean: d.korean || '',
      pronunciation: d.pronunciation || d.korean || '',
      pronunciationTip: d.pronunciationTip || '',
      chinese: d.chinese || '',
      grammar: {
        pattern: d.grammar?.pattern || '實用句型',
        explanation: d.grammar?.explanation || '',
      },
      words: (d.words || []).map((w) => {
        const wid = 100000 + idSeed + wordCounter++;
        return {
          id: wid,
          word: w.word || '',
          pos: ['noun', 'verb', 'adjective', 'adverb', 'greeting'].includes(w.pos) ? w.pos : 'noun',
          meaning: w.meaning || '',
          reading: w.reading || w.word || '',
          conjugations: Array.isArray(w.conjugations) && w.conjugations.length > 0 ? w.conjugations : undefined,
          hanja: w.hanja || '',
          memoryTip: w.memoryTip || '',
          pair: w.pair && w.pair.word ? w.pair : undefined,
          sentence: w.sentence || d.korean || '',
          sentenceMeaning: w.sentenceMeaning || d.chinese || '',
        };
      }),
    })),
  }));

  const normalizedQuizzes = (parsed.quizzes || []).map((q, qIdx) => ({
    id: q.id || `q-${qIdx + 1}`,
    type: q.type || '綜合測驗',
    question: q.question || '',
    audioText: q.audioText || '',
    options: Array.isArray(q.options) ? q.options.slice(0, 4) : [],
    answerIndex: Number.isInteger(q.answerIndex) ? q.answerIndex : 0,
    explanation: q.explanation || '',
  }));

  return {
    id: `chapter-${Date.now()}`,
    chapterNumber,
    platform: videoInfo.platform,
    bvid: videoInfo.bvid || '',
    videoId: videoInfo.videoId || '',
    sourceUrl: videoInfo.sourceUrl,
    showTitle: parsed.showTitle || videoInfo.uploader || '韓文影片學習',
    episodeLabel: parsed.episodeLabel || `第 ${chapterNumber} 章`,
    title: parsed.title || videoInfo.title,
    guests: Array.isArray(parsed.guests) && parsed.guests.length > 0 ? parsed.guests : [videoInfo.uploader || '韓文精選'],
    levelNote: parsed.levelNote || '適合會讀 40 音的初級學習者：聚焦高頻口語單字、連音規則與基礎文法',
    parts: videoInfo.parts || [],
    scenes: normalizedScenes,
    quizzes: normalizedQuizzes,
    isBuiltIn: false,
    createdAt: new Date().toISOString(),
  };
}

export function videoApiPlugin() {
  return {
    name: 'klingo-video-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url?.startsWith('/api/tts') && req.method === 'GET') {
          try {
            const parsedUrl = new URL(req.url, 'http://localhost');
            const text = (parsedUrl.searchParams.get('text') || '').trim();
            if (!text) {
              return sendJson(res, 400, { error: '缺少要朗讀的文字 (text)' });
            }
            const mp3Buffer = await synthesizeKoreanMp3(text.slice(0, 500));
            res.statusCode = 200;
            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Content-Length', String(mp3Buffer.length));
            res.setHeader('Cache-Control', 'public, max-age=86400');
            res.end(mp3Buffer);
            return;
          } catch (err) {
            return sendJson(res, 502, { error: err?.message || '韓文語音合成失敗' });
          }
        }

        if (req.url === '/api/fetch-video' && req.method === 'POST') {
          try {
            const { url } = await readJsonBody(req);
            if (!url || typeof url !== 'string') {
              return sendJson(res, 400, { error: '請貼上有效的 YouTube 或 Bilibili 影片連結。' });
            }

            const ytId = extractYouTubeId(url.trim());
            const bvid = extractBilibiliId(url.trim());

            if (ytId) {
              const info = await fetchYouTubeInfo(url.trim(), ytId);
              return sendJson(res, 200, { ok: true, videoInfo: info });
            }
            if (bvid) {
              const info = await fetchBilibiliInfo(url.trim(), bvid);
              return sendJson(res, 200, { ok: true, videoInfo: info });
            }

            return sendJson(res, 400, {
              error: '目前支援 YouTube（youtube.com / youtu.be）與 Bilibili（BV 號）影片連結。',
            });
          } catch (err) {
            return sendJson(res, 500, { error: err?.message || '影片資訊抓取失敗。' });
          }
        }

        if (req.url === '/api/generate-chapter' && req.method === 'POST') {
          try {
            const { videoInfo, apiKey, userNotes, chapterNumber } = await readJsonBody(req);
            const effectiveKey = (apiKey || process.env.GEMINI_API_KEY || '').trim();
            if (!effectiveKey) {
              return sendJson(res, 400, {
                code: 'MISSING_API_KEY',
                error: '尚未設定 Gemini API Key。您可以貼上免費的 Gemini API Key 以自動生成教材，或改用免 Key 模式匯入。',
              });
            }
            if (!videoInfo) {
              return sendJson(res, 400, { error: '缺少影片資訊，請先解析影片連結。' });
            }

            const chapter = await generateWithGemini(
              videoInfo,
              effectiveKey,
              userNotes || '',
              Number(chapterNumber) || 2
            );
            return sendJson(res, 200, { ok: true, chapter });
          } catch (err) {
            return sendJson(res, 500, { error: err?.message || '自動生成教材失敗。' });
          }
        }

        next();
      });
    },
  };
}
