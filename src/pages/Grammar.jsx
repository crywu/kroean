import { useState, useMemo } from 'react';
import {
  FaVolumeUp,
  FaChevronLeft,
  FaChevronRight,
  FaCheck,
  FaTimes,
  FaMoon,
  FaSun,
  FaSearch,
  FaBookmark,
} from 'react-icons/fa';
import { GRAMMAR_LEVELS } from '../data/grammarMindMap';
import { speakKorean } from '../utils/koreanTts';

const MASTERED_STORAGE_KEY = 'klingoGrammarMastered_v1';

// Level theme styles tuned for both Light Notebook & Dark Chalkboard Classroom
const LEVEL_STYLES = {
  green: {
    banner: 'bg-[#217a4d] dark:bg-[#1f6a46] text-white',
    badge: 'bg-white text-[#1f6a46]',
    coreBar: 'bg-[#217a4d] dark:bg-emerald-400',
    corePill: 'bg-[#217a4d] dark:bg-emerald-600 text-white',
    centerOuter: 'border-[#217a4d] dark:border-emerald-400/70 bg-[#eef7f1] dark:bg-[#163026]',
    centerInner: 'bg-[#217a4d] dark:bg-[#226e49] text-white',
    rememberBox: 'bg-[#eef7f1]/90 dark:bg-[#182e25] border-[#8cc9a8] dark:border-emerald-500/40',
    rememberTitle: 'text-[#1c6b43] dark:text-emerald-300',
    tabActive: 'bg-[#217a4d] text-white border-[#217a4d]',
    tabDot: 'bg-[#217a4d] dark:bg-emerald-400',
  },
  blue: {
    banner: 'bg-[#235aa6] dark:bg-[#224f8f] text-white',
    badge: 'bg-white text-[#235aa6]',
    coreBar: 'bg-[#235aa6] dark:bg-sky-400',
    corePill: 'bg-[#235aa6] dark:bg-sky-600 text-white',
    centerOuter: 'border-[#235aa6] dark:border-sky-400/70 bg-[#eef4fc] dark:bg-[#162738]',
    centerInner: 'bg-[#235aa6] dark:bg-[#24579e] text-white',
    rememberBox: 'bg-[#eef4fc]/90 dark:bg-[#172736] border-[#93b7e6] dark:border-sky-500/40',
    rememberTitle: 'text-[#1f5196] dark:text-sky-300',
    tabActive: 'bg-[#235aa6] text-white border-[#235aa6]',
    tabDot: 'bg-[#235aa6] dark:bg-sky-400',
  },
  purple: {
    banner: 'bg-[#7c359e] dark:bg-[#6d2f8c] text-white',
    badge: 'bg-white text-[#7c359e]',
    coreBar: 'bg-[#7c359e] dark:bg-purple-400',
    corePill: 'bg-[#7c359e] dark:bg-purple-600 text-white',
    centerOuter: 'border-[#7c359e] dark:border-purple-400/70 bg-[#f6effa] dark:bg-[#271b30]',
    centerInner: 'bg-[#7c359e] dark:bg-[#773596] text-white',
    rememberBox: 'bg-[#f6effa]/90 dark:bg-[#251a2e] border-[#c79ee0] dark:border-purple-500/40',
    rememberTitle: 'text-[#6f2c8f] dark:text-purple-300',
    tabActive: 'bg-[#7c359e] text-white border-[#7c359e]',
    tabDot: 'bg-[#7c359e] dark:bg-purple-400',
  },
  red: {
    banner: 'bg-[#b33529] dark:bg-[#9c2f24] text-white',
    badge: 'bg-white text-[#b33529]',
    coreBar: 'bg-[#b33529] dark:bg-rose-400',
    corePill: 'bg-[#b33529] dark:bg-rose-600 text-white',
    centerOuter: 'border-[#b33529] dark:border-rose-400/70 bg-[#fcf1f0] dark:bg-[#2e1c1a]',
    centerInner: 'bg-[#b33529] dark:bg-[#a63327] text-white',
    rememberBox: 'bg-[#fcf1f0]/90 dark:bg-[#2b1b19] border-[#e6a19a] dark:border-rose-500/40',
    rememberTitle: 'text-[#9e2c21] dark:text-rose-300',
    tabActive: 'bg-[#b33529] text-white border-[#b33529]',
    tabDot: 'bg-[#b33529] dark:bg-rose-400',
  },
};

