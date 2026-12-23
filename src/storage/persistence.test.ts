import { beforeEach, describe, expect, it } from 'vitest';
import {
  ORDERED_QUESTIONS,
  QUESTION_BANK_SEED,
  QUESTION_BANK_VERSION,
  TEST_DURATION_MS,
  TOTAL_QUESTIONS,
  type OptionId,
} from '../data/questions';
import {
  ATTEMPT_STORAGE_KEY,
  LOCALE_STORAGE_KEY,
  SESSION_STORAGE_KEY,
  buildAttemptFromSession,
  clearAllAppStorage,
  clearSession,
  createSession,
  loadAttempt,
  loadSession,
  loadStoredLocale,
  parseAttempt,
  parseSession,
  saveAttempt,
  saveSession,
  saveStoredLocale,
  type StoredAttempt,
  type TestSession,
} from './persistence';

const T0 = 1_800_000_000_000;

function firstQuestion() {
  const question = ORDERED_QUESTIONS[0];
  if (!question) throw new Error('Question bank is empty');
  return question;
}

function wrongOptionId(index: number): OptionId {
  const question = ORDERED_QUESTIONS[index];
  if (!question) throw new Error(`Missing question ${index}`);
  const wrong = question.options.find((option) => option.id !== question.correctOptionId);
  if (!wrong) throw new Error('No wrong option');
  return wrong.id;
}

function validAttempt(): StoredAttempt {
  const session = createSession(T0);
  const q = firstQuestion();
  return buildAttemptFromSession(
    {
      ...session,
      answers: { [q.id]: q.correctOptionId },
      timeSpentMs: { [q.id]: 12_000 },
    },
    false,
    T0 + 20_000,
  );
}

beforeEach(() => {
  window.localStorage.clear();
});

describe('session storage schema', () => {
  it('creates a session with a 25-minute wall-clock deadline', () => {
    const session = createSession(T0);
    expect(session.version).toBe(1);
    expect(session.bankVersion).toBe(QUESTION_BANK_VERSION);
    expect(session.seed).toBe(QUESTION_BANK_SEED);
    expect(session.startedAt).toBe(T0);
    expect(session.deadlineAt).toBe(T0 + TEST_DURATION_MS);
    expect(session.currentIndex).toBe(0);
    expect(session.questionEnteredAt).toBe(T0);
    expect(session.answers).toEqual({});
    expect(session.timeSpentMs).toEqual({});
  });

  it('round-trips a valid session through localStorage', () => {
    const q = firstQuestion();
    const session: TestSession = {
      ...createSession(T0),
      currentIndex: 4,
      questionEnteredAt: T0 + 50_000,
      answers: { [q.id]: q.correctOptionId },
      timeSpentMs: { [q.id]: 12_500 },
    };
    expect(saveSession(session)).toBe(true);
    expect(loadSession()).toEqual(session);
  });

  it('rejects corrupt JSON and invalid schema versions', () => {
    window.localStorage.setItem(SESSION_STORAGE_KEY, '{not valid json');
    expect(loadSession()).toBeNull();
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ version: 2 }));
    expect(loadSession()).toBeNull();
    const session = createSession(T0);
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ ...session, bankVersion: 'old' }));
    expect(loadSession()).toBeNull();
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ ...session, seed: 1 }));
    expect(loadSession()).toBeNull();
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ ...session, currentIndex: TOTAL_QUESTIONS }));
    expect(loadSession()).toBeNull();
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ ...session, deadlineAt: T0 + TEST_DURATION_MS + 1 }));
    expect(loadSession()).toBeNull();
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify({ ...session, deadlineAt: T0 }));
    expect(loadSession()).toBeNull();
  });

  it('sanitizes unknown question ids, option ids and time values', () => {
    const q = firstQuestion();
    const other = ORDERED_QUESTIONS[1];
    if (!other) throw new Error('Missing second question');
    const raw = {
      ...createSession(T0),
      answers: {
        [q.id]: q.correctOptionId,
        'unknown-question': 'a',
        [other.id]: 'z',
      },
      timeSpentMs: {
        [q.id]: 1234.7,
        'unknown-question': 999,
        [other.id]: -50,
      },
    };
    const parsed = parseSession(raw);
    expect(parsed).not.toBeNull();
    expect(parsed?.answers).toEqual({ [q.id]: q.correctOptionId });
    expect(parsed?.timeSpentMs).toEqual({ [q.id]: 1235 });
  });

  it('clamps currentIndex/questionEnteredAt into valid bounds', () => {
    const base = createSession(T0);
    const parsed = parseSession({
      ...base,
      currentIndex: 29,
      questionEnteredAt: T0 - 99_999,
    });
    expect(parsed?.currentIndex).toBe(29);
    expect(parsed?.questionEnteredAt).toBe(T0);
  });

  it('clears a session and tolerates a missing key', () => {
    saveSession(createSession(T0));
    expect(loadSession()).not.toBeNull();
    clearSession();
    expect(loadSession()).toBeNull();
    expect(() => clearSession()).not.toThrow();
  });
});

