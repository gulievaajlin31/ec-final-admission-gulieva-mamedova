// src/data/programDetails.js
// Подробности о направлениях для модального окна «Подробнее».
// Источник: страницы направлений на https://college.edu.kg/academics/* (декабрь 2026).
// Ключи объекта совпадают с id в programs (src/data/homeData.js).
// Тексты — { ru, ky, en }; названия технологий и инструментов — общие строки.

// Факты, одинаковые для всех направлений (с сайта колледжа)
export const programFacts = {
  practice: '70%',
  format: { ru: 'Очно, Бишкек', ky: 'Күндүзгү, Бишкек', en: 'On campus, Bishkek' },
  diploma: { ru: 'Гос. образца', ky: 'Мамлекеттик үлгүдө', en: 'State-recognized' },
};

// Последний семестр у всех направлений — стажировка и Demo Day
const industry = (portfolio) => ({
  title: { ru: 'Индустрия', ky: 'Индустрия', en: 'Industry' },
  items: [
    { ru: 'Стажировка у партнёра', ky: 'Өнөктөштө стажировка', en: 'Internship at a partner company' },
    { ru: 'Дипломный проект', ky: 'Дипломдук долбоор', en: 'Graduation project' },
    portfolio,
    'Demo Day',
  ],
});

const portfolioAndInterviews = {
  ru: 'Портфолио и собеседования',
  ky: 'Портфолио жана маектешүүлөр',
  en: 'Portfolio and job interviews',
};

