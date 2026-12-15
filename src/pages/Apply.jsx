// src/pages/Apply.jsx
// Многошаговая форма заявки: Контакты → Учёба → Проверка.
// - каждое поле проверяется при уходе с него и перед переходом на следующий шаг;
// - черновик (ответы и текущий шаг) хранится в localStorage, его можно дозаполнить позже;
// - сервера у сайта нет, поэтому готовая заявка отправляется в WhatsApp приёмной комиссии.
// Направление можно выбрать заранее ссылкой /apply?program=design (так делает окно «Подробнее»).
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CircleAlert,
  Code,
  Megaphone,
  MessageCircle,
  Palette,
  PartyPopper,
  Pencil,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  APPLY_DRAFT_KEY,
  COMMENT_MAX,
  applySteps,
  educationBases,
  emptyApplication,
  leadSources,
} from '../data/applyData';
import { programs } from '../data/homeData';
import { contacts } from '../data/footerData';
import { useLanguage } from '../i18n/LanguageContext';
import { formatPhone, validateField, validateFields } from '../utils/validateApplication';
import './Apply.css';

const programIcons = { ShieldCheck, Code, Briefcase, Palette, Megaphone };

// Черновик из localStorage; если его нет или он испорчен — пустая заявка
function loadDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(APPLY_DRAFT_KEY));
    if (saved && typeof saved === 'object') {
      const step = Number.isInteger(saved.step) ? saved.step : 0;
      return {
        values: { ...emptyApplication, ...saved.values },
        step: Math.min(Math.max(step, 0), applySteps.length - 1),
      };
    }
  } catch {
    // localStorage недоступен или в нём не JSON — начинаем заново
  }
  return { values: emptyApplication, step: 0 };
}

function saveDraft(draft) {
  try {
    if (draft) localStorage.setItem(APPLY_DRAFT_KEY, JSON.stringify(draft));
    else localStorage.removeItem(APPLY_DRAFT_KEY);
  } catch {
    // ничего: черновик просто не сохранится
  }
}

const isEmpty = (values) =>
  Object.keys(emptyApplication).every((key) => values[key] === emptyApplication[key]);

// ---------- Поля формы ----------

function FieldError({ id, error }) {
  const { t } = useLanguage();
  if (!error) return null;
  return (
    <p className="apply-field__error" id={id}>
      <CircleAlert size={16} aria-hidden="true" /> {t(error)}
    </p>
  );
}

