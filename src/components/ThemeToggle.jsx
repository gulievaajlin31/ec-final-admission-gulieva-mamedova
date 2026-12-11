// src/components/ThemeToggle.jsx
// Кнопка «солнце / луна». Иконки лежат друг на друге и плавно меняются местами.
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../i18n/LanguageContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === 'dark';
  const label = isDark ? t('header.toLight') : t('header.toDark');

  return (
    <button
      type="button"
      className={`theme-toggle ${isDark ? 'theme-toggle--dark' : ''}`}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <Sun size={20} aria-hidden="true" className="theme-toggle__icon theme-toggle__icon--sun" />
      <Moon size={20} aria-hidden="true" className="theme-toggle__icon theme-toggle__icon--moon" />
    </button>
  );
}
