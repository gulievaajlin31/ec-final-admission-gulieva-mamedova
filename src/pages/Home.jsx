// src/pages/Home.jsx
// Главная страница приёмной комиссии E | C.
// Все тексты и даты берутся из src/data/homeData.js,
// строки интерфейса — из src/i18n/ui.js (на текущем языке через useLanguage).
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgePercent,
  Briefcase,
  CalendarDays,
  CircleCheck,
  Clock,
  Code,
  Flame,
  Handshake,
  Megaphone,
  Palette,
  Phone,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import {
  admissionStatus,
  hero,
  stats,
  keyDates,
  programs,
  benefits,
  steps,
} from '../data/homeData';
import { contacts } from '../data/footerData';
import ProgramModal from '../components/ProgramModal';
import { useLanguage } from '../i18n/LanguageContext';
import './Home.css';

// Строка iconName из данных → компонент lucide-react
const icons = {
  ShieldCheck,
  Code,
  Briefcase,
  Palette,
  Megaphone,
  Wrench,
  BadgePercent,
  Users,
  Handshake,
};

// ---------- Вспомогательные функции для дат ----------
const DAY_MS = 24 * 60 * 60 * 1000;

// '2027-03-01' → Date в локальном часовом поясе (а не в UTC)
function parseDate(value) {
  return new Date(`${value}T00:00:00`);
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

// Этап прошёл / идёт сейчас / скоро
function getStageState(item, today) {
  const start = parseDate(item.date);
  const end = parseDate(item.endDate ?? item.date);
  if (today > end) return 'past';
  if (today >= start) return 'current';
  return 'upcoming';
}

// Сколько дней осталось до даты (0, если дата уже прошла)
function getDaysLeft(value, today) {
  return Math.max(0, Math.ceil((parseDate(value) - today) / DAY_MS));
}

// ---------- Маленькие компоненты, получающие данные через props ----------

function StatusBadge({ status, label }) {
  return (
    <span className={`status-badge status-badge--${status}`}>
      <span className="status-badge__dot" aria-hidden="true" />
      {label}
    </span>
  );
}

function ApplyButton({ href, label, variant = 'primary' }) {
  const content = (
    <>
      {label}
      {variant !== 'secondary' && <ArrowRight size={20} aria-hidden="true" />}
    </>
  );
  const className = `home-btn home-btn--${variant}`;
  // Ссылки на другие страницы (/apply) — через роутер, чтобы учитывался basename на GitHub Pages;
  // якоря на этой же странице (#programs) — обычной ссылкой
  return href.startsWith('/') ? (
    <Link to={href} className={className}>
      {content}
    </Link>
  ) : (
    <a href={href} className={className}>
      {content}
    </a>
  );
}

function DateItem({ item, today }) {
  const { t, tr, formatDate } = useLanguage();
  const state = getStageState(item, today);
  return (
    <li className={`timeline__item timeline__item--${state}`}>
      <span className="timeline__marker" aria-hidden="true">
        {state === 'past' ? <CircleCheck size={18} /> : <CalendarDays size={18} />}
      </span>
      <div className="timeline__body">
        <div className="timeline__top">
          <time className="timeline__date" dateTime={item.date}>
            {formatDate(item.date)}
            {item.endDate && ` — ${formatDate(item.endDate)}`}
          </time>
          <span className="timeline__state">{t(`home.stage.${state}`)}</span>
        </div>
        <h3 className="timeline__title">{tr(item.title)}</h3>
        {item.note && <p className="timeline__note">{tr(item.note)}</p>}
      </div>
    </li>
  );
}

function ProgramCard({ program, onOpen }) {
  const { t, tr } = useLanguage();
  const Icon = icons[program.iconName];
  return (
    <article className="program-card">
      {program.popular && (
        <span className="program-card__badge">
          <Flame size={14} aria-hidden="true" /> {t('home.popular')}
        </span>
      )}
      <span className="program-card__icon" aria-hidden="true">
        {Icon && <Icon size={26} />}
      </span>
      <h3 className="program-card__title">{program.title}</h3>
      <p className="program-card__text">{tr(program.description)}</p>

      <ul className="program-card__tags">
        {program.tags.map((tag, index) => (
          <li key={index}>{tr(tag)}</li>
        ))}
      </ul>

      <p className="program-card__meta">
        <Clock size={16} aria-hidden="true" />
        <span>
          {tr(program.duration)} · {tr(program.base)}
        </span>
      </p>

      <button
        type="button"
        className="program-card__link"
        onClick={() => onOpen(program)}
        aria-haspopup="dialog"
      >
        {t('home.more')}{' '}
        <span className="visually-hidden">{t('home.moreAbout', { title: program.title })}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </button>
    </article>
  );
}

// ---------- Страница ----------

export default function Home() {
  const { t, tr, tp, formatDate } = useLanguage();
  // Направление, открытое в модальном окне «Подробнее» (null — окно закрыто)
  const [openedProgram, setOpenedProgram] = useState(null);
  const today = startOfToday();
  const daysLeft = getDaysLeft(admissionStatus.deadline, today);
  const isOpen = admissionStatus.status === 'open';

  return (
    <main className="home" id="top">
      {/* ===== Главный экран + статус приёма ===== */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="home__container hero__inner">
          <div className="hero__content">
            <StatusBadge
              status={admissionStatus.status}
              label={`${tr(admissionStatus.label)} · ${admissionStatus.year}`}
            />

            <h1 id="hero-title" className="hero__title">
              {tr(hero.title)} <span className="hero__highlight">{tr(hero.highlight)}</span>
            </h1>
            <p className="hero__subtitle">{tr(hero.subtitle)}</p>

            <div className="hero__actions" id="apply">
              <ApplyButton href={hero.primaryCta.href} label={tr(hero.primaryCta.label)} />
              <ApplyButton
                href={hero.secondaryCta.href}
                label={tr(hero.secondaryCta.label)}
                variant="secondary"
              />
            </div>

            <a href={`tel:${contacts.phone}`} className="hero__call">
              <Phone size={16} aria-hidden="true" />
              <span>{t('home.call', { phone: contacts.phoneDisplay })}</span>
            </a>
          </div>

          {/* Карточка с дедлайном — создаёт ощущение «не упусти» */}
          <aside className="status-card" aria-label={t('home.statusAria')}>
            <p className="status-card__label">{isOpen ? t('home.untilEnd') : t('home.status')}</p>
            {isOpen ? (
              <p className="status-card__days">
                {daysLeft} <span>{tp('unit.days', daysLeft)}</span>
              </p>
            ) : (
              <p className="status-card__days status-card__days--text">
                {tr(admissionStatus.label)}
              </p>
            )}
            <p className="status-card__deadline">
              {t('home.lastDay')} <strong>{formatDate(admissionStatus.deadline)}</strong>
            </p>
            <p className="status-card__seats">
              {t('home.seats')} <strong>{admissionStatus.seatsLeft}</strong>
            </p>
            <p className="status-card__desc">{tr(admissionStatus.description)}</p>
          </aside>
        </div>

        <ul className="home__container stats">
          {stats.map((stat) => (
            <li key={stat.id} className="stats__item">
              <span className="stats__value">{tr(stat.value)}</span>
              <span className="stats__label">{tr(stat.label)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ===== Направления ===== */}
      <section className="home__section" id="programs" aria-labelledby="programs-title">
        <div className="home__container">
          <header className="section-head">
            <h2 id="programs-title" className="section-head__title">
              {t('home.programsTitle')}
            </h2>
            <p className="section-head__text">{t('home.programsText')}</p>
          </header>

          <div className="programs-grid">
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} onOpen={setOpenedProgram} />
            ))}
          </div>

          <ProgramModal
            program={openedProgram}
            icon={openedProgram ? icons[openedProgram.iconName] : null}
            onClose={() => setOpenedProgram(null)}
          />
        </div>
      </section>

      {/* ===== Преимущества ===== */}
      <section className="home__section home__section--tinted" aria-labelledby="benefits-title">
        <div className="home__container">
          <header className="section-head">
            <h2 id="benefits-title" className="section-head__title">
              {t('home.benefitsTitle')}
            </h2>
          </header>

          <ul className="benefits">
            {benefits.map((benefit) => {
              const Icon = icons[benefit.iconName];
              return (
                <li key={benefit.id} className="benefit">
                  <span className="benefit__icon" aria-hidden="true">
                    {Icon && <Icon size={24} />}
                  </span>
                  <h3 className="benefit__title">{tr(benefit.title)}</h3>
                  <p className="benefit__text">{tr(benefit.text)}</p>
                </li>
              );
            })}
          </ul>

          {/* Наглядная полоска 70 / 30 */}
          <div className="ratio" role="img" aria-label={t('home.ratioAria')}>
            <div className="ratio__bar" aria-hidden="true">
              <span className="ratio__practice" style={{ width: '70%' }}>
                {t('home.ratioPractice')}
              </span>
              <span className="ratio__theory" style={{ width: '30%' }}>
                {t('home.ratioTheory')}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Ключевые даты ===== */}
      <section className="home__section" id="dates" aria-labelledby="dates-title">
        <div className="home__container">
          <header className="section-head">
            <h2 id="dates-title" className="section-head__title">
              {t('home.datesTitle')}
            </h2>
            <p className="section-head__text">{t('home.datesText')}</p>
          </header>

          <ol className="timeline">
            {keyDates.map((item) => (
              <DateItem key={item.id} item={item} today={today} />
            ))}
          </ol>
        </div>
      </section>

      {/* ===== Как поступить ===== */}
      <section className="home__section home__section--tinted" aria-labelledby="steps-title">
        <div className="home__container">
          <header className="section-head">
            <h2 id="steps-title" className="section-head__title">
              {t('home.stepsTitle')}
            </h2>
          </header>

          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.id} className="step">
                <span className="step__num">{index + 1}</span>
                <h3 className="step__title">{tr(step.title)}</h3>
                <p className="step__text">{tr(step.text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== Финальный призыв ===== */}
      <section className="home__section" aria-labelledby="cta-title">
        <div className="home__container">
          <div className="cta-banner">
            <div>
              <h2 id="cta-title" className="cta-banner__title">
                {t('home.ctaTitle')}
              </h2>
              <p className="cta-banner__text">
                {t('home.ctaText', { n: daysLeft, days: tp('unit.days', daysLeft) })}
              </p>
            </div>
            <ApplyButton
              href={hero.primaryCta.href}
              label={tr(hero.primaryCta.label)}
              variant="light"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
