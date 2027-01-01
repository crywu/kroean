import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaVolumeUp,
  FaCheck,
  FaPlus,
  FaExternalLinkAlt,
  FaEye,
  FaEyeSlash,
  FaBookOpen,
  FaListUl,
  FaQuestionCircle,
  FaRedo,
  FaMoon,
  FaSun,
  FaChevronDown,
  FaTrophy,
  FaMicrophoneAlt,
  FaStepBackward,
  FaStepForward,
  FaTrashAlt,
  FaYoutube,
  FaTv,
  FaExpand,
  FaCompress,
  FaLightbulb,
  FaExchangeAlt,
} from 'react-icons/fa';
import { varietyEpisodes, getEpisodeVocab } from '../data/varietyData';
import { getMemoryAid } from '../data/vocabMemoryHelpers';
import { speakKorean } from '../utils/koreanTts';
import ChapterCreatorPanel from '../components/ChapterCreatorPanel';

const CUSTOM_CHAPTERS_STORAGE = 'koreanVarietyChapters';

const POS_LABELS = {
  noun: '名詞',
  verb: '動詞',
  adjective: '形容詞',
  adverb: '副詞',
  greeting: '問候語',
};

const POS_STYLES = {
  noun: 'bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30',
  verb: 'bg-rose-100 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30',
  adjective: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
  adverb: 'bg-amber-100 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
};

