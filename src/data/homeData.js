// src/data/homeData.js
// Данные главной страницы приёмной комиссии E | C.
// Компоненты только отображают эти данные — чтобы поменять текст или дату,
// достаточно отредактировать этот файл.
//
// Тексты — объекты { ru, ky, en } (русский, кыргызский, английский).
// Даты, числа, иконки и ссылки общие для всех языков.
// Иконки хранятся строкой (iconName) — сами компоненты lucide-react
// подключаются в Home.jsx. Так файл данных остаётся «чистым» JS без JSX.

const DURATION = { ru: '2 г. 10 мес.', ky: '2 ж. 10 ай', en: '2 yrs 10 mos' }; // TODO: заменить на реальные данные
const BASE = { ru: 'на базе 9 / 11 классов', ky: '9 / 11-класстын базасында', en: 'after grade 9 / 11' }; // TODO: заменить на реальные данные

// ---------- Статус приёма ----------
// status: 'open' | 'soon' | 'closed' — от него зависит цвет бейджа на главной
export const admissionStatus = {
  status: 'open', // TODO: заменить на реальные данные
  label: {
    ru: 'Приём документов открыт',
    ky: 'Документтерди кабыл алуу ачык',
    en: 'Admissions are open',
  }, // TODO: заменить на реальные данные
  year: '2027/2028', // TODO: заменить на реальные данные
  deadline: '2027-08-15', // TODO: заменить на реальные данные (последний день подачи)
  seatsLeft: 120, // TODO: заменить на реальные данные (свободных мест)
  description: {
    ru:
      'Подайте заявку онлайн за 10 минут — без очередей и лишних справок. ' +
      'Менеджер приёмной комиссии свяжется с вами в течение одного рабочего дня.',
    ky:
      'Арызды онлайн 10 мүнөттө бериңиз — кезексиз жана ашыкча маалымкатсыз. ' +
      'Кабыл алуу комиссиясынын менеджери бир иш күнүнүн ичинде сиз менен байланышат.',
    en:
      'Apply online in 10 minutes — no queues and no unnecessary paperwork. ' +
      'An admissions manager will contact you within one business day.',
  }, // TODO: заменить на реальные данные
};

// ---------- Главный экран ----------
export const hero = {
  title: {
    ru: 'Получи профессию в IT и креативе',
    ky: 'IT жана креатив тармагында кесипке ээ бол',
    en: 'Build a career in IT and the creative industries',
  },
  highlight: {
    ru: 'с практикой с первого курса',
    ky: 'биринчи курстан баштап практика менен',
    en: 'with hands-on practice from year one',
  },
  subtitle: {
    ru: 'Колледж E | C — это 70% практики, реальные проекты и гранты до 100% на обучение.',
    ky: 'E | C колледжи — бул 70% практика, чыныгы долбоорлор жана окууга 100% чейин грант.',
    en: 'E | C College means 70% practice, real projects and tuition grants of up to 100%.',
  }, // TODO: заменить на реальные данные
  primaryCta: { label: { ru: 'Подать заявку', ky: 'Арыз берүү', en: 'Apply now' }, href: '#apply' },
  secondaryCta: {
    label: { ru: 'Выбрать направление', ky: 'Багытты тандоо', en: 'Choose a program' },
    href: '#programs',
  },
};

// ---------- Цифры в главном экране ----------
export const stats = [
  {
    id: 'practice',
    value: '70%',
    label: { ru: 'практики в обучении', ky: 'окуудагы практика', en: 'hands-on practice' },
  },
  {
    id: 'grants',
    value: { ru: 'до 100%', ky: '100% чейин', en: 'up to 100%' },
    label: { ru: 'грант на обучение', ky: 'окууга грант', en: 'tuition grant' },
  },
  {
    id: 'programs',
    value: '5',
    label: { ru: 'современных направлений', ky: 'заманбап багыт', en: 'modern programs' },
  },
  {
    id: 'employment',
    value: '85%',
    label: {
      ru: 'выпускников работают по профессии',
      ky: 'бүтүрүүчүлөр адистиги боюнча иштешет',
      en: 'of graduates work in their field',
    },
  }, // TODO: заменить на реальные данные
];