const BRANCH_STYLES = {
  orange: {
    header: 'bg-[#d97719] dark:bg-[#b86214] text-white',
    num: 'bg-white text-[#c46812]',
    border: 'border-[#e4a668] dark:border-orange-500/45',
    stroke: '#e0862b',
  },
  blue: {
    header: 'bg-[#2780c4] dark:bg-[#236ba3] text-white',
    num: 'bg-white text-[#236ba3]',
    border: 'border-[#84bce6] dark:border-sky-500/45',
    stroke: '#3694d9',
  },
  green: {
    header: 'bg-[#28965a] dark:bg-[#227a4a] text-white',
    num: 'bg-white text-[#227a4a]',
    border: 'border-[#7ecba0] dark:border-emerald-500/45',
    stroke: '#34ad6b',
  },
  purple: {
    header: 'bg-[#8c4ab8] dark:bg-[#763d9c] text-white',
    num: 'bg-white text-[#763d9c]',
    border: 'border-[#c39be0] dark:border-purple-500/45',
    stroke: '#9f60cc',
  },
  red: {
    header: 'bg-[#cf4638] dark:bg-[#ad3a2e] text-white',
    num: 'bg-white text-[#ad3a2e]',
    border: 'border-[#e69890] dark:border-rose-500/45',
    stroke: '#df5a4d',
  },
  teal: {
    header: 'bg-[#1a8f85] dark:bg-[#17756d] text-white',
    num: 'bg-white text-[#17756d]',
    border: 'border-[#7bc9c2] dark:border-teal-500/45',
    stroke: '#26a69a',
  },
};

function BranchCard({ branch }) {
  const st = BRANCH_STYLES[branch.color] || BRANCH_STYLES.orange;

  return (
    <div
      className={`rounded-2xl overflow-hidden bg-[#fffdf8] dark:bg-[#182722] border-2 ${st.border} shadow-sm`}
    >
      {/* Colored Header */}
      <div className={`px-4 py-2.5 flex items-center gap-2.5 font-bold text-sm ${st.header}`}>
        <span
          className={`w-6 h-6 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums ${st.num}`}
        >
          {branch.num}
        </span>
        <span className="leading-snug">{branch.title}</span>
      </div>

      {/* Examples List */}
      <div className="divide-y divide-dashed divide-slate-200 dark:divide-slate-700/70 px-4 py-2">
        {branch.examples.map((ex, idx) => (
          <div key={idx} className="py-2.5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-base font-extrabold text-slate-900 dark:text-slate-50 leading-snug">
                {ex.ko}
              </p>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => speakKorean(ex.ko, 1.0)}
                  title="正常語速朗讀"
                  aria-label={`朗讀 ${ex.ko}`}
                  className="p-1.5 rounded-lg text-indigo-600 dark:text-[#e5c16c] hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <FaVolumeUp className="text-sm" />
                </button>
                <button
                  type="button"
                  onClick={() => speakKorean(ex.ko, 0.72)}
                  title="0.72x 慢速跟讀"
                  className="px-1.5 py-0.5 rounded text-xs font-semibold text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  慢
                </button>
              </div>
            </div>

            {ex.reading && (
              <p className="text-xs font-semibold text-slate-500 dark:text-[#9ec2b2] mt-0.5">
                {ex.reading}
              </p>
            )}

            <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
              {ex.hanjaTag && (
                <span className="inline-block mr-1.5 px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-500/20 text-amber-900 dark:text-amber-300 font-bold text-xs">
                  {ex.hanjaTag}
                </span>
              )}
              {ex.zh}
            </p>
          </div>
        ))}
      </div>

      {/* Optional Footer Note */}
      {branch.note && (
        <div className="px-4 py-2.5 bg-slate-100/80 dark:bg-slate-900/55 border-t border-slate-200/80 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {branch.note}
        </div>
      )}
    </div>
  );
}

