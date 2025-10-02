import { useTheme } from '@hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="px-3 py-2 rounded-md border border-github-light-border dark:border-github-dark-border hover:border-github-light-accent dark:hover:border-github-dark-accent text-sm font-medium transition-colors bg-github-light-surface dark:bg-github-dark-surface text-github-light-text dark:text-github-dark-text"
    >
      {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
    </button>
  );
}


