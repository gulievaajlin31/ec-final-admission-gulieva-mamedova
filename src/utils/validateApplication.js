// src/utils/validateApplication.js
// Проверка полей формы заявки. Каждая функция возвращает ключ ошибки
// из src/i18n/ui.js (например, 'apply.err.phone') или null, если всё верно.
import { educationBases } from '../data/applyData';
import { programs } from '../data/homeData';

// Буквы любого алфавита (кириллица, латиница, ү/ө/ң), пробел, дефис и апостроф
const NAME_RE = /^\p{L}[\p{L}\s'’-]*\p{L}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Оставляем только цифры номера без кода страны: 0700 123 456 → 700123456
function phoneDigits(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('996')) return digits.slice(3);
  if (digits.length === 10 && digits.startsWith('0')) return digits.slice(1);
  return digits;
}

// Номер Кыргызстана: 9 цифр после кода +996, первая — не 0 и не 1
export function isValidPhone(value) {
  return /^[2-9]\d{8}$/.test(phoneDigits(value));
}

// Единый вид номера для заявки: +996 700 123 456
export function formatPhone(value) {
  const d = phoneDigits(value);
  if (!/^\d{9}$/.test(d)) return value.trim();
  return `+996 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
}

const validators = {
  firstName: (v) => (!v.trim() ? 'apply.err.required' : NAME_RE.test(v.trim()) ? null : 'apply.err.name'),
  lastName: (v) => (!v.trim() ? 'apply.err.required' : NAME_RE.test(v.trim()) ? null : 'apply.err.name'),
  phone: (v) => (!v.trim() ? 'apply.err.required' : isValidPhone(v) ? null : 'apply.err.phone'),
  // email необязателен, но если введён — должен быть похож на адрес
  email: (v) => (!v.trim() || EMAIL_RE.test(v.trim()) ? null : 'apply.err.email'),
  base: (v) => (educationBases.some((b) => b.id === v) ? null : 'apply.err.choose'),
  school: () => null,
  program: (v) => (programs.some((p) => p.id === v) ? null : 'apply.err.choose'),
  consent: (v) => (v ? null : 'apply.err.consent'),
};

export function validateField(name, value) {
  const validate = validators[name];
  return validate ? validate(value) : null;
}

// Ошибки для списка полей: { phone: 'apply.err.phone', ... } — только поля с ошибками
export function validateFields(fields, values) {
  const errors = {};
  for (const name of fields) {
    const error = validateField(name, values[name]);
    if (error) errors[name] = error;
  }
  return errors;
}
