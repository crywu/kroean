import { useState } from 'react';
import { FaVolumeUp, FaLightbulb, FaExchangeAlt } from 'react-icons/fa';
import { getMemoryAid } from '../data/vocabMemoryHelpers';
import { speakKorean } from '../utils/koreanTts';

export default function Vocabulary({ vocabList, resetProgress }) {
  const [filter, setFilter] = useState('全部');
  const categories = ['全部', '日常', '旅遊', '時尚', '漢字詞', '韓綜', '心智圖'];

  const speak = (text) => {
    speakKorean(text, 1.0);
  };

  const filteredVocab = filter === '全部' 
    ? (vocabList || [])
    : (vocabList || []).filter(v => v.category === filter);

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

  const getStatusBadge = (status) => {
    switch (status) {
      case 'learned': return <span className="px-2 py-1 text-xs rounded-md bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400">已學會</span>;
      case 'review': return <span className="px-2 py-1 text-xs rounded-md bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400">需複習</span>;
      default: return <span className="px-2 py-1 text-xs rounded-md bg-slate-200 dark:bg-slate-500/20 text-slate-700 dark:text-slate-400">學習中</span>;
    }
  };

  const learnedCount = filteredVocab.filter(v => v.status === 'learned').length;
  const reviewCount = filteredVocab.filter(v => v.status === 'review').length;
  const learningCount = filteredVocab.filter(v => v.status !== 'learned' && v.status !== 'review').length;

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto pb-24 md:pb-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-[#f2e2b3] tracking-tight">
          單字管理
        </h2>
        <div className="flex flex-wrap items-center gap-3 md:gap-4">
          <div className="flex flex-wrap items-center gap-2 mr-2 md:mr-4">
            <span className="px-3 py-1.5 text-sm font-medium tabular-nums rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30">
              已學會: {learnedCount}
            </span>
            <span className="px-3 py-1.5 text-sm font-medium tabular-nums rounded-lg bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30">
              需複習: {reviewCount}
            </span>
            <span className="px-3 py-1.5 text-sm font-medium tabular-nums rounded-lg bg-slate-200/90 dark:bg-slate-700/60 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-600">
              學習中: {learningCount}
            </span>
          </div>
          <button
            onClick={() => {
              if (window.confirm('確定要重置所有單字的學習進度嗎？所有單字將恢復為「學習中」。')) {
                resetProgress();
              }
            }}
            className="px-4 py-2 bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30 rounded-xl hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors font-medium text-sm shadow-sm"
          >
            重置進度
          </button>
          <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="appearance-none bg-white/80 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 px-6 py-2.5 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium cursor-pointer shadow-lg transition-all hover:bg-slate-100 dark:hover:bg-slate-700/80"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 dark:text-slate-400">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
            </svg>
          </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVocab.map(vocab => {
          const aid = getMemoryAid(vocab);
          return (
          <div key={vocab.id} className="glass-panel p-6 hover:border-indigo-500/50 transition-colors group flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{vocab.word}</h3>
                    <button 
                      onClick={(e) => { e.stopPropagation(); speak(vocab.word); }}
                      className="text-indigo-500 dark:text-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors cursor-pointer"
                    >
                      <FaVolumeUp />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <span className="px-2 py-1 text-xs font-semibold rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                      {getPosChinese(vocab.pos)}
                    </span>
                    <span className="text-lg font-bold text-slate-700 dark:text-slate-200">
                      {vocab.meaning}
                    </span>
                  </div>
                </div>
                {getStatusBadge(vocab.status)}
              </div>

              {aid.hanja && (
                <div className="mb-2.5 inline-flex items-center px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 border border-indigo-200/80 dark:border-indigo-500/30 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  字源：{aid.hanja}
                </div>
              )}

              {aid.tip && (
                <div className="mb-3 p-2.5 rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/70 dark:border-amber-500/25 flex items-start gap-2 text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
                  <FaLightbulb className="text-amber-500 mt-0.5 shrink-0" />
                  <span>{aid.tip}</span>
                </div>
              )}

              {aid.pair && (
                <div className="mb-3 flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-slate-100/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700/70 text-xs">
                  <div className="flex items-center gap-1.5">
                    <FaExchangeAlt className="text-indigo-500 shrink-0" />
                    <span className="text-slate-500 dark:text-slate-400">{aid.pair.relation || '成對'}：</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{aid.pair.word}</span>
                    <span className="text-slate-500 dark:text-slate-400">({aid.pair.meaning})</span>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); speak(aid.pair.word); }}
                    className="text-indigo-500 dark:text-indigo-400 hover:text-indigo-400 p-1 cursor-pointer shrink-0"
                    aria-label={`朗讀 ${aid.pair.word}`}
                  >
                    <FaVolumeUp size={12} />
                  </button>
                </div>
              )}
              
              {/* Conjugations */}
              {(vocab.pos === 'verb' || vocab.pos === 'adjective') && vocab.conjugations && (
                <div className="flex gap-2 flex-wrap mb-3 mt-1">
                  {vocab.conjugations.map((conj, idx) => {
                    const labels = ['現在', '過去', '未來'];
                    return (
                      <button 
                        key={idx}
                        onClick={(e) => { e.stopPropagation(); speak(conj); }}
                        className="flex flex-col items-center justify-center bg-white/50 dark:bg-slate-800/50 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors group shadow-sm cursor-pointer"
                      >
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-300 group-hover:text-indigo-500 dark:group-hover:text-indigo-400">{conj}</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{labels[idx] || '變化'}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700/50 opacity-85 group-hover:opacity-100 transition-opacity">
              <div className="flex justify-between items-start">
                <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">{vocab.sentence}</p>
                <button 
                  onClick={(e) => { e.stopPropagation(); speak(vocab.sentence); }}
                  className="text-indigo-500 dark:text-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-300 p-1 shrink-0 ml-2 cursor-pointer"
                >
                  <FaVolumeUp size={14} />
                </button>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">{vocab.sentenceMeaning}</p>
            </div>
          </div>
          );
        })}
      </div>
      
      {filteredVocab.length === 0 && (
        <div className="text-center py-20 text-slate-500">
          此分類目前沒有單字喔！
        </div>
      )}
    </div>
  );
}