function TextField({ name, label, hint, optional, form, ...inputProps }) {
  const { t } = useLanguage();
  const id = `apply-${name}`;
  const error = form.errors[name];
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div className={`apply-field ${error ? 'apply-field--error' : ''}`}>
      <label className="apply-field__label" htmlFor={id}>
        {label}
        {optional && <span className="apply-field__optional"> · {t('apply.optional')}</span>}
      </label>
      <input
        id={id}
        name={name}
        className="apply-field__input"
        value={form.values[name]}
        onChange={(event) => form.change(name, event.target.value)}
        onBlur={() => form.blur(name)}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        aria-required={!optional}
        {...inputProps}
      />
      {hint && (
        <p className="apply-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      <FieldError id={`${id}-error`} error={error} />
    </div>
  );
}

// Группа «карточек»-радиокнопок (база и направление)
function ChoiceGroup({ name, legend, options, form, wide = false }) {
  const id = `apply-${name}`;
  const error = form.errors[name];
  return (
    <fieldset
      className={`apply-field apply-choices ${error ? 'apply-field--error' : ''}`}
      aria-describedby={error ? `${id}-error` : undefined}
    >
      <legend className="apply-field__label">{legend}</legend>
      <div className={`apply-choices__grid ${wide ? 'apply-choices__grid--wide' : ''}`}>
        {options.map((option, index) => (
          <label key={option.id} className="apply-choice">
            <input
              type="radio"
              name={name}
              value={option.id}
              // id у первого варианта — чтобы при ошибке можно было поставить на него фокус
              id={index === 0 ? id : undefined}
              checked={form.values[name] === option.id}
              onChange={() => form.change(name, option.id, true)}
              aria-invalid={Boolean(error)}
            />
            <span className="apply-choice__box">
              {option.icon && (
                <span className="apply-choice__icon" aria-hidden="true">
                  <option.icon size={20} />
                </span>
              )}
              <span className="apply-choice__text">
                <span className="apply-choice__title">{option.title}</span>
                {option.note && <span className="apply-choice__note">{option.note}</span>}
              </span>
              <span className="apply-choice__check" aria-hidden="true">
                <Check size={14} />
              </span>
            </span>
          </label>
        ))}
      </div>
      <FieldError id={`${id}-error`} error={error} />
    </fieldset>
  );
}

// ---------- Страница ----------

export default function Apply() {
  const { t, tr } = useLanguage();
  const [searchParams] = useSearchParams();

  // Начальное состояние читаем один раз: черновик + направление из ?program=
  const [initial] = useState(() => {
    const draft = loadDraft();
    const preset = searchParams.get('program');
    if (preset && programs.some((p) => p.id === preset)) {
      draft.values = { ...draft.values, program: preset };
    }
    return draft;
  });

  const [values, setValues] = useState(initial.values);
  const [step, setStep] = useState(initial.step);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const headingRef = useRef(null);
  const summaryRef = useRef(null);
  const isFirstRender = useRef(true);

  // Сохраняем черновик при каждом изменении (кроме экрана «Заявка готова»)
  useEffect(() => {
    if (done) return;
    saveDraft(isEmpty(values) && step === 0 ? null : { values, step });
  }, [values, step, done]);

  // При смене шага переводим фокус на его заголовок — скринридер прочитает, где мы
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step, done]);

  const form = {
    values,
    errors,
    change(name, value, validateNow = false) {
      setValues((prev) => ({ ...prev, [name]: value }));
      // Если поле уже было с ошибкой — перепроверяем сразу, чтобы ошибка исчезла при исправлении
      if (errors[name] || validateNow) {
        setErrors((prev) => {
          const next = { ...prev };
          const error = validateField(name, value);
          if (error) next[name] = error;
          else delete next[name];
          return next;
        });
      }
    },
    blur(name) {
      const error = validateField(name, values[name]);
      setErrors((prev) => {
        const next = { ...prev };
        if (error) next[name] = error;
        else delete next[name];
        return next;
      });
    },
  };

  const current = applySteps[step];

  // Проверяем поля шага; при ошибках показываем сводку и ставим фокус на первое неверное поле
  function checkStep(fields) {
    const stepErrors = validateFields(fields, values);
    setErrors((prev) => {
      const next = { ...prev };
      for (const name of fields) delete next[name];
      return { ...next, ...stepErrors };
    });
    const invalid = fields.filter((name) => stepErrors[name]);
    setShowSummary(invalid.length > 0);
    if (invalid.length > 0) {
      requestAnimationFrame(() => document.getElementById(`apply-${invalid[0]}`)?.focus());
      return false;
    }
    return true;
  }

  function goTo(index) {
    setShowSummary(false);
    setStep(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (current.id !== 'review') {
      if (checkStep(current.fields)) goTo(step + 1);
      return;
    }
    // На последнем шаге проверяем всю заявку: вдруг черновик правили вручную
    const allFields = applySteps.flatMap((s) => s.fields);
    if (!checkStep(allFields)) {
      const firstBad = applySteps.findIndex((s) => s.fields.some((f) => validateField(f, values[f])));
      if (firstBad !== step) goTo(firstBad);
      return;
    }
    setDone(true);
    saveDraft(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function resetForm() {
    setValues(emptyApplication);
    setErrors({});
    setShowSummary(false);
    setDone(false);
    setStep(0);
    saveDraft(null);
  }

  const program = programs.find((p) => p.id === values.program);
  const base = educationBases.find((b) => b.id === values.base);
  const source = leadSources.find((s) => s.id === values.source);
  const errorCount = Object.keys(errors).length;

  // ---------- Экран «Заявка готова» ----------
  if (done) {
    // Необязательные поля попадают в сообщение, только если заполнены
    const optionalLine = (label, value) => (value ? `${label}: ${value}` : null);
    const lines = [
      t('apply.wa.greeting'),
      '',
      `${t('apply.firstName')}: ${values.firstName.trim()} ${values.lastName.trim()}`,
      `${t('apply.phone')}: ${formatPhone(values.phone)}`,
      optionalLine(t('apply.email'), values.email.trim()),
      `${t('apply.program')}: ${program?.title}`,
      `${t('apply.base')}: ${tr(base?.label)}`,
      optionalLine(t('apply.school'), values.school.trim()),
      optionalLine(t('apply.source'), source && tr(source.label)),
      optionalLine(t('apply.comment'), values.comment.trim()),
    ].filter((line) => line !== null);
    const whatsappHref = `${contacts.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;

    return (
      <main className="apply" id="top">
        <div className="apply__container apply__container--narrow">
          <section className="apply-card apply-done" aria-labelledby="apply-done-title">
            <span className="apply-done__icon" aria-hidden="true">
              <PartyPopper size={36} />
            </span>
            <h1 className="apply-done__title" id="apply-done-title" tabIndex={-1} ref={headingRef}>
              {t('apply.done.title')}
            </h1>
            <p className="apply-done__text">
              {t('apply.done.text', { name: values.firstName.trim() })}
            </p>
            <div className="apply-done__actions">
              <a className="apply-btn apply-btn--whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">
                <MessageCircle size={20} aria-hidden="true" /> {t('apply.done.whatsapp')}
              </a>
              <button type="button" className="apply-btn apply-btn--ghost" onClick={resetForm}>
                <RotateCcw size={18} aria-hidden="true" /> {t('apply.done.new')}
              </button>
            </div>
            <Link to="/" className="apply-done__home">
              {t('apply.done.home')}
            </Link>
          </section>
        </div>
      </main>
    );
  }

  // ---------- Форма ----------
  const stepTitle = t(`apply.step.${current.id}`);

  return (
    <main className="apply" id="top">
      <div className="apply__container">
        <header className="apply-head">
          <p className="apply-head__eyebrow">{t('apply.eyebrow')}</p>
          <h1 className="apply-head__title">{t('apply.title')}</h1>
          <p className="apply-head__text">{t('apply.text')}</p>
        </header>

        {/* Прогресс: пройденные шаги можно открыть заново кликом */}
        <ol className="apply-steps" aria-label={t('apply.progress', { n: step + 1, total: applySteps.length })}>
          {applySteps.map((s, index) => {
            const state = index < step ? 'done' : index === step ? 'current' : 'todo';
            return (
              <li key={s.id} className={`apply-steps__item apply-steps__item--${state}`}>
                <button
                  type="button"
                  className="apply-steps__button"
                  onClick={() => goTo(index)}
                  disabled={index > step}
                  aria-current={state === 'current' ? 'step' : undefined}
                >
                  <span className="apply-steps__dot" aria-hidden="true">
                    {state === 'done' ? <Check size={16} /> : index + 1}
                  </span>
                  <span className="apply-steps__label">{t(`apply.step.${s.id}`)}</span>
                </button>
              </li>
            );
          })}
        </ol>

        <form className="apply-card" onSubmit={handleSubmit} noValidate>
          <h2 className="apply-card__title" tabIndex={-1} ref={headingRef}>
            <span className="apply-card__count">
              {t('apply.progress', { n: step + 1, total: applySteps.length })}
            </span>
            {stepTitle}
          </h2>

          {showSummary && errorCount > 0 && (
            <div className="apply-summary" role="alert" ref={summaryRef}>
              <CircleAlert size={20} aria-hidden="true" />
              {t('apply.errorsTitle', { n: errorCount })}
            </div>
          )}

          {current.id === 'contacts' && (
            <div className="apply-grid">
              <TextField name="firstName" label={t('apply.firstName')} autoComplete="given-name" form={form} />
              <TextField name="lastName" label={t('apply.lastName')} autoComplete="family-name" form={form} />
              <TextField
                name="phone"
                label={t('apply.phone')}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="0700 123 456"
                hint={t('apply.phoneHint')}
                form={form}
              />
              <TextField
                name="email"
                label={t('apply.email')}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="name@mail.com"
                optional
                form={form}
              />
            </div>
          )}

          {current.id === 'study' && (
            <>
              <ChoiceGroup
                name="base"
                legend={t('apply.base')}
                form={form}
                options={educationBases.map((b) => ({ id: b.id, title: tr(b.label) }))}
              />
              <ChoiceGroup
                name="program"
                legend={t('apply.program')}
                form={form}
                wide
                options={programs.map((p) => ({
                  id: p.id,
                  title: p.title,
                  note: tr(p.description),
                  icon: programIcons[p.iconName],
                }))}
              />
              <TextField
                name="school"
                label={t('apply.school')}
                hint={t('apply.schoolHint')}
                autoComplete="organization"
                optional
                form={form}
              />
            </>
          )}

          {current.id === 'review' && (
            <>
              <dl className="apply-review">
                <ReviewRow label={t('apply.firstName')} onEdit={() => goTo(0)}>
                  {values.firstName.trim()} {values.lastName.trim()}
                </ReviewRow>
                <ReviewRow label={t('apply.phone')} onEdit={() => goTo(0)}>
                  {formatPhone(values.phone)}
                </ReviewRow>
                {values.email.trim() && (
                  <ReviewRow label={t('apply.email')} onEdit={() => goTo(0)}>
                    {values.email.trim()}
                  </ReviewRow>
                )}
                <ReviewRow label={t('apply.program')} onEdit={() => goTo(1)}>
                  {program?.title}
                </ReviewRow>
                <ReviewRow label={t('apply.base')} onEdit={() => goTo(1)}>
                  {tr(base?.label)}
                  {values.school.trim() && ` · ${values.school.trim()}`}
                </ReviewRow>
              </dl>

              <div className="apply-field">
                <label className="apply-field__label" htmlFor="apply-source">
                  {t('apply.source')}
                  <span className="apply-field__optional"> · {t('apply.optional')}</span>
                </label>
                <select
                  id="apply-source"
                  className="apply-field__input"
                  value={values.source}
                  onChange={(event) => form.change('source', event.target.value)}
                >
                  <option value="">{t('apply.sourcePlaceholder')}</option>
                  {leadSources.map((s) => (
                    <option key={s.id} value={s.id}>
                      {tr(s.label)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="apply-field">
                <label className="apply-field__label" htmlFor="apply-comment">
                  {t('apply.comment')}
                  <span className="apply-field__optional"> · {t('apply.optional')}</span>
                </label>
                <textarea
                  id="apply-comment"
                  className="apply-field__input apply-field__textarea"
                  rows={3}
                  maxLength={COMMENT_MAX}
                  value={values.comment}
                  onChange={(event) => form.change('comment', event.target.value)}
                  aria-describedby="apply-comment-count"
                />
                <p className="apply-field__hint apply-field__count" id="apply-comment-count">
                  {t('apply.commentCount', { n: values.comment.length, max: COMMENT_MAX })}
                </p>
              </div>

              <div className={`apply-consent ${errors.consent ? 'apply-field--error' : ''}`}>
                <label className="apply-consent__label">
                  <input
                    type="checkbox"
                    id="apply-consent"
                    checked={values.consent}
                    onChange={(event) => form.change('consent', event.target.checked, true)}
                    aria-invalid={Boolean(errors.consent)}
                    aria-describedby={errors.consent ? 'apply-consent-error' : undefined}
                  />
                  <span className="apply-consent__box" aria-hidden="true">
                    <Check size={14} />
                  </span>
                  {t('apply.consent')}
                </label>
                <FieldError id="apply-consent-error" error={errors.consent} />
              </div>
            </>
          )}

          <div className="apply-actions">
            {step > 0 ? (
              <button type="button" className="apply-btn apply-btn--ghost" onClick={() => goTo(step - 1)}>
                <ArrowLeft size={18} aria-hidden="true" /> {t('apply.back')}
              </button>
            ) : (
              <span />
            )}
            <button type="submit" className="apply-btn apply-btn--primary">
              {current.id === 'review' ? t('apply.submit') : t('apply.next')}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </form>

        {!isEmpty(values) && (
          <div className="apply-draft">
            <span>
              <Check size={16} aria-hidden="true" /> {t('apply.draftSaved')}
            </span>
            <button type="button" className="apply-draft__reset" onClick={resetForm}>
              {t('apply.reset')}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

function ReviewRow({ label, children, onEdit }) {
  const { t } = useLanguage();
  return (
    <div className="apply-review__row">
      <dt>{label}</dt>
      <dd>{children}</dd>
      <button type="button" className="apply-review__edit" onClick={onEdit}>
        <Pencil size={14} aria-hidden="true" /> {t('apply.edit')}
        <span className="visually-hidden"> — {label}</span>
      </button>
    </div>
  );
}
