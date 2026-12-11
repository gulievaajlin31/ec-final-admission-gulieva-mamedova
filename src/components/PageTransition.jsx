// src/components/PageTransition.jsx
// Анимация при переходе между страницами:
// 1) на ~1 секунду появляется занавес, по которому абитуриент шагает к колледжу;
// 2) занавес уезжает вверх, а новая страница плавно всплывает снизу.
// При первой загрузке сайта занавес не показывается — только при переходах.
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import WalkerScene from './WalkingStudent';
import './PageTransition.css';

// Подписи на занавесе для разных страниц
const captions = {
  '/': 'Возвращаемся на главную…',
  '/how-to-apply': 'Шаг за шагом — к поступлению…',
};

function WalkerCurtain({ pathname }) {
  return (
    <div className="curtain" aria-hidden="true">
      <div className="curtain__content">
        <WalkerScene variant="transition" className="curtain__scene" />
        <p className="curtain__caption">{captions[pathname] ?? 'Ищем дорогу…'}</p>
      </div>
    </div>
  );
}

export default function PageTransition({ children }) {
  const { pathname } = useLocation();

  // Запоминаем прошлый адрес прямо во время рендера (рекомендованный React способ
  // вместо useEffect): если путь сменился — увеличиваем счётчик переходов.
  const [prevPath, setPrevPath] = useState(pathname);
  const [transitionId, setTransitionId] = useState(0);

  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setTransitionId((id) => id + 1);
  }

  return (
    <>
      {/* key заставляет React заново смонтировать блок → CSS-анимация проигрывается снова */}
      <div key={pathname} className={`page ${transitionId > 0 ? 'page--after-curtain' : ''}`}>
        {children}
      </div>

      {transitionId > 0 && <WalkerCurtain key={transitionId} pathname={pathname} />}
    </>
  );
}
