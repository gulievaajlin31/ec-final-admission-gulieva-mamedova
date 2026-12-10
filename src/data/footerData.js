// src/data/footerData.js
// Контакты приёмной комиссии и ссылки для подвала сайта.

export const contacts = {
  phone: '+996226142222', // для ссылки tel:
  phoneDisplay: '+996 (226) 14-22-22',
  whatsapp: 'https://wa.me/996226142222',
  email: 'admission@ec-college.kg', // TODO: заменить на реальные данные
  address: 'г. Бишкек, ул. Примерная, 1', // TODO: заменить на реальные данные
  mapUrl: 'https://maps.google.com/?q=Bishkek', // TODO: заменить на реальные данные
  workHours: 'Пн–Пт 9:00–18:00, Сб 10:00–15:00', // TODO: заменить на реальные данные
};

// Соцсети — заглушки. Брендовых иконок в lucide-react v1 нет,
// поэтому используем нейтральные иконки (iconName).
export const socials = [
  { id: 'instagram', label: 'Instagram', iconName: 'Camera', href: 'https://instagram.com/' }, // TODO: заменить на реальные данные
  { id: 'telegram', label: 'Telegram', iconName: 'Send', href: 'https://t.me/' }, // TODO: заменить на реальные данные
  { id: 'whatsapp', label: 'WhatsApp', iconName: 'MessageCircle', href: contacts.whatsapp },
];

export const footerText = {
  about:
    'Колледж E | C готовит специалистов в IT, дизайне и маркетинге: 70% практики, преподаватели из индустрии и гранты до 100%.',
};
