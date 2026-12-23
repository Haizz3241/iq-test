import { z } from 'zod';
import {
  OPTION_IDS,
  QUESTION_BANK_SEED,
  QUESTION_BANK_VERSION,
  TEST_DURATION_MS,
  TOTAL_QUESTIONS,
  getQuestionById,
  isOptionIdForQuestion,
  type OptionId,
} from '../data/questions';

export const SESSION_STORAGE_KEY = 'iqtest.session.v1';
export const ATTEMPT_STORAGE_KEY = 'iqtest.attempt.v1';
export const LOCALE_STORAGE_KEY = 'iqtest.locale.v1';

export interface TestSession {
  readonly version: 1;
  readonly bankVersion: string;
  readonly seed: number;
  readonly startedAt: number;
  readonly deadlineAt: number;
  readonly currentIndex: number;
  /** Wall-clock timestamp when the current visit to `currentIndex` began. */
  readonly questionEnteredAt: number;
  readonly answers: Readonly<Record<string, OptionId>>;
  readonly timeSpentMs: Readonly<Record<string, number>>;
}

export interface StoredAttempt {
  readonly version: 1;
  readonly bankVersion: string;
  readonly seed: number;
  readonly startedAt: number;
  readonly completedAt: number;
  readonly timedOut: boolean;
  readonly answers: Readonly<Record<string, OptionId>>;
  readonly timeSpentMs: Readonly<Record<string, number>>;
}

const optionIdSchema = z.enum(OPTION_IDS);

const sessionSchema = z.object({
  version: z.literal(1),
  bankVersion: z.literal(QUESTION_BANK_VERSION),
  seed: z.literal(QUESTION_BANK_SEED),
  startedAt: z.number().int().nonnegative(),
  deadlineAt: z.number().int().positive(),
  currentIndex: z.number().int().min(0).max(TOTAL_QUESTIONS - 1),
  questionEnteredAt: z.number().int().nonnegative(),
  answers: z.record(z.string(), z.string()),
  timeSpentMs: z.record(z.string(), z.number()),
});

const attemptSchema = z.object({
  version: z.literal(1),
  bankVersion: z.literal(QUESTION_BANK_VERSION),
  seed: z.literal(QUESTION_BANK_SEED),
  startedAt: z.number().int().nonnegative(),
  completedAt: z.number().int().nonnegative(),
  timedOut: z.boolean(),
  answers: z.record(z.string(), z.string()),
  timeSpentMs: z.record(z.string(), z.number()),
});

function safeStorage(): Storage | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return window.localStorage;
  } catch {
    return null;
  }
}

