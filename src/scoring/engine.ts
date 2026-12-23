/**
 * Deterministic scoring engine for IQ Test (model: EAP-3PL-v1).
 *
 * - Each item is modelled with a three-parameter logistic curve whose
 *   discrimination `a` is fixed at 1.35, lower asymptote `c = 1 / options`
 *   (chance level for a six-option item) and difficulty `b` derived from the
 *   item's design rubric (see docs/scoring.md).
 * - Ability theta has a standard-normal prior N(0, 1), i.e. IQ = 100 + 15*theta.
 * - The posterior is integrated numerically over a fixed grid (-4.5..4.5 step
 *   0.01). The reported estimate is the posterior mean (EAP); the 95% interval
 *   uses the 2.5th and 97.5th posterior quantiles.
 *
 * The result is an indicative psychometric estimate from an original,
 * non-clinically-normed test. It is not a diagnosis and cannot replace
 * instruments such as WAIS or Stanford-Binet.
 */

import {
  CATEGORY_IDS,
  ORDERED_QUESTIONS,
  QUESTION_BANK_SEED,
  QUESTION_BANK_VERSION,
  isOptionIdForQuestion,
  type CategoryId,
  type OptionId,
  type Question,
} from '../data/questions';

export const SCORING_MODEL_VERSION = 'eap-3pl-v1';

export const SCORING_CONFIG = {
  priorMean: 0,
  priorSd: 1,
  discrimination: 1.35,
  rubricBase: -1.6,
  rubricStep: 0.55,
  thetaMin: -4.5,
  thetaMax: 4.5,
  thetaStep: 0.01,
  iqMean: 100,
  iqSd: 15,
  confidenceLevel: 0.95,
  minAnsweredForEstimate: 6,
} as const;

export type AssessmentAnswerMap = Readonly<Record<string, string>>;
export type AssessmentTimeMap = Readonly<Record<string, number>>;

export interface AssessmentInput {
  readonly answers: AssessmentAnswerMap;
  readonly timeSpentMs?: AssessmentTimeMap;
  readonly timedOut?: boolean;
}

export interface CategoryResult {
  readonly id: CategoryId;
  readonly correct: number;
  readonly total: number;
  readonly answered: number;
  /** correct / total, in [0, 1]. */
  readonly accuracy: number;
}

export interface ReviewEntry {
  readonly questionId: string;
  readonly category: CategoryId;
  readonly selectedOptionId: OptionId | null;
  readonly correctOptionId: OptionId;
  readonly isCorrect: boolean;
  readonly answered: boolean;
  readonly timeSpentMs: number;
}

export interface AssessmentResult {
  readonly modelVersion: string;
  readonly bankVersion: string;
  readonly seed: number;
  readonly rawScore: number;
  readonly totalQuestions: number;
  readonly answeredCount: number;
  readonly unansweredCount: number;
  /** rawScore / totalQuestions, in [0, 1]. */
  readonly accuracy: number;
  readonly timedOut: boolean;
  readonly estimable: boolean;
  readonly nonEstimableReason: 'insufficient-evidence' | null;
  readonly theta: number | null;
  readonly iq: number | null;
  readonly iqConfidenceInterval: readonly [number, number] | null;
  readonly percentile: number | null;
  readonly posteriorSdTheta: number | null;
  readonly categoryBreakdown: Readonly<Record<CategoryId, CategoryResult>>;
  readonly meanResponseTimeMs: number | null;
  readonly totalResponseTimeMs: number;
  readonly review: readonly ReviewEntry[];
}

function isFiniteNonNegative(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

export function logistic(x: number): number {
  if (x >= 0) {
    const z = Math.exp(-x);
    return 1 / (1 + z);
  }
  const z = Math.exp(x);
  return z / (1 + z);
}

/** Error function approximation (Abramowitz & Stegun 7.1.26, |error| < 1.5e-7). */
export function erf(x: number): number {
  if (x === 0) return 0;
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-ax * ax);
  return sign * y;
}

/** Standard normal cumulative distribution function Phi(z). */
export function normalCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

/** Probability of a correct response to `question` at ability theta (3PL). */
export function itemProbability(theta: number, question: Question): number {
  const guessing = 1 / question.options.length;
  const ability = logistic(SCORING_CONFIG.discrimination * (theta - question.b));
  return guessing + (1 - guessing) * ability;
}

