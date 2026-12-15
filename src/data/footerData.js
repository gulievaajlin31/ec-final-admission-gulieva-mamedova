// src/data/footerData.js
// Контакты приёмной комиссии и ссылки для подвала сайта.
// Тексты — объекты { ru, ky, en }, остальное (телефон, ссылки) общее для всех языков.

export const contacts = {
  phone: '+996226142222', // для ссылки tel:
  phoneDisplay: '+996 (226) 14-22-22',
  whatsapp: 'https://wa.me/996226142222',
  email: 'info@college.edu.kg', // как на college.edu.kg
  // Адрес, карта и часы работы — как на college.edu.kg
  address: {
    ru: 'г. Бишкек, ул. Сухэ-Батора, 23',
    ky: 'Бишкек ш., Сухэ-Батор к., 23',
    en: '23 Suhe Bator St., Bishkek',
  },
  mapUrl: 'https://maps.app.goo.gl/mHrpQ4hC1SJeACSf8', // Google Maps: ул. Сухэ-Батора, 23
  workHours: {
    ru: 'Пн–Пт 9:00–17:00, Сб–Вс выходной',
    ky: 'Дш–Жм 9:00–17:00, Иш–Жк дем алыш',
    en: 'Mon–Fri 9:00–17:00, Sat–Sun closed',
  },
};

// Соцсети — как на college.edu.kg. Брендовых иконок в lucide-react v1 нет,
// поэтому используем нейтральные иконки (iconName).
export const socials = [
  { id: 'instagram', label: 'Instagram', iconName: 'Camera', href: 'https://www.instagram.com/engineering.college.la/' },
  { id: 'telegram', label: 'Telegram', iconName: 'Send', href: 'https://t.me/+996226142222' },
  { id: 'whatsapp', label: 'WhatsApp', iconName: 'MessageCircle', href: contacts.whatsapp },
];

export const footerText = {
  about: {
    ru: 'Колледж E | C готовит специалистов в IT, дизайне и маркетинге: 70% практики, преподаватели из индустрии и гранты до 100%.',
    ky: 'E | C колледжи IT, дизайн жана маркетинг боюнча адистерди даярдайт: 70% практика, тармактан келген окутуучулар жана 100% чейин гранттар.',
    en: 'E | C College trains specialists in IT, design and marketing: 70% practice, teachers from the industry and grants of up to 100%.',
  },
};
