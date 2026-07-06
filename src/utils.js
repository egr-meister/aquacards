// Small safe helpers for dates, times, numbers and ids.

import { PERIOD_KEYS } from './constants';

export function pad2(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return '00';
  return num < 10 ? `0${num}` : String(num);
}

export function todayStr(date) {
  const d = date instanceof Date && !isNaN(date.getTime()) ? date : new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function nowTimeStr(date) {
  const d = date instanceof Date && !isNaN(date.getTime()) ? date : new Date();
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

export function isValidDateStr(value) {
  if (typeof value !== 'string') return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map((part) => Number(part));
  if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) return false;
  if (m < 1 || m > 12) return false;
  const daysInMonth = new Date(y, m, 0).getDate();
  if (d < 1 || d > daysInMonth) return false;
  return true;
}

export function isValidTimeStr(value) {
  if (typeof value !== 'string') return false;
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

export function isValidPeriod(value) {
  return PERIOD_KEYS.includes(value);
}

export function safePeriod(value) {
  return isValidPeriod(value) ? value : 'morning';
}

// Period detection from a HH:mm time string.
// Morning 06:00–11:59, Afternoon 12:00–16:59, Evening 17:00–20:59, Night 21:00–05:59.
export function getPeriodForTime(timeStr) {
  const safe = isValidTimeStr(timeStr) ? timeStr : nowTimeStr();
  const hour = Number(safe.slice(0, 2));
  if (!Number.isFinite(hour)) return 'morning';
  if (hour >= 6 && hour <= 11) return 'morning';
  if (hour >= 12 && hour <= 16) return 'afternoon';
  if (hour >= 17 && hour <= 20) return 'evening';
  return 'night';
}

export function getCurrentPeriod(date) {
  const d = date instanceof Date && !isNaN(date.getTime()) ? date : new Date();
  return getPeriodForTime(nowTimeStr(d));
}

export function makeId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function safeNumber(value, fallback = 0) {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

export function parseAmountInput(text) {
  if (text === null || text === undefined) return NaN;
  const cleaned = String(text).replace(',', '.').trim();
  if (cleaned.length === 0) return NaN;
  return Number(cleaned);
}

export function formatMl(value) {
  const num = Math.max(0, Math.round(safeNumber(value, 0)));
  return `${num} ml`;
}

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];
const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function formatDateLabel(dateStr) {
  if (!isValidDateStr(dateStr)) return dateStr ? String(dateStr) : 'Unknown date';
  const [y, m, d] = dateStr.split('-').map((part) => Number(part));
  const dateObj = new Date(y, m - 1, d);
  if (isNaN(dateObj.getTime())) return dateStr;
  const dayName = DAY_NAMES[dateObj.getDay()] ?? '';
  const monthName = MONTH_NAMES[m - 1] ?? '';
  return `${dayName}, ${monthName} ${d}, ${y}`;
}

export function isToday(dateStr) {
  return dateStr === todayStr();
}

export function timeSortValue(timeStr) {
  if (!isValidTimeStr(timeStr)) return 0;
  const [h, m] = timeStr.split(':').map((part) => Number(part));
  return (Number.isFinite(h) ? h : 0) * 60 + (Number.isFinite(m) ? m : 0);
}
