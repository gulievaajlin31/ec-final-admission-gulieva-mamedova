// src/data/navigation.js
// Пункты меню приёмной комиссии Инженерного колледжа

export const collegeInfo = {
  name: 'Инженерный колледж',
  subtitle: 'Приёмная комиссия',
};

export const navigation = [
  { id: 'programs', label: 'Специальности', href: '#programs' },
  { id: 'rules', label: 'Правила приёма', href: '#rules' },
  { id: 'documents', label: 'Документы', href: '#documents' },
  { id: 'dates', label: 'Сроки', href: '#dates' },
  { id: 'tuition', label: 'Стоимость', href: '#tuition' },
  { id: 'contacts', label: 'Контакты', href: '#contacts' },
];

export const applyButton = {
  label: 'Подать заявку',
  href: '#apply',
};