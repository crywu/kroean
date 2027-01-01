import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  FaVolumeUp,
  FaSyncAlt,
  FaMoon,
  FaSun,
  FaLightbulb,
  FaExchangeAlt,
  FaFire,
  FaCheckCircle,
  FaHeadphones,
  FaRedo,
  FaFont,
} from 'react-icons/fa';
import { getMemoryAid } from '../data/vocabMemoryHelpers';
import { speakKorean } from '../utils/koreanTts';

const DAILY_STORAGE_KEY = 'klingoDailyChallenge_v1';
const DAILY_TARGET = 8;
const DAILY_RESET_HOUR = 8; // 每日早上 08:00 更新

function getStudyDayKey(date = new Date()) {
  // Shift backward by 8 hours so a new study day starts at 08:00 local time
  const shifted = new Date(date.getTime() - DAILY_RESET_HOUR * 60 * 60 * 1000);
  const y = shifted.getFullYear();
  const m = String(shifted.getMonth() + 1).padStart(2, '0');
  const d = String(shifted.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getPreviousStudyDayKey(date = new Date()) {
  const prev = new Date(date.getTime() - 24 * 60 * 60 * 1000);
  return getStudyDayKey(prev);
}

function loadDailyStore() {
  try {
    const raw = localStorage.getItem(DAILY_STORAGE_KEY);
    return raw ? JSON.parse(raw) : { streak: 0, lastCompletedDate: '', sessions: {} };
  } catch {
    return { streak: 0, lastCompletedDate: '', sessions: {} };
  }
}

function saveDailyStore(store) {
  localStorage.setItem(DAILY_STORAGE_KEY, JSON.stringify(store));
}

function buildDailyIds(list, excludeIds = []) {
  const excluded = new Set(excludeIds);
  const pool = list.filter((v) => !excluded.has(v.id));
  const source = pool.length >= DAILY_TARGET ? pool : list;

  // Prioritize review -> learning -> learned, shuffled within each bucket
  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
  const review = shuffle(source.filter((v) => v.status === 'review'));
  const learning = shuffle(source.filter((v) => v.status !== 'review' && v.status !== 'learned'));
  const learned = shuffle(source.filter((v) => v.status === 'learned'));

  return [...review, ...learning, ...learned].slice(0, DAILY_TARGET).map((v) => v.id);
}

export default function Flashcards({ vocabList, updateVocabStatus, isDarkMode, toggleTheme }) {
  const [mode, setMode] = useState('daily'); // 'daily' | 'free'
  const [filter, setFilter] = useState('全部');
  const [currentCard, setCurrentCard] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [audioOnlyFront, setAudioOnlyFront] = useState(false);

  const [dailyStore, setDailyStore] = useState(() => loadDailyStore());
  const [todayKey, setTodayKey] = useState(() => getStudyDayKey());

  // Auto-roll over at 08:00 AM even if the tab stays open overnight
  useEffect(() => {
    const timer = setInterval(() => {
      const latest = getStudyDayKey();
      setTodayKey((prev) => (prev === latest ? prev : latest));
    }, 60 * 1000);
    return () => clearInterval(timer);
  }, []);

  const categories = ['全部', '日常', '旅遊', '時尚', '漢字詞', '韓綜', '心智圖'];
  const sessionKey = `${todayKey}__${filter}`;

  const filteredList = useMemo(() => {
    if (!vocabList || vocabList.length === 0) return [];
    return filter === '全部' ? vocabList : vocabList.filter((v) => v.category === filter);
  }, [vocabList, filter]);

  const vocabById = useMemo(() => {
    const map = new Map();
    (vocabList || []).forEach((v) => map.set(v.id, v));
    return map;
  }, [vocabList]);

  // Ensure today's 8-word session exists for the current filter
  useEffect(() => {
    if (mode !== 'daily' || filteredList.length === 0) return;

    const existing = dailyStore.sessions?.[sessionKey];
    const validIds = (existing?.wordIds || []).filter((id) => vocabById.has(id));
    if (validIds.length > 0) return;

    const ids = buildDailyIds(filteredList);
    if (ids.length === 0) return;

    const nextStore = {
      ...dailyStore,
      sessions: {
        ...(dailyStore.sessions || {}),
        [sessionKey]: {
          wordIds: ids,
          queue: ids,
          completedIds: [],
          round: 1,
        },
      },
    };
    setDailyStore(nextStore);
    saveDailyStore(nextStore);
  }, [mode, filteredList, sessionKey, dailyStore, vocabById]);

  const activeDailySession = dailyStore.sessions?.[sessionKey] || null;
  const dailyTotal = activeDailySession?.wordIds?.length || 0;
  const dailyDoneCount = activeDailySession?.completedIds?.length || 0;
  const isDailyFinished = mode === 'daily' && dailyTotal > 0 && dailyDoneCount >= dailyTotal;

  // Weighted random pick for free mode
  const pickRandomCard = useCallback((list) => {
    if (list.length === 0) return null;
    const totalWeight = list.reduce((sum, item) => sum + (item.weight || 10), 0);
    let randomNum = Math.random() * totalWeight;
    for (const item of list) {
      if (randomNum < (item.weight || 10)) {
        return item;
      }
      randomNum -= item.weight || 10;
    }
    return list[0];
  }, []);

  // Keep currentCard synchronized for both modes
  useEffect(() => {
    if (mode === 'daily') {
      if (!activeDailySession || isDailyFinished) {
        setCurrentCard(null);
        return;
      }
      const nextId = activeDailySession.queue?.[0];
      const nextCard = nextId ? vocabById.get(nextId) : null;
      setCurrentCard(nextCard || null);
      return;
    }

    // Free practice mode
    if (filteredList.length === 0) {
      setCurrentCard(null);
      return;
    }
    setCurrentCard((prev) => {
      if (prev && filteredList.some((c) => c.id === prev.id)) {
        return prev;
      }
      return pickRandomCard(filteredList);
    });
  }, [mode, activeDailySession, isDailyFinished, filteredList, vocabById, pickRandomCard]);

  const speak = (text, rate = 1.0) => {
    speakKorean(text, rate);
  };

  const handleStartNewDailySet = () => {
    const prevIds = activeDailySession?.wordIds || [];
    const newIds = buildDailyIds(filteredList, prevIds);
    const nextStore = {
      ...dailyStore,
      sessions: {
        ...(dailyStore.sessions || {}),
        [sessionKey]: {
          wordIds: newIds,
          queue: newIds,
          completedIds: [],
          round: (activeDailySession?.round || 1) + 1,
        },
      },
    };
    setDailyStore(nextStore);
    saveDailyStore(nextStore);
    setIsFlipped(false);
  };

  const handleReplayTodaySet = () => {
    if (!activeDailySession) return;
    const nextStore = {
      ...dailyStore,
      sessions: {
        ...(dailyStore.sessions || {}),
        [sessionKey]: {
          ...activeDailySession,
          queue: [...activeDailySession.wordIds],
          completedIds: [],
        },
      },
    };
    setDailyStore(nextStore);
    saveDailyStore(nextStore);
    setIsFlipped(false);
  };

  const handleAction = (action) => {
    if (!currentCard) return;

    let newStatus = currentCard.status;
    let newWeight = currentCard.weight || 10;

    if (action === 'learned') {
      newStatus = 'learned';
      newWeight = 0.5;
    } else if (action === 'review') {
      newStatus = 'review';
      newWeight = 100;
    }

    if (action !== 'skip') {
      updateVocabStatus(currentCard.id, newStatus, newWeight);
    }

    setIsFlipped(false);

    if (mode === 'daily' && activeDailySession) {
      setTimeout(() => {
        const restQueue = (activeDailySession.queue || []).slice(1);
        let nextQueue = restQueue;
        let nextCompleted = activeDailySession.completedIds || [];

        if (action === 'learned') {
          if (!nextCompleted.includes(currentCard.id)) {
            nextCompleted = [...nextCompleted, currentCard.id];
          }
        } else {
          // 'review' or 'skip': push back to end of today's mini-queue so the learner sees it again!
          nextQueue = [...restQueue, currentCard.id];
        }

        let nextStreak = dailyStore.streak || 0;
        let nextLastDate = dailyStore.lastCompletedDate || '';

        if (nextCompleted.length >= activeDailySession.wordIds.length && nextLastDate !== todayKey) {
          // Check if previous 08:00 study day was completed to continue streak
          const yKey = getPreviousStudyDayKey();
          nextStreak = nextLastDate === yKey ? nextStreak + 1 : 1;
          nextLastDate = todayKey;
        }

        const nextStore = {
          ...dailyStore,
          streak: nextStreak,
          lastCompletedDate: nextLastDate,
          sessions: {
            ...(dailyStore.sessions || {}),
            [sessionKey]: {
              ...activeDailySession,
              queue: nextQueue,
              completedIds: nextCompleted,
            },
          },
        };
        setDailyStore(nextStore);
        saveDailyStore(nextStore);
      }, 160);
      return;
    }

    // Free practice mode
    setTimeout(() => {
      const updatedList = filteredList.map((v) =>
        v.id === currentCard.id ? { ...v, status: newStatus, weight: newWeight } : v
      );
      let nextCard = pickRandomCard(updatedList);
      if (nextCard && nextCard.id === currentCard.id && updatedList.length > 1) {
        let guard = 0;
        while (nextCard.id === currentCard.id && guard < 10) {
          nextCard = pickRandomCard(updatedList);
          guard += 1;
        }
      }
      setCurrentCard(nextCard);
    }, 150);
  };

  const getPosChinese = (pos) => {
    switch (pos) {
      case 'noun': return '名詞';
      case 'verb': return '動詞';
      case 'adjective': return '形容詞';
      case 'adverb': return '副詞';
      case 'greeting': return '問候語';
      default: return pos;
    }
  };

  const getPosColor = (pos) => {
    switch (pos) {
      case 'noun': return 'bg-blue-500/15 text-blue-600 dark:text-blue-300 border-blue-500/30';
      case 'verb': return 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30';
      case 'adjective': return 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30';
      case 'adverb': return 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30';
      default: return 'bg-purple-500/15 text-purple-600 dark:text-purple-300 border-purple-500/30';
    }
  };

  const memoryAid = useMemo(() => getMemoryAid(currentCard), [currentCard]);

  return (
    <div className="flex flex-col items-center justify-start md:justify-center min-h-[calc(100vh-4rem)] md:min-h-screen px-4 pt-6 pb-28 md:py-8">
      {/* Top Bar: Mode Switcher + Filter + Audio Toggle + Theme */}
      <div className="w-full max-w-2xl flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800/80 border border-slate-300/60 dark:border-slate-700/60">
          <button
            type="button"
            onClick={() => { setMode('daily'); setIsFlipped(false); }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              mode === 'daily'
                ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FaFire className={mode === 'daily' ? 'text-amber-500 dark:text-amber-300' : ''} />
            <span>每日 {DAILY_TARGET} 字挑戰</span>
          </button>
          <button
            type="button"
            onClick={() => { setMode('free'); setIsFlipped(false); }}
            className={`px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              mode === 'free'
                ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            自由隨機練習
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAudioOnlyFront((v) => !v)}
            title="盲聽模式：正面隱藏文字，先聽聲音猜意思"
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              audioOnlyFront
                ? 'bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-300 dark:border-pink-500/40'
                : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600'
            }`}
          >
            <FaHeadphones />
            <span>{audioOnlyFront ? '盲聽中' : '盲聽模式'}</span>
          </button>

          <div className="relative">
            <select
              value={filter}
              onChange={(e) => { setFilter(e.target.value); setIsFlipped(false); }}
              className="appearance-none bg-white/85 dark:bg-slate-800/85 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 px-4 py-2 pr-8 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium cursor-pointer text-xs md:text-sm"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
              <svg className="fill-current h-3.5 w-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="切換深淺色主題"
            className="w-9 h-9 rounded-xl bg-white/85 dark:bg-slate-800/85 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-colors cursor-pointer"
          >
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>

      {/* Daily 8-Word Progress Strip */}
      {mode === 'daily' && dailyTotal > 0 && (
        <div className="w-full max-w-xl mb-5 px-4 py-3 rounded-2xl bg-white/85 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold mb-2">
            <span className="text-slate-700 dark:text-slate-200">
              今日輕量進度（{filter} · 第 {activeDailySession?.round || 1} 組）：
              <strong className="tabular-nums text-indigo-600 dark:text-indigo-400 ml-1">
                {dailyDoneCount} / {dailyTotal}
              </strong>
              <span className="ml-2 text-slate-500 dark:text-slate-400 font-normal">
                · 每日 08:00 更新
              </span>
            </span>
            <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-300 tabular-nums">
              <FaFire />
              <span>連續打卡 {dailyStore.streak || 0} 天</span>
            </span>
          </div>
          <div className="grid grid-cols-8 gap-1.5">
            {Array.from({ length: dailyTotal }).map((_, idx) => (
              <div
                key={idx}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx < dailyDoneCount
                    ? 'bg-emerald-500'
                    : idx === dailyDoneCount
                    ? 'bg-indigo-500'
                    : 'bg-slate-200 dark:bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Daily Challenge Completion Summary */}
      {isDailyFinished && activeDailySession ? (
        <div className="w-full max-w-xl glass-panel p-6 md:p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-3xl">
            <FaCheckCircle />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">
            今日 {dailyTotal} 字挑戰過關！
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            少少量、高頻率見面就是記住韓文單字的秘訣！目前累積連續打卡{' '}
            <strong className="text-amber-600 dark:text-amber-400 tabular-nums">{dailyStore.streak || 1} 天</strong>。
          </p>

          <div className="mt-5 text-left space-y-2 max-h-64 overflow-y-auto pr-1">
            {activeDailySession.wordIds.map((id) => {
              const item = vocabById.get(id);
              if (!item) return null;
              const aid = getMemoryAid(item);
              return (
                <div
                  key={id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/60"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-slate-900 dark:text-slate-100">{item.word}</span>
                      <span className="text-sm text-slate-600 dark:text-slate-300">{item.meaning}</span>
                    </div>
                    {aid.hanja && (
                      <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">
                        字源：{aid.hanja}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speak(item.word)}
                    className="p-2 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors cursor-pointer shrink-0"
                    aria-label={`朗讀 ${item.word}`}
                  >
                    <FaVolumeUp />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleStartNewDailySet}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-all cursor-pointer"
            >
              <FaFire />
              <span>再挑戰下一組 {DAILY_TARGET} 字</span>
            </button>
            <button
              type="button"
              onClick={handleReplayTodaySet}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-colors cursor-pointer"
            >
              <FaRedo className="text-xs" />
              <span>重背這組</span>
            </button>
          </div>
        </div>
      ) : !currentCard ? (
        <div className="w-full max-w-lg glass-panel p-10 text-center text-slate-500 dark:text-slate-400">
          {filter === '韓綜'
            ? '「韓綜」分類目前還沒有加入單字喔！請先到「韓綜學韓文」把想背的單字加入單詞卡。'
            : filter === '心智圖'
            ? '「心智圖」分類目前還沒有加入單字喔！請先到「心智圖單字」把想背的主題單字加入單詞卡。'
            : '載入中或該分類沒有單字...'}
        </div>
      ) : (
        <div className="w-full max-w-xl perspective-1000">
          <motion.div
            className="w-full h-[30rem] md:h-[34rem] relative preserve-3d"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.55, type: 'spring', stiffness: 250, damping: 22 }}
          >
            {/* FRONT */}
            <div className="absolute w-full h-full backface-hidden glass-panel flex flex-col items-center justify-between p-6 md:p-8">
              <div className="w-full flex items-center justify-between gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPosColor(currentCard.pos)}`}>
                  {getPosChinese(currentCard.pos)}
                </span>
                {memoryAid.hanja && !audioOnlyFront && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
                    <FaFont className="text-xs" />
                    <span>含漢字／字源拆解</span>
                  </span>
                )}
              </div>

              <div className="flex-1 flex flex-col items-center justify-center w-full py-2">
                {audioOnlyFront ? (
                  <div className="flex flex-col items-center text-center gap-4">
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); speak(currentCard.word, 0.9); }}
                      className="w-20 h-20 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
                      aria-label="播放韓文單字發音"
                    >
                      <FaVolumeUp size={32} />
                    </button>
                    <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                      先聽發音猜猜看是什麼意思，再點下方翻面確認！
                    </p>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); speak(currentCard.word, 0.7); }}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 cursor-pointer"
                    >
                      0.7x 慢速再聽一次
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-100 tracking-wide text-center">
                        {currentCard.word}
                      </h2>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); speak(currentCard.word); }}
                        className="w-11 h-11 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center hover:bg-indigo-200 dark:hover:bg-indigo-500/35 transition-colors shrink-0 cursor-pointer"
                        aria-label="朗讀單字"
                      >
                        <FaVolumeUp size={19} />
                      </button>
                    </div>

                    {currentCard.reading && currentCard.reading !== currentCard.word && (
                      <p className="text-xs font-semibold text-pink-600 dark:text-pink-400 mb-3">
                        實際唸法：[{currentCard.reading}]
                      </p>
                    )}

                    {currentCard.sentence && (
                      <div className="w-full bg-slate-100/70 dark:bg-slate-900/40 p-3.5 rounded-xl border border-slate-200/70 dark:border-slate-700/40 mt-2">
                        <div className="flex justify-between items-center text-left gap-2">
                          <p className="text-sm md:text-base font-medium text-slate-800 dark:text-slate-200">
                            {currentCard.sentence}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); speak(currentCard.sentence); }}
                            className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 p-2 shrink-0 bg-white/70 dark:bg-slate-800/70 rounded-full cursor-pointer"
                            aria-label="朗讀例句"
                          >
                            <FaVolumeUp size={14} />
                          </button>
                        </div>
                      </div>
                    )}

                    {(currentCard.pos === 'verb' || currentCard.pos === 'adjective') && currentCard.conjugations && (
                      <div className="flex gap-2 flex-wrap justify-center mt-3" onClick={(e) => e.stopPropagation()}>
                        {currentCard.conjugations.map((conj, idx) => {
                          const labels = ['現在', '過去', '未來'];
                          return (
                            <button
                              type="button"
                              key={idx}
                              onClick={(e) => { e.stopPropagation(); speak(conj); }}
                              className="flex flex-col items-center justify-center bg-white/70 dark:bg-slate-800/70 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-colors cursor-pointer"
                            >
                              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{conj}</span>
                              <span className="text-xs text-slate-500 dark:text-slate-400">{labels[idx] || '變化'}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); setIsFlipped(true); }}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 rounded-full text-sm font-bold hover:bg-indigo-100 dark:hover:bg-indigo-500/25 transition-all border border-indigo-200 dark:border-indigo-500/30 cursor-pointer"
              >
                <FaSyncAlt />
                <span>翻面看解釋與記憶秘訣</span>
              </button>
            </div>

            {/* BACK */}
            <div className="absolute w-full h-full backface-hidden glass-panel rotate-y-180 flex flex-col justify-between p-6 md:p-7 bg-white/95 dark:bg-slate-800/95">
              <div className="flex-1 overflow-y-auto pr-1 space-y-3.5">
                {/* Word + Meaning Header */}
                <div className="text-center pb-2 border-b border-slate-200/80 dark:border-slate-700/60">
                  <div className="inline-flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-700 dark:text-slate-300">{currentCard.word}</span>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); speak(currentCard.word); }}
                      className="text-indigo-500 dark:text-indigo-400 p-1 cursor-pointer"
                      aria-label="再聽一次發音"
                    >
                      <FaVolumeUp size={15} />
                    </button>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-pink-600 dark:text-pink-400 mt-0.5">
                    {currentCard.meaning}
                  </h3>
                  {memoryAid.hanja && (
                    <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200 dark:border-indigo-500/30 text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      <span>漢字／字源拆解：</span>
                      <span>{memoryAid.hanja}</span>
                    </div>
                  )}
                </div>

                {/* Memory Mnemonic Tip */}
                {memoryAid.tip && (
                  <div className="p-3 rounded-xl bg-amber-50/90 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/30 text-left">
                    <div className="flex items-start gap-2">
                      <FaLightbulb className="text-amber-500 mt-0.5 shrink-0" />
                      <p className="text-xs md:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                        {memoryAid.tip}
                      </p>
                    </div>
                  </div>
                )}

                {/* Antonym / Related Pair */}
                {memoryAid.pair && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100/90 dark:bg-slate-900/55 border border-slate-200 dark:border-slate-700/70"
                  >
                    <div className="flex items-center gap-2 text-xs md:text-sm">
                      <FaExchangeAlt className="text-indigo-500 shrink-0" />
                      <span className="font-semibold text-slate-500 dark:text-slate-400">
                        {memoryAid.pair.relation || '成對記'}：
                      </span>
                      <span className="font-bold text-slate-900 dark:text-slate-100">{memoryAid.pair.word}</span>
                      <span className="text-slate-600 dark:text-slate-300">（{memoryAid.pair.meaning}）</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); speak(memoryAid.pair.word); }}
                      className="p-1.5 rounded-lg text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 cursor-pointer shrink-0"
                      aria-label={`朗讀配對詞 ${memoryAid.pair.word}`}
                    >
                      <FaVolumeUp size={14} />
                    </button>
                  </div>
                )}

                {/* Example Sentence */}
                {currentCard.sentence && (
                  <div className="bg-slate-100/80 dark:bg-slate-900/50 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-left">
                    <div className="flex justify-between items-start gap-2">
                      <p className="text-sm md:text-base font-medium text-slate-800 dark:text-slate-200">
                        {currentCard.sentence}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); speak(currentCard.sentence); }}
                        className="text-indigo-500 dark:text-indigo-400 p-1 shrink-0 cursor-pointer"
                        aria-label="朗讀例句"
                      >
                        <FaVolumeUp size={16} />
                      </button>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 text-xs md:text-sm mt-2 pt-2 border-t border-slate-200 dark:border-slate-700/60">
                      {currentCard.sentenceMeaning}
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-3 flex justify-center">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setIsFlipped(false); }}
                  className="inline-flex items-center gap-2 px-6 py-2 bg-slate-100 dark:bg-slate-700/80 text-slate-700 dark:text-slate-200 rounded-full text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all border border-slate-200 dark:border-slate-600 cursor-pointer"
                >
                  <FaSyncAlt />
                  <span>翻回正面</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <div className="mt-5 flex justify-center gap-2.5">
            <button
              type="button"
              onClick={() => handleAction('review')}
              className="btn-outline flex-1 border-rose-500/50 text-rose-600 dark:text-rose-300 hover:bg-rose-500/10 text-sm md:text-base px-2 py-3 cursor-pointer"
            >
              {mode === 'daily' ? '還不熟（稍後再考）' : '需要複習'}
            </button>
            <button
              type="button"
              onClick={() => handleAction('skip')}
              className="btn-outline border-slate-400 dark:border-slate-500 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50 text-sm md:text-base px-4 py-3 cursor-pointer"
            >
              跳過
            </button>
            <button
              type="button"
              onClick={() => handleAction('learned')}
              className="btn-outline flex-1 border-emerald-500/50 text-emerald-600 dark:text-emerald-300 hover:bg-emerald-500/10 text-sm md:text-base px-2 py-3 cursor-pointer"
            >
              {mode === 'daily' ? '記住了！（過關）' : '我學會了'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
