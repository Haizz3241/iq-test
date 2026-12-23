import { describe, expect, it } from 'vitest';
import {
  ORDERED_QUESTIONS,
  type OptionId,
  type Question,
} from '../data/questions';
import {
  SCORING_CONFIG,
  buildAnswerSheet,
  difficultyFromRubric,
  erf,
  itemProbability,
  logistic,
  normalCdf,
  scoreAttempt,
  type AssessmentInput,
} from './engine';

const ALL_IDS = ORDERED_QUESTIONS.map((question) => question.id);

function optionSheet(correct: boolean): Record<string, OptionId> {
  return buildAnswerSheet(ALL_IDS, () => correct, ORDERED_QUESTIONS);
}

function wrongOptionId(question: Question): OptionId {
  const wrong = question.options.find((option) => option.id !== question.correctOptionId);
  if (!wrong) throw new Error(`No wrong option for ${question.id}`);
  return wrong.id;
}

function flatTimes(ms: number): Record<string, number> {
  return Object.fromEntries(ALL_IDS.map((id) => [id, ms]));
}

describe('mathematical primitives', () => {
  it('implements a stable logistic function without overflow', () => {
    expect(logistic(0)).toBeCloseTo(0.5, 12);
    expect(logistic(1000)).toBe(1);
    expect(logistic(-1000)).toBe(0);
    expect(logistic(2)).toBeCloseTo(1 / (1 + Math.exp(-2)), 12);
    expect(logistic(1) + logistic(-1)).toBeCloseTo(1, 12);
  });

  it('approximates the normal CDF accurately', () => {
    expect(erf(0)).toBe(0);
    expect(normalCdf(0)).toBeCloseTo(0.5, 7);
    expect(normalCdf(1.96)).toBeCloseTo(0.975, 4);
    expect(normalCdf(-1.96)).toBeCloseTo(0.025, 4);
    expect(normalCdf(1)).toBeCloseTo(0.8413447, 5);
    expect(normalCdf(-3)).toBeCloseTo(0.0013499, 5);
  });

  it('uses the documented 3PL parameters: a=1.35, c=1/6, b from the rubric', () => {
    expect(SCORING_CONFIG.iqMean).toBe(100);
    expect(SCORING_CONFIG.iqSd).toBe(15);
    expect(SCORING_CONFIG.discrimination).toBe(1.35);
    expect(SCORING_CONFIG.minAnsweredForEstimate).toBe(6);
    expect(SCORING_CONFIG.confidenceLevel).toBe(0.95);
    expect(difficultyFromRubric(3)).toBe(0.05);
    const question = ORDERED_QUESTIONS[0];
    if (!question) throw new Error('Missing first question');
    expect(itemProbability(question.b, question)).toBeCloseTo(1 / 6 + (5 / 6) * 0.5, 12);
    expect(itemProbability(-4.5, question)).toBeGreaterThan(1 / 6);
    expect(itemProbability(4.5, question)).toBeLessThan(1);
    expect(itemProbability(1, question)).toBeGreaterThan(itemProbability(0, question));
  });
});