// ---------- Ключевые даты приёмной кампании ----------
// date — дата начала этапа (ГГГГ-ММ-ДД), endDate — дата окончания (если этап длится).
// Статус «прошёл / идёт сейчас / скоро» на странице считается автоматически.
export const keyDates = [
  {
    id: 'early',
    title: { ru: 'Ранняя подача заявок', ky: 'Арыздарды эрте берүү', en: 'Early applications' },
    date: '2026-11-01', // TODO: заменить на реальные данные
    endDate: '2027-02-28', // TODO: заменить на реальные данные
    note: {
      ru: 'Дополнительная скидка 10% для тех, кто подаёт заявку заранее',
      ky: 'Арызды эрте бергендерге кошумча 10% арзандатуу',
      en: 'An extra 10% discount for those who apply early',
    }, // TODO: заменить на реальные данные
  },
  {
    id: 'main',
    title: {
      ru: 'Основной приём документов',
      ky: 'Документтерди негизги кабыл алуу',
      en: 'Main admission period',
    },
    date: '2027-03-01', // TODO: заменить на реальные данные
    endDate: '2027-08-15', // TODO: заменить на реальные данные
    note: {
      ru: 'Онлайн-заявка или лично в приёмной комиссии',
      ky: 'Онлайн арыз же кабыл алуу комиссиясына жеке келүү',
      en: 'Apply online or in person at the admissions office',
    },
  },
  {
    id: 'grants',
    title: {
      ru: 'Конкурс на гранты и скидки',
      ky: 'Гранттар жана арзандатуулар үчүн конкурс',
      en: 'Grant and discount competition',
    },
    date: '2027-06-01', // TODO: заменить на реальные данные
    endDate: '2027-06-30', // TODO: заменить на реальные данные
    note: {
      ru: 'Собеседование и портфолио — повышают шанс на грант',
      ky: 'Маек жана портфолио грант алуу мүмкүнчүлүгүн жогорулатат',
      en: 'An interview and a portfolio raise your chances of a grant',
    },
  },
  {
    id: 'enrollment',
    title: { ru: 'Зачисление', ky: 'Окууга кабыл алуу', en: 'Enrollment' },
    date: '2027-08-25', // TODO: заменить на реальные данные
    note: {
      ru: 'Списки зачисленных публикуются на сайте',
      ky: 'Кабыл алынгандардын тизмеси сайтта жарыяланат',
      en: 'Lists of admitted students are published on the website',
    },
  },
  {
    id: 'start',
    title: { ru: 'Начало учёбы', ky: 'Окуунун башталышы', en: 'Start of studies' },
    date: '2027-09-01', // TODO: заменить на реальные данные
    note: {
      ru: 'День знакомства с колледжем и наставниками',
      ky: 'Колледж жана насаатчылар менен таанышуу күнү',
      en: 'A day to meet the college and your mentors',
    },
  },
];

// ---------- Направления ----------
// Названия направлений — на английском для всех языков (так их называет колледж).
export const programs = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    iconName: 'ShieldCheck',
    description: {
      ru: 'Защита сетей и данных, этичный хакинг, расследование инцидентов.',
      ky: 'Тармактарды жана маалыматтарды коргоо, этикалык хакинг, инциденттерди иликтөө.',
      en: 'Network and data protection, ethical hacking, incident investigation.',
    },
    duration: DURATION,
    base: BASE,
    tags: [{ ru: 'Сети', ky: 'Тармактар', en: 'Networks' }, 'Linux', 'Pentest'],
    popular: true, // TODO: заменить на реальные данные
    href: '#program-cybersecurity', // TODO: заменить на маршрут страницы направления
  },
  {
    id: 'software-engineering',
    title: 'Software Engineering',
    iconName: 'Code',
    description: {
      ru: 'Веб- и мобильная разработка, базы данных, командная работа по Agile.',
      ky: 'Веб жана мобилдик иштеп чыгуу, маалымат базалары, Agile боюнча командалык иш.',
      en: 'Web and mobile development, databases, Agile teamwork.',
    },
    duration: DURATION,
    base: BASE,
    tags: ['JavaScript', 'React', 'Python'],
    popular: true, // TODO: заменить на реальные данные
    href: '#program-software-engineering', // TODO: заменить на маршрут страницы направления
  },
  {
    id: 'it-management',
    title: 'IT Management',
    iconName: 'Briefcase',
    description: {
      ru: 'Управление IT-проектами и командами, аналитика, основы бизнеса.',
      ky: 'IT долбоорлорду жана командаларды башкаруу, аналитика, бизнес негиздери.',
      en: 'Managing IT projects and teams, analytics, business fundamentals.',
    },
    duration: DURATION,
    base: BASE,
    tags: ['Scrum', { ru: 'Аналитика', ky: 'Аналитика', en: 'Analytics' }, 'Product'],
    popular: false,
    href: '#program-it-management', // TODO: заменить на маршрут страницы направления
  },
  {
    id: 'design',
    title: 'Design',
    iconName: 'Palette',
    description: {
      ru: 'UX/UI-дизайн, графический дизайн и брендинг, работа в Figma.',
      ky: 'UX/UI дизайн, графикалык дизайн жана брендинг, Figma менен иштөө.',
      en: 'UX/UI design, graphic design and branding, working in Figma.',
    },
    duration: DURATION,
    base: BASE,
    tags: ['Figma', 'UX/UI', { ru: 'Брендинг', ky: 'Брендинг', en: 'Branding' }],
    popular: false,
    href: '#program-design', // TODO: заменить на маршрут страницы направления
  },
  {
    id: 'marketing',
    title: 'Marketing',
    iconName: 'Megaphone',
    description: {
      ru: 'Digital-маркетинг, SMM, таргетированная реклама и контент.',
      ky: 'Санариптик маркетинг, SMM, таргеттелген жарнама жана контент.',
      en: 'Digital marketing, SMM, targeted advertising and content.',
    },
    duration: DURATION,
    base: BASE,
    tags: [
      'SMM',
      { ru: 'Таргет', ky: 'Таргет', en: 'Targeting' },
      { ru: 'Контент', ky: 'Контент', en: 'Content' },
    ],
    popular: false,
    href: '#program-marketing', // TODO: заменить на маршрут страницы направления
  },
];

