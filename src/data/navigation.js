// src/data/navigation.js
// Пункты меню приёмной комиссии Инженерного колледжа.
// to — адрес для <Link>/<NavLink> из react-router-dom:
//   '/how-to-apply'  — отдельная страница (подсвечивается как активная через NavLink);
//   '/#programs'     — блок на главной: переходим на «/» и прокручиваем к id="programs".
// Тексты — объекты { ru, ky, en }: компонент берёт нужный язык через tr() из useLanguage().

export const collegeInfo = {
  name: { ru: 'Инженерный колледж', ky: 'Инженердик колледж', en: 'Engineering College' },
  subtitle: { ru: 'Приёмная комиссия', ky: 'Кабыл алуу комиссиясы', en: 'Admissions Office' },
};

export const navigation = [
  {
    id: 'how-to-apply',
    label: { ru: 'Как поступить', ky: 'Кантип тапшыруу', en: 'How to apply' },
    to: '/how-to-apply',
  },
  {
    id: 'programs',
    label: { ru: 'Специальности', ky: 'Адистиктер', en: 'Programs' },
    to: '/#programs',
  },
  {
    id: 'teachers',
    label: { ru: 'Преподаватели', ky: 'Окутуучулар', en: 'Teachers' },
    to: '/teachers',
  },
  { id: 'dates', label: { ru: 'Сроки', ky: 'Мөөнөттөр', en: 'Dates' }, to: '/#dates' },
  {
    id: 'documents',
    label: { ru: 'Документы', ky: 'Документтер', en: 'Documents' },
    to: '/how-to-apply#documents',
  },
  {
    id: 'tuition',
    label: { ru: 'Стоимость', ky: 'Баасы', en: 'Tuition' },
    to: '/how-to-apply#tuition',
  },
  // подвал есть на каждой странице
  { id: 'contacts', label: { ru: 'Контакты', ky: 'Байланыш', en: 'Contacts' }, to: '#contacts' },
];

export const applyButton = {
  label: { ru: 'Подать заявку', ky: 'Арыз берүү', en: 'Apply now' },
  to: '/apply',
};

// Ссылка ведёт на отдельную страницу (без якоря) — для неё используем NavLink
export const isPageLink = (to) => !to.includes('#');