export default function Grammar({ isDarkMode, toggleTheme }) {
  const [activeLevelNum, setActiveLevelNum] = useState(1);
  const [activeChartId, setActiveChartId] = useState(GRAMMAR_LEVELS[0].charts[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [masteredIds, setMasteredIds] = useState(() => {
    try {
      const saved = localStorage.getItem(MASTERED_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const activeLevelObj = useMemo(
    () => GRAMMAR_LEVELS.find((l) => l.level === activeLevelNum) || GRAMMAR_LEVELS[0],
    [activeLevelNum]
  );

  const visibleCharts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeLevelObj.charts;
    return activeLevelObj.charts.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.core.toLowerCase().includes(q)
    );
  }, [activeLevelObj, searchQuery]);

  const activeChart = useMemo(() => {
    const found = visibleCharts.find((c) => c.id === activeChartId);
    return found || visibleCharts[0] || activeLevelObj.charts[0];
  }, [visibleCharts, activeChartId, activeLevelObj]);

  const currentIndex = visibleCharts.findIndex((c) => c.id === activeChart?.id);
  const levelStyle = LEVEL_STYLES[activeLevelObj.colorKey] || LEVEL_STYLES.green;

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const isCurrentMastered = activeChart ? masteredSet.has(activeChart.id) : false;

  const toggleMastered = (id) => {
    setMasteredIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(MASTERED_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleSelectLevel = (lvl) => {
    setActiveLevelNum(lvl.level);
    setActiveChartId(lvl.charts[0]?.id || '');
    setSearchQuery('');
  };

  const handlePrevChart = () => {
    if (currentIndex > 0) {
      setActiveChartId(visibleCharts[currentIndex - 1].id);
    }
  };

  const handleNextChart = () => {
    if (currentIndex >= 0 && currentIndex < visibleCharts.length - 1) {
      setActiveChartId(visibleCharts[currentIndex + 1].id);
    }
  };

  // Split 5 or 6 branches balanced left/right like reference images
  const branches = activeChart?.branches || [];
  const leftCount = branches.length === 5 ? 2 : Math.ceil(branches.length / 2);
  // Note: reference images for 5 branches often put 3 on left & 2 on right or 2 on left & 3 on right.
  // 2 left + 3 right balances well when right has compact notes; let's check lengths cleanly:
  const leftBranches = branches.slice(0, leftCount);
  const rightBranches = branches.slice(leftCount);

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto pb-28 md:pb-12">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-[#f2e2b3] tracking-tight">
            文法心智圖學習表（1～4 級）
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            每張表以心智圖整理核心用法、錯誤示範與一句口訣，點擊例句喇叭即可聽發音跟讀。
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start md:self-auto">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`搜尋 ${activeLevelObj.badge} 文法...`}
              className="pl-8 pr-3 py-2 w-48 sm:w-56 rounded-xl bg-white/85 dark:bg-slate-800/85 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          {toggleTheme && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="切換深淺色主題"
              className="w-10 h-10 rounded-xl bg-white/85 dark:bg-slate-800/85 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition-colors cursor-pointer shrink-0"
            >
              {isDarkMode ? <FaSun /> : <FaMoon />}
            </button>
          )}
        </div>
      </header>

      {/* 4-Level Selector Cards */}
      <nav aria-label="文法等級切換" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {GRAMMAR_LEVELS.map((lvl) => {
          const isSelected = lvl.level === activeLevelNum;
          const st = LEVEL_STYLES[lvl.colorKey];
          const doneInLevel = lvl.charts.filter((c) => masteredSet.has(c.id)).length;

          return (
            <button
              key={lvl.level}
              type="button"
              onClick={() => handleSelectLevel(lvl)}
              className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                isSelected
                  ? `${st.tabActive} shadow-md`
                  : 'bg-[#fffdf7]/90 dark:bg-[#1a2b25]/90 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="inline-flex items-center gap-2 font-extrabold text-base">
                  {!isSelected && <span className={`w-2.5 h-2.5 rounded-full ${st.tabDot}`} />}
                  <span>{lvl.label}</span>
                </span>
                <span
                  className={`text-xs font-bold tabular-nums px-2 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {doneInLevel}/{lvl.charts.length} 張
                </span>
              </div>
              <p
                className={`text-xs leading-snug ${
                  isSelected ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {lvl.description}
              </p>
            </button>
          );
        })}
      </nav>

      {/* Chart Pills Bar for Active Level */}
      <div className="mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {visibleCharts.map((ch) => {
            const selected = ch.id === activeChart?.id;
            const mastered = masteredSet.has(ch.id);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveChartId(ch.id)}
                className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selected
                    ? `${levelStyle.tabActive} shadow-sm`
                    : 'bg-[#fffdf7]/90 dark:bg-[#1a2b25]/90 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <span className={`tabular-nums ${selected ? 'text-white/85' : 'text-slate-400'}`}>
                  {ch.code}
                </span>
                <span>{ch.title}</span>
                {mastered && (
                  <FaCheck
                    className={`text-[11px] ${selected ? 'text-white' : 'text-emerald-500 dark:text-emerald-400'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grammar Mind-Map Sheet */}
      {!activeChart ? (
        <div className="glass-panel p-10 text-center text-slate-500 dark:text-slate-400">
          找不到符合「{searchQuery}」的文法心智圖，請換個關鍵字試試。
        </div>
      ) : (
        <article className="glass-panel p-5 md:p-8 space-y-6">
          {/* Sheet Top Level Banner (faithful to reference sheets) */}
          <div className={`rounded-2xl px-5 py-4 flex flex-wrap items-center justify-between gap-3 ${levelStyle.banner}`}>
            <div className="flex items-center gap-3.5 flex-wrap">
              <span className={`px-3.5 py-1 rounded-xl text-lg font-extrabold shrink-0 ${levelStyle.badge}`}>
                {activeLevelObj.badge}
              </span>
              <div>
                <p className="text-xs text-white/85 font-semibold">
                  {activeChart.category} · {activeChart.code}
                </p>
                <h3 className="text-xl md:text-2xl font-extrabold tracking-tight leading-snug">
                  {activeChart.title}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={() => toggleMastered(activeChart.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                isCurrentMastered
                  ? 'bg-white text-emerald-700'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/30'
              }`}
            >
              {isCurrentMastered ? <FaCheck /> : <FaBookmark />}
              <span>{isCurrentMastered ? '已熟記這張表' : '標記已熟記'}</span>
            </button>
          </div>

          {/* Core One-Liner Strip */}
          <div className="flex items-start gap-3 px-1">
            <div className={`w-1.5 self-stretch rounded-full shrink-0 ${levelStyle.coreBar}`} />
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className={`px-2.5 py-0.5 rounded-md text-xs font-bold shrink-0 ${levelStyle.corePill}`}>
                核心
              </span>
              <p className="text-base font-bold text-slate-800 dark:text-slate-100 leading-relaxed flex-1">
                {activeChart.core}
              </p>
            </div>
          </div>

          {/* Central 3-Column Mind-Map Canvas */}
          <div className="relative py-2">
            {/* Curved Colored Mind-Map Connectors (lg+) */}
            <svg
              className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 620"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <g fill="none" strokeWidth="3" strokeLinecap="round">
                {leftBranches.map((b, i) => {
                  const st = BRANCH_STYLES[b.color] || BRANCH_STYLES.orange;
                  const yTargets = leftBranches.length === 2 ? [175, 455] : [115, 310, 505];
                  const ty = yTargets[i] ?? 310;
                  return (
                    <path
                      key={b.num}
                      d={`M 430 310 C 395 310, 395 ${ty}, 365 ${ty}`}
                      stroke={st.stroke}
                      opacity="0.82"
                    />
                  );
                })}
                {rightBranches.map((b, i) => {
                  const st = BRANCH_STYLES[b.color] || BRANCH_STYLES.purple;
                  const yTargets = rightBranches.length === 2 ? [175, 455] : [115, 310, 505];
                  const ty = yTargets[i] ?? 310;
                  return (
                    <path
                      key={b.num}
                      d={`M 570 310 C 605 310, 605 ${ty}, 635 ${ty}`}
                      stroke={st.stroke}
                      opacity="0.82"
                    />
                  );
                })}
              </g>
            </svg>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_210px_1fr] gap-5 items-center">
              {/* Left Column Branches */}
              <div className="space-y-4">
                {leftBranches.map((branch) => (
                  <BranchCard key={branch.num} branch={branch} />
                ))}
              </div>

              {/* Center Core Node */}
              <div className="order-first lg:order-none flex justify-center">
                <div className={`w-full max-w-[215px] p-2 rounded-[26px] border-2 shadow-lg ${levelStyle.centerOuter}`}>
                  <div
                    className={`rounded-[18px] px-4 py-6 text-center font-extrabold text-xl leading-snug whitespace-pre-line ${levelStyle.centerInner}`}
                  >
                    {activeChart.centerText}
                  </div>
                </div>
              </div>

              {/* Right Column Branches */}
              <div className="space-y-4">
                {rightBranches.map((branch) => (
                  <BranchCard key={branch.num} branch={branch} />
                ))}
              </div>
            </div>
          </div>

          {/* Bottom 2-Column Golden Summary: 錯誤示範 + 記住 */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2">
            {/* 錯誤示範 */}
            <div className="lg:col-span-7 rounded-2xl p-4 md:p-5 bg-[#fdf3f2] dark:bg-[#2a1a18] border border-[#e6aba4] dark:border-rose-500/40">
              <h4 className="text-sm font-extrabold text-[#b33529] dark:text-rose-300 mb-3">
                錯誤示範
              </h4>

              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#cf4638] text-white text-xs font-bold shrink-0 mt-0.5">
                    <FaTimes className="text-[10px]" /> 錯誤
                  </span>
                  <span className="line-through text-slate-600 dark:text-rose-200/75 font-medium">
                    {activeChart.mistake.wrong}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2 text-sm">
                  <div className="flex items-start gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#28965a] text-white text-xs font-bold shrink-0 mt-0.5">
                      <FaCheck className="text-[10px]" /> 正確
                    </span>
                    <span className="font-extrabold text-slate-900 dark:text-slate-50">
                      {activeChart.mistake.right}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakKorean(activeChart.mistake.right)}
                    title="朗讀正確例句"
                    className="p-1.5 rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 cursor-pointer shrink-0"
                  >
                    <FaVolumeUp className="text-sm" />
                  </button>
                </div>

                <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 pt-2 leading-relaxed">
                  <strong className="text-[#b33529] dark:text-rose-300 mr-1">為什麼：</strong>
                  {activeChart.mistake.why}
                </p>
              </div>
            </div>

            {/* 記住 */}
            <div className={`lg:col-span-5 rounded-2xl p-4 md:p-5 border flex flex-col justify-between ${levelStyle.rememberBox}`}>
              <div>
                <h4 className={`text-sm font-extrabold mb-2.5 ${levelStyle.rememberTitle}`}>
                  記住
                </h4>
                <p className="text-base font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                  {activeChart.remember}
                </p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 pt-2 border-t border-dashed border-slate-300/70 dark:border-slate-700/70">
                {activeLevelObj.label} · {activeChart.code}（第 {currentIndex + 1} / {visibleCharts.length} 張）
              </p>
            </div>
          </div>

          {/* Bottom Prev / Next Sheet Navigation */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-dashed border-slate-300 dark:border-slate-700">
            <button
              type="button"
              onClick={handlePrevChart}
              disabled={currentIndex <= 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/85 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <FaChevronLeft />
              <span>上一張文法表</span>
            </button>

            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              {currentIndex + 1} / {visibleCharts.length}
            </span>

            <button
              type="button"
              onClick={handleNextChart}
              disabled={currentIndex < 0 || currentIndex >= visibleCharts.length - 1}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <span>下一張文法表</span>
              <FaChevronRight />
            </button>
          </div>
        </article>
      )}
    </div>
  );
}
