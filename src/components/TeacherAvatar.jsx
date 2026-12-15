// src/components/TeacherAvatar.jsx
// Фото преподавателя, а если фото ещё нет — инициалы на градиенте цвета направления.
import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

// Градиент для инициалов (если фото не загрузилось)
const avatarColors = ['#13204a', '#1e5bd8'];

// «Нурлан Шайдуллаев» → «НШ»
function initialsOf(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');
}

export default function TeacherAvatar({ teacher, className = '' }) {
  const { t, tr } = useLanguage();
  const [failed, setFailed] = useState(false); // файл фото не нашёлся — показываем инициалы
  const name = tr(teacher.name);
  const [from, to] = avatarColors;

  if (teacher.photo && !failed) {
    return (
      <img
        className={`teacher-avatar ${className}`}
        // BASE_URL — папка сайта на GitHub Pages, файлы лежат в public/
        src={`${import.meta.env.BASE_URL}${teacher.photo}`}
        alt={t('teachers.photoAlt', { name })}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <span
      className={`teacher-avatar teacher-avatar--initials ${className}`}
      style={{ '--avatar-from': from, '--avatar-to': to }}
      aria-hidden="true"
    >
      {initialsOf(name)}
    </span>
  );
}
