// src/pages/Teachers.jsx
// Страница преподавателей: фильтр по направлению, сетка карточек,
// по клику на карточку — окно с фото, рассказом и цитатой (TeacherModal).
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { teachers } from '../data/teachersData';
import { programs } from '../data/homeData';
import { useLanguage } from '../i18n/LanguageContext';
import TeacherAvatar from '../components/TeacherAvatar';
import TeacherModal from '../components/TeacherModal';
import './Teachers.css';

// Фильтры: все, руководство, направления и общие предметы — только те, где есть преподаватели
const groups = ['leadership', ...programs.map((p) => p.id), 'general'];
const filters = ['all', ...groups.filter((id) => teachers.some((teacher) => teacher.group === id))];

const matchesFilter = (teacher, filter) => filter === 'all' || teacher.group === filter;

function TeacherCard({ teacher, onOpen }) {
  const { t, tr } = useLanguage();
  const name = tr(teacher.name);
  return (
    <article className="teacher-card">
      <div className="teacher-card__photo">
        <TeacherAvatar teacher={teacher} />
      </div>
      <div className="teacher-card__body">
        <p className="teacher-card__role">{tr(teacher.role)}</p>
        <h2 className="teacher-card__name">{name}</h2>
        {/* Цитата есть не у всех — тогда показываем начало биографии */}
        <p className="teacher-card__text">
          {teacher.quote ? `«${tr(teacher.quote)}»` : tr(teacher.bio).split('\n\n')[0]}
        </p>
        {/* Кнопка растянута на всю карточку (::after), но в разметке она одна */}
        <button
          type="button"
          className="teacher-card__button"
          onClick={() => onOpen(teacher)}
          aria-haspopup="dialog"
          aria-label={t('teachers.open', { name })}
        >
          {t('teachers.more')} <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export default function Teachers() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [openedTeacher, setOpenedTeacher] = useState(null);

  const visible = teachers.filter((teacher) => matchesFilter(teacher, filter));

  function filterLabel(id) {
    if (id === 'all') return t('teachers.all');
    if (id === 'leadership') return t('teachers.leadership');
    if (id === 'general') return t('teachers.general');
    return programs.find((p) => p.id === id).title;
  }

  return (
    <main className="teachers" id="top">
      <div className="teachers__container">
        <header className="teachers-head">
          <p className="teachers-head__eyebrow">{t('teachers.eyebrow')}</p>
          <h1 className="teachers-head__title">{t('teachers.title')}</h1>
          <p className="teachers-head__text">{t('teachers.text')}</p>
        </header>

        <div className="teachers-filters" role="group" aria-label={t('teachers.filter')}>
          {filters.map((id) => (
            <button
              key={id}
              type="button"
              className="teachers-filters__chip"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {filterLabel(id)}
            </button>
          ))}
        </div>

        <div className="teachers-grid">
          {visible.map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} onOpen={setOpenedTeacher} />
          ))}
        </div>

        <TeacherModal teacher={openedTeacher} onClose={() => setOpenedTeacher(null)} />
      </div>
    </main>
  );
}
