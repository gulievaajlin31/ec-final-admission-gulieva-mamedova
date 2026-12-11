// src/data/howToApplyData.js
// Данные страницы «Как поступить / О приёмной комиссии».
// Компоненты только отображают эти данные: чтобы поменять текст, срок или документ,
// достаточно отредактировать этот файл.
//
// Тексты — объекты { ru, ky, en } (русский, кыргызский, английский).
// Иконки хранятся строкой (iconName), а сами компоненты lucide-react
// подключаются в HowToApply.jsx. Так файл данных остаётся чистым JS без JSX.

// ---------- Главный экран страницы ----------
export const howToApplyHero = {
  eyebrow: {
    ru: 'Приёмная кампания 2027/2028',
    ky: 'Кабыл алуу кампаниясы 2027/2028',
    en: 'Admissions 2027/2028',
  }, // TODO: заменить на реальные данные
  title: { ru: 'Четыре шага.', ky: 'Төрт кадам.', en: 'Four steps.' },
  highlight: { ru: 'Решение за 7 дней.', ky: '7 күндө чечим.', en: 'A decision in 7 days.' },
  subtitle: {
    ru: 'От первой заявки до студенческого билета: показываем весь путь, чтобы вы знали, что будет дальше.',
    ky: 'Биринчи арыздан студенттик билетке чейин: андан ары эмне болорун билишиңиз үчүн бүт жолду көрсөтөбүз.',
    en: 'From your first application to your student ID: we show you the whole path so you know what comes next.',
  },
  totalDays: 7, // TODO: заменить на реальные данные (сколько дней занимает рассмотрение)
};

// ---------- Пошаговые этапы поступления ----------
// day — когда проходит этап (для бейджа на карточке)
// tip — короткий совет абитуриенту
export const admissionSteps = [
  {
    id: 'meet',
    title: { ru: 'Знакомимся', ky: 'Таанышабыз', en: 'Getting to know you' },
    text: {
      ru: 'Контакты и интересующее направление',
      ky: 'Байланыштар жана кызыккан багыт',
      en: 'Your contacts and the program you like',
    },
    day: { ru: 'День 1', ky: '1-күн', en: 'Day 1' },
    iconName: 'MessageCircle',
    tip: {
      ru: 'Оставьте заявку на сайте. Менеджер позвонит и ответит на вопросы.',
      ky: 'Сайтта арыз калтырыңыз. Менеджер чалып, суроолоруңузга жооп берет.',
      en: 'Leave a request on the website. A manager will call and answer your questions.',
    }, // TODO: заменить на реальные данные
  },
  {
    id: 'exams',
    title: { ru: 'Вступительные экзамены', ky: 'Кирүү экзамендери', en: 'Entrance exams' },
    text: {
      ru: 'Математика, английский, эссе',
      ky: 'Математика, англис тили, эссе',
      en: 'Maths, English, an essay',
    },
    day: { ru: 'Дни 2–4', ky: '2–4-күндөр', en: 'Days 2–4' }, // TODO: заменить на реальные данные
    iconName: 'PencilLine',
    tip: {
      ru: 'Эссе на тему «Кем я хочу стать». Пишите честно, правильного ответа нет.',
      ky: '«Мен ким болгум келет» деген темада эссе. Чынчыл жазыңыз, туура жооп жок.',
      en: 'An essay on “Who I want to become”. Write honestly — there is no right answer.',
    }, // TODO: заменить на реальные данные
  },
  {
    id: 'documents',
    title: { ru: 'Документы', ky: 'Документтер', en: 'Documents' },
    text: {
      ru: 'Аттестат, паспорт, фото, справки',
      ky: 'Аттестат, паспорт, сүрөт, маалымкаттар',
      en: 'School certificate, passport, photos, forms',
    },
    day: { ru: 'Дни 5–6', ky: '5–6-күндөр', en: 'Days 5–6' }, // TODO: заменить на реальные данные
    iconName: 'FileText',
    tip: {
      ru: 'Список документов ниже. Отмечайте галочками, что уже собрали.',
      ky: 'Документтердин тизмеси төмөндө. Чогултканыңызды белгилеп коюңуз.',
      en: 'The document list is below. Tick off what you have already collected.',
    },
  },
  {
    id: 'enroll',
    title: { ru: 'Зачисление', ky: 'Окууга кабыл алуу', en: 'Enrollment' },
    text: {
      ru: 'Договор, оплата, старт 1 сентября',
      ky: 'Келишим, төлөм, 1-сентябрда старт',
      en: 'Contract, payment, start on 1 September',
    },
    day: { ru: 'День 7', ky: '7-күн', en: 'Day 7' }, // TODO: заменить на реальные данные
    iconName: 'GraduationCap',
    tip: {
      ru: 'Подписываем договор, и вы в списке студентов. Добро пожаловать!',
      ky: 'Келишимге кол коёбуз — жана сиз студенттердин тизмесиндесиз. Кош келиңиз!',
      en: 'We sign the contract and you are on the student list. Welcome!',
    },
  },
];

