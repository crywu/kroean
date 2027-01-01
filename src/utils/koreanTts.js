// Unified Korean TTS engine:
// 1. Primary: Local Vite /api/tts MP3 stream (natural Korean voice, works on Windows even without ko-KR system voice pack)
// 2. Fallback: Browser Web Speech API (ko-KR) if offline or static deployment

const audioBlobCache = new Map();
let activeAudio = null;
let playSeq = 0;

export function stopKoreanSpeech() {
  playSeq += 1;
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

function speakWithBrowserFallback(text, rate = 1.0) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    const voices = window.speechSynthesis.getVoices() || [];
    const koVoice = voices.find((v) => v.lang?.toLowerCase().startsWith('ko'));

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ko-KR';
    utterance.rate = Math.min(1.5, Math.max(0.5, Number(rate) || 1.0));
    if (koVoice) {
      utterance.voice = koVoice;
    }
    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 30);
  } catch {
    // ignore fallback errors
  }
}

export async function speakKorean(text, rate = 1.0) {
  const clean = String(text || '').trim();
  if (!clean) return;

  stopKoreanSpeech();
  const mySeq = playSeq;
  const safeRate = Math.min(1.5, Math.max(0.5, Number(rate) || 1.0));

  try {
    let blobUrl = audioBlobCache.get(clean);

    if (!blobUrl) {
      const res = await fetch(`/api/tts?text=${encodeURIComponent(clean)}`);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('audio')) {
        throw new Error('Non-audio response');
      }
      const blob = await res.blob();
      blobUrl = URL.createObjectURL(blob);

      if (audioBlobCache.size >= 150) {
        const oldestKey = audioBlobCache.keys().next().value;
        const oldestUrl = audioBlobCache.get(oldestKey);
        if (oldestUrl) URL.revokeObjectURL(oldestUrl);
        audioBlobCache.delete(oldestKey);
      }
      audioBlobCache.set(clean, blobUrl);
    }

    // Ignore if another speech request superseded this one while fetching
    if (mySeq !== playSeq) return;

    const audio = new Audio(blobUrl);
    audio.playbackRate = safeRate;
    activeAudio = audio;

    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
    };

    await audio.play();
  } catch {
    if (mySeq === playSeq) {
      speakWithBrowserFallback(clean, safeRate);
    }
  }
}
