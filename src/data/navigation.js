// src/data/navigation.js
// Пункты меню приёмной комиссии Инженерного колледжа.
// to — адрес для <Link>/<NavLink> из react-router-dom:
//   '/how-to-apply'  — отдельная страница (подсвечивается как активная через NavLink);
//   '/#programs'     — блок на главной: переходим на «/» и прокручиваем к id="programs".

export const collegeInfo = {
  name: 'Инженерный колледж',
  subtitle: 'Приёмная комиссия',
};

export const navigation = [
  { id: 'how-to-apply', label: 'Как поступить', to: '/how-to-apply' },
  { id: 'programs', label: 'Специальности', to: '/#programs' },
  { id: 'dates', label: 'Сроки', to: '/#dates' },
  { id: 'documents', label: 'Документы', to: '/how-to-apply#documents' },
  { id: 'tuition', label: 'Стоимость', to: '/how-to-apply#tuition' },
  { id: 'contacts', label: 'Контакты', to: '#contacts' }, // подвал есть на каждой странице
];

export const applyButton = {
  label: 'Подать заявку',
  to: '/#apply',
};

// Ссылка ведёт на отдельную страницу (без якоря) — для неё используем NavLink
export const isPageLink = (to) => !to.includes('#');
