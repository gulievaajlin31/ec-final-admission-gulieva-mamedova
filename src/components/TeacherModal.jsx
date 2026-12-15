// src/components/TeacherModal.jsx
// Окно с фото, информацией и цитатой преподавателя.
// Как и окно направления, построено на нативном <dialog>:
// фокус внутри окна, закрытие по Esc, крестику и клику по фону.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote, X } from 'lucide-react';
import { programs } from '../data/homeData';
import { useLanguage } from '../i18n/LanguageContext';
import TeacherAvatar from './TeacherAvatar';
import './TeacherModal.css';

export default function TeacherModal({ teacher, onClose }) {
  const { t, tr } = useLanguage();
  const dialogRef = useRef(null);
  // Если преподаватель ведёт направление — покажем ссылку на него
  const program = teacher ? programs.find((p) => p.id === teacher.group) : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (teacher && !dialog.open) dialog.showModal();
    if (!teacher && dialog.open) dialog.close();
  }, [teacher]);

  function handleClick(event) {
    if (event.target === dialogRef.current) dialogRef.current.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="teacher-modal"
      aria-labelledby="teacher-modal-name"
      onClose={onClose}
      onClick={handleClick}
    >
      {teacher && (
        <div className="teacher-modal__inner">
          <button
            type="button"
            className="teacher-modal__close"
            onClick={() => dialogRef.current.close()}
            aria-label={t('teachers.close')}
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="teacher-modal__photo">
            {/* key — чтобы при смене преподавателя сбросилось «фото не загрузилось» */}
            <TeacherAvatar key={teacher.id} teacher={teacher} className="teacher-modal__avatar" />
          </div>

          <div className="teacher-modal__content">
            <p className="teacher-modal__role">{tr(teacher.role)}</p>
            <h2 className="teacher-modal__name" id="teacher-modal-name">
              {tr(teacher.name)}
            </h2>

            {teacher.quote && (
              <blockquote className="teacher-modal__quote">
                <Quote size={28} className="teacher-modal__quote-icon" aria-hidden="true" />
                <p>{tr(teacher.quote)}</p>
              </blockquote>
            )}

            <section className="teacher-modal__section">
              <h3>{t('teachers.about')}</h3>
              {/* Абзацы биографии разделены пустой строкой (\n\n) */}
              {tr(teacher.bio)
                .split('\n\n')
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </section>

            {program && (
              <Link
                to="/#programs"
                className="teacher-modal__program"
                onClick={() => dialogRef.current.close()}
              >
                {t('teachers.programLink')}: {program.title}
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
