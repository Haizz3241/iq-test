export const LOCALES = ['it', 'en', 'es', 'fr', 'de', 'pt', 'zh', 'ja', 'ar'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'it';

/** Endonyms shown in the language selector, always in the language itself. */
export const LOCALE_NAMES: Readonly<Record<Locale, string>> = {
  it: 'Italiano',
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  zh: '中文',
  ja: '日本語',
  ar: 'العربية',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function localeDirection(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

/** Normalize a BCP-47 tag such as `pt-BR` or `zh-Hans` to a supported locale. */
export function matchLocale(tag: string | null | undefined): Locale | null {
  if (!tag) return null;
  const lower = tag.trim().toLowerCase();
  if (isLocale(lower)) return lower;
  const base = lower.split(/[-_]/)[0];
  return isLocale(base) ? base : null;
}

export interface LocaleDetectionInput {
  readonly query?: string | null;
  readonly stored?: string | null;
  readonly browserLanguages?: readonly string[];
}

/**
 * Priority: explicit `?lang=` override, saved preference, first supported
 * browser language, then Italian (the project's source locale).
 */
export function detectLocale(input: LocaleDetectionInput): Locale {
  const fromQuery = matchLocale(input.query);
  if (fromQuery) return fromQuery;
  const fromStorage = matchLocale(input.stored);
  if (fromStorage) return fromStorage;
  for (const tag of input.browserLanguages ?? []) {
    const match = matchLocale(tag);
    if (match) return match;
  }
  return DEFAULT_LOCALE;
}
