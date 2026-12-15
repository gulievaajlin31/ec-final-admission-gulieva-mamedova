// src/data/teachersData.js
// Преподаватели и руководство колледжа для страницы /teachers.
//
// Как заменить заглушку на настоящего преподавателя:
//   1. Положите фото в public/teachers/ (например, public/teachers/aidana.jpg,
//      лучше квадратное, от 600×600) и укажите photo: 'teachers/aidana.jpg'.
//      Без фото на карточке показываются инициалы.
//   2. Впишите имя, роль, опыт, рассказ и цитату на трёх языках.
//   3. Уберите placeholder: true.
// Цитаты и биографии пишите только со слов самих преподавателей.
import { programDetails } from './programDetails';

// Три предмета направления из учебного плана (по одному из семестров 1–3)
function subjectsOf(programId) {
  return programDetails[programId].semesters.slice(0, 3).map((semester) => semester.items[0]);
}

// Заглушка преподавателя направления — одинаковые тексты, разное направление
function placeholderTeacher(programId, title) {
  return {
    id: `teacher-${programId}`,
    placeholder: true, // TODO: заменить на реальные данные
    name: { ru: 'Имя Фамилия', ky: 'Аты Фамилиясы', en: 'Full Name' },
    role: {
      ru: `Преподаватель · ${title}`,
      ky: `Окутуучу · ${title}`,
      en: `Lecturer · ${title}`,
    },
    programId,
    photo: null,
    experience: null,
    subjects: subjectsOf(programId),
    bio: {
      ru: 'Здесь будет рассказ о преподавателе: опыт в индустрии, где работал и чему учит студентов.',
      ky: 'Бул жерде окутуучу жөнүндө маалымат болот: тармактагы тажрыйбасы, кайда иштегени жана студенттерге эмнени үйрөтөрү.',
      en: 'A short story about the lecturer will go here: industry experience, past work and what they teach.',
    },
    quote: {
      ru: 'Здесь будет цитата преподавателя.',
      ky: 'Бул жерде окутуучунун цитатасы болот.',
      en: 'A quote from the lecturer will go here.',
    },
  };
}

export const teachers = [
  // Источник: college.edu.kg (главная — «Слово руководителя», страница «О колледже»)
  {
    id: 'shaidullaev',
    name: { ru: 'Нурлан Шайдуллаев', ky: 'Нурлан Шайдуллаев', en: 'Nurlan Shaidullaev' },
    role: {
      ru: 'Генеральный директор',
      ky: 'Башкы директор',
      en: 'Chief Executive Officer',
    },
    programId: null,
    photo: null,
    experience: null,
    subjects: [],
    bio: {
      ru: 'Руководит Инженерным колледжем E|C. Колледж открылся в Бишкеке в 2026 году и входит в Light Academy, которая с 2018 года управляет пятью международными школами в регионах Кыргызстана.',
      ky: 'E|C Инженердик колледжин жетектейт. Колледж Бишкекте 2026-жылы ачылган жана 2018-жылдан бери Кыргызстандын аймактарында беш эл аралык мектепти башкарган Light Academy курамына кирет.',
      en: 'Leads E|C Engineering College. The college opened in Bishkek in 2026 and is part of Light Academy, which has run five international schools in the regions of Kyrgyzstan since 2018.',
    },
    quote: {
      ru: 'Знание без применения остаётся незавершённым. Миссия E|C — вести студентов от понимания к реализации.',
      ky: 'Колдонулбаган билим аягына чыкпай калат. E|C миссиясы — студенттерди түшүнүүдөн ишке ашырууга алып баруу.',
      en: 'Knowledge without application remains unfinished. The mission of E|C is to lead students from understanding to implementation.',
    },
  },
  placeholderTeacher('software-engineering', 'Software Engineering'),
  placeholderTeacher('cybersecurity', 'Cybersecurity'),
  placeholderTeacher('it-management', 'IT Management'),
  placeholderTeacher('design', 'Design'),
  placeholderTeacher('marketing', 'Marketing'),
];
