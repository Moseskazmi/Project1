import { useTheme } from '../../context/ThemeContext.jsx';
import Icon from './Icon.jsx';

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className={`relative flex h-10 w-10 items-center justify-center rounded-full bg-white/80 dark:bg-slate-800/80 ring-1 ring-slate-200 dark:ring-slate-700 text-slate-700 dark:text-amber-300 transition-colors hover:ring-primary-400 dark:hover:ring-amber-400 ${className}`}
    >
      {theme === 'light' ? <Icon.moon className="w-5 h-5" /> : <Icon.sun className="w-5 h-5" />}
    </button>
  );
}