function readJson(key: string): unknown {
  const storage = safeStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): boolean {
  const storage = safeStorage();
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function removeKey(key: string): void {
  const storage = safeStorage();
  if (!storage) return;
  try {
    storage.removeItem(key);
  } catch {
    // Storage can be blocked in private mode; nothing else to do.
  }
}

function sanitizeAnswers(raw: Record<string, string>): Record<string, OptionId> {
  const clean: Record<string, OptionId> = {};
  for (const [questionId, optionId] of Object.entries(raw)) {
    const question = getQuestionById(questionId);
    if (!question) continue;
    const parsedOption = optionIdSchema.safeParse(optionId);
    if (!parsedOption.success) continue;
    if (isOptionIdForQuestion(question, parsedOption.data)) {
      clean[questionId] = parsedOption.data;
    }
  }
  return clean;
}

function sanitizeTimes(raw: Record<string, number>): Record<string, number> {
  const clean: Record<string, number> = {};
  for (const [questionId, value] of Object.entries(raw)) {
    if (!getQuestionById(questionId)) continue;
    if (Number.isFinite(value) && value >= 0) {
      clean[questionId] = Math.round(value);
    }
  }
  return clean;
}

export function createSession(now: number = Date.now()): TestSession {
  const startedAt = Math.floor(now);
  return {
    version: 1,
    bankVersion: QUESTION_BANK_VERSION,
    seed: QUESTION_BANK_SEED,
    startedAt,
    deadlineAt: startedAt + TEST_DURATION_MS,
    currentIndex: 0,
    questionEnteredAt: startedAt,
    answers: {},
    timeSpentMs: {},
  };
}

/** Validate a raw value as a session; returns null if schema, bank or invariants fail. */
export function parseSession(raw: unknown): TestSession | null {
  const parsed = sessionSchema.safeParse(raw);
  if (!parsed.success) return null;
  const data = parsed.data;
  if (data.deadlineAt <= data.startedAt || data.deadlineAt - data.startedAt > TEST_DURATION_MS) {
    return null;
  }
  return {
    version: 1,
    bankVersion: data.bankVersion,
    seed: data.seed,
    startedAt: data.startedAt,
    deadlineAt: data.deadlineAt,
    currentIndex: Math.min(Math.max(0, data.currentIndex), TOTAL_QUESTIONS - 1),
    questionEnteredAt: Math.min(Math.max(data.startedAt, data.questionEnteredAt), data.deadlineAt),
    answers: sanitizeAnswers(data.answers),
    timeSpentMs: sanitizeTimes(data.timeSpentMs),
  };
}

export function parseAttempt(raw: unknown): StoredAttempt | null {
  const parsed = attemptSchema.safeParse(raw);
  if (!parsed.success) return null;
  const data = parsed.data;
  if (data.completedAt < data.startedAt) return null;
  return {
    version: 1,
    bankVersion: data.bankVersion,
    seed: data.seed,
    startedAt: data.startedAt,
    completedAt: data.completedAt,
    timedOut: data.timedOut,
    answers: sanitizeAnswers(data.answers),
    timeSpentMs: sanitizeTimes(data.timeSpentMs),
  };
}

export function buildAttemptFromSession(
  session: TestSession,
  timedOut: boolean,
  completedAt: number = Date.now(),
): StoredAttempt {
  const fallbackCompletedAt = Math.max(session.startedAt, Math.floor(completedAt));
  const completed = timedOut ? Math.min(fallbackCompletedAt, session.deadlineAt) : fallbackCompletedAt;
  return {
    version: 1,
    bankVersion: session.bankVersion,
    seed: session.seed,
    startedAt: session.startedAt,
    completedAt: Math.max(session.startedAt, completed),
    timedOut,
    answers: sanitizeAnswers({ ...session.answers }),
    timeSpentMs: sanitizeTimes({ ...session.timeSpentMs }),
  };
}

export function loadSession(): TestSession | null {
  return parseSession(readJson(SESSION_STORAGE_KEY));
}

export function saveSession(session: TestSession): boolean {
  return writeJson(SESSION_STORAGE_KEY, session);
}

export function clearSession(): void {
  removeKey(SESSION_STORAGE_KEY);
}

export function loadAttempt(): StoredAttempt | null {
  return parseAttempt(readJson(ATTEMPT_STORAGE_KEY));
}

export function saveAttempt(attempt: StoredAttempt): boolean {
  return writeJson(ATTEMPT_STORAGE_KEY, attempt);
}

export function clearAttempt(): void {
  removeKey(ATTEMPT_STORAGE_KEY);
}

export function loadStoredLocale(): string | null {
  const storage = safeStorage();
  if (!storage) return null;
  try {
    return storage.getItem(LOCALE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveStoredLocale(locale: string): boolean {
  const storage = safeStorage();
  if (!storage) return false;
  try {
    storage.setItem(LOCALE_STORAGE_KEY, locale);
    return true;
  } catch {
    return false;
  }
}

/** Exposed for tests: remove every key owned by the app. */
export function clearAllAppStorage(): void {
  clearSession();
  clearAttempt();
  removeKey(LOCALE_STORAGE_KEY);
}
