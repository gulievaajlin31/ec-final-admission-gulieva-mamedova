// src/components/ScrollManager.jsx
// BrowserRouter не прокручивает страницу сам. Этот компонент:
// - при переходе на новую страницу поднимает её наверх;
// - если в адресе есть якорь (/#apply), прокручивает к элементу с этим id.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return undefined;
    }

    // Ждём, пока новая страница отрисуется, и только потом ищем элемент.
    // HEADER_OFFSET — чтобы блок не прятался под липкой шапкой.
    const HEADER_OFFSET = 88;
    const timer = setTimeout(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
