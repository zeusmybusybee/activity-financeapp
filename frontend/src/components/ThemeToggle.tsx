import { useTheme } from '../state/theme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle"
      aria-pressed={theme === 'light'}
    >
      {theme === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  );
}