// ---------- Преимущества поступления ----------
export const benefits = [
  {
    id: 'practice',
    iconName: 'Wrench',
    title: { ru: '70% практики, 30% теории', ky: '70% практика, 30% теория', en: '70% practice, 30% theory' },
    text: {
      ru: 'Учимся на реальных задачах: лабораторные, проекты для компаний, хакатоны.',
      ky: 'Чыныгы тапшырмалар менен окуйбуз: лабораториялык иштер, компаниялар үчүн долбоорлор, хакатондор.',
      en: 'We learn on real tasks: labs, projects for companies, hackathons.',
    },
  },
  {
    id: 'grants',
    iconName: 'BadgePercent',
    title: {
      ru: 'Гранты и скидки от 20% до 100%',
      ky: '20%дан 100%га чейин гранттар жана арзандатуулар',
      en: 'Grants and discounts from 20% to 100%',
    },
    text: {
      ru: 'За оценки, олимпиады, портфолио и результаты собеседования.',
      ky: 'Баалар, олимпиадалар, портфолио жана маектин жыйынтыгы үчүн.',
      en: 'For grades, olympiads, a portfolio and interview results.',
    }, // TODO: заменить на реальные данные (условия)
  },
  {
    id: 'mentors',
    iconName: 'Users',
    title: { ru: 'Преподаватели-практики', ky: 'Практик окутуучулар', en: 'Teachers from the industry' },
    text: {
      ru: 'Занятия ведут специалисты, которые работают в индустрии.',
      ky: 'Сабактарды тармакта иштеген адистер өтөт.',
      en: 'Classes are taught by specialists who work in the industry.',
    }, // TODO: заменить на реальные данные
  },
  {
    id: 'career',
    iconName: 'Handshake',
    title: {
      ru: 'Стажировки и трудоустройство',
      ky: 'Стажировкалар жана жумушка орношуу',
      en: 'Internships and jobs',
    },
    text: {
      ru: 'Партнёрские компании берут студентов на стажировку уже с 2 курса.',
      ky: 'Өнөктөш компаниялар студенттерди 2-курстан тартып эле стажировкага алышат.',
      en: 'Partner companies take students on as interns from year 2.',
    }, // TODO: заменить на реальные данные
  },
];

// ---------- Как поступить: 4 шага ----------
export const steps = [
  {
    id: 'choose',
    title: { ru: 'Выберите направление', ky: 'Багытты тандаңыз', en: 'Choose a program' },
    text: {
      ru: 'Не уверены? Пройдите тест или позвоните нам.',
      ky: 'Ишенбей жатасызбы? Тесттен өтүңүз же бизге чалыңыз.',
      en: 'Not sure? Take a quiz or give us a call.',
    },
  },
  {
    id: 'apply',
    title: { ru: 'Подайте заявку онлайн', ky: 'Онлайн арыз бериңиз', en: 'Apply online' },
    text: {
      ru: 'Заполните короткую форму — это займёт около 10 минут.',
      ky: 'Кыска форманы толтуруңуз — болжол менен 10 мүнөт кетет.',
      en: 'Fill in a short form — it takes about 10 minutes.',
    },
  },
  {
    id: 'interview',
    title: { ru: 'Пройдите собеседование', ky: 'Маектен өтүңүз', en: 'Have an interview' },
    text: {
      ru: 'Небольшая беседа о ваших интересах — без экзаменов.',
      ky: 'Кызыкчылыктарыңыз тууралуу кыска маек — экзамендерсиз.',
      en: 'A short chat about your interests — no exams.',
    },
  }, // TODO: заменить на реальные данные
  {
    id: 'contract',
    title: { ru: 'Заключите договор', ky: 'Келишим түзүңүз', en: 'Sign the contract' },
    text: {
      ru: 'Принесите оригиналы документов и получите грант или скидку.',
      ky: 'Документтердин түп нускаларын алып келип, грант же арзандатуу алыңыз.',
      en: 'Bring your original documents and get a grant or a discount.',
    },
  },
];
