import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Flashcards from './pages/Flashcards';
import Vocabulary from './pages/Vocabulary';
import Grammar from './pages/Grammar';
import Variety from './pages/Variety';
import MindMap from './pages/MindMap';
import { vocabData as initialVocabData } from './data/mockData';

function App() {
  const [vocabList, setVocabList] = useState([]);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('koreanThemeDark');
    return savedTheme !== null ? JSON.parse(savedTheme) : true;
  });

  useEffect(() => {
    // Load saved progress and custom variety vocab
    const savedProgressStr = localStorage.getItem('koreanLearningProgress');
    const savedProgress = savedProgressStr ? JSON.parse(savedProgressStr) : {};
    const savedCustomStr = localStorage.getItem('koreanCustomVocab');
    const savedCustom = savedCustomStr ? JSON.parse(savedCustomStr) : [];

    const existingIds = new Set(initialVocabData.map(v => v.id));
    const mergedSource = [
      ...initialVocabData,
      ...savedCustom.filter(v => !existingIds.has(v.id))
    ];

    // Initialize vocab list, overriding with saved progress if it exists
    const listWithWeights = mergedSource.map(v => {
      const savedItem = savedProgress[v.id];
      const status = savedItem?.status || v.status || 'learning';
      let weight = 10;
      if (status === 'learned') weight = 0.5;
      if (status === 'review') weight = 100;

      return {
        ...v,
        status,
        weight
      };
    });
    setVocabList(listWithWeights);
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('koreanThemeDark', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const updateVocabStatus = (id, newStatus, newWeight) => {
    setVocabList(prev => {
      const newList = prev.map(v => 
        v.id === id ? { ...v, status: newStatus, weight: newWeight } : v
      );
      
      // Save progress to LocalStorage (only mapping id -> status & weight to save space)
      const progressToSave = {};
      newList.forEach(item => {
        if (item.status !== 'learning' || item.weight !== 10) {
          progressToSave[item.id] = { status: item.status, weight: item.weight };
        }
      });
      localStorage.setItem('koreanLearningProgress', JSON.stringify(progressToSave));
      
      return newList;
    });
  };

  const resetProgress = () => {
    localStorage.removeItem('koreanLearningProgress');
    setVocabList(prev => prev.map(v => ({ ...v, status: 'learning', weight: 10 })));
  };

  const addCustomVocab = (newItems) => {
    setVocabList(prev => {
      const existingIds = new Set(prev.map(v => v.id));
      const itemsToAdd = newItems
        .filter(item => !existingIds.has(item.id))
        .map(item => ({
          ...item,
          category: item.category || '韓綜',
          status: 'learning',
          weight: 10,
        }));

      if (itemsToAdd.length === 0) return prev;

      const savedCustomStr = localStorage.getItem('koreanCustomVocab');
      const savedCustom = savedCustomStr ? JSON.parse(savedCustomStr) : [];
      const savedIds = new Set(savedCustom.map(v => v.id));
      const updatedCustom = [
        ...savedCustom,
        ...itemsToAdd.filter(item => !savedIds.has(item.id)),
      ];
      localStorage.setItem('koreanCustomVocab', JSON.stringify(updatedCustom));

      return [...prev, ...itemsToAdd];
    });
  };

  return (
    <Router>
      <div className="flex flex-col md:flex-row min-h-screen text-slate-800 dark:text-slate-200 transition-colors duration-500">
        <Navbar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(prev => !prev)}
        />
        <main
          className={`flex-1 w-full transition-all duration-300 ${
            isSidebarCollapsed ? 'md:ml-20' : 'md:ml-64'
          }`}
        >
          <Routes>
            <Route path="/" element={<Flashcards vocabList={vocabList} updateVocabStatus={updateVocabStatus} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />} />
            <Route path="/vocabulary" element={<Vocabulary vocabList={vocabList} resetProgress={resetProgress} />} />
            <Route path="/grammar" element={<Grammar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />} />
            <Route
              path="/variety"
              element={
                <Variety
                  vocabList={vocabList}
                  addCustomVocab={addCustomVocab}
                  isDarkMode={isDarkMode}
                  toggleTheme={toggleTheme}
                  isSidebarCollapsed={isSidebarCollapsed}
                  setIsSidebarCollapsed={setIsSidebarCollapsed}
                />
              }
            />
            <Route
              path="/mindmap"
              element={
                <MindMap
                  vocabList={vocabList}
                  addCustomVocab={addCustomVocab}
                  isDarkMode={isDarkMode}
                  toggleTheme={toggleTheme}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