export const programDetails = {
  'software-engineering': {
    name: { ru: 'Программная инженерия', ky: 'Программалык инженерия', en: 'Software Engineering' },
    lead: {
      ru: 'Проектируй, разрабатывай, тестируй и поддерживай настоящие программные системы — вместе с командой и под ревью практиков.',
      ky: 'Чыныгы программалык системаларды долбоорло, иштеп чык, текшер жана колдо — команда менен жана практиктердин ревьюсу астында.',
      en: 'Design, build, test and maintain real software systems — together with a team and reviewed by practitioners.',
    },
    about: {
      ru: 'Студенты изучают проектирование, разработку, тестирование и поддержку масштабируемых систем с использованием современных языков и инструментов.',
      ky: 'Студенттер заманбап тилдерди жана куралдарды колдонуп, масштабдалуучу системаларды долбоорлоону, иштеп чыгууну, текшерүүнү жана колдоону үйрөнүшөт.',
      en: 'Students learn to design, develop, test and maintain scalable systems using modern languages and tools.',
    },
    features: [
      {
        iconName: 'Network',
        title: { ru: 'Системное мышление', ky: 'Системалуу ой жүгүртүү', en: 'Systems thinking' },
        text: {
          ru: 'Разбираешь сложную задачу на части и собираешь рабочее решение.',
          ky: 'Татаал маселени бөлүктөргө ажыратып, иштеген чечимди чогултасың.',
          en: 'Break a complex problem into parts and assemble a working solution.',
        },
      },
      {
        iconName: 'GitBranch',
        title: { ru: 'Командная разработка', ky: 'Командалык иштеп чыгуу', en: 'Team development' },
        text: {
          ru: 'Git, код-ревью, методологии и управление проектами — как в индустрии.',
          ky: 'Git, код-ревью, методологиялар жана долбоорлорду башкаруу — индустриядагыдай.',
          en: 'Git, code review, methodologies and project management — just like in industry.',
        },
      },
      {
        iconName: 'Rocket',
        title: { ru: 'Реальные продукты', ky: 'Чыныгы продуктылар', en: 'Real products' },
        text: {
          ru: 'Выпускники готовы создавать цифровые решения в динамичной среде.',
          ky: 'Бүтүрүүчүлөр динамикалуу чөйрөдө санариптик чечимдерди түзүүгө даяр.',
          en: 'Graduates are ready to build digital solutions in a fast-moving environment.',
        },
      },
    ],
    semesters: [
      {
        title: { ru: 'Основы', ky: 'Негиздер', en: 'Foundations' },
        items: [
          { ru: 'Алгоритмы и Python', ky: 'Алгоритмдер жана Python', en: 'Algorithms and Python' },
          { ru: 'Git и командная работа', ky: 'Git жана командалык иш', en: 'Git and teamwork' },
          'HTML, CSS, JavaScript',
          { ru: 'Английский для IT', ky: 'IT үчүн англис тили', en: 'English for IT' },
        ],
      },
      {
        title: { ru: 'Веб и данные', ky: 'Веб жана маалыматтар', en: 'Web and data' },
        items: [
          { ru: 'React и фронтенд', ky: 'React жана фронтенд', en: 'React and front end' },
          { ru: 'Базы данных и SQL', ky: 'Маалымат базалары жана SQL', en: 'Databases and SQL' },
          { ru: 'ООП и паттерны', ky: 'ООП жана паттерндер', en: 'OOP and design patterns' },
          { ru: 'Проект: LMS для школы', ky: 'Долбоор: мектеп үчүн LMS', en: 'Project: an LMS for a school' },
        ],
      },
      {
        title: { ru: 'Бэкенд и качество', ky: 'Бэкенд жана сапат', en: 'Back end and quality' },
        items: [
          { ru: 'API и микросервисы', ky: 'API жана микросервистер', en: 'APIs and microservices' },
          { ru: 'Тестирование и QA', ky: 'Тестирлөө жана QA', en: 'Testing and QA' },
          'DevOps, Docker, CI/CD',
          { ru: 'Мобильная разработка', ky: 'Мобилдик иштеп чыгуу', en: 'Mobile development' },
        ],
      },
      industry(portfolioAndInterviews),
    ],
    careers: [
      { ru: 'Front-end разработчик', ky: 'Front-end иштеп чыгуучу', en: 'Front-end developer' },
      { ru: 'Back-end разработчик', ky: 'Back-end иштеп чыгуучу', en: 'Back-end developer' },
      { ru: 'Full-stack разработчик', ky: 'Full-stack иштеп чыгуучу', en: 'Full-stack developer' },
      { ru: 'DevOps инженер', ky: 'DevOps инженер', en: 'DevOps engineer' },
      { ru: 'QA инженер', ky: 'QA инженер', en: 'QA engineer' },
      { ru: 'Mobile-разработчик', ky: 'Mobile иштеп чыгуучу', en: 'Mobile developer' },
      { ru: 'UI/UX дизайнер', ky: 'UI/UX дизайнер', en: 'UI/UX designer' },
      { ru: 'Программист', ky: 'Программист', en: 'Programmer' },
    ],
  },

  cybersecurity: {
    name: { ru: 'Кибербезопасность', ky: 'Киберкоопсуздук', en: 'Cybersecurity' },
    lead: {
      ru: 'Защищай системы и данные: этичный хакинг, сетевая безопасность, криптография и управление рисками на реальных кейсах.',
      ky: 'Системаларды жана маалыматтарды корго: этикалык хакинг, тармак коопсуздугу, криптография жана тобокелдиктерди башкаруу чыныгы кейстерде.',
      en: 'Protect systems and data: ethical hacking, network security, cryptography and risk management on real cases.',
    },
    about: {
      ru: 'Студенты осваивают сетевую безопасность, тестирование на проникновение и реагирование на инциденты в собственной лаборатории колледжа.',
      ky: 'Студенттер колледждин өз лабораториясында тармак коопсуздугун, кирүүгө тестирлөөнү жана инциденттерге жооп берүүнү үйрөнүшөт.',
      en: "Students master network security, penetration testing and incident response in the college's own lab.",
    },
    features: [
      {
        iconName: 'Crosshair',
        title: { ru: 'Мышление атакующего', ky: 'Чабуулчунун ой жүгүртүүсү', en: "An attacker's mindset" },
        text: {
          ru: 'Учишься находить уязвимости раньше, чем это сделает злоумышленник.',
          ky: 'Осалдыктарды кара ниет адамдан мурун табууну үйрөнөсүң.',
          en: 'Learn to find vulnerabilities before an attacker does.',
        },
      },
      {
        iconName: 'FlaskConical',
        title: { ru: 'Лабораторная практика', ky: 'Лабораториялык практика', en: 'Hands-on lab' },
        text: {
          ru: 'Пентест, SOC-мониторинг и расследование инцидентов в безопасной среде.',
          ky: 'Пентест, SOC-мониторинг жана инциденттерди иликтөө коопсуз чөйрөдө.',
          en: 'Pentesting, SOC monitoring and incident investigation in a safe environment.',
        },
      },
      {
        iconName: 'ClipboardCheck',
        title: { ru: 'Отраслевые стандарты', ky: 'Тармактык стандарттар', en: 'Industry standards' },
        text: {
          ru: 'Работаешь по тем же протоколам и чек-листам, что и индустрия.',
          ky: 'Индустриядагыдай эле протоколдор жана чек-листтер менен иштейсиң.',
          en: 'Work with the same protocols and checklists the industry uses.',
        },
      },
    ],
    semesters: [
      {
        title: { ru: 'Основы', ky: 'Негиздер', en: 'Foundations' },
        items: [
          { ru: 'Сети и протоколы', ky: 'Тармактар жана протоколдор', en: 'Networks and protocols' },
          { ru: 'Linux и командная строка', ky: 'Linux жана буйрук сабы', en: 'Linux and the command line' },
          { ru: 'Основы криптографии', ky: 'Криптографиянын негиздери', en: 'Cryptography basics' },
          { ru: 'Английский для IT', ky: 'IT үчүн англис тили', en: 'English for IT' },
        ],
      },
      {
        title: { ru: 'Защита систем', ky: 'Системаларды коргоо', en: 'Securing systems' },
        items: [
          { ru: 'Сетевая безопасность', ky: 'Тармак коопсуздугу', en: 'Network security' },
          { ru: 'Безопасность веб-приложений', ky: 'Веб-тиркемелердин коопсуздугу', en: 'Web application security' },
          { ru: 'Управление рисками', ky: 'Тобокелдиктерди башкаруу', en: 'Risk management' },
          { ru: 'Проект: аудит сети', ky: 'Долбоор: тармак аудити', en: 'Project: a network audit' },
        ],
      },
      {
        title: { ru: 'Атака и защита', ky: 'Чабуул жана коргонуу', en: 'Attack and defense' },
        items: [
          { ru: 'Этичный хакинг', ky: 'Этикалык хакинг', en: 'Ethical hacking' },
          { ru: 'SOC и мониторинг', ky: 'SOC жана мониторинг', en: 'SOC and monitoring' },
          { ru: 'Реагирование на инциденты', ky: 'Инциденттерге жооп берүү', en: 'Incident response' },
          { ru: 'Форензика', ky: 'Форензика', en: 'Digital forensics' },
        ],
      },
      industry({
        ru: 'Подготовка к сертификации',
        ky: 'Сертификацияга даярдануу',
        en: 'Certification prep',
      }),
    ],
    careers: [
      'Pentester',
      { ru: 'SOC-аналитик', ky: 'SOC-аналитик', en: 'SOC analyst' },
      { ru: 'Инженер по сетевой безопасности', ky: 'Тармак коопсуздугу боюнча инженер', en: 'Network security engineer' },
      { ru: 'Консультант по ИБ', ky: 'Маалымат коопсуздугу боюнча консультант', en: 'Information security consultant' },
      { ru: 'Специалист по форензике', ky: 'Форензика боюнча адис', en: 'Forensics specialist' },
      { ru: 'DevSecOps инженер', ky: 'DevSecOps инженер', en: 'DevSecOps engineer' },
    ],
  },

  'it-management': {
    name: {
      ru: 'Менеджмент в цифровой экономике',
      ky: 'Санариптик экономикадагы менеджмент',
      en: 'Management in the Digital Economy',
    },
    lead: {
      ru: 'Управляй командами, проектами и бизнес-процессами — лидерство, коммуникация и анализ результатов на практике.',
      ky: 'Командаларды, долбоорлорду жана бизнес-процесстерди башкар — лидерлик, коммуникация жана натыйжаларды талдоо практикада.',
      en: 'Lead teams, projects and business processes — leadership, communication and results analysis in practice.',
    },
    about: {
      ru: 'Студенты изучают проектный менеджмент, операционные процессы и работу с данными для принятия решений.',
      ky: 'Студенттер долбоорлук менеджментти, операциялык процесстерди жана чечим кабыл алуу үчүн маалыматтар менен иштөөнү үйрөнүшөт.',
      en: 'Students study project management, operations and working with data to make decisions.',
    },
    features: [
      {
        iconName: 'Users',
        title: { ru: 'Лидерство', ky: 'Лидерлик', en: 'Leadership' },
        text: {
          ru: 'Ведёшь команду от постановки задачи до результата.',
          ky: 'Команданы маселени коюудан натыйжага чейин жетектейсиң.',
          en: 'Lead a team from setting the task to delivering the result.',
        },
      },
      {
        iconName: 'SquareKanban',
        title: { ru: 'Проектная работа', ky: 'Долбоордук иш', en: 'Project work' },
        text: {
          ru: 'Agile, Scrum и реальные проекты с дедлайнами и бюджетом.',
          ky: 'Agile, Scrum жана мөөнөтү, бюджети бар чыныгы долбоорлор.',
          en: 'Agile, Scrum and real projects with deadlines and budgets.',
        },
      },
      {
        iconName: 'MessagesSquare',
        title: { ru: 'Деловая коммуникация', ky: 'Иштиктүү коммуникация', en: 'Business communication' },
        text: {
          ru: 'Переговоры, презентации и работа с заинтересованными сторонами.',
          ky: 'Сүйлөшүүлөр, презентациялар жана кызыкдар тараптар менен иштөө.',
          en: 'Negotiations, presentations and working with stakeholders.',
        },
      },
    ],
    semesters: [
      {
        title: { ru: 'Основы', ky: 'Негиздер', en: 'Foundations' },
        items: [
          { ru: 'Основы менеджмента', ky: 'Менеджменттин негиздери', en: 'Management basics' },
          { ru: 'Финансовая грамотность', ky: 'Финансылык сабаттуулук', en: 'Financial literacy' },
          { ru: 'Деловые коммуникации', ky: 'Иштиктүү коммуникациялар', en: 'Business communication' },
          { ru: 'Английский для бизнеса', ky: 'Бизнес үчүн англис тили', en: 'English for business' },
        ],
      },
      {
        title: { ru: 'Проекты', ky: 'Долбоорлор', en: 'Projects' },
        items: [
          { ru: 'Проектный менеджмент', ky: 'Долбоордук менеджмент', en: 'Project management' },
          'Agile & Scrum',
          { ru: 'Аналитика данных', ky: 'Маалыматтар аналитикасы', en: 'Data analytics' },
          { ru: 'Проект: запуск продукта', ky: 'Долбоор: продуктуну ишке киргизүү', en: 'Project: a product launch' },
        ],
      },
      {
        title: { ru: 'Операции', ky: 'Операциялар', en: 'Operations' },
        items: [
          { ru: 'Операционный менеджмент', ky: 'Операциялык менеджмент', en: 'Operations management' },
          { ru: 'HR и командообразование', ky: 'HR жана команда түзүү', en: 'HR and team building' },
          { ru: 'Маркетинг для менеджеров', ky: 'Менеджерлер үчүн маркетинг', en: 'Marketing for managers' },
          { ru: 'Переговоры', ky: 'Сүйлөшүүлөр', en: 'Negotiation' },
        ],
      },
      industry(portfolioAndInterviews),
    ],
    careers: [
      { ru: 'Менеджер проектов', ky: 'Долбоорлор менеджери', en: 'Project manager' },
      { ru: 'Operations-менеджер', ky: 'Operations-менеджер', en: 'Operations manager' },
      'Team Lead',
      'Business Development',
      { ru: 'Предприниматель', ky: 'Ишкер', en: 'Entrepreneur' },
      { ru: 'Продакт-менеджер', ky: 'Продакт-менеджер', en: 'Product manager' },
    ],
  },

  design: {
    name: { ru: 'Дизайн вокруг человека', ky: 'Адамга багытталган дизайн', en: 'Human-Centered Design' },
    lead: {
      ru: 'Графический и цифровой дизайн, брендинг и UX/UI — создавай продукты, ориентированные на человека.',
      ky: 'Графикалык жана санариптик дизайн, брендинг жана UX/UI — адамга багытталган продуктыларды түз.',
      en: 'Graphic and digital design, branding and UX/UI — create products built around people.',
    },
    about: {
      ru: 'Студенты проходят весь путь от исследования пользователей до готового интерфейса и фирменного стиля.',
      ky: 'Студенттер колдонуучуларды изилдөөдөн даяр интерфейске жана фирмалык стилге чейинки бүт жолду басып өтүшөт.',
      en: 'Students go all the way from user research to a finished interface and brand identity.',
    },
    features: [
      {
        iconName: 'Lightbulb',
        title: { ru: 'Дизайн-мышление', ky: 'Дизайн-ой жүгүртүү', en: 'Design thinking' },
        text: {
          ru: 'Исследуешь пользователя прежде, чем рисовать решение.',
          ky: 'Чечимди тартуудан мурун колдонуучуну изилдейсиң.',
          en: 'Research the user before you draw the solution.',
        },
      },
      {
        iconName: 'MousePointerClick',
        title: { ru: 'UX/UI практика', ky: 'UX/UI практикасы', en: 'UX/UI practice' },
        text: {
          ru: 'Прототипирование, тестирование и работа в Figma как в продуктовой команде.',
          ky: 'Прототиптөө, тестирлөө жана Figma менен продукт командасындагыдай иштөө.',
          en: 'Prototyping, testing and working in Figma like a product team.',
        },
      },
      {
        iconName: 'FolderOpen',
        title: { ru: 'Портфолио с первого курса', ky: 'Биринчи курстан портфолио', en: 'A portfolio from year one' },
        text: {
          ru: 'Каждый проект пополняет портфолио для работодателей.',
          ky: 'Ар бир долбоор иш берүүчүлөр үчүн портфолиону толуктайт.',
          en: 'Every project adds to a portfolio for employers.',
        },
      },
    ],
    semesters: [
      {
        title: { ru: 'Основы', ky: 'Негиздер', en: 'Foundations' },
        items: [
          { ru: 'Основы композиции и цвета', ky: 'Композиция жана түс негиздери', en: 'Composition and color' },
          { ru: 'Типографика', ky: 'Типографика', en: 'Typography' },
          'Figma',
          { ru: 'Английский для дизайна', ky: 'Дизайн үчүн англис тили', en: 'English for design' },
        ],
      },
      {
        title: { ru: 'UX/UI', ky: 'UX/UI', en: 'UX/UI' },
        items: [
          { ru: 'Исследование пользователей', ky: 'Колдонуучуларды изилдөө', en: 'User research' },
          { ru: 'Прототипирование', ky: 'Прототиптөө', en: 'Prototyping' },
          { ru: 'UI-системы', ky: 'UI-системалар', en: 'UI systems' },
          { ru: 'Проект: мобильное приложение', ky: 'Долбоор: мобилдик тиркеме', en: 'Project: a mobile app' },
        ],
      },
      {
        title: { ru: 'Бренд и моушн', ky: 'Бренд жана моушн', en: 'Brand and motion' },
        items: [
          { ru: 'Брендинг и айдентика', ky: 'Брендинг жана айдентика', en: 'Branding and identity' },
          { ru: 'Моушн-дизайн', ky: 'Моушн-дизайн', en: 'Motion design' },
          { ru: 'Дизайн-системы', ky: 'Дизайн-системалар', en: 'Design systems' },
          { ru: 'Веб-дизайн', ky: 'Веб-дизайн', en: 'Web design' },
        ],
      },
      industry({ ru: 'Портфолио-ревью', ky: 'Портфолио-ревью', en: 'Portfolio review' }),
    ],
    careers: [
      { ru: 'UI/UX дизайнер', ky: 'UI/UX дизайнер', en: 'UI/UX designer' },
      { ru: 'Продуктовый дизайнер', ky: 'Продукт дизайнери', en: 'Product designer' },
      { ru: 'Бренд-дизайнер', ky: 'Бренд-дизайнер', en: 'Brand designer' },
      { ru: 'Моушн-дизайнер', ky: 'Моушн-дизайнер', en: 'Motion designer' },
      { ru: 'Арт-директор', ky: 'Арт-директор', en: 'Art director' },
    ],
  },

  marketing: {
    name: { ru: 'Маркетинг нового поколения', ky: 'Жаңы муундун маркетинги', en: 'Next-Generation Marketing' },
    lead: {
      ru: 'Цифровой маркетинг, соцсети, построение бренда и поведение потребителей — превращай идеи в результат.',
      ky: 'Санариптик маркетинг, социалдык тармактар, бренд куруу жана керектөөчүлөрдүн жүрүм-туруму — идеяларды натыйжага айлант.',
      en: 'Digital marketing, social media, brand building and consumer behavior — turn ideas into results.',
    },
    about: {
      ru: 'Студенты учатся строить бренд, запускать кампании и читать данные, чтобы принимать решения.',
      ky: 'Студенттер бренд курууну, кампанияларды ишке киргизүүнү жана чечим кабыл алуу үчүн маалыматтарды окууну үйрөнүшөт.',
      en: 'Students learn to build a brand, launch campaigns and read data to make decisions.',
    },
    features: [
      {
        iconName: 'BookOpen',
        title: { ru: 'Сторителлинг', ky: 'Сторителлинг', en: 'Storytelling' },
        text: {
          ru: 'Превращаешь идею бренда в контент, который работает.',
          ky: 'Бренддин идеясын иштеген контентке айлантасың.',
          en: "Turn a brand's idea into content that works.",
        },
      },
      {
        iconName: 'TrendingUp',
        title: { ru: 'Performance-мышление', ky: 'Performance-ой жүгүртүү', en: 'Performance mindset' },
        text: {
          ru: 'Запускаешь кампании и измеряешь результат в цифрах.',
          ky: 'Кампанияларды ишке киргизип, натыйжаны сандар менен өлчөйсүң.',
          en: 'Launch campaigns and measure the results in numbers.',
        },
      },
      {
        iconName: 'BadgeCheck',
        title: { ru: 'Реальные бренды', ky: 'Чыныгы бренддер', en: 'Real brands' },
        text: {
          ru: 'Работаешь над кампаниями для партнёров колледжа.',
          ky: 'Колледждин өнөктөштөрү үчүн кампаниялардын үстүндө иштейсиң.',
          en: "Work on campaigns for the college's partners.",
        },
      },
    ],
    semesters: [
      {
        title: { ru: 'Основы', ky: 'Негиздер', en: 'Foundations' },
        items: [
          { ru: 'Основы маркетинга', ky: 'Маркетингдин негиздери', en: 'Marketing basics' },
          { ru: 'Копирайтинг', ky: 'Копирайтинг', en: 'Copywriting' },
          'SMM',
          { ru: 'Английский для маркетинга', ky: 'Маркетинг үчүн англис тили', en: 'English for marketing' },
        ],
      },
      {
        title: { ru: 'Цифровой маркетинг', ky: 'Санариптик маркетинг', en: 'Digital marketing' },
        items: [
          { ru: 'Performance-реклама', ky: 'Performance-жарнама', en: 'Performance advertising' },
          { ru: 'SEO и контент-маркетинг', ky: 'SEO жана контент-маркетинг', en: 'SEO and content marketing' },
          { ru: 'Аналитика данных', ky: 'Маалыматтар аналитикасы', en: 'Data analytics' },
          { ru: 'Проект: кампания бренда', ky: 'Долбоор: бренд кампаниясы', en: 'Project: a brand campaign' },
        ],
      },
      {
        title: { ru: 'Бренд', ky: 'Бренд', en: 'Brand' },
        items: [
          { ru: 'Брендинг и позиционирование', ky: 'Брендинг жана позициялоо', en: 'Branding and positioning' },
          { ru: 'Поведение потребителей', ky: 'Керектөөчүлөрдүн жүрүм-туруму', en: 'Consumer behavior' },
          { ru: 'Медиапланирование', ky: 'Медиапландоо', en: 'Media planning' },
          { ru: 'Email-маркетинг', ky: 'Email-маркетинг', en: 'Email marketing' },
        ],
      },
      industry({ ru: 'Портфолио кампаний', ky: 'Кампаниялар портфолиосу', en: 'Campaign portfolio' }),
    ],
    careers: [
      { ru: 'SMM-менеджер', ky: 'SMM-менеджер', en: 'SMM manager' },
      { ru: 'Performance-маркетолог', ky: 'Performance-маркетолог', en: 'Performance marketer' },
      { ru: 'Бренд-менеджер', ky: 'Бренд-менеджер', en: 'Brand manager' },
      { ru: 'Контент-маркетолог', ky: 'Контент-маркетолог', en: 'Content marketer' },
      { ru: 'Маркетинг-аналитик', ky: 'Маркетинг-аналитик', en: 'Marketing analyst' },
    ],
  },
};