describe('edge cases and error handling', () => {
  it('returns a safe non-estimable result for zero answers', () => {
    const result = scoreAttempt({ answers: {} });
    expect(result.estimable).toBe(false);
    expect(result.nonEstimableReason).toBe('insufficient-evidence');
    expect(result.rawScore).toBe(0);
    expect(result.answeredCount).toBe(0);
    expect(result.unansweredCount).toBe(30);
    expect(result.accuracy).toBe(0);
    expect(result.iq).toBeNull();
    expect(result.iqConfidenceInterval).toBeNull();
    expect(result.percentile).toBeNull();
    expect(result.theta).toBeNull();
    expect(result.meanResponseTimeMs).toBeNull();
    expect(result.totalResponseTimeMs).toBe(0);
    expect(Object.values(result.categoryBreakdown).every((category) => category.correct === 0)).toBe(true);
    expect(result.review).toHaveLength(30);
    expect(result.review.every((entry) => !entry.answered && !entry.isCorrect)).toBe(true);
    expect(result.modelVersion).toBe('eap-3pl-v1');
  });

  it('requires at least 6 answered questions for an IQ estimate', () => {
    const answers: Record<string, OptionId> = {};
    ORDERED_QUESTIONS.slice(0, 5).forEach((question) => {
      answers[question.id] = question.correctOptionId;
    });
    const five = scoreAttempt({ answers });
    expect(five.answeredCount).toBe(5);
    expect(five.rawScore).toBe(5);
    expect(five.estimable).toBe(false);
    expect(five.iq).toBeNull();

    const firstSix = ORDERED_QUESTIONS[5];
    if (!firstSix) throw new Error('Missing sixth question');
    answers[firstSix.id] = wrongOptionId(firstSix);
    const six = scoreAttempt({ answers });
    expect(six.answeredCount).toBe(6);
    expect(six.estimable).toBe(true);
    expect(six.iq).not.toBeNull();
    expect(six.iqConfidenceInterval).not.toBeNull();
  });

  it('ignores unknown question ids, invalid option ids, and corrupt time values', () => {
    const q0 = ORDERED_QUESTIONS[0];
    const q1 = ORDERED_QUESTIONS[1];
    const q2 = ORDERED_QUESTIONS[2];
    if (!q0 || !q1 || !q2) throw new Error('Missing questions');
    const answers: Record<string, string> = {
      'not-a-question': 'a',
      [q0.id]: q0.correctOptionId,
      [q1.id]: 'z',
      [q2.id]: q2.correctOptionId,
    };
    const input: AssessmentInput = {
      answers,
      timeSpentMs: {
        [q0.id]: 12000,
        [q1.id]: -500,
        [q2.id]: Number.NaN,
        unknown: 999,
      },
    };
    const result = scoreAttempt(input);
    expect(result.answeredCount).toBe(2);
    expect(result.rawScore).toBe(2);
    expect(result.estimable).toBe(false);
    expect(result.totalResponseTimeMs).toBe(12000);
    expect(result.review.find((entry) => entry.questionId === q1.id)?.answered).toBe(false);
    expect(result.review.find((entry) => entry.questionId === q2.id)?.timeSpentMs).toBe(0);
  });

  it('handles an empty question list defensively', () => {
    const result = scoreAttempt({ answers: {} }, []);
    expect(result.totalQuestions).toBe(0);
    expect(result.accuracy).toBe(0);
    expect(result.estimable).toBe(false);
    expect(result.iq).toBeNull();
    expect(result.categoryBreakdown.matrix.total).toBe(0);
  });
});

