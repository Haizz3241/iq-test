import { describe, expect, it } from 'vitest';
import { QUESTION_BANK } from '../data/questions';
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_NAMES,
  MESSAGES,
  detectLocale,
  formatClock,
  formatDecimal,
  formatElapsed,
  formatInteger,
  formatPercent,
  formatPercentValue,
  getMessages,
  interpolate,
  isLocale,
  localeDirection,
  matchLocale,
} from './index';
import { messages as baseMessages } from './locales/it';

const PLACEHOLDER = /\{(\w+)\}/g;

function placeholders(value: string): string {
  return [...value.matchAll(PLACEHOLDER)]
    .map((match) => match[1] ?? '')
    .sort()
    .join(',');
}

function compareTrees(base: unknown, other: unknown, path: string, errors: string[]): void {
  if (typeof base === 'string') {
    if (typeof other !== 'string') {
      errors.push(`${path}: expected string`);
      return;
    }
    if (other.trim().length === 0) errors.push(`${path}: empty string`);
    if (placeholders(base) !== placeholders(other)) {
      errors.push(`${path}: placeholders differ (${placeholders(base)} vs ${placeholders(other)})`);
    }
    return;
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(other)) {
      errors.push(`${path}: expected array`);
      return;
    }
    if (base.length !== other.length) {
      errors.push(`${path}: array length ${other.length}, expected ${base.length}`);
      return;
    }
    base.forEach((item, index) => compareTrees(item, other[index], `${path}[${index}]`, errors));
    return;
  }
  if (base !== null && typeof base === 'object') {
    if (other === null || typeof other !== 'object' || Array.isArray(other)) {
      errors.push(`${path}: expected object`);
      return;
    }
    const baseRecord = base as Record<string, unknown>;
    const otherRecord = other as Record<string, unknown>;
    const baseKeys = Object.keys(baseRecord).sort();
    const otherKeys = Object.keys(otherRecord).sort();
    if (baseKeys.join('|') !== otherKeys.join('|')) {
      errors.push(`${path}: keys differ [${otherKeys.join(', ')}]`);
      return;
    }
    for (const key of baseKeys) {
      compareTrees(baseRecord[key], otherRecord[key], `${path}.${key}`, errors);
    }
  }
}

describe('i18n configuration', () => {
  it('supports the nine requested languages with native names', () => {
    expect(LOCALES).toEqual(['it', 'en', 'es', 'fr', 'de', 'pt', 'zh', 'ja', 'ar']);
    expect(Object.keys(LOCALE_NAMES).sort()).toEqual([...LOCALES].sort());
    expect(LOCALE_NAMES.it).toBe('Italiano');
    expect(LOCALE_NAMES.ar).toBe('العربية');
    expect(isLocale('it')).toBe(true);
    expect(isLocale('xx')).toBe(false);
    expect(isLocale(42)).toBe(false);
  });

  it('sets RTL only for Arabic', () => {
    expect(localeDirection('ar')).toBe('rtl');
    for (const locale of LOCALES.filter((item) => item !== 'ar')) {
      expect(localeDirection(locale)).toBe('ltr');
    }
  });

  it('normalizes BCP-47 tags and detects locales by priority', () => {
    expect(matchLocale('en-US')).toBe('en');
    expect(matchLocale('pt_BR')).toBe('pt');
    expect(matchLocale('zh-Hans-CN')).toBe('zh');
    expect(matchLocale('ar-EG')).toBe('ar');
    expect(matchLocale('xx-YY')).toBeNull();
    expect(matchLocale(null)).toBeNull();

    expect(detectLocale({ query: 'fr', stored: 'de', browserLanguages: ['ja'] })).toBe('fr');
    expect(detectLocale({ query: 'invalid', stored: 'de', browserLanguages: ['ja'] })).toBe('de');
    expect(detectLocale({ stored: 'invalid', browserLanguages: ['pt-BR', 'en'] })).toBe('pt');
    expect(detectLocale({ browserLanguages: ['xx', 'es-MX'] })).toBe('es');
    expect(detectLocale({ browserLanguages: ['xx'] })).toBe(DEFAULT_LOCALE);
    expect(detectLocale({})).toBe('it');
  });
});

describe('translation completeness', () => {
  it('every locale has exactly the same tree, array lengths and non-empty strings', () => {
    const reference = baseMessages as unknown;
    for (const locale of LOCALES) {
      const errors: string[] = [];
      compareTrees(reference, MESSAGES[locale] as unknown, locale, errors);
      expect(errors, `${locale} translation issues`).toEqual([]);
    }
  });

  it('keeps explicitly translated meta strings and language-specific content distinct', () => {
    const metaItalian = MESSAGES.it.meta.description;
    expect(MESSAGES.en.meta.description).not.toBe(metaItalian);
    expect(MESSAGES.ja.meta.description).not.toBe(metaItalian);
    expect(MESSAGES.ar.home.primaryCta).not.toBe(MESSAGES.it.home.primaryCta);
    expect(MESSAGES.de.home.faq).toHaveLength(6);
    expect(MESSAGES.zh.home.stats).toHaveLength(4);
    expect(MESSAGES.fr.home.methodModalSteps).toHaveLength(4);
  });

  it('has an explanation for all 30 questions in every language', () => {
    const ids = QUESTION_BANK.map((question) => question.id).sort();
    for (const locale of LOCALES) {
      const explanations = getMessages(locale).questionExplanations as Readonly<Record<string, string>>;
      expect(Object.keys(explanations).sort(), `${locale}: explanation keys`).toEqual(ids);
      for (const id of ids) {
        expect(explanations[id]?.trim().length ?? 0, `${locale}: ${id}`).toBeGreaterThan(20);
      }
    }
  });

  it('keeps every locale entry retrievable through getMessages', () => {
    for (const locale of LOCALES) {
      expect(getMessages(locale)).toBe(MESSAGES[locale]);
    }
  });
});

describe('formatting helpers', () => {
  it('interpolates named placeholders and leaves unknown ones untouched', () => {
    expect(interpolate('Domanda {current} di {total}', { current: 3, total: 30 })).toBe('Domanda 3 di 30');
    expect(interpolate('Ciao {name}', {})).toBe('Ciao {name}');
    expect(interpolate('Nessun segnaposto', { current: 1 })).toBe('Nessun segnaposto');
  });

  it('formats clocks with Western digits and zero padding', () => {
    expect(formatClock(1_500_000)).toBe('25:00');
    expect(formatClock(0)).toBe('00:00');
    expect(formatClock(61_001)).toBe('01:02');
    expect(formatClock(59_001)).toBe('01:00');
    expect(formatClock(-500)).toBe('00:00');
    expect(formatElapsed(0)).toBe('0:00');
    expect(formatElapsed(65_400)).toBe('1:05');
  });

  it('formats integers and percentages by locale without double signs', () => {
    expect(formatInteger(1234, 'it')).toMatch(/1[.,\u00a0\u202f]?234/);
    expect(formatPercent(1, 'it')).toBe('100%');
    expect(formatPercentValue(1, 'it')).toBe('100');
    expect(formatPercentValue(0.635, 'en')).toBe('64');
    expect(formatPercent(0.5, 'en')).toBe('50%');
    expect(formatDecimal(12.345, 'en', 1)).toBe('12.3');
  });
});
