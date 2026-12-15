// src/components/TeacherAvatar.jsx
// Фото преподавателя, а если фото ещё нет — инициалы на градиенте цвета направления.
import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

// Цвет градиента зависит от группы: направление, руководство или общие предметы
const programColors = {
  'software-engineering': ['#1e5bd8', '#4f46e5'],
  cybersecurity: ['#0f766e', '#0e7490'],
  'it-management': ['#b45309', '#c2410c'],
  design: ['#be185d', '#9333ea'],
  marketing: ['#7c3aed', '#c026d3'],
  leadership: ['#13204a', '#1e5bd8'],
  general: ['#334155', '#475569'],
};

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
  const [from, to] = programColors[teacher.group] ?? programColors.general;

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