/** Derive the Rasch-style difficulty parameter b from a 0–6 rubric sum. */
export function difficultyFromRubric(difficultySum: number): number {
  return Math.round((SCORING_CONFIG.rubricBase + SCORING_CONFIG.rubricStep * difficultySum) * 100) / 100;
}

interface PosteriorSummary {
  readonly mean: number;
  readonly sd: number;
  readonly lower: number;
  readonly upper: number;
}

function buildThetaGrid(): readonly number[] {
  const { thetaMin, thetaMax, thetaStep } = SCORING_CONFIG;
  const steps = Math.round((thetaMax - thetaMin) / thetaStep);
  const grid: number[] = [];
  for (let index = 0; index <= steps; index += 1) {
    grid.push(Math.round((thetaMin + index * thetaStep) * 1000) / 1000);
  }
  return grid;
}

const THETA_GRID = buildThetaGrid();

function quantileFromGrid(
  theta: readonly number[],
  cumulative: readonly number[],
  probability: number,
): number {
  const first = theta[0];
  const last = theta[theta.length - 1];
  if (first === undefined || last === undefined) {
    return 0;
  }
  if (probability <= 0) return first;
  if (probability >= 1) return last;
  for (let index = 1; index < theta.length; index += 1) {
    const prevCdf = cumulative[index - 1] ?? 0;
    const cdf = cumulative[index] ?? 1;
    if (cdf >= probability) {
      const t = theta[index] ?? last;
      const prevT = theta[index - 1] ?? first;
      const span = cdf - prevCdf;
      const fraction = span > 0 ? (probability - prevCdf) / span : 0;
      return prevT + fraction * (t - prevT);
    }
  }
  return last;
}

function summarizePosterior(questions: readonly Question[], correctById: ReadonlyMap<string, boolean>): PosteriorSummary {
  const logPosterior: number[] = [];
  let maxLog = -Infinity;

  for (const theta of THETA_GRID) {
    const z = (theta - SCORING_CONFIG.priorMean) / SCORING_CONFIG.priorSd;
    let logDensity = -0.5 * z * z;
    for (const question of questions) {
      const probability = Math.min(1 - 1e-9, Math.max(1e-9, itemProbability(theta, question)));
      logDensity += correctById.get(question.id) === true ? Math.log(probability) : Math.log(1 - probability);
    }
    logPosterior.push(logDensity);
    if (logDensity > maxLog || !Number.isFinite(maxLog)) {
      maxLog = logDensity;
    }
  }

  const weights = logPosterior.map((logDensity) => Math.exp(logDensity - maxLog));
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  if (!(totalWeight > 0) || !Number.isFinite(totalWeight)) {
    return { mean: SCORING_CONFIG.priorMean, sd: SCORING_CONFIG.priorSd, lower: -1.96, upper: 1.96 };
  }

  let mean = 0;
  for (let index = 0; index < THETA_GRID.length; index += 1) {
    mean += (THETA_GRID[index] ?? 0) * ((weights[index] ?? 0) / totalWeight);
  }
  let variance = 0;
  for (let index = 0; index < THETA_GRID.length; index += 1) {
    const difference = (THETA_GRID[index] ?? 0) - mean;
    variance += difference * difference * ((weights[index] ?? 0) / totalWeight);
  }

  const cumulative: number[] = [];
  let running = 0;
  for (const weight of weights) {
    running += weight / totalWeight;
    cumulative.push(running);
  }
  const tail = (1 - SCORING_CONFIG.confidenceLevel) / 2;
  return {
    mean,
    sd: Math.sqrt(Math.max(0, variance)),
    lower: quantileFromGrid(THETA_GRID, cumulative, tail),
    upper: quantileFromGrid(THETA_GRID, cumulative, 1 - tail),
  };
}