describe('completed attempt storage', () => {
  it('builds an attempt from a session and round-trips it', () => {
    const attempt = validAttempt();
    expect(attempt.version).toBe(1);
    expect(attempt.completedAt).toBe(T0 + 20_000);
    expect(attempt.timedOut).toBe(false);
    expect(saveAttempt(attempt)).toBe(true);
    expect(loadAttempt()).toEqual(attempt);
    expect(window.localStorage.getItem(ATTEMPT_STORAGE_KEY)).toContain('"version":1');
  });

  it('caps completedAt at the deadline for timed-out attempts', () => {
    const session = createSession(T0);
    const attempt = buildAttemptFromSession(session, true, T0 + TEST_DURATION_MS + 45_000);
    expect(attempt.timedOut).toBe(true);
    expect(attempt.completedAt).toBe(T0 + TEST_DURATION_MS);
  });

  it('rejects attempts with inconsistent timestamps or corrupt data', () => {
    const attempt = validAttempt();
    expect(parseAttempt({ ...attempt, completedAt: attempt.startedAt - 1 })).toBeNull();
    expect(parseAttempt({ ...attempt, answers: { [firstQuestion().id]: 42 } })).toBeNull();
    expect(parseAttempt(null)).toBeNull();
    const sanitized = parseAttempt({
      ...attempt,
      answers: { ...attempt.answers, unknown: 'a' },
      timeSpentMs: { ...attempt.timeSpentMs, unknown: 500, [firstQuestion().id]: -1 },
    });
    expect(sanitized?.answers).toEqual({ [firstQuestion().id]: firstQuestion().correctOptionId });
    expect(sanitized?.timeSpentMs).toEqual({});
  });

  it('drops invalid answers when building an attempt', () => {
    const session = createSession(T0);
    const q = firstQuestion();
    const attempt = buildAttemptFromSession(
      {
        ...session,
        answers: { [q.id]: wrongOptionId(0), 'ghost': q.correctOptionId } as Record<string, OptionId>,
      },
      false,
      T0 + 5_000,
    );
    expect(Object.keys(attempt.answers)).toEqual([q.id]);
    expect(attempt.answers[q.id]).toBe(wrongOptionId(0));
  });
});

describe('locale and full reset', () => {
  it('stores and reads the locale string', () => {
    expect(loadStoredLocale()).toBeNull();
    expect(saveStoredLocale('ja')).toBe(true);
    expect(loadStoredLocale()).toBe('ja');
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('ja');
  });

  it('clearAllAppStorage removes session, attempt and locale', () => {
    saveSession(createSession(T0));
    saveAttempt(validAttempt());
    saveStoredLocale('de');
    clearAllAppStorage();
    expect(loadSession()).toBeNull();
    expect(loadAttempt()).toBeNull();
    expect(loadStoredLocale()).toBeNull();
  });
});
