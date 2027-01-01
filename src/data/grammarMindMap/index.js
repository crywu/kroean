import { level1Charts } from './level1.js';
import { level2Charts } from './level2.js';
import { level3Charts, level4Charts } from './level3And4.js';

export const GRAMMAR_LEVELS = [
  {
    level: 1,
    badge: '1級',
    label: '1級 入門',
    description: '從韓文字母開始',
    colorKey: 'green',
    charts: level1Charts,
  },
  {
    level: 2,
    badge: '2級',
    label: '2級 基礎',
    description: '日常生活夠用的韓文',
    colorKey: 'blue',
    charts: level2Charts,
  },
  {
    level: 3,
    badge: '3級',
    label: '3級 中級',
    description: '從課本走向真實的韓文',
    colorKey: 'purple',
    charts: level3Charts,
  },
  {
    level: 4,
    badge: '4級',
    label: '4級 中高級',
    description: '讀懂新聞、文章和工作上的韓文',
    colorKey: 'red',
    charts: level4Charts,
  },
];

export const allGrammarCharts = [
  ...level1Charts,
  ...level2Charts,
  ...level3Charts,
  ...level4Charts,
];
