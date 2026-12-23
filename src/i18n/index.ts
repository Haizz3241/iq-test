import { messages as ar } from './locales/ar';
import { messages as de } from './locales/de';
import { messages as en } from './locales/en';
import { messages as es } from './locales/es';
import { messages as fr } from './locales/fr';
import { messages as it, type Messages } from './locales/it';
import { messages as ja } from './locales/ja';
import { messages as pt } from './locales/pt';
import { messages as zh } from './locales/zh';
import { type Locale } from './config';

export type { Messages };
export { LOCALES, LOCALE_NAMES, DEFAULT_LOCALE, detectLocale, isLocale, localeDirection, matchLocale } from './config';
export type { Locale } from './config';

export const MESSAGES: Readonly<Record<Locale, Messages>> = {
  it,
  en,
  es,
  fr,
  de,
  pt,
  zh,
  ja,
  ar,
};

export function getMessages(locale: Locale): Messages {
  return MESSAGES[locale];
}

/** Replace `{name}` placeholders with values; unknown placeholders stay untouched. */
export function interpolate(template: string, values: Readonly<Record<string, string | number>> = {}): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}

const numberLocale = (locale: Locale): string => `${locale}-u-nu-latn`;

export function formatInteger(value: number, locale: Locale): string {
  return new Intl.NumberFormat(numberLocale(locale), { maximumFractionDigits: 0 }).format(value);
}

export function formatDecimal(value: number, locale: Locale, digits = 1): string {
  return new Intl.NumberFormat(numberLocale(locale), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

/** Ratio in [0, 1] → localized percentage without the % sign, e.g. 0.633 → "63". */
export function formatPercentValue(ratio: number, locale: Locale): string {
  return new Intl.NumberFormat(numberLocale(locale), {
    maximumFractionDigits: 0,
  }).format(ratio * 100);
}

/** Ratio in [0, 1] → localized integer percentage, e.g. 0.633 → "63%". */
export function formatPercent(ratio: number, locale: Locale): string {
  return new Intl.NumberFormat(numberLocale(locale), {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(ratio);
}

/** Milliseconds → "MM:SS" with Western digits (stable across locales). */
export function formatClock(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/** Elapsed milliseconds → "M:SS" (rounded to nearest second). */
export function formatElapsed(ms: number): string {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function formatLocalDateTime(timestamp: number, locale: Locale): string {
  try {
    return new Intl.DateTimeFormat(numberLocale(locale), {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(timestamp));
  } catch {
    return new Date(timestamp).toISOString();
  }
}

/** File-safe timestamp like 20261223-153045 for report downloads. */
export function fileTimestamp(timestamp: number): string {
  const d = new Date(timestamp);
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}
