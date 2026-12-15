// src/data/teachersData.js
// Преподаватели и руководство колледжа для страницы /teachers.
//
// Источники:
//   всё — с официального сайта колледжа (college.edu.kg), исходный код: github.com/Engineering-College-LA/ec_webpage
//   - имена, должности, биографии (ru, en) и фото — src/components/about-us/TeachersConveyor.jsx
//     и src/assets/Teachers_img (фото уменьшены до 640×800);
//   - директор: должность и цитата — блок с цитатой на главной (public/locales/*/translation.json, quoteSection),
//     фото — src/assets/person_01.jpg (рядом с цитатой), текст — краткая справка о Light Academy (summaryShort).
// Тексты перенесены дословно, без сокращений и своих переводов.
// Кыргызских текстов в источнике нет: для ky показывается русский вариант (см. tr в LanguageProvider).
//
// photo — путь от папки public/ (например, 'teacher-photos/doolos-aibek-uulu.jpg'). На странице — только те, у кого есть фото;
// если файл не загрузится, вместо него покажутся инициалы.
// quote — только настоящая цитата со слов самого человека; если её нет — поле не заполняем.

export const teachers = [
  {
    id: 'shaidullaev',
    name: { ru: 'Нурлан Шайдуллаев', en: 'Nurlan Shaidullaev' },
    role: { ru: "Генеральный директор, Инженерный колледж E|C", en: "CEO, Engineering College (E|C)" },
    photo: 'teacher-photos/nurlan-shaidullaev.jpg',
    bio: {
      ru: "С 2018 года Light Academy управляет пятью международными школами в регионах Кыргызстана. В 2026 году открывает инженерный колледж E|C в Бишкеке.",
      en: "Since 2018, Light Academy has run five international schools across Kyrgyzstan. In 2026 it opens E|C, an engineering college in Bishkek.",
    },
    quote: {
      ru: "Знание без применения остаётся незавершённым. Миссия E|C — вести студентов от понимания к реализации, от теории к производству и от образования к осязаемым результатам, которые укрепляют экономику нашего региона.",
      en: "Knowledge without application remains incomplete. The mission of E|C is to guide students from understanding to execution, from theory to production, and from education to tangible outcomes that strengthen our regional economy.",
    },
  },
  {
    id: 'doolos',
    name: { ru: 'Доолос Айбек уулу', en: 'Doolos Aibek uulu' },
    role: {
      ru: 'Заведующий учебной частью, преподаватель кибербезопасности',
      en: 'Vice Principal for Academic Affairs, Cybersecurity Instructor',
    },
    photo: 'teacher-photos/doolos-aibek-uulu.jpg',
    bio: {
      ru: 'PhD в области электротехники и компьютерной инженерии (KAUST), магистр материаловедения и нанотехнологий (Bilkent University), бакалавр физики (METU).\n\nВ Инженерном колледже отвечает за академическое развитие, преподаёт кибербезопасность и готовит к SAT. Ранее — ассистент-профессор в UCA, участвовал в разработке учебных программ.\n\nАвтор публикаций в IEEE Transactions on Antennas and Propagation. Развивает аналитическое мышление и практические навыки студентов.',
      en: 'PhD in Electrical and Computer Engineering (KAUST), MSc in Materials Science and Nanotechnology (Bilkent University), BSc in Physics (METU).\n\nOversees academic quality, teaches cybersecurity, and prepares students for the SAT. Previously an Assistant Professor at UCA, contributing to curriculum design.\n\nPublished in IEEE Transactions on Antennas and Propagation. Focuses on developing analytical thinking and practical engineering skills.',
    },
  },
  {
    id: 'ramil',
    name: { ru: 'Рамиль Салихар', en: 'Ramil Salikhar' },
    role: {
      ru: 'Преподаватель / Специалист по разработке ПО',
      en: 'Instructor / Software Development Specialist',
    },
    photo: 'teacher-photos/ramil-salikhar.jpg',
    bio: {
      ru: 'Выпускник Университета Центральной Азии, «Компьютерные науки».\n\nБолее 3 лет коммерческого опыта в мобильной разработке: Kloop Media Foundation, ABN, HelloIT. Сооснователь IT-компании APRD. Академический опыт — ассистент профессора в исследовании развития школ в Нарыне.\n\nУчастник IPHO 2019, ICPC NERC Finals 2022. Основатель Dev Club.',
      en: "Bachelor's in Computer Science, University of Central Asia.\n\nOver 3 years of commercial mobile development experience at Kloop Media Foundation, ABN, and HelloIT. Co-founder of APRD IT company. Teaching assistant in school development research in Naryn.\n\nParticipated in IPHO 2019, ICPC NERC Finals 2022. Founded Dev Club.",
    },
  },
  {
    id: 'elnazar',
    name: { ru: 'Эльназар Уланбек уулу', en: 'Elnazar Ulanbek' },
    role: { ru: 'Преподаватель / Backend-разработчик', en: 'Instructor / Backend Developer' },
    photo: 'teacher-photos/elnazar-ulanbek-uulu.jpg',
    bio: {
      ru: 'Специалист в области компьютерных наук с сильной подготовкой в алгоритмах и проектировании систем.\n\nОпыт в Yandex — поддержка высоконагруженных баз данных. Сооснователь и CTO APRD — руководит разработкой архитектуры для инфраструктурных и финтех-проектов.\n\nДвукратный финалист ICPC NERC. Преподаёт курс по базам данных в Инженерном колледже.',
      en: 'Computer science specialist with a strong background in algorithms and system design.\n\nExperience at Yandex — maintaining and optimizing large-scale databases. Co-founder and CTO of APRD, leading architecture for infrastructure and fintech projects.\n\nTwo-time ICPC NERC finalist. Teaches a database course at the Engineering College.',
    },
  },
  {
    id: 'zhibek',
    name: { ru: 'Жибек Алыкулова', en: 'Zhibek Alykulova' },
    role: {
      ru: 'Руководитель программы «Менеджмент», старший преподаватель',
      en: 'Head of IT Management Program, Senior Lecturer',
    },
    photo: 'teacher-photos/zhibek-alykulova.jpg',
    bio: {
      ru: 'Степень магистра по направлению «Менеджмент».\n\nБолее 16 лет опыта в образовании и управлении. Руководит программой «Менеджмент» в Инженерном колледже, ведёт преподавательскую, методическую и административную работу.\n\nФокусируется на развитии образовательных программ и внедрении современных технологий обучения. Сильные лидерские и организационные качества.',
      en: "Holds a Master's degree in Management.\n\nOver 16 years of experience in education and management. Leads the IT Management program at the Engineering College, combining teaching with methodological and administrative responsibilities.\n\nFocuses on developing educational programs and implementing modern teaching approaches. Known for strong leadership and organizational skills.",
    },
  },
  {
    id: 'erbol',
    name: { ru: 'Эрбол Советалы уулу', en: 'Erbol Sovetaly uulu' },
    role: { ru: 'Менеджер по маркетингу и коммуникациям', en: 'Marketing and Communications Manager' },
    photo: 'teacher-photos/erbol-sovetaly-uulu.jpg',
    bio: {
      ru: "Специалист в области маркетинга, медиа и стратегических коммуникаций с опытом продвижения образовательных проектов, организации мероприятий и взаимодействия с разными аудиториями. В своей работе сочетает креативный подход, публичные коммуникации и понимание потребностей целевой аудитории, формируя узнаваемый образ колледжа и выстраивая доверительные отношения с абитуриентами, студентами, родителями и партнерами.\n\nОкончил Университет Центральной Азии по направлению «Коммуникации и медиа». Имеет опыт представления образовательных программ в школах Кыргызстана и Казахстана, организации дней открытых дверей и проведения крупных официальных, образовательных и культурных мероприятий. Работал в телевизионном производстве, создавая и ведя собственный проект, а также выступал ведущим форумов, университетских церемоний, TEDx и международных мероприятий. Опыт в медиа, публичных выступлениях и работе с молодежью помогает ему создавать содержательные коммуникационные кампании и эффективно представлять ценности Инженерного Колледжа.",
      en: "Specialist in marketing, media, and strategic communications with experience in promoting educational projects, organizing events, and engaging diverse audiences. Combines a creative approach, public communications, and a deep understanding of audience needs to build a recognizable college brand and foster trust with applicants, students, parents, and partners.\n\nGraduated from the University of Central Asia with a degree in Communications and Media. Experienced in presenting educational programs at schools across Kyrgyzstan and Kazakhstan, hosting Open House days, and managing major official, educational, and cultural events. Worked in television production creating and hosting his own program, and served as a master of ceremonies for forums, university commencements, TEDx, and international events. His expertise in media, public speaking, and youth engagement enables him to craft impactful communication campaigns and effectively represent the values of the Engineering College.",
    },
  },
  {
    id: 'eldar',
    name: { ru: 'Эльдар Уланов', en: 'Eldar Ulanov' },
    role: { ru: 'Преподаватель компьютерной грамотности', en: 'Computer Literacy Instructor' },
    photo: 'teacher-photos/eldar-ulanov.jpg',
    bio: {
      ru: 'Выпускник факультета компьютерных наук. Менеджер проектов и соучредитель APRD — Asman Peak Research & Development.\n\nПреподаёт компьютерную грамотность: Microsoft Office, операционные системы, облачные технологии, основы кибербезопасности, Git и GitHub.\n\nРуководил командами в разработке платформ в сфере здравоохранения, e-commerce и образования. Получил 2 государственных и международных гранта.',
      en: 'Computer Science graduate, project manager, and co-founder of APRD — Asman Peak Research & Development.\n\nTeaches Computer Literacy: Microsoft Office, operating systems, cloud technologies, cybersecurity fundamentals, Git and GitHub.\n\nLed technical teams in HealthTech, E-commerce, and education platforms. Secured 2 government and international grants.',
    },
  },
  {
    id: 'zumrad',
    name: { ru: 'Зумрад Уйсал', en: 'Zumrad Uysal' },
    role: { ru: 'Преподаватель английского языка', en: 'English Language Instructor' },
    photo: 'teacher-photos/zumrad-uysal.jpg',
    bio: {
      ru: 'Магистр педагогики (MAT, AUCA). Магистр и бакалавр романо-германской филологии (КГНУ).\n\nБолее 25 лет опыта в образовании. Работала в системе «Сапат», лицее «Айчурек», Silk Road International School, лицее Айтматова. С 2023 года — на факультете педагогики в AUCA.\n\nФокусируется на развитии языковых навыков и академической поддержке студентов.',
      en: "Master of Arts in Teaching (AUCA). MA and BA in Romance and Germanic Philology (KGNU).\n\nOver 25 years in education. Worked in the 'Sapat' system, Bishkek Lyceum Aichurek, Silk Road International School, and Chyngyz Aitmatov Lyceum. Since 2023 at AUCA's Faculty of Pedagogy.\n\nFocuses on developing language proficiency and academic skills.",
    },
  },
  {
    id: 'jyldyz',
    name: { ru: 'Жылдыз Биигелдиева', en: 'Jyldyz Biigeldieva' },
    role: { ru: 'Преподаватель английского языка', en: 'English Language Instructor' },
    photo: 'teacher-photos/jyldyz-biigeldieva.jpg',
    bio: {
      ru: 'Магистрант программы Curriculum & Instruction, North American University (США). Бакалавр по английскому языку и литературе (Alatoo International University) — золотая медаль, стипендия президента. Участник программы UGRAD в Berea College.\n\nБолее 10 лет международного опыта преподавания (Лаос, Кыргызстан, США). International School of Laos (Cambridge IGCSE), Silk Road International School.\n\nПрошла Cambridge CELTA, IGCSE, Oxford Training.',
      en: "Pursuing M.A. in Curriculum & Instruction at North American University (USA). Bachelor's in English Language & Literature, Alatoo International University — gold medal, Presidential Scholarship. UGRAD exchange at Berea College.\n\nOver 10 years of international teaching experience (Laos, Kyrgyzstan, USA). International School of Laos (Cambridge IGCSE), Silk Road International School.\n\nCompleted Cambridge CELTA, IGCSE, and Oxford training programs.",
    },
  },
  {
    id: 'azamat',
    name: { ru: 'Азамат Аскаров', en: 'Azamat Askarov' },
    role: {
      ru: 'Преподаватель математики, тренер по олимпиадной математике',
      en: 'Mathematics Instructor, Olympiad Coach',
    },
    photo: 'teacher-photos/azamat-askarov.jpg',
    bio: {
      ru: 'Выпускник факультета искусств и наук Middle East Technical University (METU) по специальности «Математика».\n\nБолее 10 лет подготовки к олимпиадной математике. С 2015 по 2025 — главный тренер системы «Сапат». Первый представитель Кыргызстана, завоевавший серебряную медаль на IMO 2010.\n\nОснователь математического кружка для учащихся 6–11 классов.',
      en: "Graduate of the Faculty of Arts and Sciences at METU with a degree in Mathematics.\n\nOver 10 years of olympiad mathematics coaching. Head Coach at 'Sapat' from 2015–2025. First from Kyrgyzstan to win a silver medal at the International Mathematical Olympiad (IMO 2010).\n\nFounded a mathematics club for students in grades 6–11.",
    },
  },
  {
    id: 'nurzhan',
    name: { ru: 'Нуржан Бексултанова', en: 'Nurzhan Beksultanova' },
    role: { ru: 'Преподаватель химии', en: 'Chemistry Instructor' },
    photo: 'teacher-photos/nurzhan-beksultanova.jpg',
    bio: {
      ru: 'PhD в области химии (Middle East Technical University, METU). Магистр и бакалавр по химии (METU).\n\nАссистент профессора в METU (Анкара) — преподавала студентам от начальных курсов до выпуска. Участвовала в организации международных научных конференций.\n\nАвтор и соавтор публикаций в международных журналах. Фокусируется на понятном объяснении сложных тем и индивидуальном подходе.',
      en: 'PhD in Chemistry from Middle East Technical University (METU). MSc and BSc in Chemistry from METU.\n\nTeaching Assistant at METU (Ankara) — supported students from early courses to graduation. Involved in organizing international scientific conferences.\n\nAuthor and co-author of publications in international journals. Focuses on clear explanations and a student-centered approach.',
    },
  },
  {
    id: 'munara',
    name: { ru: 'Мунара Бекболотова', en: 'Munara Bekbolotova' },
    role: { ru: 'Психолог, специалист по профориентации', en: 'Psychologist, Career Guidance Specialist' },
    photo: 'teacher-photos/munara-bekbolotova.jpg',
    bio: {
      ru: 'Бакалавр психологии Istanbul University. Применяет методы КПТ, коучинг, современные инструменты профориентации. Обучается EMDR.\n\nБолее 9 лет опыта в образовательной среде. Психологическое сопровождение студентов, профориентация, диагностика, консультирование родителей.\n\nСпециализируется на подростковой психологии, развитии мягких навыков и профессиональном самоопределении.',
      en: "Bachelor's in Psychology from Istanbul University. Applies CBT, coaching, and modern career guidance tools. Currently training in EMDR.\n\nOver 9 years of experience in educational and psychological settings. Student support, career guidance, psychological assessment, and parent consultation.\n\nSpecializes in adolescent psychology, soft skills development, and career orientation.",
    },
  },
  {
    id: 'baktyar',
    name: { ru: 'Бактияр Абдылдаев', en: 'Baktyar Abdyldaev' },
    role: { ru: 'Преподаватель физической культуры', en: 'Physical Education Instructor' },
    photo: 'teacher-photos/baktyar-abdyldaev.jpg',
    bio: {
      ru: 'Выпускник Кыргызской государственной академии физической культуры и спорта, педагогического факультета.\n\nТренер по футболу категории B (АФК/KФС). Основатель спортивного клуба «Восход» — развитие детско-юношеского спорта, подготовка юных спортсменов и популяризация массового спорта.\n\nФокусируется на современных методиках обучения, всестороннем развитии детей и воспитании личности через спорт.',
      en: 'Graduate of the Kyrgyz State Academy of Physical Culture and Sports, Faculty of Education.\n\nCategory B football coach (AFC/KFS). Founder of the Voskhod sports club — developing youth sports, training young athletes, and promoting mass sports.\n\nFocuses on modern teaching methods, the comprehensive development of children, and fostering personality through sports.',
    },
  },
];
