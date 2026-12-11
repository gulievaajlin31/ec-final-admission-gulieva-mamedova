// src/i18n/LanguageProvider.jsx
// Хранит выбранный язык (useState), сохраняет его в localStorage и
// обновляет <html lang> и заголовок вкладки (useEffect).
import { Fragment, useEffect, useMemo, useState } from 'react';
import { LanguageContext } from './LanguageContext';
import { DEFAULT_LANG, LANG_STORAGE_KEY, getLanguage, isSupportedLang } from './languages';
import { ui } from './ui';

// Язык при первом открытии: сохранённый → язык браузера → русский
function getInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (isSupportedLang(saved)) return saved;
  } catch {
    // localStorage может быть недоступен (приватный режим) — не страшно
  }
  const browser = (navigator.language || '').slice(0, 2).toLowerCase();
  return isSupportedLang(browser) ? browser : DEFAULT_LANG;
}

// 'Собрано {done} из {total}' + { done: <strong>3</strong>, total: 6 }
// → строка, если все значения простые, иначе массив с React-элементами.
function interpolate(template, vars) {
  if (!vars) return template;
  const parts = template.split(/\{(\w+)\}/g); // нечётные элементы — имена переменных
  const hasElements = parts.some((_, i) => i % 2 === 1 && typeof vars[parts[i]] === 'object');

  if (!hasElements) {
    return parts.map((part, i) => (i % 2 === 1 ? (vars[part] ?? `{${part}}`) : part)).join('');
  }
  return parts.map((part, i) => <Fragment key={i}>{i % 2 === 1 ? vars[part] : part}</Fragment>);
}

const KY_MONTHS = [
  'январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
  'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь',
];

// Значение вида { ru, ky, en } из файлов данных
const isLocalized = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value) && 'ru' in value;

export default function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  // Сохраняем выбор и подсказываем браузеру/скринридеру язык страницы
  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ничего: язык просто не запомнится
    }
    document.documentElement.lang = lang;
    document.title = ui[lang]['meta.title'];
  }, [lang]);

  const value = useMemo(() => {
    const { locale } = getLanguage(lang);
    const dict = ui[lang];
    const pluralRules = new Intl.PluralRules(locale);

    const t = (key, vars) => {
      const template = dict[key] ?? ui[DEFAULT_LANG][key] ?? key;
      return interpolate(template, vars);
    };

    const tr = (value) => (isLocalized(value) ? (value[lang] ?? value[DEFAULT_LANG]) : value);

    // Форма слова по числу: для ru — one/few/many, для en — one/other, для ky — одна форма
    const tp = (key, n) => {
      const forms = dict[key] ?? ui[DEFAULT_LANG][key];
      return forms[pluralRules.select(n)] ?? forms.other;
    };

    // '2027-08-15' → «15 августа 2027 г.» / «15-август, 2027-ж.» / «15 August 2027»
    const formatDate = (iso) => {
      const date = new Date(`${iso}T00:00:00`);
      // Не во всех браузерах Intl знает кыргызский (иначе вышло бы «August 15, 2027»),
      // поэтому для ky собираем дату сами — так же, как её пишет стандарт CLDR.
      if (lang === 'ky') {
        return `${date.getDate()}-${KY_MONTHS[date.getMonth()]}, ${date.getFullYear()}-ж.`;
      }
      return date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    };

    return { lang, setLang, locale, t, tr, tp, formatDate };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