describe('estimate behaviour', () => {
  const allCorrectAnswers = optionSheet(true);
  const allWrongAnswers = optionSheet(false);
  const allCorrect = scoreAttempt({ answers: allCorrectAnswers, timeSpentMs: flatTimes(30_000) });
  const allWrong = scoreAttempt({ answers: allWrongAnswers, timeSpentMs: flatTimes(20_000) });

  it('scores a perfect sheet as 30/30 with every category at 100%', () => {
    expect(allCorrect.rawScore).toBe(30);
    expect(allCorrect.answeredCount).toBe(30);
    expect(allCorrect.accuracy).toBe(1);
    expect(allCorrect.estimable).toBe(true);
    expect(allCorrect.theta).not.toBeNull();
    expect(Number.isFinite(allCorrect.theta)).toBe(true);
    expect(allCorrect.iq).toBeGreaterThan(125);
    expect(allCorrect.iq).toBeLessThanOrEqual(160);
    expect(allCorrect.percentile).toBeGreaterThan(99);
    expect(allCorrect.posteriorSdTheta).toBeLessThan(SCORING_CONFIG.priorSd);
    for (const category of Object.values(allCorrect.categoryBreakdown)) {
      expect(category.accuracy).toBe(1);
      expect(category.correct).toBe(category.total);
    }
    expect(allCorrect.meanResponseTimeMs).toBe(30_000);
    expect(allCorrect.totalResponseTimeMs).toBe(900_000);
  });

  it('scores an all-wrong sheet low, with the guessing floor keeping it plausible', () => {
    expect(allWrong.rawScore).toBe(0);
    expect(allWrong.estimable).toBe(true);
    expect(allWrong.iq).not.toBeNull();
    expect(allWrong.iq).toBeLessThan(85);
    expect(allWrong.iq).toBeGreaterThan(45);
    expect(allWrong.percentile).toBeLessThan(10);
    expect(allWrong.meanResponseTimeMs).toBe(20_000);
  });

  it('has IQ = 100 + 15 * theta and a 95% interval that contains the estimate', () => {
    for (const result of [allCorrect, allWrong]) {
      expect(result.theta).not.toBeNull();
      expect(result.iq).toBe(Math.round(100 + 15 * (result.theta ?? 0)));
      expect(result.iqConfidenceInterval).not.toBeNull();
      const [lower, upper] = result.iqConfidenceInterval ?? [0, 0];
      expect(lower).toBeLessThanOrEqual(result.iq ?? 0);
      expect(upper).toBeGreaterThanOrEqual(result.iq ?? 0);
      expect(upper).toBeGreaterThan(lower);
      expect(result.percentile).toBeCloseTo(normalCdf(result.theta ?? 0) * 100, 0);
    }
  });

  it('is deterministic: identical input yields identical output', () => {
    const input: AssessmentInput = { answers: allCorrectAnswers, timeSpentMs: flatTimes(30_000) };
    expect(scoreAttempt(input)).toEqual(scoreAttempt(input));
  });

  it('orders ability estimates sensibly between all-wrong and all-correct', () => {
    const correctPrefix = Array.from({ length: 31 }, (_, index) =>
      scoreAttempt({
        answers: buildAnswerSheet(
          ALL_IDS,
          (id) => {
            const position = ALL_IDS.indexOf(id);
            return position < index;
          },
          ORDERED_QUESTIONS,
        ),
      }),
    );
    expect(allWrong.iq).toBeLessThan(allCorrect.iq ?? 0);
    for (let index = 7; index < correctPrefix.length; index += 1) {
      const previous = correctPrefix[index - 1]?.iq ?? 0;
      const current = correctPrefix[index]?.iq ?? 0;
      expect(current).toBeGreaterThanOrEqual(previous);
    }
  });

  it('produces realistic mid-range estimates for mixed response patterns', () => {
    const mixed = buildAnswerSheet(
      ALL_IDS,
      (id) => {
        const position = ALL_IDS.indexOf(id);
        return position % 2 === 0;
      },
      ORDERED_QUESTIONS,
    );
    const result = scoreAttempt({ answers: mixed });
    expect(result.rawScore).toBe(15);
    expect(result.answeredCount).toBe(30);
    expect(result.estimable).toBe(true);
    expect(result.iq).not.toBeNull();
    expect(result.iq ?? 0).toBeGreaterThan(80);
    expect(result.iq ?? 0).toBeLessThan(120);
    expect(result.percentile).toBeGreaterThan(10);
    expect(result.percentile).toBeLessThan(90);
  });
});

