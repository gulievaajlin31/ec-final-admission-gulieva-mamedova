// src/i18n/LanguageContext.js
// Контекст языка и хук useLanguage(). Сам провайдер — в LanguageProvider.jsx.
import { createContext, useContext } from 'react';

export const LanguageContext = createContext(null);

// const { lang, setLang, t, tr, tp, formatDate } = useLanguage();
//   t('home.statusTitle')            — строка интерфейса из словаря ui.js
//   t('home.call', { phone: '…' })   — с подстановкой {phone}
//   tr({ ru: '…', ky: '…', en: '…' }) — текст из файлов данных на текущем языке
//   tp('unit.days', 5)               — слово в нужной форме: «5 дней» / «5 күн» / «5 days»
//   formatDate('2027-08-15')         — дата словами в локали языка
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage() нужно вызывать внутри <LanguageProvider>');
  return ctx;
}
