import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  FaVolumeUp,
  FaPlus,
  FaCheck,
  FaMoon,
  FaSun,
  FaProjectDiagram,
  FaSitemap,
  FaCommentDots,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
  FaLightbulb,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';
import { mindMapTopics, getTopicVocabList } from '../data/mindMapData';
import { speakKorean } from '../utils/koreanTts';

const SUB_COLOR_STYLES = {
  orange: {
    pill: 'bg-orange-400/90 dark:bg-orange-500/80 text-white',
    header: 'bg-orange-200/90 dark:bg-orange-500/25 text-orange-950 dark:text-orange-200 border-orange-300 dark:border-orange-500/40',
    border: 'border-orange-300/80 dark:border-orange-500/35',
    wordHover: 'hover:bg-orange-50 dark:hover:bg-orange-500/15 hover:border-orange-400',
    dot: 'bg-orange-400',
    stroke: '#fb923c',
  },
  amber: {
    pill: 'bg-amber-400/95 dark:bg-amber-500/80 text-amber-950 dark:text-white',
    header: 'bg-amber-200/90 dark:bg-amber-500/25 text-amber-950 dark:text-amber-200 border-amber-300 dark:border-amber-500/40',
    border: 'border-amber-300/80 dark:border-amber-500/35',
    wordHover: 'hover:bg-amber-50 dark:hover:bg-amber-500/15 hover:border-amber-400',
    dot: 'bg-amber-400',
    stroke: '#fbbf24',
  },
  green: {
    pill: 'bg-lime-500/90 dark:bg-emerald-500/80 text-white',
    header: 'bg-lime-200/90 dark:bg-emerald-500/25 text-lime-950 dark:text-emerald-200 border-lime-300 dark:border-emerald-500/40',
    border: 'border-lime-300/80 dark:border-emerald-500/35',
    wordHover: 'hover:bg-lime-50 dark:hover:bg-emerald-500/15 hover:border-lime-500',
    dot: 'bg-lime-500',
    stroke: '#84cc16',
  },
  purple: {
    pill: 'bg-purple-400/95 dark:bg-purple-500/80 text-white',
    header: 'bg-purple-200/90 dark:bg-purple-500/25 text-purple-950 dark:text-purple-200 border-purple-300 dark:border-purple-500/40',
    border: 'border-purple-300/80 dark:border-purple-500/35',
    wordHover: 'hover:bg-purple-50 dark:hover:bg-purple-500/15 hover:border-purple-400',
    dot: 'bg-purple-400',
    stroke: '#c084fc',
  },
  stone: {
    pill: 'bg-stone-500/90 dark:bg-slate-500/85 text-white',
    header: 'bg-stone-200/90 dark:bg-slate-600/45 text-stone-900 dark:text-slate-100 border-stone-300 dark:border-slate-500/50',
    border: 'border-stone-300/80 dark:border-slate-600/50',
    wordHover: 'hover:bg-stone-100 dark:hover:bg-slate-700/50 hover:border-stone-400',
    dot: 'bg-stone-500',
    stroke: '#78716c',
  },
  coral: {
    pill: 'bg-rose-400/95 dark:bg-rose-500/80 text-white',
    header: 'bg-rose-200/90 dark:bg-rose-500/25 text-rose-950 dark:text-rose-200 border-rose-300 dark:border-rose-500/40',
    border: 'border-rose-300/80 dark:border-rose-500/35',
    wordHover: 'hover:bg-rose-50 dark:hover:bg-rose-500/15 hover:border-rose-400',
    dot: 'bg-rose-400',
    stroke: '#fb7185',
  },
};

const SENTENCES_PER_PAGE = 10;

