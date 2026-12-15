// src/data/teachersData.js
// Преподаватели и руководство колледжа для страницы /teachers.
//
// Источники:
//   - имена, должности и биографии (ru, en) — исходный код официального сайта колледжа,
//     github.com/Engineering-College-LA/ec_webpage, src/components/about-us/TeachersConveyor.jsx;
//   - цитата и факты о директоре — college.edu.kg (главная, «Слово руководителя»; «О колледже»);
//   - фото — с официального сайта (src/assets/Teachers_img), уменьшены до 640×800;
//     *.webp — уже сжатые копии из репозитория edomamutov6-lab/ec-final-software-engineering-mamutov.
// Кыргызских текстов в источнике нет: для ky показывается русский вариант (см. tr в LanguageProvider).
//
// group — к какому фильтру относится преподаватель:
//   'leadership' — руководство, id направления (как в homeData.js) — преподаватели направления,
//   'general' — общеобразовательные предметы и службы колледжа.
// photo — путь от папки public/ (например, 'teachers/doolos.webp'); без фото показываются инициалы.
// quote — только настоящая цитата со слов самого человека; если её нет — поле не заполняем.

export const teachers = [
  {
    id: 'shaidullaev',
    group: 'leadership',
    name: { ru: 'Нурлан Шайдуллаев', en: 'Nurlan Shaidullaev' },
    role: { ru: 'Генеральный директор', ky: 'Башкы директор', en: 'Chief Executive Officer' },
    photo: null, // TODO: на сайте колледжа нет фото директора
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
  {
    id: 'doolos',
    group: 'cybersecurity',
    name: { ru: 'Доолос Айбек уулу', en: 'Doolos Aibek uulu' },
    role: {
      ru: 'Заведующий учебной частью, преподаватель кибербезопасности',
      en: 'Vice Principal for Academic Affairs, Cybersecurity Instructor',
    },
    photo: 'teachers/doolos.webp',
    bio: {
      ru: 'PhD в области электротехники и компьютерной инженерии (KAUST), магистр материаловедения и нанотехнологий (Bilkent University), бакалавр физики (METU).\n\nВ Инженерном колледже отвечает за академическое развитие, преподаёт кибербезопасность и готовит к SAT. Ранее — ассистент-профессор в UCA, участвовал в разработке учебных программ.\n\nАвтор публикаций в IEEE Transactions on Antennas and Propagation. Развивает аналитическое мышление и практические навыки студентов.',
      en: 'PhD in Electrical and Computer Engineering (KAUST), MSc in Materials Science and Nanotechnology (Bilkent University), BSc in Physics (METU).\n\nOversees academic quality, teaches cybersecurity, and prepares students for the SAT. Previously an Assistant Professor at UCA, contributing to curriculum design.\n\nPublished in IEEE Transactions on Antennas and Propagation. Focuses on developing analytical thinking and practical engineering skills.',
    },
  },
  {
    id: 'ramil',
    group: 'software-engineering',
    name: { ru: 'Рамиль Салихар', en: 'Ramil Salikhar' },
    role: {
      ru: 'Преподаватель / Специалист по разработке ПО',
      en: 'Instructor / Software Development Specialist',
    },
    photo: 'teachers/ramil-salikhar.jpg',
    bio: {
      ru: 'Выпускник Университета Центральной Азии, «Компьютерные науки».\n\nБолее 3 лет коммерческого опыта в мобильной разработке: Kloop Media Foundation, ABN, HelloIT. Сооснователь IT-компании APRD. Академический опыт — ассистент профессора в исследовании развития школ в Нарыне.\n\nУчастник IPHO 2019, ICPC NERC Finals 2022. Основатель Dev Club.',
      en: "Bachelor's in Computer Science, University of Central Asia.\n\nOver 3 years of commercial mobile development experience at Kloop Media Foundation, ABN, and HelloIT. Co-founder of APRD IT company. Teaching assistant in school development research in Naryn.\n\nParticipated in IPHO 2019, ICPC NERC Finals 2022. Founded Dev Club.",
    },
  },
  {
    id: 'elnazar',
    group: 'software-engineering',
    name: { ru: 'Эльназар Уланбек уулу', en: 'Elnazar Ulanbek' },
    role: { ru: 'Преподаватель / Backend-разработчик', en: 'Instructor / Backend Developer' },
    photo: 'teachers/elnazar-ulanbek-uulu.jpg',
    bio: {
      ru: 'Специалист в области компьютерных наук с сильной подготовкой в алгоритмах и проектировании систем.\n\nОпыт в Yandex — поддержка высоконагруженных баз данных. Сооснователь и CTO APRD — руководит разработкой архитектуры для инфраструктурных и финтех-проектов.\n\nДвукратный финалист ICPC NERC. Преподаёт курс по базам данных в Инженерном колледже.',
      en: 'Computer science specialist with a strong background in algorithms and system design.\n\nExperience at Yandex — maintaining and optimizing large-scale databases. Co-founder and CTO of APRD, leading architecture for infrastructure and fintech projects.\n\nTwo-time ICPC NERC finalist. Teaches a database course at the Engineering College.',
    },
  },
  {
    id: 'zhibek',
    group: 'it-management',
    name: { ru: 'Жибек Алыкулова', en: 'Zhibek Alykulova' },
    role: {
      ru: 'Руководитель программы «Менеджмент», старший преподаватель',
      en: 'Head of IT Management Program, Senior Lecturer',
    },
    photo: 'teachers/zhibek-alykulova.jpg',
    bio: {
      ru: 'Степень магистра по направлению «Менеджмент».\n\nБолее 16 лет опыта в образовании и управлении. Руководит программой «Менеджмент» в Инженерном колледже, ведёт преподавательскую, методическую и административную работу.\n\nФокусируется на развитии образовательных программ и внедрении современных технологий обучения. Сильные лидерские и организационные качества.',
      en: "Holds a Master's degree in Management.\n\nOver 16 years of experience in education and management. Leads the IT Management program at the Engineering College, combining teaching with methodological and administrative responsibilities.\n\nFocuses on developing educational programs and implementing modern teaching approaches. Known for strong leadership and organizational skills.",
    },
  },
  {
    id: 'talant',
    group: 'it-management',
    name: { ru: 'Талант Асан уулу', en: 'Talant Asan uulu' },
    role: { ru: 'Преподаватель менеджмента и экономики', en: 'Management and Economics Lecturer' },
    photo: null,
    bio: {
      ru: 'Эксперт в области менеджмента, экономики и управления образованием с многолетним опытом преподавательской и научной деятельности. Сочетает международные образовательные практики с реальными бизнес-кейсами.\n\nОкончил КГУСТА (инженерное образование), получил степень MBA в Eastern Mediterranean University (Северный Кипр) и PhD по экономике. Автор исследований по экономике, менеджменту и развитию высшего образования.\n\nМеждународный академический опыт позволяет внедрять современные подходы к обучению и готовить студентов к успешной карьере.',
      en: 'An expert in management, economics, and educational administration. Combines modern international educational practices with real-world business cases.\n\nHolds an engineering degree from KSUCA, an MBA from Eastern Mediterranean University (Northern Cyprus), and a PhD in Economics. Author of research on economics, management, and higher education development.\n\nHis international academic background enables him to implement modern teaching approaches and prepare students for successful careers.',
    },
  },
  {
    id: 'aizada',
    group: 'design',
    name: { ru: 'Айзада Шаршенова', en: 'Aizada Sharshenova' },
    role: { ru: 'Преподаватель графического дизайна', en: 'Graphic Design Lecturer' },
    photo: null,
    bio: {
      ru: 'Графический дизайнер с более чем восьмилетним профессиональным опытом в сфере визуальных коммуникаций, брендинга и цифрового дизайна. Специализируется на разработке фирменного стиля, маркетинговых материалов, веб-дизайне, UX/UI, полиграфии и создании образовательного контента.\n\nСвою профессиональную карьеру начала в 2017 году и работала в дизайн-студиях, образовательных проектах, стартапах и коммерческих организациях. Сейчас работает графическим дизайнером в международной дизайн-студии и дизайнером в STEM-стартапе Supernova.\n\nОпыт преподавания позволяет ей передавать студентам не только фундаментальные знания дизайна, но и навыки, востребованные современной индустрией.',
      en: 'Graphic designer with over eight years of professional experience in visual communications, branding, and digital design. Specializes in corporate identity development, marketing materials, web design, UX/UI, print, and educational content creation.\n\nStarted her professional career in 2017, working across design studios, educational projects, startups, and commercial companies. Currently a Graphic Designer at an international design studio and a Designer at the STEM startup Supernova.\n\nHer teaching experience enables her to provide students with both fundamental design knowledge and industry-demanded practical skills.',
    },
  },
  {
    id: 'erbol',
    group: 'marketing',
    name: { ru: 'Эрбол Советалы уулу', en: 'Erbol Sovetaly uulu' },
    role: { ru: 'Менеджер по маркетингу и коммуникациям', en: 'Marketing and Communications Manager' },
    photo: 'teachers/erbol-sovetaly-uulu.jpg',
    bio: {
      ru: 'Специалист в области маркетинга, медиа и стратегических коммуникаций с опытом продвижения образовательных проектов, организации мероприятий и взаимодействия с разными аудиториями.\n\nОкончил Университет Центральной Азии по направлению «Коммуникации и медиа». Представлял образовательные программы в школах Кыргызстана и Казахстана, организовывал дни открытых дверей и крупные мероприятия. Работал в телевизионном производстве и вёл форумы, университетские церемонии и TEDx.\n\nОпыт в медиа, публичных выступлениях и работе с молодёжью помогает ему создавать содержательные коммуникационные кампании.',
      en: 'Specialist in marketing, media, and strategic communications with experience in promoting educational projects, organizing events, and engaging diverse audiences.\n\nGraduated from the University of Central Asia with a degree in Communications and Media. Presented educational programs at schools across Kyrgyzstan and Kazakhstan, hosted Open House days and major events. Worked in television production and hosted forums, university commencements, and TEDx.\n\nHis expertise in media, public speaking, and youth engagement enables him to craft impactful communication campaigns.',
    },
  },
  {
    id: 'eldar',
    group: 'general',
    name: { ru: 'Эльдар Уланов', en: 'Eldar Ulanov' },
    role: { ru: 'Преподаватель компьютерной грамотности', en: 'Computer Literacy Instructor' },
    photo: 'teachers/eldar-ulanov.webp',
    bio: {
      ru: 'Выпускник факультета компьютерных наук. Менеджер проектов и соучредитель APRD — Asman Peak Research & Development.\n\nПреподаёт компьютерную грамотность: Microsoft Office, операционные системы, облачные технологии, основы кибербезопасности, Git и GitHub.\n\nРуководил командами в разработке платформ в сфере здравоохранения, e-commerce и образования. Получил 2 государственных и международных гранта.',
      en: 'Computer Science graduate, project manager, and co-founder of APRD — Asman Peak Research & Development.\n\nTeaches Computer Literacy: Microsoft Office, operating systems, cloud technologies, cybersecurity fundamentals, Git and GitHub.\n\nLed technical teams in HealthTech, E-commerce, and education platforms. Secured 2 government and international grants.',
    },
  },
  {
    id: 'zumrad',
    group: 'general',
    name: { ru: 'Зумрад Уйсал', en: 'Zumrad Uysal' },
    role: { ru: 'Преподаватель английского языка', en: 'English Language Instructor' },
    photo: 'teachers/zumrad-uysal.webp',
    bio: {
      ru: 'Магистр педагогики (MAT, AUCA). Магистр и бакалавр романо-германской филологии (КГНУ).\n\nБолее 25 лет опыта в образовании. Работала в системе «Сапат», лицее «Айчурек», Silk Road International School, лицее Айтматова. С 2023 года — на факультете педагогики в AUCA.\n\nФокусируется на развитии языковых навыков и академической поддержке студентов.',
      en: "Master of Arts in Teaching (AUCA). MA and BA in Romance and Germanic Philology (KGNU).\n\nOver 25 years in education. Worked in the 'Sapat' system, Bishkek Lyceum Aichurek, Silk Road International School, and Chyngyz Aitmatov Lyceum. Since 2023 at AUCA's Faculty of Pedagogy.\n\nFocuses on developing language proficiency and academic skills.",
    },
  },
  {
    id: 'jyldyz',
    group: 'general',
    name: { ru: 'Жылдыз Биигелдиева', en: 'Jyldyz Biigeldieva' },
    role: { ru: 'Преподаватель английского языка', en: 'English Language Instructor' },
    photo: 'teachers/jyldyz-biigeldieva.webp',
    bio: {
      ru: 'Магистрант программы Curriculum & Instruction, North American University (США). Бакалавр по английскому языку и литературе (Alatoo International University) — золотая медаль, стипендия президента. Участник программы UGRAD в Berea College.\n\nБолее 10 лет международного опыта преподавания (Лаос, Кыргызстан, США). International School of Laos (Cambridge IGCSE), Silk Road International School.\n\nПрошла Cambridge CELTA, IGCSE, Oxford Training.',
      en: "Pursuing M.A. in Curriculum & Instruction at North American University (USA). Bachelor's in English Language & Literature, Alatoo International University — gold medal, Presidential Scholarship. UGRAD exchange at Berea College.\n\nOver 10 years of international teaching experience (Laos, Kyrgyzstan, USA). International School of Laos (Cambridge IGCSE), Silk Road International School.\n\nCompleted Cambridge CELTA, IGCSE, and Oxford training programs.",
    },
  },
  {
    id: 'azamat',
    group: 'general',
    name: { ru: 'Азамат Аскаров', en: 'Azamat Askarov' },
    role: {
      ru: 'Преподаватель математики, тренер по олимпиадной математике',
      en: 'Mathematics Instructor, Olympiad Coach',
    },
    photo: 'teachers/azamat-askarov.jpg',
    bio: {
      ru: 'Выпускник факультета искусств и наук Middle East Technical University (METU) по специальности «Математика».\n\nБолее 10 лет подготовки к олимпиадной математике. С 2015 по 2025 — главный тренер системы «Сапат». Первый представитель Кыргызстана, завоевавший серебряную медаль на IMO 2010.\n\nОснователь математического кружка для учащихся 6–11 классов.',
      en: "Graduate of the Faculty of Arts and Sciences at METU with a degree in Mathematics.\n\nOver 10 years of olympiad mathematics coaching. Head Coach at 'Sapat' from 2015–2025. First from Kyrgyzstan to win a silver medal at the International Mathematical Olympiad (IMO 2010).\n\nFounded a mathematics club for students in grades 6–11.",
    },
  },
  {
    id: 'nurzhan',
    group: 'general',
    name: { ru: 'Нуржан Бексултанова', en: 'Nurzhan Beksultanova' },
    role: { ru: 'Преподаватель химии', en: 'Chemistry Instructor' },
    photo: 'teachers/nurzhan-beksultanova.jpg',
    bio: {
      ru: 'PhD в области химии (Middle East Technical University, METU). Магистр и бакалавр по химии (METU).\n\nАссистент профессора в METU (Анкара) — преподавала студентам от начальных курсов до выпуска. Участвовала в организации международных научных конференций.\n\nАвтор и соавтор публикаций в международных журналах. Фокусируется на понятном объяснении сложных тем и индивидуальном подходе.',
      en: 'PhD in Chemistry from Middle East Technical University (METU). MSc and BSc in Chemistry from METU.\n\nTeaching Assistant at METU (Ankara) — supported students from early courses to graduation. Involved in organizing international scientific conferences.\n\nAuthor and co-author of publications in international journals. Focuses on clear explanations and a student-centered approach.',
    },
  },
  {
    id: 'ulan',
    group: 'general',
    name: { ru: 'Улан Нуркасымов', en: 'Ulan Nurkasymov' },
    role: { ru: 'Преподаватель экономики и финансов', en: 'Economics and Finance Lecturer' },
    photo: null,
    bio: {
      ru: 'Преподаватель с международным академическим и практическим опытом в области экономики, финансов и управления. Сочетает современные методики с реальными кейсами из финансового сектора.\n\nОкончил Международный университет «Ала-Тоо» (специальность «Финансы и кредит»), продолжает PhD-исследование в КРСУ. Прошёл подготовку в Национальном институте финансового менеджмента Индии, работал руководителем проекта IFC, стажировался в Центральном банке Турции.\n\nПреподаёт программы международного уровня Cambridge IGCSE.',
      en: "A lecturer with international academic and practical experience in economics, finance, and management. Combines modern methods with real-world financial sector case studies.\n\nGraduated from Ala-Too International University (Finance & Credit) and is pursuing a PhD in Economics at the Kyrgyz-Russian Slavic University. Trained at India's National Institute of Financial Management, worked as an IFC project manager, and interned at the Central Bank of Turkey.\n\nTeaches internationally recognized Cambridge IGCSE programs.",
    },
  },
  {
    id: 'baktygul',
    group: 'general',
    name: { ru: 'Бактыгуль Асанова', en: 'Baktygul Asanova' },
    role: { ru: 'Преподаватель русского языка и литературы', en: 'Teacher of Russian Language and Literature' },
    photo: null,
    bio: {
      ru: 'Педагог с многолетним опытом и глубоким пониманием современного образовательного процесса. Более двух десятилетий занимается подготовкой студентов, уделяя особое внимание развитию культуры речи, критического мышления и навыков эффективной коммуникации.\n\nОкончила Кыргызский государственный национальный университет по специальности «Русский язык и литература», а также получила степень магистра в области менеджмента образования.\n\nНеоднократно удостаивалась профессиональных наград и благодарностей за высокий профессионализм и вклад в развитие образования.',
      en: "A teacher with extensive experience and a deep understanding of the modern educational process. She has been teaching for over two decades, focusing on developing oral communication skills, critical thinking, and effective communication.\n\nGraduated from the Kyrgyz State National University with a degree in Russian Language and Literature and a Master's in Educational Management.\n\nHas received numerous professional awards and recognitions for her high professionalism and contribution to education.",
    },
  },
  {
    id: 'nargul',
    group: 'general',
    name: { ru: 'Наргул Осмонова', en: 'Nargul Osmonova' },
    role: {
      ru: 'Доцент, кандидат филологических наук, преподаватель кыргызского языка',
      en: 'Associate Professor, PhD in Philology, Kyrgyz Language Instructor',
    },
    photo: null,
    bio: {
      ru: 'Опытный преподаватель и исследователь в области кыргызской филологии. В своей работе сочетает академическую подготовку с современными подходами к обучению, помогая студентам развивать культуру речи и критическое мышление.\n\nОкончила Жалал-Абадский государственный университет. Кандидат филологических наук; в 2024 году присвоено учёное звание доцента.\n\nМноголетняя научная и преподавательская деятельность позволяет создавать образовательную среду, ориентированную на профессиональный рост студентов.',
      en: 'An experienced teacher and researcher in Kyrgyz philology, combining academic training with modern teaching approaches to help students develop speech culture and critical thinking.\n\nGraduated from Jalal-Abad State University. Holds a PhD in Philology; awarded the title of Associate Professor in 2024.\n\nHer research and years of higher education experience create a student-centered learning environment focused on professional growth.',
    },
  },
  {
    id: 'zhursun',
    group: 'general',
    name: { ru: 'Журсун Орозалиева', en: 'Zhursun Orozalieva' },
    role: {
      ru: 'Кандидат филологических наук, преподаватель кыргызского языка',
      en: 'PhD in Philology, Kyrgyz Language & Literature Instructor',
    },
    photo: null,
    bio: {
      ru: 'Преподаватель с многолетним опытом научной и педагогической деятельности в области кыргызской филологии. Помогает студентам глубже понимать кыргызский язык, литературу и национальную культуру.\n\nОкончила КГНУ, получила степень магистра кыргызской литературы и завершила аспирантуру КГУ им. И. Арабаева. Кандидат филологических наук; регулярно участвует в конференциях и образовательных программах.\n\nАкадемический опыт и преданность профессии позволяют создавать современную образовательную среду для развития студентов.',
      en: "A teacher with extensive experience in Kyrgyz philology research and teaching. Helps students gain a deeper understanding of the Kyrgyz language, literature, and national culture.\n\nGraduated from KSNU, completed an MA in Kyrgyz Literature and postgraduate studies at I. Arabaev KSU. Holds a PhD in Philology; actively participates in professional conferences.\n\nHer academic experience and dedication enable her to create a modern learning environment focused on students' intellectual growth.",
    },
  },
  {
    id: 'samara',
    group: 'general',
    name: { ru: 'Самара Адил', en: 'Samara Adil' },
    role: { ru: 'Преподаватель истории и общественных дисциплин', en: 'History and Social Studies Teacher' },
    photo: null,
    bio: {
      ru: 'Педагог с многолетним опытом преподавания истории, помогающий студентам понимать взаимосвязь исторических событий, анализировать общественные процессы и развивать критическое мышление.\n\nОкончила Бишкекский гуманитарный университет им. К. Карасаева по специальности «Историко-архивоведение». Имеет опыт работы в образовательных учреждениях, руководства историческими кружками и внедрения цифровых образовательных инструментов.\n\nЗа вклад в развитие образования отмечена Почётной грамотой Центра образования Ленинского района г. Бишкек.',
      en: 'A teacher with extensive experience in history and social studies, helping students understand historical events, analyze social processes, and develop critical thinking.\n\nGraduated from the K. Karasayev Bishkek Humanitarian University with a degree in Historical and Archival Science. Experienced in implementing curriculum, leading history clubs, and using digital educational tools.\n\nAwarded the Certificate of Honor from the Education Center of the Leninsky District of Bishkek.',
    },
  },
  {
    id: 'munara',
    group: 'general',
    name: { ru: 'Мунара Бекболотова', en: 'Munara Bekbolotova' },
    role: { ru: 'Психолог, специалист по профориентации', en: 'Psychologist, Career Guidance Specialist' },
    photo: 'teachers/munara-bekbolotova.jpg',
    bio: {
      ru: 'Бакалавр психологии Istanbul University. Применяет методы КПТ, коучинг, современные инструменты профориентации. Обучается EMDR.\n\nБолее 9 лет опыта в образовательной среде. Психологическое сопровождение студентов, профориентация, диагностика, консультирование родителей.\n\nСпециализируется на подростковой психологии, развитии мягких навыков и профессиональном самоопределении.',
      en: "Bachelor's in Psychology from Istanbul University. Applies CBT, coaching, and modern career guidance tools. Currently training in EMDR.\n\nOver 9 years of experience in educational and psychological settings. Student support, career guidance, psychological assessment, and parent consultation.\n\nSpecializes in adolescent psychology, soft skills development, and career orientation.",
    },
  },
  {
    id: 'bakyt',
    group: 'general',
    name: { ru: 'Бакыт Молдокулов', en: 'Bakyt Moldokulov' },
    role: { ru: 'Преподаватель допризывной подготовки', en: 'Pre-conscription Training Instructor' },
    photo: null,
    bio: {
      ru: 'Специализируется на допризывной подготовке и военно-патриотическом воспитании молодёжи. Уделяет особое внимание формированию дисциплины, ответственности и лидерских качеств.\n\nОкончил Кыргызский государственный университет строительства, транспорта и архитектуры (квалификация инженера-механика). Регулярно повышает квалификацию по программам Министерства образования и науки КР.\n\nСовременные методики обучения позволяют создавать образовательную среду, готовящую студентов к ответственному выполнению гражданского долга.',
      en: 'Specializes in pre-conscription training and military-patriotic education. Focuses on developing discipline, responsibility, and leadership skills in students.\n\nGraduated from the Kyrgyz State University of Construction, Transport, and Architecture with a degree in mechanical engineering. Regularly completes professional development under Ministry of Education programs.\n\nModern teaching methods help foster civic responsibility and comprehensive student development.',
    },
  },
  {
    id: 'baktyar',
    group: 'general',
    name: { ru: 'Бактияр Абдылдаев', en: 'Baktyar Abdyldaev' },
    role: { ru: 'Преподаватель физической культуры', en: 'Physical Education Instructor' },
    photo: 'teachers/baktyar-abdyldaev.jpg',
    bio: {
      ru: 'Выпускник Кыргызской государственной академии физической культуры и спорта, педагогического факультета.\n\nТренер по футболу категории B (АФК/KФС). Основатель спортивного клуба «Восход» — развитие детско-юношеского спорта, подготовка юных спортсменов и популяризация массового спорта.\n\nФокусируется на современных методиках обучения, всестороннем развитии детей и воспитании личности через спорт.',
      en: 'Graduate of the Kyrgyz State Academy of Physical Culture and Sports, Faculty of Education.\n\nCategory B football coach (AFC/KFS). Founder of the Voskhod sports club — developing youth sports, training young athletes, and promoting mass sports.\n\nFocuses on modern teaching methods, the comprehensive development of children, and fostering personality through sports.',
    },
  },
];
