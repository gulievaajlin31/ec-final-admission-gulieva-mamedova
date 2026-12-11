// src/pages/NotFound.jsx
// Страница 404: показывается для любого адреса, которого нет в <Routes> (path="*").
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Footprints } from 'lucide-react';
import WalkerScene from '../components/WalkingStudent';
import './NotFound.css';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <main className="nf" id="top">
      <div className="nf__inner">
        <p className="nf__code" aria-hidden="true">
          4<span>0</span>4
        </p>

        <WalkerScene variant="lost" className="nf__scene" />

        <h1 className="nf__title">Кажется, вы свернули не туда</h1>
        <p className="nf__text">
          Страницы <code className="nf__path">{pathname}</code> нет. Зато путь к поступлению
          по-прежнему открыт.
        </p>

        <div className="nf__actions">
          <Link to="/" className="nf__btn nf__btn--primary">
            <ArrowLeft size={20} aria-hidden="true" />
            Вернуться на главную
          </Link>
          <Link to="/how-to-apply" className="nf__btn nf__btn--ghost">
            <Footprints size={18} aria-hidden="true" />
            Как поступить
          </Link>
        </div>
      </div>
    </main>
  );
}
