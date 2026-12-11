// src/i18n/languages.js
// Языки сайта. Порядок в массиве = порядок кнопок в переключателе (KG · ENG · RU).
// code   — код языка для <html lang> (ISO 639-1: ky — кыргызский)
// label  — короткая подпись на кнопке
// name   — полное название (для подсказки и скринридеров)
// locale — локаль для форматирования дат и чисел (Intl)

export const LANGUAGES = [
  { code: 'ky', label: 'KG', name: 'Кыргызча', locale: 'ky-KG' },
  { code: 'en', label: 'ENG', name: 'English', locale: 'en-GB' },
  { code: 'ru', label: 'RU', name: 'Русский', locale: 'ru-RU' },
];

export const DEFAULT_LANG = 'ru';
export const LANG_STORAGE_KEY = 'ec-lang';

export const isSupportedLang = (code) => LANGUAGES.some((l) => l.code === code);

export const getLanguage = (code) =>
  LANGUAGES.find((l) => l.code === code) ?? LANGUAGES.find((l) => l.code === DEFAULT_LANG);