function toIq(theta: number): number {
  return SCORING_CONFIG.iqMean + SCORING_CONFIG.iqSd * theta;
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function scoreAttempt(
  input: AssessmentInput,
  questions: readonly Question[] = ORDERED_QUESTIONS,
): AssessmentResult {
  const totalQuestions = questions.length;
  const review: ReviewEntry[] = [];
  const categoryTotals: Record<CategoryId, { correct: number; total: number; answered: number }> = {
    matrix: { correct: 0, total: 0, answered: 0 },
    numerical: { correct: 0, total: 0, answered: 0 },
    analogy: { correct: 0, total: 0, answered: 0 },
    spatial: { correct: 0, total: 0, answered: 0 },
  };
  const correctById = new Map<string, boolean>();
  let rawScore = 0;
  let answeredCount = 0;
  let totalResponseTimeMs = 0;
  let answeredTimeMs = 0;

  for (const question of questions) {
    const rawSelected = input.answers[question.id];
    const selectedOptionId: OptionId | null =
      typeof rawSelected === 'string' && isOptionIdForQuestion(question, rawSelected) ? rawSelected : null;
    const answered = selectedOptionId !== null;
    const isCorrect = selectedOptionId !== null && selectedOptionId === question.correctOptionId;
    const rawTime = input.timeSpentMs?.[question.id];
    const timeSpentMs = isFiniteNonNegative(rawTime) ? rawTime : 0;

    if (answered) {
      answeredCount += 1;
      answeredTimeMs += timeSpentMs;
    }
    if (isCorrect) {
      rawScore += 1;
    }
    totalResponseTimeMs += timeSpentMs;
    correctById.set(question.id, isCorrect);

    const bucket = categoryTotals[question.category];
    bucket.total += 1;
    if (answered) bucket.answered += 1;
    if (isCorrect) bucket.correct += 1;

    review.push({
      questionId: question.id,
      category: question.category,
      selectedOptionId,
      correctOptionId: question.correctOptionId,
      isCorrect,
      answered,
      timeSpentMs,
    });
  }

  const categoryBreakdown = Object.fromEntries(
    CATEGORY_IDS.map((category) => {
      const bucket = categoryTotals[category];
      const result: CategoryResult = {
        id: category,
        correct: bucket.correct,
        total: bucket.total,
        answered: bucket.answered,
        accuracy: bucket.total > 0 ? bucket.correct / bucket.total : 0,
      };
      return [category, result] as const;
    }),
  ) as Record<CategoryId, CategoryResult>;

  const estimable = answeredCount >= SCORING_CONFIG.minAnsweredForEstimate;
  let posterior: PosteriorSummary | null = null;
  let iq: number | null = null;
  let iqConfidenceInterval: readonly [number, number] | null = null;
  let percentile: number | null = null;

  if (estimable) {
    posterior = summarizePosterior(questions, correctById);
    iq = Math.round(toIq(posterior.mean));
    const rawLower = Math.round(toIq(posterior.lower));
    const rawUpper = Math.round(toIq(posterior.upper));
    const lower = Math.min(rawLower, iq);
    const upper = Math.max(rawUpper, iq);
    iqConfidenceInterval = [lower, upper];
    percentile = roundTo(normalCdf(posterior.mean) * 100, 1);
  }

  return {
    modelVersion: SCORING_MODEL_VERSION,
    bankVersion: QUESTION_BANK_VERSION,
    seed: QUESTION_BANK_SEED,
    rawScore,
    totalQuestions,
    answeredCount,
    unansweredCount: totalQuestions - answeredCount,
    accuracy: totalQuestions > 0 ? rawScore / totalQuestions : 0,
    timedOut: input.timedOut === true,
    estimable,
    nonEstimableReason: estimable ? null : 'insufficient-evidence',
    theta: posterior ? roundTo(posterior.mean, 4) : null,
    iq,
    iqConfidenceInterval,
    percentile,
    posteriorSdTheta: posterior ? roundTo(posterior.sd, 4) : null,
    categoryBreakdown,
    meanResponseTimeMs: answeredCount > 0 ? Math.round(answeredTimeMs / answeredCount) : null,
    totalResponseTimeMs: Math.round(totalResponseTimeMs),
    review,
  };
}

/** All-correct answer sheet for demos/tests; never used to fabricate user results. */
export function buildAnswerSheet(
  questionIds: readonly string[],
  selector: (id: string) => boolean,
  questions: readonly Question[] = ORDERED_QUESTIONS,
): Record<string, OptionId> {
  const byId = new Map(questions.map((question) => [question.id, question]));
  const answers: Record<string, OptionId> = {};
  for (const id of questionIds) {
    const question = byId.get(id);
    if (!question) continue;
    if (selector(id)) {
      answers[id] = question.correctOptionId;
    } else {
      const wrong = question.options.find((option) => option.id !== question.correctOptionId);
      if (wrong) answers[id] = wrong.id;
    }
  }
  return answers;
}
