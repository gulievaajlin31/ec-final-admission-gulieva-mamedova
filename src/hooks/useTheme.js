// src/hooks/useTheme.js
// Светлая / тёмная тема.
// useState хранит текущую тему, useEffect:
//   1) ставит атрибут <html data-theme="dark|light"> — от него зависят CSS-переменные;
//   2) сохраняет выбор в localStorage, чтобы он не сбрасывался после перезагрузки;
//   3) перекрашивает адресную строку на телефоне (<meta name="theme-color">).
// Тот же ключ читает маленький скрипт в index.html — он ставит тему ещё до загрузки
// React, поэтому при перезагрузке нет «вспышки» светлой темы.
import { useEffect, useState } from 'react';

export const THEME_STORAGE_KEY = 'ec-theme';

const THEME_COLORS = { light: '#ffffff', dark: '#0b1220' };

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // localStorage недоступен — берём системную тему
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme; // системные скроллбары и поля ввода тоже в нужной теме

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ничего: тема просто не запомнится
    }

    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  const toggleTheme = () => {
    // На время переключения включаем плавный переход цветов (класс из index.css)
    const root = document.documentElement;
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('theme-transition');
      window.setTimeout(() => root.classList.remove('theme-transition'), 400);
    }
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return { theme, toggleTheme };
}
