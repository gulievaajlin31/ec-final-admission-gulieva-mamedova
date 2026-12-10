// src/pages/Home.jsx
// Главная страница приёмной комиссии E | C.
// Все тексты и даты берутся из src/data/homeData.js.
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

// '2027-03-01' → '1 марта 2027'
function formatDate(value) {
  return parseDate(value).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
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

// 1 день, 2 дня, 5 дней
function pluralDays(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'день';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'дня';
  return 'дней';
}

const stageLabels = {
  past: 'Завершён',
  current: 'Идёт сейчас',
  upcoming: 'Скоро',
};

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
  return (
    <a href={href} className={`home-btn home-btn--${variant}`}>
      {label}
      {variant !== 'secondary' && <ArrowRight size={20} aria-hidden="true" />}
    </a>
  );
}

function DateItem({ item, today }) {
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
          <span className="timeline__state">{stageLabels[state]}</span>
        </div>
        <h3 className="timeline__title">{item.title}</h3>
        {item.note && <p className="timeline__note">{item.note}</p>}
      </div>
    </li>
  );
}

function ProgramCard({ program }) {
  const Icon = icons[program.iconName];
  return (
    <article className="program-card">
      {program.popular && (
        <span className="program-card__badge">
          <Flame size={14} aria-hidden="true" /> Популярное
        </span>
      )}
      <span className="program-card__icon" aria-hidden="true">
        {Icon && <Icon size={26} />}
      </span>
      <h3 className="program-card__title">{program.title}</h3>
      <p className="program-card__text">{program.description}</p>

      <ul className="program-card__tags">
        {program.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <p className="program-card__meta">
        <Clock size={16} aria-hidden="true" />
        {program.duration} · {program.base}
      </p>

      <a href={program.href} className="program-card__link">
        Подробнее <span className="visually-hidden">о направлении {program.title}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </a>
    </article>
  );
}

// ---------- Страница ----------

export default function Home() {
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
              label={`${admissionStatus.label} · ${admissionStatus.year}`}
            />

            <h1 id="hero-title" className="hero__title">
              {hero.title} <span className="hero__highlight">{hero.highlight}</span>
            </h1>
            <p className="hero__subtitle">{hero.subtitle}</p>

            <div className="hero__actions" id="apply">
              <ApplyButton href={hero.primaryCta.href} label={hero.primaryCta.label} />
              <ApplyButton
                href={hero.secondaryCta.href}
                label={hero.secondaryCta.label}
                variant="secondary"
              />
            </div>

            <a href={`tel:${contacts.phone}`} className="hero__call">
              <Phone size={16} aria-hidden="true" />
              Есть вопросы? Позвоните: {contacts.phoneDisplay}
            </a>
          </div>

          {/* Карточка с дедлайном — создаёт ощущение «не упусти» */}
          <aside className="status-card" aria-label="Статус приёма">
            <p className="status-card__label">
              {isOpen ? 'До окончания приёма' : 'Статус приёма'}
            </p>
            {isOpen ? (
              <p className="status-card__days">
                {daysLeft} <span>{pluralDays(daysLeft)}</span>
              </p>
            ) : (
              <p className="status-card__days status-card__days--text">
                {admissionStatus.label}
              </p>
            )}
            <p className="status-card__deadline">
              Последний день подачи: <strong>{formatDate(admissionStatus.deadline)}</strong>
            </p>
            <p className="status-card__seats">
              Осталось мест: <strong>{admissionStatus.seatsLeft}</strong>
            </p>
            <p className="status-card__desc">{admissionStatus.description}</p>
          </aside>
        </div>

        <ul className="home__container stats">
          {stats.map((stat) => (
            <li key={stat.id} className="stats__item">
              <span className="stats__value">{stat.value}</span>
              <span className="stats__label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ===== Направления ===== */}
      <section className="home__section" id="programs" aria-labelledby="programs-title">
        <div className="home__container">
          <header className="section-head">
            <h2 id="programs-title" className="section-head__title">Направления обучения</h2>
            <p className="section-head__text">
              Пять востребованных профессий — выберите ту, что откликается вам.
            </p>
          </header>

          <div className="programs-grid">
            {programs.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== Преимущества ===== */}
      <section className="home__section home__section--tinted" aria-labelledby="benefits-title">
        <div className="home__container">
          <header className="section-head">
            <h2 id="benefits-title" className="section-head__title">Почему выбирают E | C</h2>
          </header>

          <ul className="benefits">
            {benefits.map((benefit) => {
              const Icon = icons[benefit.iconName];
              return (
                <li key={benefit.id} className="benefit">
                  <span className="benefit__icon" aria-hidden="true">
                    {Icon && <Icon size={24} />}
                  </span>
                  <h3 className="benefit__title">{benefit.title}</h3>
                  <p className="benefit__text">{benefit.text}</p>
                </li>
              );
            })}
          </ul>

          {/* Наглядная полоска 70 / 30 */}
          <div className="ratio" aria-label="Соотношение практики и теории: 70 на 30">
            <div className="ratio__bar">
              <span className="ratio__practice" style={{ width: '70%' }}>
                70% практика
              </span>
              <span className="ratio__theory" style={{ width: '30%' }}>
                30% теория
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Ключевые даты ===== */}
      <section className="home__section" id="dates" aria-labelledby="dates-title">
        <div className="home__container">
          <header className="section-head">
            <h2 id="dates-title" className="section-head__title">Ключевые даты приёма</h2>
            <p className="section-head__text">
              Отмечайте в календаре — подать заявку раньше выгоднее.
            </p>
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
            <h2 id="steps-title" className="section-head__title">Как поступить за 4 шага</h2>
          </header>

          <ol className="steps">
            {steps.map((step, index) => (
              <li key={step.id} className="step">
                <span className="step__num">{index + 1}</span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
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
                Гранты до 100% — успейте подать заявку
              </h2>
              <p className="cta-banner__text">
                Осталось {daysLeft} {pluralDays(daysLeft)}. Заявка ни к чему не обязывает.
              </p>
            </div>
            <ApplyButton href={hero.primaryCta.href} label={hero.primaryCta.label} variant="light" />
          </div>
        </div>
      </section>
    </main>
  );
}
