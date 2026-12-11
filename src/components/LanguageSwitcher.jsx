// src/components/LanguageSwitcher.jsx
// Переключатель языка KG · ENG · RU (сегментированная кнопка).
// Подсвеченный «бегунок» под активной кнопкой ездит за счёт CSS-переменной --active.
import { LANGUAGES } from '../i18n/languages';
import { useLanguage } from '../i18n/LanguageContext';

export default function LanguageSwitcher({ className = '', onChange }) {
  const { lang, setLang, t } = useLanguage();
  const activeIndex = LANGUAGES.findIndex((l) => l.code === lang);

  return (
    <div
      className={`lang-switch ${className}`}
      role="group"
      aria-label={t('header.language')}
      style={{ '--active': activeIndex, '--count': LANGUAGES.length }}
    >
      <span className="lang-switch__thumb" aria-hidden="true" />
      {LANGUAGES.map((language) => (
        <button
          key={language.code}
          type="button"
          lang={language.code}
          className={`lang-switch__btn ${language.code === lang ? 'is-active' : ''}`}
          aria-pressed={language.code === lang}
          title={language.name}
          onClick={() => {
            setLang(language.code);
            onChange?.(language.code);
          }}
        >
          <span aria-hidden="true">{language.label}</span>
          <span className="visually-hidden">{language.name}</span>
        </button>
      ))}
    </div>
  );
}