export default function MindMap({ vocabList, addCustomVocab, isDarkMode, toggleTheme }) {
  const [activeTopicId, setActiveTopicId] = useState(mindMapTopics[0].id);
  const activeTopic = useMemo(
    () => mindMapTopics.find((t) => t.id === activeTopicId) || mindMapTopics[0],
    [activeTopicId]
  );

  // 'overview' (8 categories map) | 'branch' (6 subcategories map + table) | 'sentences' (25 sentences)
  const [activeView, setActiveView] = useState('overview');
  const [activeCategoryId, setActiveCategoryId] = useState(activeTopic.categories[1]?.id || activeTopic.categories[0].id);

  // Sentences tab states
  const [sentenceCatFilter, setSentenceCatFilter] = useState('all');
  const [sentencePage, setSentencePage] = useState(1);
  const [hideChinese, setHideChinese] = useState(false);
  const [revealedSentIds, setRevealedSentIds] = useState({});

  const savedWordIds = useMemo(() => new Set((vocabList || []).map((v) => v.id)), [vocabList]);

  const activeCategory = useMemo(
    () => activeTopic.categories.find((c) => c.id === activeCategoryId) || activeTopic.categories[0],
    [activeTopic, activeCategoryId]
  );

  const topicVocabCount = useMemo(() => getTopicVocabList(activeTopic).length, [activeTopic]);

  const filteredSentences = useMemo(() => {
    const list = activeTopic.sentences || [];
    if (sentenceCatFilter === 'all') return list;
    return list.filter((s) => s.categoryId === sentenceCatFilter);
  }, [activeTopic, sentenceCatFilter]);

  const totalSentencePages = Math.max(1, Math.ceil(filteredSentences.length / SENTENCES_PER_PAGE));
  const paginatedSentences = useMemo(() => {
    const start = (sentencePage - 1) * SENTENCES_PER_PAGE;
    return filteredSentences.slice(start, start + SENTENCES_PER_PAGE);
  }, [filteredSentences, sentencePage]);

  const handleSelectTopic = (topic) => {
    setActiveTopicId(topic.id);
    setActiveCategoryId(topic.categories[0]?.id || '');
    setActiveView('overview');
    setSentenceCatFilter('all');
    setSentencePage(1);
    setRevealedSentIds({});
  };

  const handleOpenCategory = (catId) => {
    setActiveCategoryId(catId);
    setActiveView('branch');
  };

  const handleAddSingleWord = (w, cat, sub) => {
    addCustomVocab([
      {
        id: w.id,
        word: w.word,
        pos: 'noun',
        meaning: w.meaning,
        reading: w.roman,
        sentence: `${w.word}（${cat.korean} · ${sub.korean}）`,
        sentenceMeaning: `${activeTopic.chinese} ＞ ${cat.chinese} ＞ ${sub.chinese}`,
        category: '心智圖',
        status: 'learning',
        weight: 10,
      },
    ]);
  };

  const handleAddCategoryWords = (cat) => {
    const items = [];
    for (const sub of cat.subcategories || []) {
      for (const w of sub.words || []) {
        items.push({
          id: w.id,
          word: w.word,
          pos: 'noun',
          meaning: w.meaning,
          reading: w.roman,
          sentence: `${w.word}（${cat.korean} · ${sub.korean}）`,
          sentenceMeaning: `${activeTopic.chinese} ＞ ${cat.chinese} ＞ ${sub.chinese}`,
          category: '心智圖',
          status: 'learning',
          weight: 10,
        });
      }
    }
    addCustomVocab(items);
  };

  const renderHighlightedSentence = (korean, highlight) => {
    if (!highlight) return korean;
    const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = korean.split(new RegExp(`(${escaped})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span
          key={i}
          className="text-sky-600 dark:text-sky-400 font-extrabold underline decoration-sky-400/50 decoration-2 underline-offset-4"
        >
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  // Order the 8 categories around the 3x3 overview grid (skipping center cell 4)
  // Grid cells: [0: top-left, 1: top-center, 2: top-right, 3: mid-left, CENTER, 5: mid-right, 6: bot-left, 7: bot-center, 8: bot-right]
  const overviewOrder = useMemo(() => {
    const cats = activeTopic.categories || [];
    return [
      cats[7], // top-left: 穀物/起司
      cats[0], // top-center: 水果
      cats[1], // top-right: 蔬菜
      cats[6], // mid-left: 垃圾食物/零食
      null,    // center: 먹을 거리 吃東西
      cats[2], // mid-right: 肉類
      cats[5], // bot-left: 辛香料/醬料
      cats[4], // bot-center: 甜點
      cats[3], // bot-right: 海鮮
    ];
  }, [activeTopic]);

  const leftSubs = activeCategory.subcategories.slice(0, 3);
  const rightSubs = activeCategory.subcategories.slice(3, 6);

  const categoryWordCount = activeCategory.subcategories.reduce((sum, s) => sum + s.words.length, 0);
  const categoryAddedCount = activeCategory.subcategories.reduce(
    (sum, s) => sum + s.words.filter((w) => savedWordIds.has(w.id)).length,
    0
  );

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto pb-28 md:pb-12">
      {/* Page Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-[#f2e2b3] tracking-tight">
            心智圖主題單字與例句
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            透過圖像放射分支聯想記憶單字，點任一韓文即可發音並加入單詞卡複習。
          </p>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="切換深淺色主題"
          className="w-10 h-10 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-colors cursor-pointer self-start md:self-auto"
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
      </header>

      {/* Topic Pagination / Selector Shelf (Extensible for Future Topics) */}
      <nav aria-label="主題分頁選擇" className="mb-6">
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {mindMapTopics.map((topic) => {
            const isSelected = topic.id === activeTopic.id;
            const totalWords = getTopicVocabList(topic).length;
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleSelectTopic(topic)}
                className={`min-w-[230px] shrink-0 text-left px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-amber-800 dark:bg-indigo-600 text-white border-amber-800 dark:border-indigo-600 shadow-md'
                    : 'bg-white/80 dark:bg-slate-800/75 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-500 dark:hover:border-indigo-400'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold ${
                      isSelected ? 'text-amber-100 dark:text-indigo-100' : 'text-amber-700 dark:text-indigo-400'
                    }`}
                  >
                    主題 {String(topic.topicNumber).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-xs tabular-nums ${
                      isSelected ? 'text-amber-100 dark:text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {topic.categories.length} 分類 · {totalWords} 字 · {topic.sentences.length} 句
                  </span>
                </div>
                <p className="text-base font-bold mt-1">
                  {topic.korean} · {topic.chinese}
                </p>
              </button>
            );
          })}

          <div className="min-w-[210px] shrink-0 px-4 py-3 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/40 dark:bg-slate-800/30 text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold block">主題 {String(mindMapTopics.length + 1).padStart(2, '0')}</span>
            <p className="text-sm font-medium mt-1">更多生活主題陸續擴充中</p>
          </div>
        </div>
      </nav>

      {/* 3-Step View Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex flex-wrap p-1 rounded-xl bg-slate-200/80 dark:bg-slate-800/80 border border-slate-300/60 dark:border-slate-700/60 gap-1">
          {[
            { id: 'overview', label: `總覽心智圖 (${activeTopic.categories.length} 分類)`, icon: <FaProjectDiagram /> },
            { id: 'branch', label: `分類展開 (${activeCategory.chinese} · 6 子類)`, icon: <FaSitemap /> },
            { id: 'sentences', label: `來說說看 (${activeTopic.sentences.length} 例句)`, icon: <FaCommentDots /> },
          ].map((tab) => {
            const active = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveView(tab.id)}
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

        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
          本主題共收錄 {topicVocabCount} 個單字與 {activeTopic.sentences.length} 句實戰例句
        </div>
      </div>

      {/* ======================================================== */}
      {/* VIEW 1: OVERVIEW MIND MAP (1 CENTER -> 8 CATEGORIES)     */}
      {/* ======================================================== */}
      {activeView === 'overview' && (
        <section className="glass-panel p-5 md:p-8 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50">
                心智地圖總覽：{activeTopic.korean}（{activeTopic.chinese}）
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                點擊任意一個分類泡泡，即可展開該分類底下的 6 個子分類與完整單字表。
              </p>
            </div>
          </div>

          {/* Desktop Radial 3x3 Grid with Curved SVG Connectors */}
          <div className="relative">
            {/* SVG radial branches visible on lg+ */}
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 900 540"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Curved lines from center (450, 270) to all 8 outer cell centers */}
              <g
                fill="none"
                stroke="currentColor"
                className="text-amber-800/45 dark:text-indigo-400/45"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M 450 270 Q 320 200 165 95" />
                <path d="M 450 270 Q 450 180 450 95" />
                <path d="M 450 270 Q 580 200 735 95" />
                <path d="M 450 270 Q 300 265 165 270" />
                <path d="M 450 270 Q 600 265 735 270" />
                <path d="M 450 270 Q 320 350 165 445" />
                <path d="M 450 270 Q 450 365 450 445" />
                <path d="M 450 270 Q 580 350 735 445" />
              </g>
            </svg>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 items-center">
              {overviewOrder.map((cat, idx) => {
                if (idx === 4) {
                  // Center Root Node (matching Reference Image 1 brown oval)
                  return (
                    <div
                      key="center-node"
                      className="order-first lg:order-none sm:col-span-2 lg:col-span-1 flex justify-center py-2"
                    >
                      <div className="w-full max-w-xs rounded-[28px] bg-amber-900 dark:bg-indigo-600 text-amber-50 dark:text-white px-6 py-6 text-center shadow-xl border-4 border-amber-200/80 dark:border-indigo-400/50">
                        <div className="flex items-center justify-center gap-2.5">
                          <span className="text-2xl md:text-3xl font-extrabold tracking-wide">
                            {activeTopic.korean}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakKorean(activeTopic.korean)}
                            className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                            aria-label={`朗讀 ${activeTopic.korean}`}
                          >
                            <FaVolumeUp className="text-sm" />
                          </button>
                        </div>
                        <p className="text-xs text-amber-200 dark:text-indigo-200 mt-1">
                          [{activeTopic.romanization}]
                        </p>
                        <p className="text-lg font-bold mt-1.5">{activeTopic.chinese}</p>
                      </div>
                    </div>
                  );
                }

                if (!cat) return null;
                const wordCount = cat.subcategories.reduce((s, sub) => s + sub.words.length, 0);

                return (
                  <motion.div
                    key={cat.id}
                    whileHover={{ y: -3 }}
                    onClick={() => handleOpenCategory(cat.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenCategory(cat.id);
                      }
                    }}
                    className="group rounded-2xl bg-amber-50/95 dark:bg-slate-800/90 border-2 border-amber-200/90 dark:border-slate-700 hover:border-amber-500 dark:hover:border-indigo-400 p-4 md:p-5 shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block text-xs font-bold px-2 py-0.5 rounded-md bg-amber-200/80 dark:bg-indigo-500/20 text-amber-900 dark:text-indigo-300 mb-1.5 tabular-nums">
                          {cat.code} · {cat.subcategories.length} 子分類
                        </span>
                        <h4 className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-slate-50 group-hover:text-amber-800 dark:group-hover:text-indigo-300 transition-colors">
                          {cat.korean}
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          [{cat.romanization}]
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakKorean(cat.korean);
                        }}
                        className="w-9 h-9 rounded-full bg-white dark:bg-slate-700/80 border border-amber-200 dark:border-slate-600 text-amber-800 dark:text-indigo-300 hover:bg-amber-100 dark:hover:bg-indigo-500/20 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        aria-label={`朗讀 ${cat.korean}`}
                      >
                        <FaVolumeUp className="text-sm" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-2.5 pt-2.5 border-t border-amber-200/70 dark:border-slate-700/70">
                      <span className="text-base font-bold text-slate-800 dark:text-slate-100">
                        {cat.chinese}
                      </span>
                      <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        展開 {wordCount} 字 →
                      </span>
                    </div>

                    {cat.previewWords && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {cat.previewWords.map((pw) => (
                          <span
                            key={pw}
                            className="text-xs px-2 py-0.5 rounded-full bg-white/90 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700"
                          >
                            {pw}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* VIEW 2: CATEGORY BRANCH MIND MAP (6 SUBCATEGORIES+TABLE) */}
      {/* ======================================================== */}
      {activeView === 'branch' && (
        <div className="space-y-6">
          {/* 8-Category Switcher Strip */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveView('overview')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-white/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 cursor-pointer"
            >
              <FaArrowLeft />
              <span>回總覽圖</span>
            </button>
            {activeTopic.categories.map((cat) => {
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs md:text-sm font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-white/80 dark:bg-slate-800/75 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  {cat.code} {cat.chinese}
                </button>
              );
            })}
          </div>

          {/* Upper Half: Visual Radial 6-Subcategory Mind Map (Reference Image 2 Top) */}
          <section className="glass-panel p-5 md:p-7 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200/80 dark:border-slate-700/60">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="w-10 h-10 rounded-full bg-amber-800 dark:bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0">
                  {activeCategory.code}
                </span>
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h3 className="text-2xl font-extrabold text-slate-900 dark:text-slate-50">
                      {activeCategory.korean}
                    </h3>
                    <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      [{activeCategory.romanization}]
                    </span>
                    <span className="text-xl font-bold text-amber-800 dark:text-indigo-300">
                      {activeCategory.chinese}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakKorean(activeCategory.korean)}
                      className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 p-1.5 cursor-pointer"
                      aria-label={`朗讀 ${activeCategory.korean}`}
                    >
                      <FaVolumeUp />
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleAddCategoryWords(activeCategory)}
                disabled={categoryAddedCount === categoryWordCount}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                  categoryAddedCount === categoryWordCount
                    ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 cursor-default'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-sm'
                }`}
              >
                {categoryAddedCount === categoryWordCount ? <FaCheck /> : <FaPlus />}
                <span>
                  {categoryAddedCount === categoryWordCount
                    ? `已全部收錄 (${categoryWordCount} 字)`
                    : `本類全加單詞卡 (${categoryAddedCount}/${categoryWordCount})`}
                </span>
              </button>
            </div>

            {/* 3-Column Radial Subcategory Map: Left 3 Branches <- Center Node -> Right 3 Branches */}
            <div className="relative">
              {/* Dotted Curved Branch SVG (lg+) */}
              <svg
                className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 1000 560"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <g fill="none" strokeWidth="2.5" strokeDasharray="5 6" strokeLinecap="round">
                  {/* Left 3 branches */}
                  <path d="M 500 280 Q 410 190 355 95" stroke={SUB_COLOR_STYLES[leftSubs[0]?.color || 'orange'].stroke} opacity="0.7" />
                  <path d="M 500 280 Q 425 280 355 280" stroke={SUB_COLOR_STYLES[leftSubs[1]?.color || 'amber'].stroke} opacity="0.7" />
                  <path d="M 500 280 Q 410 370 355 465" stroke={SUB_COLOR_STYLES[leftSubs[2]?.color || 'green'].stroke} opacity="0.7" />
                  {/* Right 3 branches */}
                  <path d="M 500 280 Q 590 190 645 95" stroke={SUB_COLOR_STYLES[rightSubs[0]?.color || 'purple'].stroke} opacity="0.7" />
                  <path d="M 500 280 Q 575 280 645 280" stroke={SUB_COLOR_STYLES[rightSubs[1]?.color || 'stone'].stroke} opacity="0.7" />
                  <path d="M 500 280 Q 590 370 645 465" stroke={SUB_COLOR_STYLES[rightSubs[2]?.color || 'coral'].stroke} opacity="0.7" />
                </g>
              </svg>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_210px_1fr] gap-5 items-center">
                {/* Left 3 Subcategories */}
                <div className="space-y-4">
                  {leftSubs.map((sub) => {
                    const st = SUB_COLOR_STYLES[sub.color] || SUB_COLOR_STYLES.orange;
                    return (
                      <div
                        key={sub.id}
                        className={`rounded-2xl bg-white/85 dark:bg-slate-900/65 border-2 ${st.border} p-4`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <button
                            type="button"
                            onClick={() => speakKorean(sub.korean)}
                            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-bold ${st.pill} cursor-pointer shadow-sm`}
                          >
                            <span>{sub.korean}</span>
                            <span className="opacity-90 font-semibold">{sub.chinese}</span>
                            <FaVolumeUp className="text-xs opacity-90" />
                          </button>
                          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {sub.words.length} 字
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {sub.words.map((w) => (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => speakKorean(w.word)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left transition-colors cursor-pointer ${st.wordHover}`}
                              title={`點擊發音：[${w.roman}]`}
                            >
                              <span className={`w-2 h-2 rounded-full ${st.dot} shrink-0`} />
                              <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{w.word}</span>
                              <span className="text-xs text-slate-600 dark:text-slate-400">{w.meaning}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Center Category Oval */}
                <div className="order-first lg:order-none flex justify-center">
                  <button
                    type="button"
                    onClick={() => speakKorean(activeCategory.korean)}
                    className="w-full max-w-[210px] rounded-[30px] bg-rose-100 dark:bg-indigo-600/90 border-2 border-rose-300 dark:border-indigo-400 px-5 py-6 text-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
                  >
                    <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      {activeCategory.korean}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-indigo-100 mt-1">
                      [{activeCategory.romanization}]
                    </p>
                    <p className="text-lg font-bold text-rose-900 dark:text-white mt-1.5">
                      {activeCategory.chinese}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-2 text-xs font-semibold text-rose-700 dark:text-indigo-100">
                      <FaVolumeUp /> 點擊發音
                    </span>
                  </button>
                </div>

                {/* Right 3 Subcategories */}
                <div className="space-y-4">
                  {rightSubs.map((sub) => {
                    const st = SUB_COLOR_STYLES[sub.color] || SUB_COLOR_STYLES.purple;
                    return (
                      <div
                        key={sub.id}
                        className={`rounded-2xl bg-white/85 dark:bg-slate-900/65 border-2 ${st.border} p-4`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <button
                            type="button"
                            onClick={() => speakKorean(sub.korean)}
                            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-bold ${st.pill} cursor-pointer shadow-sm`}
                          >
                            <span>{sub.korean}</span>
                            <span className="opacity-90 font-semibold">{sub.chinese}</span>
                            <FaVolumeUp className="text-xs opacity-90" />
                          </button>
                          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {sub.words.length} 字
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {sub.words.map((w) => (
                            <button
                              key={w.id}
                              type="button"
                              onClick={() => speakKorean(w.word)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left transition-colors cursor-pointer ${st.wordHover}`}
                              title={`點擊發音：[${w.roman}]`}
                            >
                              <span className={`w-2 h-2 rounded-full ${st.dot} shrink-0`} />
                              <span className="font-bold text-sm text-slate-900 dark:text-slate-100">{w.word}</span>
                              <span className="text-xs text-slate-600 dark:text-slate-400">{w.meaning}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Lower Half: Reference Image 2 Color-Coded Vocabulary Reference Table */}
          <section className="glass-panel p-5 md:p-7">
            <div className="mb-5">
              <h4 className="text-lg font-bold text-slate-900 dark:text-slate-50">
                {activeCategory.chinese}（{activeCategory.korean}）分欄單字速查表
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                含羅馬拼音對照，點擊單字聽發音，點右側「＋」可直接收錄到單詞卡片（分類：心智圖）。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeCategory.subcategories.map((sub) => {
                const st = SUB_COLOR_STYLES[sub.color] || SUB_COLOR_STYLES.orange;
                return (
                  <div
                    key={sub.id}
                    className="rounded-2xl bg-white/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/70 overflow-hidden"
                  >
                    <div className={`px-4 py-2.5 border-b font-bold text-sm flex items-center justify-between ${st.header}`}>
                      <span>{sub.chinese} · {sub.korean}</span>
                      <span className="text-xs opacity-80 tabular-nums">{sub.words.length}</span>
                    </div>
                    <ul className="divide-y divide-slate-200/70 dark:divide-slate-700/50">
                      {sub.words.map((w) => {
                        const isSaved = savedWordIds.has(w.id);
                        return (
                          <li key={w.id} className="px-4 py-2.5 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => speakKorean(w.word)}
                              className="text-left flex-1 min-w-0 group cursor-pointer"
                            >
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                  {w.word}
                                </span>
                                <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                                  {w.meaning}
                                </span>
                                <FaVolumeUp className="text-xs text-indigo-500 dark:text-indigo-400 opacity-75 group-hover:opacity-100" />
                              </div>
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                [{w.roman}]
                              </p>
                            </button>

                            <button
                              type="button"
                              disabled={isSaved}
                              onClick={() => handleAddSingleWord(w, activeCategory, sub)}
                              title={isSaved ? '已加入單詞卡' : '加入單詞卡複習'}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-colors shrink-0 ${
                                isSaved
                                  ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 cursor-default'
                                  : 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white cursor-pointer'
                              }`}
                            >
                              {isSaved ? <FaCheck /> : <FaPlus />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ======================================================== */}
      {/* VIEW 3: 25 SENTENCES ("우리 같이 말해 보자!")             */}
      {/* ======================================================== */}
      {activeView === 'sentences' && (
        <section className="glass-panel p-5 md:p-7">
          {/* Header Banner inspired by Reference Image 3 */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-200/80 dark:border-slate-700/60">
            <div>
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-slate-50">
                우리 같이 말해 보자! 來說說看這些句子！
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                收錄本主題 {activeTopic.sentences.length} 句實戰例句，藍色標示為核心單字，支援正常與 0.7x 慢速跟讀。
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setHideChinese((v) => !v);
                setRevealedSentIds({});
              }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer self-start md:self-auto shrink-0 ${
                hideChinese
                  ? 'bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 border-pink-300 dark:border-pink-500/40'
                  : 'bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
              }`}
            >
              {hideChinese ? <FaEyeSlash /> : <FaEye />}
              <span>{hideChinese ? '盲聽挑戰中（隱藏中文）' : '隱藏中文翻譯'}</span>
            </button>
          </div>

          {/* Category Filter Chips for Sentences */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              type="button"
              onClick={() => {
                setSentenceCatFilter('all');
                setSentencePage(1);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                sentenceCatFilter === 'all'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
              }`}
            >
              全部例句 ({activeTopic.sentences.length})
            </button>
            {activeTopic.categories.map((cat) => {
              const count = activeTopic.sentences.filter((s) => s.categoryId === cat.id).length;
              if (count === 0) return null;
              const selected = sentenceCatFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSentenceCatFilter(cat.id);
                    setSentencePage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    selected
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  {cat.chinese} ({count})
                </button>
              );
            })}
          </div>

          {/* Numbered Sentence Rows */}
          <div className="space-y-4">
            {paginatedSentences.map((item, idx) => {
              const globalNum = (sentencePage - 1) * SENTENCES_PER_PAGE + idx + 1;
              const isHidden = hideChinese && !revealedSentIds[item.id];

              return (
                <article
                  key={item.id}
                  className="rounded-2xl bg-white/85 dark:bg-slate-900/55 border border-slate-200 dark:border-slate-700/70 p-4 md:p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <span className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-indigo-500/20 text-amber-900 dark:text-indigo-300 text-xs font-extrabold tabular-nums shrink-0 mt-0.5">
                        {String(globalNum).padStart(2, '0')}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {item.categoryLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakKorean(item.highlight)}
                            className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                          >
                            重點字：{item.highlight}
                          </button>
                        </div>

                        <p className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
                          {renderHighlightedSentence(item.korean, item.highlight)}
                        </p>

                        <div className="mt-2">
                          {isHidden ? (
                            <button
                              type="button"
                              onClick={() => setRevealedSentIds((prev) => ({ ...prev, [item.id]: true }))}
                              className="text-sm font-semibold text-pink-600 dark:text-pink-400 underline underline-offset-4 cursor-pointer"
                            >
                              點擊顯示中文翻譯
                            </button>
                          ) : (
                            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                              {item.chinese}
                            </p>
                          )}
                        </div>

                        {item.tip && (
                          <div className="mt-2.5 inline-flex items-start gap-2 px-3 py-1.5 rounded-xl bg-amber-50/90 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/25 text-xs text-amber-950 dark:text-amber-200">
                            <FaLightbulb className="text-amber-500 mt-0.5 shrink-0" />
                            <span>{item.tip}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                      <button
                        type="button"
                        onClick={() => speakKorean(item.korean, 1.0)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer"
                      >
                        <FaVolumeUp />
                        <span>朗讀</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => speakKorean(item.korean, 0.72)}
                        className="px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-indigo-400 transition-colors cursor-pointer"
                      >
                        慢速
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Sentence Pagination Footer */}
          {totalSentencePages > 1 && (
            <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={sentencePage <= 1}
                onClick={() => setSentencePage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white/85 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <FaChevronLeft />
                <span>上一頁</span>
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: totalSentencePages }).map((_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setSentencePage(pageNum)}
                      className={`w-9 h-9 rounded-xl text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                        sentencePage === pageNum
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={sentencePage >= totalSentencePages}
                onClick={() => setSentencePage((p) => Math.min(totalSentencePages, p + 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white/85 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>下一頁</span>
                <FaChevronRight />
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
