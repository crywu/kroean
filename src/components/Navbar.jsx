import { Link, useLocation } from 'react-router-dom';
import {
  FaLayerGroup,
  FaList,
  FaBookOpen,
  FaTv,
  FaProjectDiagram,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';

export default function Navbar({ isCollapsed, onToggleCollapse }) {
  const location = useLocation();

  const navItems = [
    { path: '/', label: '單詞卡片', icon: <FaLayerGroup /> },
    { path: '/vocabulary', label: '單字管理', icon: <FaList /> },
    { path: '/grammar', label: '文法學習', icon: <FaBookOpen /> },
    { path: '/variety', label: '韓綜學韓文', icon: <FaTv /> },
    { path: '/mindmap', label: '心智圖單字', icon: <FaProjectDiagram /> },
  ];

  return (
    <nav
      className={`fixed bottom-0 w-full md:bottom-auto md:top-0 ${
        isCollapsed ? 'md:w-20' : 'md:w-64'
      } md:h-screen classroom-sidebar rounded-none z-50`}
    >
      <div
        className={`flex md:flex-col justify-around md:justify-start items-center p-2 md:py-6 ${
          isCollapsed ? 'md:px-3' : 'md:px-5'
        } h-16 md:h-full gap-2 md:gap-4`}
      >
        {/* Desktop Header + Collapse Toggle */}
        <div
          className={`hidden md:flex items-center w-full mb-4 pb-4 border-b border-dashed border-[#c7b897] dark:border-[#2e463d] ${
            isCollapsed ? 'justify-center' : 'justify-between px-1'
          }`}
        >
          {!isCollapsed && (
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-[#f2e2b3] whitespace-nowrap">
                K-Lingo
              </h1>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                韓文黑板教室
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={onToggleCollapse}
            title={isCollapsed ? '展開側邊選單' : '收合側邊選單'}
            aria-label={isCollapsed ? '展開側邊選單' : '收合側邊選單'}
            className="w-9 h-9 rounded-xl bg-slate-100/90 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-400 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            {isCollapsed ? <FaChevronRight className="text-sm" /> : <FaChevronLeft className="text-sm" />}
          </button>
        </div>

        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              title={isCollapsed ? item.label : undefined}
              className={`flex flex-col md:flex-row items-center ${
                isCollapsed ? 'md:justify-center md:px-0' : 'md:justify-start md:px-4'
              } justify-center gap-1 md:gap-3 w-full p-2 md:py-3.5 rounded-xl transition-all ${
                isActive
                  ? 'bg-indigo-600/15 dark:bg-[#243a32] text-indigo-700 dark:text-[#f0d78e] border border-indigo-600/25 dark:border-[#3e5c50]'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-[#f2e2b3] hover:bg-slate-200/60 dark:hover:bg-slate-800/70 border border-transparent'
              }`}
            >
              <span className="text-xl md:text-2xl shrink-0">{item.icon}</span>
              <span
                className={`text-xs md:text-base font-medium whitespace-nowrap ${
                  isCollapsed ? 'md:hidden' : ''
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