// Финиш маршрута
export const finish = {
  label: { ru: 'Финиш', ky: 'Мэре', en: 'Finish' },
  title: { ru: 'Ты — студент E|C', ky: 'Сен — E|C студентисиң', en: 'You’re an E|C student' },
};

// ---------- Необходимые документы ----------
export const requiredDocuments = [
  {
    id: 'passport',
    title: { ru: 'Копия паспорта', ky: 'Паспорттун көчүрмөсү', en: 'Copy of your passport' },
  },
  {
    id: 'certificate',
    title: {
      ru: 'Оригинал аттестата (9 или 11 класс)',
      ky: 'Аттестаттын түп нускасы (9 же 11-класс)',
      en: 'Original school certificate (grade 9 or 11)',
    },
  },
  {
    id: 'photos',
    title: { ru: '4 фотографии 3×4', ky: '3×4 өлчөмүндөгү 4 сүрөт', en: '4 photos, 3×4 cm' },
  },
  {
    id: 'parents',
    title: {
      ru: 'Копии паспортов родителей',
      ky: 'Ата-эненин паспортторунун көчүрмөлөрү',
      en: 'Copies of your parents’ passports',
    },
  },
  {
    id: 'medical',
    title: { ru: 'Медсправка 086/У', ky: '086/У медициналык маалымкат', en: 'Medical certificate 086/U' },
  },
  {
    id: 'military',
    title: {
      ru: 'Приписное / военный билет (18+)',
      ky: 'Каттоо күбөлүгү / аскердик билет (18+)',
      en: 'Military registration / military ID (18+)',
    },
  },
];

// ---------- Сроки рассмотрения ----------
export const reviewTimeline = [
  {
    id: 'callback',
    title: { ru: 'Ответ на заявку', ky: 'Арызга жооп', en: 'Reply to your application' },
    duration: { ru: 'до 1 рабочего дня', ky: '1 иш күнүнө чейин', en: 'within 1 business day' }, // TODO: заменить на реальные данные
    iconName: 'Phone',
  },
  {
    id: 'exam-results',
    title: { ru: 'Результаты экзаменов', ky: 'Экзамендердин жыйынтыгы', en: 'Exam results' },
    duration: { ru: '2 дня после сдачи', ky: 'тапшыргандан 2 күн кийин', en: '2 days after the exam' }, // TODO: заменить на реальные данные
    iconName: 'ClipboardCheck',
  },
  {
    id: 'docs-check',
    title: { ru: 'Проверка документов', ky: 'Документтерди текшерүү', en: 'Document check' },
    duration: { ru: '1 день', ky: '1 күн', en: '1 day' }, // TODO: заменить на реальные данные
    iconName: 'FileText',
  },
  {
    id: 'decision',
    title: { ru: 'Решение о зачислении', ky: 'Кабыл алуу жөнүндө чечим', en: 'Admission decision' },
    duration: { ru: 'итого до 7 дней', ky: 'жалпысынан 7 күнгө чейин', en: 'up to 7 days in total' },
    iconName: 'Trophy',
  },
];

// ---------- Стоимость обучения ----------
export const tuition = {
  label: { ru: 'Стоимость обучения', ky: 'Окуунун баасы', en: 'Tuition fee' },
  price: '$1 200',
  note: { ru: 'Первоначальный взнос.', ky: 'Алгачкы төлөм.', en: 'Initial payment.' },
  discountsTitle: { ru: 'Есть скидки:', ky: 'Арзандатуулар бар:', en: 'Discounts available:' },
  discounts: [
    {
      id: 'olymp',
      label: { ru: 'олимпиадникам', ky: 'олимпиада катышуучуларына', en: 'olympiad participants' },
      iconName: 'Medal',
    },
    {
      id: 'family',
      label: { ru: 'многодетным семьям', ky: 'көп балалуу үй-бүлөлөргө', en: 'large families' },
      iconName: 'Users',
    },
    {
      id: 'regions',
      label: {
        ru: 'абитуриентам из регионов',
        ky: 'региондордон келген абитуриенттерге',
        en: 'applicants from the regions',
      },
      iconName: 'MapPin',
    },
    {
      id: 'early',
      label: { ru: 'за раннюю подачу', ky: 'эрте арыз бергендерге', en: 'early applicants' },
      iconName: 'Timer',
    },
  ],
  phones: [
    { id: 'phone-1', display: '0501 990 550', href: 'tel:+996501990550' },
    { id: 'phone-2', display: '0755 990 550', href: 'tel:+996755990550' },
  ],
};

