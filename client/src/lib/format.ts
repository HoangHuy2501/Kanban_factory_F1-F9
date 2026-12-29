import type { Locale } from '@/i18n/messages';
import { WEEKDAY_LABELS } from '@/i18n/messages';

const LOCALE_CODES: Record<Locale, string> = {
  vi: 'vi-VN',
  en: 'en-US',
};

const pad = (value: number): string => String(value).padStart(2, '0');

export const formatQuantity = (value: number, locale: Locale): string =>
  new Intl.NumberFormat(LOCALE_CODES[locale], { maximumFractionDigits: 0 }).format(
    value,
  );

export const formatSignedQuantity = (value: number, locale: Locale): string => {
  const formatted: string = formatQuantity(Math.abs(value), locale);
  if (value < 0) return `-${formatted}`;
  return formatted;
};

export const formatDifference = (value: number, locale: Locale): string => {
  const formatted: string = formatQuantity(value, locale);
  return value > 0 ? `+${formatted}` : formatted;
};

export const formatDecimal = (value: number, fractionDigits = 2): string => {
  const rounded: number = Number(value.toFixed(fractionDigits));
  return String(rounded);
};

export const formatPercent = (value: number): string =>
  `${formatDecimal(value, 1)}%`;

export const formatHours = (value: number): string => value.toFixed(3);

export const formatWorkers = (planned: number, actual: number): string =>
  `${planned}/${actual}`;

export const formatDateTime = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

export const formatClock = (date: Date): string =>
  `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

export const formatHourMinute = (date: Date): string =>
  `${pad(date.getHours())}:${pad(date.getMinutes())}`;

export const formatWeekdayDate = (date: Date, locale: Locale): string => {
  const weekday: string = WEEKDAY_LABELS[locale][date.getDay()];
  const day: string = pad(date.getDate());
  const month: string = pad(date.getMonth() + 1);
  const year: string = String(date.getFullYear());

  if (locale === 'vi') {
    return `${weekday}, ${day}/${month}/${year}`;
  }

  const monthName: string = date.toLocaleDateString('en-US', { month: 'short' });
  return `${weekday}, ${monthName} ${date.getDate()}, ${year}`;
};

export const formatTimeWithWeekday = (date: Date, locale: Locale): string =>
  `${formatDateTime(date)} ${WEEKDAY_LABELS[locale][date.getDay()]}`;
