// src/components/ProgramModal.jsx
// Модальное окно «Подробнее» о направлении.
// Используем нативный <dialog>: showModal() сам ставит фокус внутрь окна,
// не даёт уйти табом на страницу под ним и закрывается по Esc.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  ClipboardCheck,
  Clock,
  Crosshair,
  FlaskConical,
  FolderOpen,
  GitBranch,
  Lightbulb,
  MapPin,
  MessagesSquare,
  MousePointerClick,
  Network,
  Percent,
  Rocket,
  SquareKanban,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { programDetails, programFacts } from '../data/programDetails';
import { useLanguage } from '../i18n/LanguageContext';
import './ProgramModal.css';

// Строка iconName из данных → компонент lucide-react
const featureIcons = {
  BadgeCheck,
  BookOpen,
  ClipboardCheck,
  Crosshair,
  FlaskConical,
  FolderOpen,
  GitBranch,
  Lightbulb,
  MessagesSquare,
  MousePointerClick,
  Network,
  Rocket,
  SquareKanban,
  TrendingUp,
  Users,
};

export default function ProgramModal({ program, icon: Icon, onClose }) {
  const { t, tr } = useLanguage();
  const dialogRef = useRef(null);
  const details = program ? programDetails[program.id] : null;

  // Открываем/закрываем окно вслед за выбранным направлением
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (details && !dialog.open) dialog.showModal();
    if (!details && dialog.open) dialog.close();
  }, [details]);

  // Клик по затемнённому фону вокруг окна закрывает его
  // (сам фон — это ::backdrop того же <dialog>, поэтому target === dialog)
  function handleClick(event) {
    if (event.target === dialogRef.current) dialogRef.current.close();
  }

  const titleId = 'program-modal-title';

  return (
    <dialog
      ref={dialogRef}
      className="program-modal"
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleClick}
    >
      {details && (
        <div className="program-modal__inner">
          <header className="program-modal__hero">
            <button
              type="button"
              className="program-modal__close"
              onClick={() => dialogRef.current.close()}
              aria-label={t('program.close')}
            >
              <X size={20} aria-hidden="true" />
            </button>

            <span className="program-modal__icon" aria-hidden="true">
              {Icon && <Icon size={28} />}
            </span>
            <p className="program-modal__eyebrow">
              {t('program.eyebrow')} · {program.title}
            </p>
            <h2 className="program-modal__title" id={titleId}>
              {tr(details.name)}
            </h2>
            <p className="program-modal__lead">{tr(details.lead)}</p>
          </header>

          <div className="program-modal__body">
            <dl className="program-modal__facts">
              <div>
                <dt>
                  <Clock size={16} aria-hidden="true" /> {t('program.duration')}
                </dt>
                <dd>{tr(program.duration)}</dd>
              </div>
              <div>
                <dt>
                  <Percent size={16} aria-hidden="true" /> {t('program.practice')}
                </dt>
                <dd>{programFacts.practice}</dd>
              </div>
              <div>
                <dt>
                  <MapPin size={16} aria-hidden="true" /> {t('program.format')}
                </dt>
                <dd>{tr(programFacts.format)}</dd>
              </div>
              <div>
                <dt>
                  <Award size={16} aria-hidden="true" /> {t('program.diploma')}
                </dt>
                <dd>{tr(programFacts.diploma)}</dd>
              </div>
            </dl>

            <section className="program-modal__section">
              <h3 className="program-modal__heading">{t('program.about')}</h3>
              <p className="program-modal__about">{tr(details.about)}</p>
              <ul className="program-modal__features">
                {details.features.map((feature) => {
                  const FeatureIcon = featureIcons[feature.iconName];
                  return (
                    <li key={feature.iconName} className="program-modal__feature">
                      <span className="program-modal__feature-icon" aria-hidden="true">
                        {FeatureIcon && <FeatureIcon size={20} />}
                      </span>
                      <h4>{tr(feature.title)}</h4>
                      <p>{tr(feature.text)}</p>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="program-modal__section">
              <h3 className="program-modal__heading">{t('program.curriculum')}</h3>
              <ol className="program-modal__semesters">
                {details.semesters.map((semester, index) => (
                  <li key={index} className="program-modal__semester">
                    <span className="program-modal__semester-num">
                      {t('program.semester', { n: String(index + 1).padStart(2, '0') })}
                    </span>
                    <h4>{tr(semester.title)}</h4>
                    <ul>
                      {semester.items.map((item, i) => (
                        <li key={i}>{tr(item)}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>

            <section className="program-modal__section">
              <h3 className="program-modal__heading">{t('program.careers')}</h3>
              <ul className="program-modal__careers">
                {details.careers.map((career, index) => (
                  <li key={index}>{tr(career)}</li>
                ))}
              </ul>
            </section>
          </div>

          <footer className="program-modal__footer">
            <p className="program-modal__source">{t('program.source')}</p>
            {/* Форма заявки откроется с уже выбранным направлением */}
            <Link
              to={`/apply?program=${program.id}`}
              className="program-modal__apply"
              onClick={() => dialogRef.current.close()}
            >
              {t('program.apply')} <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </footer>
        </div>
      )}
    </dialog>
  );
}