export default function Variety({
  vocabList,
  addCustomVocab,
  isDarkMode,
  toggleTheme,
  isSidebarCollapsed,
  setIsSidebarCollapsed,
}) {
  const [isWidescreen, setIsWidescreen] = useState(false);
  const prevSidebarStateRef = useRef(null);

  const toggleWidescreen = useCallback(() => {
    setIsWidescreen((prev) => {
      const next = !prev;
      if (setIsSidebarCollapsed) {
        if (next) {
          prevSidebarStateRef.current = isSidebarCollapsed;
          setIsSidebarCollapsed(true);
        } else {
          setIsSidebarCollapsed(prevSidebarStateRef.current ?? false);
          prevSidebarStateRef.current = null;
        }
      }
      return next;
    });
  }, [isSidebarCollapsed, setIsSidebarCollapsed]);

  // Keyboard shortcuts: T toggles widescreen, Esc exits widescreen
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }
      if ((e.key === 't' || e.key === 'T') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleWidescreen();
      } else if (e.key === 'Escape' && isWidescreen) {
        toggleWidescreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleWidescreen, isWidescreen]);

  // Restore sidebar state if leaving the Variety page while in widescreen
  useEffect(() => {
    return () => {
      if (prevSidebarStateRef.current !== null && setIsSidebarCollapsed) {
        setIsSidebarCollapsed(prevSidebarStateRef.current);
      }
    };
  }, [setIsSidebarCollapsed]);
  const [customChapters, setCustomChapters] = useState(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_CHAPTERS_STORAGE);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const chapters = useMemo(() => {
    const builtIn = varietyEpisodes.map((ep, idx) => ({
      ...ep,
      chapterNumber: idx + 1,
      isBuiltIn: true,
    }));
    const custom = customChapters.map((ch, idx) => ({
      ...ch,
      chapterNumber: builtIn.length + idx + 1,
      isBuiltIn: false,
    }));
    return [...builtIn, ...custom];
  }, [customChapters]);

  const [activeChapterId, setActiveChapterId] = useState(varietyEpisodes[0].id);
  const [showCreator, setShowCreator] = useState(false);

  const activeChapter = useMemo(
    () => chapters.find((c) => c.id === activeChapterId) || chapters[0],
    [chapters, activeChapterId]
  );

  // For built-in Bilibili season collection support (Chapter 1)
  const [activeSeasonSectionId, setActiveSeasonSectionId] = useState('第13期');
  const [activePartIndex, setActivePartIndex] = useState(0);

  const activePartsList = useMemo(() => {
    if (activeChapter.seasonSections && activeChapter.seasonSections.length > 0) {
      const sec =
        activeChapter.seasonSections.find((s) => s.id === activeSeasonSectionId) ||
        activeChapter.seasonSections[0];
      return sec?.parts || activeChapter.parts || [];
    }
    return activeChapter.parts || [];
  }, [activeChapter, activeSeasonSectionId]);

  const currentVideo = activePartsList[activePartIndex] || activePartsList[0] || null;
  const chapterVocab = useMemo(() => getEpisodeVocab(activeChapter), [activeChapter]);

  const [activeTab, setActiveTab] = useState('dialogues');
  const [activeSceneId, setActiveSceneId] = useState(activeChapter.scenes?.[0]?.id || '');
  const [showPronunciation, setShowPronunciation] = useState(true);
  const [hideChinese, setHideChinese] = useState(false);
  const [revealedIds, setRevealedIds] = useState({});
  const [expandedGrammarId, setExpandedGrammarId] = useState(
    activeChapter.scenes?.[0]?.dialogues?.[0]?.id || null
  );
  const [speechRate, setSpeechRate] = useState(1.0);
  const [quizAnswers, setQuizAnswers] = useState({});

  // Sync sub-selections cleanly whenever chapter changes
  useEffect(() => {
    setActivePartIndex(0);
    if (activeChapter.seasonSections) {
      setActiveSeasonSectionId('第13期');
    }
    const firstScene = activeChapter.scenes?.[0];
    setActiveSceneId(firstScene?.id || '');
    setExpandedGrammarId(firstScene?.dialogues?.[0]?.id || null);
    setActiveTab('dialogues');
    setRevealedIds({});
    setQuizAnswers({});
  }, [activeChapter]);

  const savedWordIds = useMemo(() => new Set((vocabList || []).map((v) => v.id)), [vocabList]);

  const activeScene = useMemo(
    () => activeChapter.scenes?.find((s) => s.id === activeSceneId) || activeChapter.scenes?.[0] || null,
    [activeChapter, activeSceneId]
  );

  const speak = (text, customRate) => {
    speakKorean(text, customRate ?? speechRate);
  };

  const handleChapterCreated = (newChapter) => {
    const updated = [...customChapters, newChapter];
    setCustomChapters(updated);
    localStorage.setItem(CUSTOM_CHAPTERS_STORAGE, JSON.stringify(updated));
    setActiveChapterId(newChapter.id);
    setShowCreator(false);
  };

  const handleDeleteChapter = (e, chapterId, chapterTitle) => {
    e.stopPropagation();
    if (!window.confirm(`確定要刪除章節「${chapterTitle}」嗎？已加入單詞卡的單字不會被刪除。`)) {
      return;
    }
    const updated = customChapters.filter((c) => c.id !== chapterId);
    setCustomChapters(updated);
    localStorage.setItem(CUSTOM_CHAPTERS_STORAGE, JSON.stringify(updated));
    if (activeChapterId === chapterId) {
      setActiveChapterId(varietyEpisodes[0].id);
    }
  };

  const handleSelectScene = (scene) => {
    setActiveSceneId(scene.id);
    if (activeChapter.seasonSections) {
      setActiveSeasonSectionId('第13期');
    }
    const targetIdx =
      scene.partIndex !== undefined
        ? scene.partIndex
        : scene.part
        ? Math.max(0, scene.part - 1)
        : 0;
    if (activePartsList.length > 0) {
      setActivePartIndex(Math.min(targetIdx, activePartsList.length - 1));
    }
    if (scene.dialogues?.length > 0) {
      setExpandedGrammarId(scene.dialogues[0].id);
    }
  };

  const handleAddWord = (wordObj) => {
    addCustomVocab([
      {
        ...wordObj,
        category: '韓綜',
        status: 'learning',
        weight: 10,
      },
    ]);
  };

  const handleAddAllWords = () => {
    addCustomVocab(chapterVocab);
  };

  const addedCount = useMemo(
    () => chapterVocab.filter((w) => savedWordIds.has(w.id)).length,
    [chapterVocab, savedWordIds]
  );

  const quizScore = useMemo(() => {
    let correct = 0;
    for (const q of activeChapter.quizzes || []) {
      if (quizAnswers[q.id] === q.answerIndex) correct += 1;
    }
    return correct;
  }, [activeChapter.quizzes, quizAnswers]);

  const answeredQuizCount = Object.keys(quizAnswers).length;

  // Compute embed URL & external link based on platform
  const isYouTube = (currentVideo?.platform || activeChapter.platform) === 'youtube';
  const ytVideoId = currentVideo?.videoId || activeChapter.videoId;
  const biliBvid = currentVideo?.bvid || activeChapter.bvid;
  const biliPage = currentVideo?.p || 1;
  const biliCid = currentVideo?.cid || '';

  const playerSrc = isYouTube
    ? `https://www.youtube.com/embed/${ytVideoId}?rel=0`
    : `https://player.bilibili.com/player.html?bvid=${biliBvid}&cid=${biliCid}&page=${biliPage}&high_quality=1&danmaku=0&autoplay=0`;

  const externalVideoUrl = isYouTube
    ? `https://www.youtube.com/watch?v=${ytVideoId}`
    : `https://www.bilibili.com/video/${biliBvid}/?p=${biliPage}`;

  const activeSeasonSection = activeChapter.seasonSections?.find(
    (s) => s.id === activeSeasonSectionId
  );

  return (
    <div
      className={`p-4 md:p-8 mx-auto pb-28 md:pb-12 transition-all duration-300 ${
        isWidescreen ? 'max-w-[1680px] md:px-6' : 'max-w-6xl'
      }`}
    >
      {/* Top Bar: Title + Add Chapter + Theme */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-[#f2e2b3] tracking-tight">
            韓綜與影片章節學習
          </h2>
          <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mt-1">
            目前已收錄 <span className="font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">{chapters.length}</span> 個學習章節，可隨時貼上新影片連結自動擴充。
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-auto">
          <button
            onClick={() => setShowCreator((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-all cursor-pointer active:scale-95"
          >
            <FaPlus className="text-xs" />
            <span>{showCreator ? '收起新增面板' : '貼連結新增章節'}</span>
          </button>
          <button
            onClick={toggleTheme}
            aria-label="切換深淺色主題"
            className="w-10 h-10 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-colors cursor-pointer"
          >
            {isDarkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </header>

      {/* Chapter Selector Shelf */}
      <nav aria-label="學習章節選擇" className="mb-6">
        <div className="flex gap-3 overflow-x-auto pb-2">
          {chapters.map((ch) => {
            const isSelected = ch.id === activeChapter.id;
            const vocabCount = getEpisodeVocab(ch).length;
            const sceneCount = ch.scenes?.length || 0;
            return (
              <div
                key={ch.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveChapterId(ch.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveChapterId(ch.id);
                  }
                }}
                className={`group relative min-w-[230px] max-w-[280px] shrink-0 text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                    : 'bg-white/75 dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      isSelected ? 'text-indigo-100' : 'text-indigo-600 dark:text-indigo-400'
                    }`}
                  >
                    {ch.platform === 'youtube' ? <FaYoutube /> : <FaTv />}
                    <span>第 {ch.chapterNumber} 章</span>
                  </span>

                  {!ch.isBuiltIn && (
                    <button
                      type="button"
                      onClick={(e) => handleDeleteChapter(e, ch.id, ch.title)}
                      title="刪除此自訂章節"
                      aria-label={`刪除第 ${ch.chapterNumber} 章`}
                      className={`p-1 rounded-md opacity-70 hover:opacity-100 transition-opacity cursor-pointer ${
                        isSelected
                          ? 'hover:bg-indigo-500 text-indigo-100'
                          : 'hover:bg-rose-100 dark:hover:bg-rose-500/20 text-slate-400 hover:text-rose-500'
                      }`}
                    >
                      <FaTrashAlt className="text-xs" />
                    </button>
                  )}
                </div>

                <p className="text-sm font-bold line-clamp-1">{ch.title}</p>
                <p
                  className={`text-xs mt-1 truncate ${
                    isSelected ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {ch.showTitle} · {sceneCount} 單元 · {vocabCount} 字
                </p>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Expandable New Chapter Creator Panel */}
      <AnimatePresence>
        {showCreator && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ChapterCreatorPanel
              nextChapterNumber={chapters.length + 1}
              onChapterCreated={handleChapterCreated}
              onClose={() => setShowCreator(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Chapter Info & Video Theater */}
      <section className="glass-panel p-4 md:p-5 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-200/80 dark:border-slate-700/60">
          <div>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-50">
              第 {activeChapter.chapterNumber} 章：{activeChapter.title}
            </h3>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              {activeChapter.showTitle} · {activeChapter.episodeLabel}
              {activeChapter.guests?.length > 0 ? `｜${activeChapter.guests.join('、')}` : ''}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={toggleWidescreen}
              title="切換寬螢幕模式（快捷鍵 T）"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isWidescreen
                  ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-500'
                  : 'bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
              }`}
            >
              {isWidescreen ? <FaCompress className="text-xs" /> : <FaExpand className="text-xs" />}
              <span>{isWidescreen ? '退出寬螢幕' : '寬螢幕模式'}</span>
            </button>

            <a
              href={externalVideoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-colors"
            >
              <span>開啟原始影片</span>
              <FaExternalLinkAlt className="text-xs" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Player */}
          <div
            className={
              isWidescreen || (activePartsList.length <= 1 && !activeChapter.seasonSections)
                ? 'lg:col-span-12'
                : 'lg:col-span-8'
            }
          >
            <div
              className={`relative w-full aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-200/80 dark:border-slate-700/80 ${
                isWidescreen ? 'max-h-[78vh] mx-auto' : ''
              }`}
            >
              <iframe
                key={`${activeChapter.id}-${currentVideo?.id || 'main'}`}
                src={playerSrc}
                title={activeChapter.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="no-referrer"
              />
            </div>

            {activePartsList.length > 1 && currentVideo && (
              <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                <div className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
                  目前播放：
                  <strong className="text-slate-900 dark:text-slate-100 ml-1">
                    {activeSeasonSection ? `${activeSeasonSection.title} · ` : ''}
                    {currentVideo.label}
                  </strong>
                  <span className="ml-2 tabular-nums">
                    ({activePartIndex + 1} / {activePartsList.length}
                    {currentVideo.duration ? `，${currentVideo.duration}` : ''})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActivePartIndex((i) => Math.max(0, i - 1))}
                    disabled={activePartIndex === 0}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/80 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    <FaStepBackward />
                    <span>上一段</span>
                  </button>
                  <button
                    onClick={() => setActivePartIndex((i) => Math.min(activePartsList.length - 1, i + 1))}
                    disabled={activePartIndex >= activePartsList.length - 1}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    <span>下一段</span>
                    <FaStepForward />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Parts & Optional Season Collection Switcher (Side column normally, compact horizontal bar in widescreen) */}
          {(activePartsList.length > 1 || activeChapter.seasonSections) && (
            <div className={isWidescreen ? 'lg:col-span-12 flex flex-col gap-3 pt-2 border-t border-slate-200/70 dark:border-slate-700/60' : 'lg:col-span-4 flex flex-col gap-3'}>
              <div className={isWidescreen ? 'flex flex-col sm:flex-row sm:items-center justify-between gap-2' : 'space-y-2'}>
                {activeChapter.seasonSections && (
                  <div className={isWidescreen ? 'sm:w-80' : 'w-full'}>
                    <label
                      htmlFor="bili-season-select"
                      className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1"
                    >
                      {activeChapter.seasonTitle}（共 {activeChapter.seasonSections.length} 集）
                    </label>
                    <select
                      id="bili-season-select"
                      value={activeSeasonSectionId}
                      onChange={(e) => {
                        setActiveSeasonSectionId(e.target.value);
                        setActivePartIndex(0);
                      }}
                      className="w-full bg-white/90 dark:bg-slate-900/80 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 px-3.5 py-2 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                    >
                      {activeChapter.seasonSections.map((sec) => (
                        <option key={sec.id} value={sec.id}>
                          {sec.title}（{sec.parts.length} 段 · 約 {sec.totalMinutes} 分）{sec.hasLesson ? ' ★ 含韓文教材' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  影片分段清單（共 {activePartsList.length} 段）
                </h4>
              </div>

              <div
                className={
                  isWidescreen
                    ? 'flex gap-2 overflow-x-auto pb-1'
                    : 'space-y-1.5 max-h-64 overflow-y-auto pr-1'
                }
              >
                {activePartsList.map((part, idx) => {
                  const isActive = activePartIndex === idx;
                  return (
                    <button
                      key={part.id || idx}
                      onClick={() => setActivePartIndex(idx)}
                      className={`${
                        isWidescreen ? 'min-w-[170px] max-w-[220px] shrink-0' : 'w-full'
                      } text-left px-3 py-2 rounded-xl border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-white/70 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span>{part.label}</span>
                        {part.duration && (
                          <span className={`tabular-nums ${isActive ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                            {part.duration}
                          </span>
                        )}
                      </div>
                      {part.hint && (
                        <p className={`text-xs mt-0.5 truncate ${isActive ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'}`}>
                          {part.hint}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Learning Mode Tabs */}
      {activeChapter.scenes?.length > 0 ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="inline-flex p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800/80 border border-slate-300/60 dark:border-slate-700/60">
              {[
                { id: 'dialogues', label: '逐句精讀', icon: <FaBookOpen /> },
                { id: 'vocab', label: `本章單字 (${chapterVocab.length})`, icon: <FaListUl /> },
                { id: 'quiz', label: `隨堂測驗 (${activeChapter.quizzes?.length || 0})`, icon: <FaQuestionCircle /> },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {activeTab === 'dialogues' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setSpeechRate((r) => (r === 1.0 ? 0.72 : 1.0))}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    speechRate < 1
                      ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/40'
                      : 'bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <FaMicrophoneAlt />
                  <span className="tabular-nums">朗讀語速：{speechRate < 1 ? '慢速 0.72x' : '正常 1.0x'}</span>
                </button>

                <button
                  onClick={() => setShowPronunciation((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    showPronunciation
                      ? 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-500/40'
                      : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span>連音標示：{showPronunciation ? '開' : '關'}</span>
                </button>

                <button
                  onClick={() => {
                    setHideChinese((v) => !v);
                    setRevealedIds({});
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    hideChinese
                      ? 'bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-300 dark:border-pink-500/40'
                      : 'bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {hideChinese ? <FaEyeSlash /> : <FaEye />}
                  <span>{hideChinese ? '盲聽挑戰中' : '顯示翻譯'}</span>
                </button>
              </div>
            )}
          </div>

          {/* TAB 1: DIALOGUES */}
          {activeTab === 'dialogues' && activeScene && (
            <div>
              <div className="flex flex-wrap gap-2 mb-5">
                {activeChapter.scenes.map((scene, idx) => {
                  const isSelected = scene.id === activeScene.id;
                  return (
                    <button
                      key={scene.id}
                      onClick={() => handleSelectScene(scene)}
                      className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white/75 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                      }`}
                    >
                      單元 {idx + 1}：{scene.title.split('（')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="mb-6 px-4 py-3.5 rounded-xl bg-white/70 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    {activeScene.title}
                  </h3>
                  {activeScene.partLabel && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                      對應影片：{activeScene.partLabel}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
                  {activeScene.summary}
                </p>
              </div>

              <div className="space-y-4">
                {activeScene.dialogues.map((line) => {
                  const isExpanded = expandedGrammarId === line.id;
                  const isChineseHidden = hideChinese && !revealedIds[line.id];

                  return (
                    <article key={line.id} className="glass-panel overflow-hidden">
                      <div className="p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-indigo-600 text-white">
                              {line.speaker}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-700/70 text-slate-600 dark:text-slate-300">
                              {line.speechLevel}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => speak(line.korean, 1.0)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-500/25 transition-colors cursor-pointer"
                            >
                              <FaVolumeUp />
                              <span>朗讀</span>
                            </button>
                            <button
                              onClick={() => speak(line.korean, 0.7)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-700/70 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                            >
                              <span>慢速</span>
                            </button>
                          </div>
                        </div>

                        <p className="text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-50 leading-snug">
                          {line.korean}
                        </p>

                        {showPronunciation && line.pronunciation && (
                          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mt-1.5">
                            實際唸法：[{line.pronunciation}]
                          </p>
                        )}

                        <div className="mt-2.5">
                          {isChineseHidden ? (
                            <button
                              onClick={() => setRevealedIds((prev) => ({ ...prev, [line.id]: true }))}
                              className="text-sm font-medium text-pink-600 dark:text-pink-400 underline underline-offset-4 hover:text-pink-500 cursor-pointer"
                            >
                              點擊偷看中文翻譯
                            </button>
                          ) : (
                            <p className="text-base text-slate-700 dark:text-slate-300">{line.chinese}</p>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-200/80 dark:border-slate-700/60">
                          {(line.words || []).map((w) => {
                            const isSaved = savedWordIds.has(w.id);
                            return (
                              <div
                                key={w.id}
                                className="inline-flex items-center gap-2 pl-3 pr-1.5 py-1.5 rounded-xl bg-slate-100/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/80"
                              >
                                <button
                                  onClick={() => speak(w.word)}
                                  className="inline-flex items-center gap-1.5 text-left cursor-pointer group"
                                  title="聽單字發音"
                                >
                                  <span className="font-bold text-sm text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                                    {w.word}
                                  </span>
                                  <span className="text-xs text-slate-600 dark:text-slate-400">
                                    {w.meaning}
                                  </span>
                                  <FaVolumeUp className="text-xs text-indigo-500 dark:text-indigo-400" />
                                </button>

                                <button
                                  onClick={() => handleAddWord(w)}
                                  disabled={isSaved}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                                    isSaved
                                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 cursor-default'
                                      : 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer'
                                  }`}
                                >
                                  {isSaved ? <FaCheck /> : <FaPlus />}
                                  <span>{isSaved ? '已收錄' : '加單詞卡'}</span>
                                </button>
                              </div>
                            );
                          })}

                          <button
                            onClick={() => setExpandedGrammarId(isExpanded ? null : line.id)}
                            className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                          >
                            <span>{isExpanded ? '收起文法與發音解析' : '看文法與發音解析'}</span>
                            <motion.span animate={{ rotate: isExpanded ? 180 : 0 }}>
                              <FaChevronDown />
                            </motion.span>
                          </button>
                        </div>
                      </div>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="border-t border-slate-200 dark:border-slate-700/60 bg-slate-50/90 dark:bg-slate-900/50"
                          >
                            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                              <div>
                                <h4 className="font-bold text-indigo-700 dark:text-indigo-400 mb-1">
                                  文法重點：{line.grammar?.pattern}
                                </h4>
                                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                                  {line.grammar?.explanation}
                                </p>
                              </div>
                              <div>
                                <h4 className="font-bold text-pink-700 dark:text-pink-400 mb-1">
                                  發音與聽力提示
                                </h4>
                                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                                  {line.pronunciationTip}
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: VOCABULARY */}
          {activeTab === 'vocab' && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 p-4 rounded-xl bg-white/70 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    本章精選核心單字（共 <span className="tabular-nums">{chapterVocab.length}</span> 個）
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    已加入單詞卡：
                    <span className="font-semibold tabular-nums text-indigo-600 dark:text-indigo-400 ml-1">
                      {addedCount} / {chapterVocab.length}
                    </span>
                    （加入後可在「單詞卡片」與「單字管理」篩選「韓綜」複習）
                  </p>
                </div>
                <button
                  onClick={handleAddAllWords}
                  disabled={chapterVocab.length === 0 || addedCount === chapterVocab.length}
                  className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    addedCount === chapterVocab.length
                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 cursor-default'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm cursor-pointer active:scale-95'
                  }`}
                >
                  {addedCount === chapterVocab.length ? <FaCheck /> : <FaPlus />}
                  <span>{addedCount === chapterVocab.length ? '已全部加入單詞卡' : '一鍵全部加入單詞卡'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {chapterVocab.map((w) => {
                  const isSaved = savedWordIds.has(w.id);
                  const hasSpecialReading = w.reading && w.reading !== w.word;
                  const aid = getMemoryAid(w);
                  return (
                    <div key={w.id} className="glass-panel p-5 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2.5">
                              <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">{w.word}</h4>
                              <button
                                onClick={() => speak(w.word)}
                                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 p-1 cursor-pointer"
                                aria-label={`朗讀 ${w.word}`}
                              >
                                <FaVolumeUp />
                              </button>
                            </div>
                            {hasSpecialReading && (
                              <p className="text-xs font-semibold text-pink-600 dark:text-pink-400 mt-0.5">
                                實際唸法 [{w.reading}]
                              </p>
                            )}
                          </div>

                          <span
                            className={`px-2 py-0.5 text-xs font-semibold rounded-md border ${
                              POS_STYLES[w.pos] ||
                              'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600'
                            }`}
                          >
                            {POS_LABELS[w.pos] || w.pos}
                          </span>
                        </div>

                        <p className="text-base font-semibold text-slate-800 dark:text-slate-200 mt-2">{w.meaning}</p>

                        {aid.hanja && (
                          <div className="mt-2 inline-flex items-center px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/80 dark:border-indigo-500/30 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                            字源：{aid.hanja}
                          </div>
                        )}

                        {aid.tip && (
                          <div className="mt-2.5 p-2.5 rounded-xl bg-amber-50/85 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/25 flex items-start gap-2 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
                            <FaLightbulb className="text-amber-500 mt-0.5 shrink-0" />
                            <span>{aid.tip}</span>
                          </div>
                        )}

                        {aid.pair && (
                          <div className="mt-2 flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-slate-100/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/70 text-xs">
                            <div className="flex items-center gap-1.5">
                              <FaExchangeAlt className="text-indigo-500 shrink-0" />
                              <span className="text-slate-500 dark:text-slate-400">{aid.pair.relation || '成對'}：</span>
                              <span className="font-bold text-slate-800 dark:text-slate-200">{aid.pair.word}</span>
                              <span className="text-slate-500 dark:text-slate-400">({aid.pair.meaning})</span>
                            </div>
                            <button
                              onClick={() => speak(aid.pair.word)}
                              className="text-indigo-500 dark:text-indigo-400 hover:text-indigo-400 p-1 cursor-pointer shrink-0"
                              aria-label={`朗讀 ${aid.pair.word}`}
                            >
                              <FaVolumeUp size={12} />
                            </button>
                          </div>
                        )}

                        {w.conjugations && w.conjugations.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {w.conjugations.map((conj, idx) => {
                              const labels = ['現在', '過去', '未來'];
                              return (
                                <button
                                  key={idx}
                                  onClick={() => speak(conj)}
                                  className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 text-xs hover:border-indigo-400 transition-colors cursor-pointer"
                                >
                                  <span className="font-bold text-slate-800 dark:text-slate-200">{conj}</span>
                                  <span className="ml-1 text-slate-500 dark:text-slate-400">{labels[idx]}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700/60">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">{w.sentence}</p>
                          <button
                            onClick={() => speak(w.sentence)}
                            className="text-indigo-500 dark:text-indigo-400 hover:text-indigo-400 p-1 shrink-0 cursor-pointer"
                            aria-label="朗讀例句"
                          >
                            <FaVolumeUp size={13} />
                          </button>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{w.sentenceMeaning}</p>

                        <button
                          onClick={() => handleAddWord(w)}
                          disabled={isSaved}
                          className={`mt-3 w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                            isSaved
                              ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 cursor-default'
                              : 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer'
                          }`}
                        >
                          {isSaved ? <FaCheck /> : <FaPlus />}
                          <span>{isSaved ? '已加入單詞卡' : '加入單詞卡複習'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: QUIZ */}
          {activeTab === 'quiz' && (
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 p-4 rounded-xl bg-white/75 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <FaTrophy />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      作答進度：<span className="tabular-nums">{answeredQuizCount} / {activeChapter.quizzes?.length || 0}</span>
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      目前答對：<span className="font-bold tabular-nums text-emerald-600 dark:text-emerald-400">{quizScore}</span> 題
                    </p>
                  </div>
                </div>

                {answeredQuizCount > 0 && (
                  <button
                    onClick={() => setQuizAnswers({})}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer"
                  >
                    <FaRedo />
                    <span>重新測驗</span>
                  </button>
                )}
              </div>

              <div className="space-y-5">
                {(activeChapter.quizzes || []).map((q, qIdx) => {
                  const picked = quizAnswers[q.id];
                  const isAnswered = picked !== undefined;
                  const isCorrect = picked === q.answerIndex;

                  return (
                    <div key={q.id} className="glass-panel p-5">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300">
                          第 {qIdx + 1} 題 · {q.type}
                        </span>

                        {q.audioText && (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => speak(q.audioText, 1.0)}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
                            >
                              <FaVolumeUp />
                              <span>聽發音</span>
                            </button>
                            <button
                              onClick={() => speak(q.audioText, 0.7)}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer"
                            >
                              慢速
                            </button>
                          </div>
                        )}
                      </div>

                      <p className="text-base md:text-lg font-bold text-slate-900 dark:text-slate-100 mb-4 leading-snug">
                        {q.question}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, oIdx) => {
                          let btnStyle =
                            'bg-white/80 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-400';

                          if (isAnswered) {
                            if (oIdx === q.answerIndex) {
                              btnStyle =
                                'bg-emerald-100 dark:bg-emerald-500/20 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold';
                            } else if (oIdx === picked) {
                              btnStyle =
                                'bg-rose-100 dark:bg-rose-500/20 border-rose-500 text-rose-900 dark:text-rose-200';
                            } else {
                              btnStyle =
                                'bg-slate-100/60 dark:bg-slate-900/30 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              disabled={isAnswered}
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                              className={`text-left px-4 py-3 rounded-xl border text-sm transition-all ${btnStyle} ${
                                isAnswered ? 'cursor-default' : 'cursor-pointer'
                              }`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div
                          className={`mt-4 p-3.5 rounded-xl text-sm leading-relaxed border ${
                            isCorrect
                              ? 'bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                              : 'bg-rose-50 dark:bg-rose-500/10 border-rose-200 dark:border-rose-500/30 text-rose-900 dark:text-rose-200'
                          }`}
                        >
                          <span className="font-bold mr-1.5">{isCorrect ? '答對了！' : '再複習一下：'}</span>
                          {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="glass-panel p-8 text-center">
          <p className="text-base font-bold text-slate-800 dark:text-slate-100">
            此章節目前僅匯入影片，尚未加入逐句教材
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
            您可以點上方「貼連結新增章節」，填入 Gemini API Key 或使用免 Key 匯入來自動生成完整逐句解析與測驗。
          </p>
        </div>
      )}
    </div>
  );
}