// ---------- Кратко о колледже ----------
export const aboutCollege = {
  title: { ru: 'Почему E|C', ky: 'Эмне үчүн E|C', en: 'Why E|C' },
  text: {
    ru:
      'E|C College: инженерный колледж в Бишкеке. Учим IT, дизайну и маркетингу через реальные проекты, ' +
      'а преподаватели работают в индустрии.',
    ky:
      'E|C College — Бишкектеги инженердик колледж. IT, дизайн жана маркетингди чыныгы долбоорлор аркылуу ' +
      'окутабыз, ал эми окутуучуларыбыз тармакта иштешет.',
    en:
      'E|C College is an engineering college in Bishkek. We teach IT, design and marketing through real ' +
      'projects, and our teachers work in the industry.',
  }, // TODO: заменить на реальные данные
  facts: [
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
    { id: 'programs', value: '5', label: { ru: 'направлений', ky: 'багыт', en: 'programs' } },
    {
      id: 'jobs',
      value: '85%',
      label: {
        ru: 'выпускников работают по профессии',
        ky: 'бүтүрүүчүлөр адистиги боюнча иштешет',
        en: 'of graduates work in their field',
      },
    }, // TODO: заменить на реальные данные
  ],
};

// ---------- Частые вопросы ----------
export const faq = [
  {
    id: 'grade9',
    question: {
      ru: 'Можно поступить после 9 класса?',
      ky: '9-класстан кийин тапшырса болобу?',
      en: 'Can I apply after grade 9?',
    },
    answer: {
      ru: 'Да. Принимаем выпускников 9 и 11 классов, отличается только срок обучения.',
      ky: 'Ооба. 9 жана 11-класстын бүтүрүүчүлөрүн кабыл алабыз, окуу мөөнөтү гана айырмаланат.',
      en: 'Yes. We accept graduates of grades 9 and 11; only the length of study differs.',
    }, // TODO: заменить на реальные данные
  },
  {
    id: 'exam-fail',
    question: {
      ru: 'Что если я плохо сдам экзамен?',
      ky: 'Экзаменди начар тапшырсам эмне болот?',
      en: 'What if I do badly in the exam?',
    },
    answer: {
      ru: 'Экзамены показывают ваш уровень, а не отсеивают. По их результатам подскажем, с чего начать подготовку.',
      ky: 'Экзамендер сиздин деңгээлиңизди көрсөтөт, четтетпейт. Жыйынтыгы боюнча даярдыкты эмнеден баштоону сунуштайбыз.',
      en: 'Exams show your level — they don’t screen you out. Based on the results, we’ll suggest where to start preparing.',
    }, // TODO: заменить на реальные данные
  },
  {
    id: 'online',
    question: {
      ru: 'Можно подать документы онлайн?',
      ky: 'Документтерди онлайн тапшырса болобу?',
      en: 'Can I submit documents online?',
    },
    answer: {
      ru: 'Заявку можно подать онлайн. Оригинал аттестата нужно принести лично в приёмную комиссию.',
      ky: 'Арызды онлайн берсе болот. Аттестаттын түп нускасын кабыл алуу комиссиясына жеке алып келүү керек.',
      en: 'You can apply online. The original school certificate must be brought to the admissions office in person.',
    }, // TODO: заменить на реальные данные
  },
  {
    id: 'installments',
    question: {
      ru: 'Можно ли платить частями?',
      ky: 'Бөлүп төлөсө болобу?',
      en: 'Can I pay in instalments?',
    },
    answer: {
      ru: 'Да, после первоначального взноса оплату можно разбить на части.',
      ky: 'Ооба, алгачкы төлөмдөн кийин калган сумманы бөлүп төлөсө болот.',
      en: 'Yes, after the initial payment the rest can be split into instalments.',
    }, // TODO: заменить на реальные данные
  },
];

// ---------- Кнопка подачи заявки ----------
// Ведёт на главную к блоку с id="apply"
export const applyLink = {
  label: { ru: 'Перейти к подаче заявки', ky: 'Арыз берүүгө өтүү', en: 'Go to the application' },
  to: '/#apply',
};
