// src/pages/NotFound.jsx
// Страница 404: показывается для любого адреса, которого нет в <Routes> (path="*").
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Footprints } from 'lucide-react';
import WalkerScene from '../components/WalkingStudent';
import { useLanguage } from '../i18n/LanguageContext';
import './NotFound.css';

export default function NotFound() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  return (
    <main className="nf" id="top">
      <div className="nf__inner">
        <p className="nf__code" aria-hidden="true">
          4<span>0</span>4
        </p>

        <WalkerScene variant="lost" className="nf__scene" />

        <h1 className="nf__title">{t('nf.title')}</h1>
        <p className="nf__text">
          {t('nf.text', { path: <code className="nf__path">{pathname}</code> })}
        </p>

        <div className="nf__actions">
          <Link to="/" className="nf__btn nf__btn--primary">
            <ArrowLeft size={20} aria-hidden="true" />
            {t('nf.home')}
          </Link>
          <Link to="/how-to-apply" className="nf__btn nf__btn--ghost">
            <Footprints size={18} aria-hidden="true" />
            {t('nf.howTo')}
          </Link>
        </div>
      </div>
    </main>
  );
}
