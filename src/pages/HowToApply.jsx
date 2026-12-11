// src/pages/HowToApply.jsx
// Страница «Как поступить / О приёмной комиссии».
// Все тексты, сроки и документы берутся из src/data/howToApplyData.js.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileText,
  Footprints,
  GraduationCap,
  Lightbulb,
  MapPin,
  Medal,
  MessageCircle,
  PartyPopper,
  PencilLine,
  Phone,
  Timer,
  Trophy,
  Users,
} from 'lucide-react';
import WalkerScene from '../components/WalkingStudent';
import Reveal from '../components/Reveal';
import {
  howToApplyHero,
  admissionSteps,
  finish,
  requiredDocuments,
  reviewTimeline,
  tuition,
  aboutCollege,
  faq,
  applyLink,
} from '../data/howToApplyData';
import './HowToApply.css';

// Строка iconName из данных → компонент lucide-react
const icons = {
  ClipboardCheck,
  FileText,
  GraduationCap,
  MapPin,
  Medal,
  MessageCircle,
  PencilLine,
  Phone,
  Timer,
  Trophy,
  Users,
};

// 1 документ, 2 документа, 5 документов
function pluralDocs(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'документ';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return 'документа';
  return 'документов';
}

// ---------- Кнопка подачи заявки (используется дважды) ----------
function ApplyLink({ variant = 'primary' }) {
  return (
    <Link to={applyLink.to} className={`hta-btn hta-btn--${variant}`}>
      {applyLink.label}
      <ArrowRight size={20} aria-hidden="true" className="hta-btn__arrow" />
    </Link>
  );
}

