import { useState } from 'react';
import {
  FaLink,
  FaMagic,
  FaSpinner,
  FaCheckCircle,
  FaKey,
  FaCopy,
  FaCheck,
  FaTimes,
  FaYoutube,
  FaTv,
  FaCode,
} from 'react-icons/fa';
import { buildChapterFromRawJson, buildCopyablePrompt } from '../data/varietyData';

const API_KEY_STORAGE = 'klingoGeminiApiKey';

export default function ChapterCreatorPanel({ nextChapterNumber, onChapterCreated, onClose }) {
  const [url, setUrl] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [videoInfo, setVideoInfo] = useState(null);

  const [userNotes, setUserNotes] = useState('');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem(API_KEY_STORAGE) || '');
  const [showKeyInput, setShowKeyInput] = useState(() => !localStorage.getItem(API_KEY_STORAGE));

  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState('');

  // Fallback manual JSON import
  const [showManualMode, setShowManualMode] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [rawJsonInput, setRawJsonInput] = useState('');
  const [manualError, setManualError] = useState('');

  const handleSaveKey = (val) => {
    setApiKey(val);
    if (val.trim()) {
      localStorage.setItem(API_KEY_STORAGE, val.trim());
    } else {
      localStorage.removeItem(API_KEY_STORAGE);
    }
  };

  const handleFetchVideo = async (e) => {
    e?.preventDefault();
    if (!url.trim()) return;

    setIsFetching(true);
    setFetchError('');
    setGenError('');
    setManualError('');
    setVideoInfo(null);

    const trimmed = url.trim();

    try {
      const res = await fetch('/api/fetch-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('STATIC_MODE');
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || '無法解析此影片連結');
      }
      setVideoInfo(data.videoInfo);
    } catch (err) {
      // Static hosting fallback (e.g. GitHub Pages): parse YouTube / Bilibili URL directly in browser
      const ytMatch = trimmed.match(
        /(?:youtube\.com\/watch\?.*v=|youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/
      );
      const biliMatch = trimmed.match(/(BV[0-9A-Za-z]{10})/);

      if (ytMatch) {
        const videoId = ytMatch[1];
        const cleanUrl = `https://www.youtube.com/watch?v=${videoId}`;
        let title = `YouTube 韓文影片 (${videoId})`;
        let uploader = 'YouTube';
        try {
          const oe = await fetch(
            `https://www.youtube.com/oembed?url=${encodeURIComponent(cleanUrl)}&format=json`
          );
          if (oe.ok) {
            const j = await oe.json();
            if (j.title) title = j.title;
            if (j.author_name) uploader = j.author_name;
          }
        } catch {
          // ignore oEmbed failure
        }
        setVideoInfo({
          platform: 'youtube',
          videoId,
          title,
          uploader,
          description: '',
          transcript: '',
          sourceUrl: cleanUrl,
          parts: [{ id: `${videoId}-p1`, platform: 'youtube', videoId, label: '完整影片', duration: '', hint: title }],
        });
      } else if (biliMatch) {
        const bvid = biliMatch[1];
        const cleanUrl = `https://www.bilibili.com/video/${bvid}/`;
        setVideoInfo({
          platform: 'bilibili',
          bvid,
          title: `Bilibili 影片 (${bvid})`,
          uploader: 'Bilibili',
          description: '',
          transcript: '',
          sourceUrl: cleanUrl,
          parts: [{ id: `${bvid}-p1`, platform: 'bilibili', bvid, p: 1, cid: '', label: 'Part 1', duration: '', hint: bvid }],
        });
      } else {
        setFetchError(
          err.message && err.message !== 'STATIC_MODE'
            ? err.message
            : '目前支援 YouTube（youtube.com / youtu.be）與 Bilibili（BV 號）影片連結。'
        );
      }
    } finally {
      setIsFetching(false);
    }
  };

  const handleAutoGenerate = async () => {
    if (!videoInfo) return;
    setIsGenerating(true);
    setGenError('');

    try {
      const res = await fetch('/api/generate-chapter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoInfo,
          apiKey: apiKey.trim(),
          userNotes: userNotes.trim(),
          chapterNumber: nextChapterNumber,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.code === 'MISSING_API_KEY') {
          setShowKeyInput(true);
        }
        throw new Error(data.error || '自動生成教材失敗');
      }
      onChapterCreated(data.chapter);
    } catch (err) {
      setGenError(err.message || '自動生成教材時發生錯誤');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyPrompt = async () => {
    if (!videoInfo) return;
    const text = buildCopyablePrompt(videoInfo, userNotes, nextChapterNumber);
    await navigator.clipboard.writeText(text);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2500);
  };

  const handleImportManualJson = () => {
    if (!videoInfo || !rawJsonInput.trim()) return;
    setManualError('');
    try {
      const chapter = buildChapterFromRawJson(rawJsonInput, videoInfo, nextChapterNumber);
      if (!chapter.scenes || chapter.scenes.length === 0) {
        throw new Error('JSON 中缺少 scenes（教學單元）內容');
      }
      onChapterCreated(chapter);
    } catch (err) {
      setManualError(`JSON 格式解析失敗：${err.message}`);
    }
  };

  const handleCreateVideoOnly = () => {
    if (!videoInfo) return;
    const chapter = {
      id: `chapter-${Date.now()}`,
      chapterNumber: nextChapterNumber,
      isBuiltIn: false,
      platform: videoInfo.platform,
      bvid: videoInfo.bvid || '',
      videoId: videoInfo.videoId || '',
      sourceUrl: videoInfo.sourceUrl,
      showTitle: videoInfo.uploader || '韓文影片學習',
      episodeLabel: `第 ${nextChapterNumber} 章`,
      title: videoInfo.title,
      guests: [videoInfo.uploader || (videoInfo.platform === 'youtube' ? 'YouTube' : 'Bilibili')],
      levelNote: '尚未生成逐句教材：可點上方「新增／補充教材」或直接觀看影片練習聽力',
      parts: videoInfo.parts || [],
      scenes: [],
      quizzes: [],
      createdAt: new Date().toISOString(),
    };
    onChapterCreated(chapter);
  };

  return (
    <section className="glass-panel p-5 md:p-6 mb-8 border-indigo-300/70 dark:border-indigo-500/40">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50">
            新增第 {nextChapterNumber} 章：貼上影片連結自動生成教材
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            支援 YouTube 與 Bilibili 連結；會自動抓取影片分段與字幕，並為您產生逐句拆解、連音唸法、單字與小測驗。
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="關閉新增章節面板"
          className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <FaTimes />
        </button>
      </div>

      {/* Step 1: URL Input */}
      <form onSubmit={handleFetchVideo} className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <FaLink className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="貼上 YouTube 或 Bilibili 影片網址（例如 https://www.youtube.com/watch?v=... 或 https://www.bilibili.com/video/BV...）"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-600 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button
          type="submit"
          disabled={isFetching || !url.trim()}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white transition-all cursor-pointer shrink-0"
        >
          {isFetching ? <FaSpinner className="animate-spin" /> : <FaLink />}
          <span>{isFetching ? '解析影片中...' : '解析影片'}</span>
        </button>
      </form>

      {fetchError && (
        <p className="mt-3 text-sm text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-xl px-3.5 py-2.5">
          {fetchError}
        </p>
      )}

      {/* Step 2: Video Preview & Generation Options */}
      {videoInfo && (
        <div className="mt-5 pt-5 border-t border-slate-200 dark:border-slate-700/60 space-y-4">
          {/* Parsed Info Summary */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 text-lg text-emerald-600 dark:text-emerald-400 shrink-0">
                {videoInfo.platform === 'youtube' ? <FaYoutube /> : <FaTv />}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {videoInfo.title}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  來源：{videoInfo.uploader}｜已抓到 <strong className="tabular-nums">{videoInfo.parts?.length || 1}</strong> 段可播放影片
                  {videoInfo.transcript ? '｜已自動取得字幕內容' : '｜無內建字幕軌（將依標題與補充內容生成）'}
                </p>
              </div>
            </div>
            <FaCheckCircle className="text-emerald-600 dark:text-emerald-400 text-lg shrink-0 hidden sm:block" />
          </div>

          {/* Optional User Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              補充想學的台詞、集數主題或備註（選填，若 Bilibili 沒有外掛字幕，貼上幾句想學的重點會更精準）
            </label>
            <textarea
              rows={2}
              value={userNotes}
              onChange={(e) => setUserNotes(e.target.value)}
              placeholder="例如：想學裡面點餐的韓文、或是貼上影片裡聽到的幾句對話／劇情重點..."
              className="w-full px-3.5 py-2 rounded-xl bg-white/90 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-600 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Gemini API Key Bar */}
          <div className="rounded-xl bg-slate-100/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/70 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <FaKey className="text-indigo-500" />
                <span>
                  Gemini API Key：
                  {apiKey.trim() ? (
                    <span className="text-emerald-600 dark:text-emerald-400 ml-1">已儲存於本機瀏覽器</span>
                  ) : (
                    <span className="text-amber-600 dark:text-amber-400 ml-1">尚未設定（填入一次即可永久一鍵生成）</span>
                  )}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowKeyInput((v) => !v)}
                className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                {showKeyInput ? '收起設定' : '更改 Key'}
              </button>
            </div>

            {showKeyInput && (
              <div className="mt-2.5 space-y-2">
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => handleSaveKey(e.target.value)}
                  placeholder="貼上您的 Gemini API Key（AIza...）"
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  可至{' '}
                  <a
                    href="https://aistudio.google.com/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="text-indigo-600 dark:text-indigo-400 underline"
                  >
                    Google AI Studio
                  </a>{' '}
                  免費申請 API Key；Key 只儲存在您的本機瀏覽器，不會上傳到任何外部伺服器。
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleAutoGenerate}
              disabled={isGenerating}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white shadow-sm transition-all cursor-pointer"
            >
              {isGenerating ? <FaSpinner className="animate-spin" /> : <FaMagic />}
              <span>{isGenerating ? 'AI 正在生成逐句教材與測驗（約 10 秒）...' : `AI 自動生成第 ${nextChapterNumber} 章教材`}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowManualMode((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors cursor-pointer"
            >
              <FaCode />
              <span>{showManualMode ? '收起免 Key 匯入' : '沒有 API Key？手動匯入教材'}</span>
            </button>

            <button
              type="button"
              onClick={handleCreateVideoOnly}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <span>先只加入影片章節</span>
            </button>
          </div>

          {genError && (
            <p className="text-sm text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-xl px-3.5 py-2.5">
              {genError}
            </p>
          )}

          {/* Optional No-API-Key Manual Paste Mode */}
          {showManualMode && (
            <div className="p-4 rounded-xl bg-slate-100/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  免 API Key 方式：點「複製提示詞」貼給任何 AI，再把回傳的 JSON 貼回下方匯入即可。
                </p>
                <button
                  type="button"
                  onClick={handleCopyPrompt}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer"
                >
                  {copiedPrompt ? <FaCheck /> : <FaCopy />}
                  <span>{copiedPrompt ? '已複製提示詞' : '複製 AI 教材提示詞'}</span>
                </button>
              </div>
              <textarea
                rows={4}
                value={rawJsonInput}
                onChange={(e) => setRawJsonInput(e.target.value)}
                placeholder='貼上 AI 回傳的 JSON 內容（以 { "showTitle": ... 開頭）'
                className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-xs font-mono text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {manualError && <p className="text-xs text-rose-600 dark:text-rose-400">{manualError}</p>}
              <button
                type="button"
                onClick={handleImportManualJson}
                disabled={!rawJsonInput.trim()}
                className="px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white cursor-pointer"
              >
                匯入 JSON 建立第 {nextChapterNumber} 章
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
