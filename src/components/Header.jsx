// src/components/Header.jsx
import { useState, useEffect } from 'react';
import { GraduationCap, Menu, X, ArrowRight } from 'lucide-react';
import { collegeInfo, navigation, applyButton } from '../data/navigation';
import './Header.css';

export default function Header() {
  // false — меню закрыто, true — открыто
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  // Закрытие меню по клавише Escape
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <header className="header">
      <div className="header__inner">
        <a href="#top" className="header__logo" onClick={closeMenu}>
          <span className="header__logo-icon">
            <GraduationCap size={24} aria-hidden="true" />
          </span>
          <span className="header__logo-text">
            <span className="header__logo-name">{collegeInfo.name}</span>
            <span className="header__logo-sub">{collegeInfo.subtitle}</span>
          </span>
        </a>

        <nav
          id="main-nav"
          className={`header__nav ${isOpen ? 'header__nav--open' : ''}`}
          aria-label="Основная навигация"
        >
          <ul className="header__list">
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={item.href} className="header__link" onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={applyButton.href}
            className="header__cta header__cta--in-menu"
            onClick={closeMenu}
          >
            {applyButton.label}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </nav>

        <a href={applyButton.href} className="header__cta header__cta--desktop">
          {applyButton.label}
          <ArrowRight size={18} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="header__burger"
          onClick={toggleMenu}
          aria-expanded={isOpen}
          aria-controls="main-nav"
          aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
}