// ---------- Один этап маршрута ----------
// Нечётные шаги — слева, чётные — справа, между ними пунктирная «тропинка».
function StepCard({ step, index }) {
  const Icon = icons[step.iconName];
  const side = index % 2 === 0 ? 'left' : 'right';

  return (
    <Reveal
      as="li"
      from={side}
      className={`hta-step hta-step--${side}`}
      style={{ '--step-tone': `var(--hta-tone-${index + 1})` }}
    >
      {/* Пунктир от предыдущего шага к этому */}
      {index > 0 && (
        <svg
          className={`hta-step__path hta-step__path--to-${side}`}
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d={side === 'right' ? 'M0 0 C0 28 100 12 100 40' : 'M100 0 C100 28 0 12 0 40'}
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}

      <span className="hta-step__num" aria-hidden="true">
        {index + 1}
      </span>

      <div className="hta-step__body">
        <div className="hta-step__top">
          <span className="hta-step__day">{step.day}</span>
          {Icon && <Icon size={18} aria-hidden="true" className="hta-step__icon" />}
        </div>
        <h3 className="hta-step__title">
          <span className="visually-hidden">Шаг {index + 1}. </span>
          {step.title}
        </h3>
        <p className="hta-step__text">{step.text}</p>
        {step.tip && (
          <p className="hta-step__tip">
            <Lightbulb size={16} aria-hidden="true" />
            {step.tip}
          </p>
        )}
      </div>
    </Reveal>
  );
}

// ---------- Чек-лист документов ----------
function DocumentsChecklist() {
  // id отмеченных документов
  const [checked, setChecked] = useState([]);

  const toggle = (id) =>
    setChecked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const total = requiredDocuments.length;
  const done = checked.length;
  const allDone = done === total;
  const percent = Math.round((done / total) * 100);

  return (
    <div className="hta-docs">
      <Reveal className="hta-docs__intro">
        <p className="hta-eyebrow">Необходимые документы</p>
        <h2 id="hta-docs-title" className="hta-section-title">
          Соберите папку и отметьте готовое
        </h2>
        <p className="hta-section-text">
          Нажимайте на документ, чтобы отметить его. Отметки видите только вы.
        </p>

        <div className="hta-progress" aria-live="polite">
          <div className="hta-progress__row">
            <span>
              Собрано <strong>{done}</strong> из {total}
            </span>
            <span>{percent}%</span>
          </div>
          <div
            className="hta-progress__bar"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={done}
            aria-label="Сколько документов собрано"
          >
            <span style={{ width: `${percent}%` }} />
          </div>
          <p className={`hta-progress__msg ${allDone ? 'is-done' : ''}`}>
            {allDone ? (
              <>
                <PartyPopper size={18} aria-hidden="true" />
                Всё готово! Можно нести в приёмную комиссию.
              </>
            ) : (
              `Осталось ${total - done} ${pluralDocs(total - done)}`
            )}
          </p>
        </div>
      </Reveal>

      <ul className="hta-docs__list">
        {requiredDocuments.map((doc, index) => {
          const isChecked = checked.includes(doc.id);
          return (
            <Reveal as="li" key={doc.id} delay={index * 70}>
              <button
                type="button"
                className={`hta-doc ${isChecked ? 'is-checked' : ''}`}
                aria-pressed={isChecked}
                onClick={() => toggle(doc.id)}
              >
                <span className="hta-doc__box" aria-hidden="true">
                  <Check size={16} strokeWidth={3} />
                </span>
                {doc.title}
              </button>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}

// ---------- Страница ----------
export default function HowToApply() {
  return (
    <main className="hta" id="top">
      {/* ===== Главный экран с шагающим абитуриентом ===== */}
      <section className="hta-hero" aria-labelledby="hta-title">
        <div className="hta-container hta-hero__inner">
          <div className="hta-hero__content">
            <p className="hta-eyebrow hta-hero__eyebrow">
              <Footprints size={16} aria-hidden="true" />
              {howToApplyHero.eyebrow}
            </p>
            <h1 id="hta-title" className="hta-hero__title">
              <span className="hta-hero__line">{howToApplyHero.title}</span>
              <span className="hta-hero__line hta-hero__highlight">{howToApplyHero.highlight}</span>
            </h1>
            <p className="hta-hero__subtitle">{howToApplyHero.subtitle}</p>

            <div className="hta-hero__actions">
              <ApplyLink />
              <a href="#hta-route" className="hta-btn hta-btn--ghost">
                Смотреть маршрут
                <ArrowDown size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hta-hero__scene">
            <WalkerScene variant="loop" />
            <span className="hta-hero__badge">
              <strong>{howToApplyHero.totalDays}</strong> дней
              <small>до решения</small>
            </span>
          </div>
        </div>
      </section>

      {/* ===== Маршрут поступления + сроки ===== */}
      <section className="hta-section hta-section--tint" id="hta-route" aria-labelledby="hta-route-title">
        <div className="hta-container hta-route">
          <div className="hta-route__main">
            <Reveal as="header" className="hta-head">
              <p className="hta-eyebrow">Маршрут абитуриента</p>
              <h2 id="hta-route-title" className="hta-section-title">
                Как поступить: шаг за шагом
              </h2>
            </Reveal>

            <div className="hta-map">
              <Reveal className="hta-map__start" from="zoom">
                <span className="hta-map__pin" aria-hidden="true" />
                <span className="hta-map__here">Вы здесь</span>
              </Reveal>

              <ol className="hta-steps">
                {admissionSteps.map((step, index) => (
                  <StepCard key={step.id} step={step} index={index} />
                ))}
              </ol>

              {/* Флаг встаёт под последний шаг: справа при чётном числе шагов, слева при нечётном */}
              <Reveal
                className={`hta-map__finish hta-map__finish--${
                  admissionSteps.length % 2 === 0 ? 'right' : 'left'
                }`}
                from="zoom"
              >
                <span className="hta-map__flag" aria-hidden="true">
                  <span />
                </span>
                <span>
                  <span className="hta-map__finish-label">{finish.label}</span>
                  <strong className="hta-map__finish-title">{finish.title}</strong>
                </span>
              </Reveal>
            </div>
          </div>

          {/* Сроки рассмотрения: на десктопе «прилипают» сбоку */}
          <aside className="hta-route__aside" aria-labelledby="hta-terms-title">
            <Reveal className="hta-terms" from="right">
              <h2 id="hta-terms-title" className="hta-terms__title">
                Сроки рассмотрения
              </h2>
              <ol className="hta-terms__list">
                {reviewTimeline.map((item) => {
                  const Icon = icons[item.iconName];
                  return (
                    <li key={item.id} className="hta-terms__item">
                      <span className="hta-terms__icon" aria-hidden="true">
                        {Icon && <Icon size={18} />}
                      </span>
                      <span>
                        <span className="hta-terms__name">{item.title}</span>
                        <span className="hta-terms__time">{item.duration}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
              <ApplyLink />
            </Reveal>
          </aside>
        </div>
      </section>

      {/* ===== Документы ===== */}
      <section className="hta-section" id="documents" aria-labelledby="hta-docs-title">
        <div className="hta-container">
          <DocumentsChecklist />
        </div>
      </section>

      {/* ===== Стоимость ===== */}
      <section className="hta-price" id="tuition" aria-labelledby="hta-price-title">
        <div className="hta-container hta-price__inner">
          <Reveal>
            <p className="hta-eyebrow hta-eyebrow--light" id="hta-price-title">
              {tuition.label}
            </p>
            <p className="hta-price__value">{tuition.price}</p>
            <p className="hta-price__note">{tuition.note}</p>
          </Reveal>

          <Reveal delay={150}>
            <p className="hta-price__discounts-title">{tuition.discountsTitle}</p>
            <ul className="hta-price__discounts">
              {tuition.discounts.map((item) => {
                const Icon = icons[item.iconName];
                return (
                  <li key={item.id}>
                    {Icon && <Icon size={16} aria-hidden="true" />}
                    {item.label}
                  </li>
                );
              })}
            </ul>
            <p className="hta-price__phones">
              {tuition.phones.map((phone, index) => (
                <span key={phone.id}>
                  {index > 0 && <span aria-hidden="true"> · </span>}
                  <a href={phone.href}>{phone.display}</a>
                </span>
              ))}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== О колледже ===== */}
      <section className="hta-section" aria-labelledby="hta-about-title">
        <div className="hta-container hta-about">
          <Reveal className="hta-about__text">
            <p className="hta-eyebrow">О колледже</p>
            <h2 id="hta-about-title" className="hta-section-title">
              {aboutCollege.title}
            </h2>
            <p className="hta-section-text">{aboutCollege.text}</p>
          </Reveal>

          <ul className="hta-about__facts">
            {aboutCollege.facts.map((fact, index) => (
              <Reveal as="li" key={fact.id} from="zoom" delay={index * 90} className="hta-fact">
                <span className="hta-fact__value">{fact.value}</span>
                <span className="hta-fact__label">{fact.label}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== Частые вопросы ===== */}
      <section className="hta-section hta-section--tint" aria-labelledby="hta-faq-title">
        <div className="hta-container hta-faq">
          <Reveal as="header" className="hta-head">
            <h2 id="hta-faq-title" className="hta-section-title">
              У тебя вопросы?
            </h2>
          </Reveal>

          <div className="hta-faq__list">
            {faq.map((item, index) => (
              <Reveal key={item.id} delay={index * 80}>
                <details className="hta-faq__item">
                  <summary>
                    {item.question}
                    <ChevronDown size={20} aria-hidden="true" className="hta-faq__chevron" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Финальный призыв ===== */}
      <section className="hta-section" aria-labelledby="hta-cta-title">
        <div className="hta-container">
          <Reveal className="hta-cta" from="zoom">
            <div className="hta-cta__steps" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((n) => (
                <Footprints key={n} size={22} style={{ '--i': n }} />
              ))}
            </div>
            <h2 id="hta-cta-title" className="hta-cta__title">
              Первый шаг займёт 10 минут
            </h2>
            <p className="hta-cta__text">
              Заявка ни к чему не обязывает: просто познакомимся и расскажем, что дальше.
            </p>
            <ApplyLink variant="light" />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
