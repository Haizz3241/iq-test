import { beforeEach, describe, expect, it } from 'vitest';
import {
  ORDERED_QUESTIONS,
  TEST_DURATION_MS,
  TOTAL_QUESTIONS,
  type OptionId,
} from '../data/questions';
import { createSession, type TestSession } from '../storage/persistence';
import {
  currentQuestionElapsedMs,
  finalizeSession,
  flushQuestionTime,
  goToQuestion,
  isSessionExpired,
  progressRatio,
  remainingMs,
  selectAnswer,
} from './session';

const T0 = 1_800_000_000_000;

function fresh(): TestSession {
  return createSession(T0);
}

function questionAt(index: number) {
  const question = ORDERED_QUESTIONS[index];
  if (!question) throw new Error(`Missing question ${index}`);
  return question;
}

function wrongId(index: number): OptionId {
  const question = questionAt(index);
  const wrong = question.options.find((option) => option.id !== question.correctOptionId);
  if (!wrong) throw new Error('No wrong option');
  return wrong.id;
}

describe('session timer helpers', () => {
  it('computes remaining time, expiry boundary and progress', () => {
    const session = fresh();
    expect(remainingMs(session, T0)).toBe(TEST_DURATION_MS);
    expect(remainingMs(session, T0 + 60_000)).toBe(TEST_DURATION_MS - 60_000);
    expect(remainingMs(session, T0 + TEST_DURATION_MS + 1)).toBe(0);
    expect(isSessionExpired(session, T0 + TEST_DURATION_MS - 1)).toBe(false);
    expect(isSessionExpired(session, T0 + TEST_DURATION_MS)).toBe(true);
    expect(progressRatio(session)).toBeCloseTo(1 / TOTAL_QUESTIONS, 12);
    expect(progressRatio(goToQuestion(session, TOTAL_QUESTIONS - 1, T0 + 1000))).toBe(1);
  });

  it('records valid answers only and never mutates the previous session', () => {
    const session = fresh();
    const q = questionAt(0);
    const updated = selectAnswer(session, q.id, q.correctOptionId);
    expect(updated.answers[q.id]).toBe(q.correctOptionId);
    expect(session.answers).toEqual({});
    expect(selectAnswer(updated, q.id, q.correctOptionId)).toBe(updated);
    expect(selectAnswer(updated, 'ghost', 'a')).toBe(updated);
    expect(selectAnswer(updated, q.id, 'z')).toBe(updated);
    const changed = selectAnswer(updated, q.id, wrongId(0));
    expect(changed.answers[q.id]).toBe(wrongId(0));
    expect(updated.answers[q.id]).toBe(q.correctOptionId);
  });

  it('flushes time on the current question and clamps at the deadline', () => {
    const session = fresh();
    const q0 = questionAt(0);
    const afterTen = flushQuestionTime(session, T0 + 10_000);
    expect(afterTen.timeSpentMs[q0.id]).toBe(10_000);
    expect(afterTen.questionEnteredAt).toBe(T0 + 10_000);
    const afterDeadline = flushQuestionTime(afterTen, T0 + TEST_DURATION_MS + 300_000);
    expect(afterDeadline.timeSpentMs[q0.id]).toBe(10_000 + (TEST_DURATION_MS - 10_000));
    expect(afterDeadline.questionEnteredAt).toBe(T0 + TEST_DURATION_MS);
    expect(flushQuestionTime(session, T0 - 500).timeSpentMs).toEqual({});
  });

  it('accumulates time across revisits and moves between questions', () => {
    let session = fresh();
    const q0 = questionAt(0);
    const q1 = questionAt(1);
    session = goToQuestion(session, 1, T0 + 5_000);
    expect(session.currentIndex).toBe(1);
    expect(session.timeSpentMs[q0.id]).toBe(5_000);
    expect(session.questionEnteredAt).toBe(T0 + 5_000);
    session = goToQuestion(session, 0, T0 + 12_000);
    expect(session.timeSpentMs[q1.id]).toBe(7_000);
    session = goToQuestion(session, 1, T0 + 15_000);
    expect(session.timeSpentMs[q0.id]).toBe(8_000);
    expect(currentQuestionElapsedMs(session, T0 + 18_000)).toBe(7_000 + 3_000);
    expect(currentQuestionElapsedMs(session, T0 + 999_999_999)).toBe(7_000 + TEST_DURATION_MS - 15_000);
  });

  it('clamps navigation indices into range', () => {
    const session = fresh();
    expect(goToQuestion(session, -10, T0).currentIndex).toBe(0);
    expect(goToQuestion(session, 999, T0).currentIndex).toBe(TOTAL_QUESTIONS - 1);
  });
});

describe('finalizing a session', () => {
  beforeEach(() => {
    // no-op: keeps the suite structure symmetrical with storage tests
  });

  it('finalizes a manual submission with all answers and flushed timing', () => {
    let session = fresh();
    const q0 = questionAt(0);
    const q1 = questionAt(1);
    session = selectAnswer(session, q0.id, q0.correctOptionId);
    session = goToQuestion(session, 1, T0 + 4_000);
    session = selectAnswer(session, q1.id, wrongId(1));
    // Current question time is flushed by finalizeSession (T0 + 9000 => 5000ms on q1)
    const attempt = finalizeSession(session, false, T0 + 9_000);
    expect(attempt.timedOut).toBe(false);
    expect(attempt.completedAt).toBe(T0 + 9_000);
    expect(attempt.answers).toEqual({ [q0.id]: q0.correctOptionId, [q1.id]: wrongId(1) });
    expect(attempt.timeSpentMs).toEqual({ [q0.id]: 4_000, [q1.id]: 5_000 });
  });

  it('finalizes a timeout exactly at the deadline and keeps recorded answers', () => {
    let session = fresh();
    const q0 = questionAt(0);
    session = selectAnswer(session, q0.id, q0.correctOptionId);
    session = goToQuestion(session, 1, T0 + 10_000);
    const attempt = finalizeSession(session, true, T0 + TEST_DURATION_MS + 60_000);
    expect(attempt.timedOut).toBe(true);
    expect(attempt.completedAt).toBe(T0 + TEST_DURATION_MS);
    expect(attempt.answers[q0.id]).toBe(q0.correctOptionId);
    expect(attempt.timeSpentMs[q0.id]).toBe(10_000);
    expect(attempt.timeSpentMs[questionAt(1).id]).toBe(TEST_DURATION_MS - 10_000);
  });

  it('handles a timeout triggered before the deadline timestamp', () => {
    const session = fresh();
    const attempt = finalizeSession(session, true, T0 + 3_000);
    expect(attempt.timedOut).toBe(true);
    expect(attempt.completedAt).toBe(T0 + 3_000);
    expect(attempt.timeSpentMs[questionAt(0).id]).toBe(3_000);
  });
});
