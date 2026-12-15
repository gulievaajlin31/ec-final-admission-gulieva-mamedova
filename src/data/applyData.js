// src/data/applyData.js
// Данные для многошаговой формы заявки (страница /apply).
// Подписи полей и ошибки — в src/i18n/ui.js (ключи apply.*),
// здесь только варианты ответов и настройки.

// Ключ, под которым черновик заявки хранится в localStorage
export const APPLY_DRAFT_KEY = 'ec-apply-draft';

// Пустая заявка: с неё начинается форма и к ней возвращается после «Новой заявки»
export const emptyApplication = {
  firstName: '',
  lastName: '',
  phone: '',
  email: '',
  base: '',
  school: '',
  program: '',
  source: '',
  comment: '',
  consent: false,
};

// Шаги формы: какие поля проверяются перед переходом дальше
export const applySteps = [
  { id: 'contacts', fields: ['firstName', 'lastName', 'phone', 'email'] },
  { id: 'study', fields: ['base', 'school', 'program'] },
  { id: 'review', fields: ['consent'] },
];

// После какого класса поступает абитуриент
export const educationBases = [
  { id: '9', label: { ru: 'После 9 класса', ky: '9-класстан кийин', en: 'After grade 9' } },
  { id: '11', label: { ru: 'После 11 класса', ky: '11-класстан кийин', en: 'After grade 11' } },
];

// «Откуда вы узнали о колледже» — необязательный вопрос
export const leadSources = [
  { id: 'instagram', label: 'Instagram' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'friends', label: { ru: 'От друзей или знакомых', ky: 'Досторумдан же тааныштарымдан', en: 'From friends' } },
  { id: 'school', label: { ru: 'В школе', ky: 'Мектепте', en: 'At school' } },
  { id: 'search', label: { ru: 'Поиск в интернете', ky: 'Интернеттен издеп', en: 'Web search' } },
  { id: 'other', label: { ru: 'Другое', ky: 'Башка', en: 'Other' } },
];

export const COMMENT_MAX = 500;