describe('timeout and timing', () => {
  it('treats unanswered items as not correct when time expires, while timing only answered items', () => {
    const firstTen = ORDERED_QUESTIONS.slice(0, 10);
    const answers: Record<string, OptionId> = {};
    const timeSpentMs: Record<string, number> = {};
    firstTen.forEach((question, index) => {
      const isCorrect = index % 2 === 0;
      answers[question.id] = isCorrect ? question.correctOptionId : wrongOptionId(question);
      timeSpentMs[question.id] = isCorrect ? 40_000 : 20_000;
    });
    ORDERED_QUESTIONS.slice(10).forEach((question) => {
      timeSpentMs[question.id] = 5_000;
    });

    const result = scoreAttempt({ answers, timeSpentMs, timedOut: true });
    expect(result.timedOut).toBe(true);
    expect(result.rawScore).toBe(5);
    expect(result.answeredCount).toBe(10);
    expect(result.unansweredCount).toBe(20);
    expect(result.accuracy).toBeCloseTo(5 / 30, 12);
    expect(result.estimable).toBe(true);
    expect(result.meanResponseTimeMs).toBe(30_000);
    expect(result.totalResponseTimeMs).toBe(400_000);
    expect(result.review.filter((entry) => !entry.answered)).toHaveLength(20);
    expect(result.iq).toBeLessThan(100);
    expect(result.categoryBreakdown.matrix.total).toBe(8);
    expect(result.categoryBreakdown.matrix.answered).toBe(3);
    expect(result.categoryBreakdown.matrix.correct).toBe(3);
    expect(result.categoryBreakdown.numerical.answered).toBe(3);
    expect(result.categoryBreakdown.numerical.correct).toBe(0);
    expect(result.categoryBreakdown.analogy.correct).toBe(2);
  });

  it('matches the reference vectors documented in docs/scoring.md', () => {
    const answersForPrefix = (count: number) =>
      buildAnswerSheet(
        ALL_IDS,
        (id) => ALL_IDS.indexOf(id) < count,
        ORDERED_QUESTIONS,
      );
    const reference = [
      { name: 'all correct', correct: 30, theta: 2.6716, iq: 140, ci: [126, 157], percentile: 99.6, sd: 0.525 },
      { name: 'all wrong', correct: 0, theta: -2.2898, iq: 66, ci: [48, 80], percentile: 1.1, sd: 0.5417 },
      { name: 'first 15 correct', correct: 15, theta: 0.1401, iq: 102, ci: [92, 112], percentile: 55.6, sd: 0.3404 },
      { name: 'first 27 correct', correct: 27, theta: 1.8711, iq: 128, ci: [116, 141], percentile: 96.9, sd: 0.4153 },
    ] as const;
    for (const vector of reference) {
      const result = scoreAttempt({
        answers: answersForPrefix(vector.correct),
      });
      expect(result.rawScore, vector.name).toBe(vector.correct);
      expect(result.theta, vector.name).toBe(vector.theta);
      expect(result.iq, vector.name).toBe(vector.iq);
      expect(result.iqConfidenceInterval, vector.name).toEqual(vector.ci);
      expect(result.percentile, vector.name).toBe(vector.percentile);
      expect(result.posteriorSdTheta, vector.name).toBe(vector.sd);
    }
  });

  it('gives the same ability estimate whether skipped items are omitted or answered wrong', () => {
    const firstTwelve = ORDERED_QUESTIONS.slice(0, 12);
    const partial: Record<string, OptionId> = {};
    const complete: Record<string, OptionId> = {};
    firstTwelve.forEach((question, index) => {
      if (index < 9) {
        partial[question.id] = index % 3 === 0 ? question.correctOptionId : wrongOptionId(question);
        complete[question.id] = partial[question.id] as OptionId;
      }
    });
    for (const question of ORDERED_QUESTIONS) {
      if (!(question.id in complete)) {
        complete[question.id] = wrongOptionId(question);
      }
    }
    const skipped = scoreAttempt({ answers: partial });
    const answeredWrong = scoreAttempt({ answers: complete });
    expect(skipped.estimable).toBe(true);
    expect(answeredWrong.estimable).toBe(true);
    expect(skipped.rawScore).toBe(answeredWrong.rawScore);
    expect(skipped.theta).toBe(answeredWrong.theta);
    expect(skipped.iq).toBe(answeredWrong.iq);
    expect(skipped.iqConfidenceInterval).toEqual(answeredWrong.iqConfidenceInterval);
    expect(skipped.percentile).toBe(answeredWrong.percentile);
    expect(skipped.answeredCount).toBe(9);
    expect(answeredWrong.answeredCount).toBe(30);
  });
});
