// src/components/Header.jsx
// Шапка сайта: логотип, навигация, переключатели языка и темы, кнопка «Подать заявку».
//
// Раскладка по ширине экрана:
//   < 768px     логотип · тема · бургер; язык и кнопка заявки — внутри выпадающего меню
//   768–1279px  логотип · язык · тема · кнопка заявки · бургер; ссылки — в меню
//   ≥ 1280px    всё в одну строку, бургера нет
import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { GraduationCap, Menu, X, ArrowRight } from 'lucide-react';
import { collegeInfo, navigation, applyButton, isPageLink } from '../data/navigation';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import './Header.css';

export default function Header() {
  const { t, tr } = useLanguage();
  const { pathname } = useLocation();

  // false — меню закрыто, true — открыто
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // Меню закрывается при переходе на другую страницу (в т.ч. кнопками «назад/вперёд»).
  // Сравниваем адрес прямо во время рендера — рекомендованный React способ без useEffect.
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setIsOpen(false);
  }

  // Закрытие меню по Escape и при развороте экрана до десктопной ширины
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1280px)');
    const onResize = () => desktop.matches && setIsOpen(false);

    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [isOpen]);

  return (
    <header className="header">
      {/* Для клавиатуры: первым Tab можно сразу перейти к содержимому */}
      <a href="#top" className="header__skip">
        {t('header.skip')}
      </a>

      <div className="header__inner">
        <Link to="/" className="header__logo" onClick={closeMenu}>
          <span className="header__logo-icon">
            <GraduationCap size={24} aria-hidden="true" />
          </span>
          <span className="header__logo-text">
            <span className="header__logo-name">{tr(collegeInfo.name)}</span>
            <span className="header__logo-sub">{tr(collegeInfo.subtitle)}</span>
          </span>
        </Link>

        <nav
          id="main-nav"
          className={`header__nav ${isOpen ? 'header__nav--open' : ''}`}
          aria-label={t('header.nav')}
        >
          <ul className="header__list">
            {navigation.map((item) => (
              <li key={item.id}>
                {isPageLink(item.to) ? (
                  // NavLink сам подсвечивает пункт, если мы на этой странице
                  <NavLink
                    to={item.to}
                    end
                    className={({ isActive }) =>
                      `header__link ${isActive ? 'header__link--active' : ''}`
                    }
                    onClick={closeMenu}
                  >
                    {tr(item.label)}
                  </NavLink>
                ) : (
                  // Якорь на блок страницы — активным не подсвечиваем
                  <Link to={item.to} className="header__link" onClick={closeMenu}>
                    {tr(item.label)}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Только на телефоне: в шапке для них нет места */}
          <div className="header__menu-extra">
            <LanguageSwitcher className="lang-switch--wide" />
            <Link to={applyButton.to} className="header__cta" onClick={closeMenu}>
              {tr(applyButton.label)}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </nav>

        <div className="header__actions">
          <LanguageSwitcher className="header__lang" />
          <ThemeToggle />
          <Link to={applyButton.to} className="header__cta header__cta--bar">
            {tr(applyButton.label)}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="header__burger"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-controls="main-nav"
            aria-label={isOpen ? t('header.closeMenu') : t('header.openMenu')}
          >
            {isOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
