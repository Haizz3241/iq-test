import {
  TOTAL_QUESTIONS,
  isOptionIdForQuestion,
  ORDERED_QUESTIONS,
  type OptionId,
} from '../data/questions';
import {
  buildAttemptFromSession,
  type StoredAttempt,
  type TestSession,
} from '../storage/persistence';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function remainingMs(session: TestSession, now: number): number {
  return Math.max(0, session.deadlineAt - now);
}

export function isSessionExpired(session: TestSession, now: number): boolean {
  return now >= session.deadlineAt;
}

/**
 * Add the time elapsed on the current question (capped at the session deadline)
 * and reset the visit timestamp. Never lets time go backwards.
 */
export function flushQuestionTime(session: TestSession, now: number): TestSession {
  const cappedNow = clamp(Math.floor(now), session.questionEnteredAt, session.deadlineAt);
  const delta = Math.max(0, cappedNow - session.questionEnteredAt);
  const current = ORDERED_QUESTIONS[session.currentIndex];
  if (!current) return session;
  const previous = session.timeSpentMs[current.id] ?? 0;
  return {
    ...session,
    timeSpentMs: delta > 0 ? { ...session.timeSpentMs, [current.id]: previous + delta } : session.timeSpentMs,
    questionEnteredAt: cappedNow,
  };
}

/** Flush current time, then move to another question. */
export function goToQuestion(session: TestSession, index: number, now: number): TestSession {
  const flushed = flushQuestionTime(session, now);
  const nextIndex = clamp(Math.floor(index), 0, TOTAL_QUESTIONS - 1);
  const cappedNow = clamp(Math.floor(now), flushed.questionEnteredAt, session.deadlineAt);
  return {
    ...flushed,
    currentIndex: nextIndex,
    questionEnteredAt: cappedNow,
  };
}

/** Record an answer for a question; invalid question/option pairs are ignored. */
export function selectAnswer(session: TestSession, questionId: string, optionId: string): TestSession {
  const question = ORDERED_QUESTIONS.find((item) => item.id === questionId);
  if (!question || !isOptionIdForQuestion(question, optionId)) {
    return session;
  }
  if (session.answers[questionId] === optionId) {
    return session;
  }
  const nextAnswers: Record<string, OptionId> = { ...session.answers, [questionId]: optionId };
  return { ...session, answers: nextAnswers };
}

/**
 * Finalize an attempt. For a timeout, the current question's time is capped at
 * the deadline and `completedAt` is set to the deadline by buildAttemptFromSession.
 */
export function finalizeSession(session: TestSession, timedOut: boolean, now: number): StoredAttempt {
  const effectiveNow = timedOut ? Math.min(Math.max(Math.floor(now), session.startedAt), session.deadlineAt) : Math.floor(now);
  const flushed = flushQuestionTime(session, effectiveNow);
  return buildAttemptFromSession(flushed, timedOut, effectiveNow);
}

/** Live elapsed time on the current question including previous visits. */
export function currentQuestionElapsedMs(session: TestSession, now: number): number {
  const current = ORDERED_QUESTIONS[session.currentIndex];
  if (!current) return 0;
  const stored = session.timeSpentMs[current.id] ?? 0;
  const cappedNow = clamp(Math.floor(now), session.questionEnteredAt, session.deadlineAt);
  return stored + Math.max(0, cappedNow - session.questionEnteredAt);
}

export function progressRatio(session: TestSession): number {
  return (session.currentIndex + 1) / TOTAL_QUESTIONS;
}
