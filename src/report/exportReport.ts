import {
  CATEGORY_IDS,
  QUESTION_BANK_SEED,
  QUESTION_BANK_VERSION,
  TEST_DURATION_SECONDS,
  type CategoryId,
} from '../data/questions';
import type { Locale, Messages } from '../i18n';
import { formatClock, formatInteger, formatLocalDateTime, formatPercentValue, interpolate } from '../i18n';
import {
  SCORING_CONFIG,
  SCORING_MODEL_VERSION,
  type AssessmentResult,
} from '../scoring/engine';
import type { StoredAttempt } from '../storage/persistence';

export interface ReportCategoryExport {
  readonly id: CategoryId;
  readonly name: string;
  readonly correct: number;
  readonly total: number;
  readonly answered: number;
  readonly answeredCorrect: number;
  readonly accuracy: number;
  readonly accuracyPercent: number;
}

export interface ReportExport {
  readonly schema: 'iq-test-report/v1';
  readonly generatedAt: string;
  readonly locale: Locale;
  readonly app: {
    readonly name: string;
    readonly scoringModel: string;
    readonly scoringModelVersion: string;
    readonly bankVersion: string;
    readonly seed: number;
    readonly testDurationSeconds: number;
    readonly scoringConfig: typeof SCORING_CONFIG;
  };
  readonly attempt: {
    readonly startedAt: string;
    readonly completedAt: string;
    readonly timedOut: boolean;
    readonly totalElapsedMs: number;
  };
  readonly result: {
    readonly estimable: boolean;
    readonly nonEstimableReason: string | null;
    readonly rawScore: number;
    readonly totalQuestions: number;
    readonly answeredCount: number;
    readonly unansweredCount: number;
    readonly accuracy: number;
    readonly accuracyPercent: number;
    readonly estimatedIq: number | null;
    readonly confidenceInterval95: readonly [number, number] | null;
    readonly percentile: number | null;
    readonly theta: number | null;
    readonly posteriorSdTheta: number | null;
    readonly meanResponseTimeMs: number | null;
    readonly totalResponseTimeMs: number;
    readonly categories: readonly ReportCategoryExport[];
  };
  readonly review: readonly {
    readonly questionId: string;
    readonly category: CategoryId;
    readonly answered: boolean;
    readonly selectedOptionId: string | null;
    readonly correctOptionId: string;
    readonly isCorrect: boolean;
    readonly timeSpentMs: number;
  }[];
  readonly disclaimer: string;
  readonly method: {
    readonly answerKeyNote: string;
    readonly scoringDoc: string;
  };
}

function round(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function buildReportExport(
  attempt: StoredAttempt,
  result: AssessmentResult,
  locale: Locale,
  messages: Messages,
  generatedAt: number = Date.now(),
): ReportExport {
  const categories: ReportCategoryExport[] = CATEGORY_IDS.map((category) => {
    const breakdown = result.categoryBreakdown[category];
    return {
      id: category,
      name: messages.home.categories[category].name,
      correct: breakdown.correct,
      total: breakdown.total,
      answered: breakdown.answered,
      answeredCorrect: breakdown.correct,
      accuracy: round(breakdown.accuracy, 4),
      accuracyPercent: round(breakdown.accuracy * 100, 1),
    };
  });

  return {
    schema: 'iq-test-report/v1',
    generatedAt: new Date(generatedAt).toISOString(),
    locale,
    app: {
      name: 'IQ Test',
      scoringModel: '3PL-EAP (three-parameter logistic + expected a posteriori)',
      scoringModelVersion: SCORING_MODEL_VERSION,
      bankVersion: QUESTION_BANK_VERSION,
      seed: QUESTION_BANK_SEED,
      testDurationSeconds: TEST_DURATION_SECONDS,
      scoringConfig: SCORING_CONFIG,
    },
    attempt: {
      startedAt: new Date(attempt.startedAt).toISOString(),
      completedAt: new Date(attempt.completedAt).toISOString(),
      timedOut: attempt.timedOut,
      totalElapsedMs: result.totalResponseTimeMs,
    },
    result: {
      estimable: result.estimable,
      nonEstimableReason: result.nonEstimableReason,
      rawScore: result.rawScore,
      totalQuestions: result.totalQuestions,
      answeredCount: result.answeredCount,
      unansweredCount: result.unansweredCount,
      accuracy: round(result.accuracy, 4),
      accuracyPercent: round(result.accuracy * 100, 1),
      estimatedIq: result.iq,
      confidenceInterval95: result.iqConfidenceInterval,
      percentile: result.percentile,
      theta: result.theta,
      posteriorSdTheta: result.posteriorSdTheta,
      meanResponseTimeMs: result.meanResponseTimeMs,
      totalResponseTimeMs: result.totalResponseTimeMs,
      categories,
    },
    review: result.review.map((entry) => ({
      questionId: entry.questionId,
      category: entry.category,
      answered: entry.answered,
      selectedOptionId: entry.selectedOptionId,
      correctOptionId: entry.correctOptionId,
      isCorrect: entry.isCorrect,
      timeSpentMs: entry.timeSpentMs,
    })),
    disclaimer: `${messages.results.disclaimerTitle}: ${messages.results.disclaimerBody}`,
    method: {
      answerKeyNote:
        'Unanswered items are scored as not correct. At least 6 answered items are required for an IQ estimate. Response time does not change the estimate.',
      scoringDoc: 'docs/scoring.md',
    },
  };
}

/** Localized plain-text summary used both for clipboard copy and as email body base. */
export function buildTextSummary(
  attempt: StoredAttempt,
  result: AssessmentResult,
  locale: Locale,
  messages: Messages,
  generatedAt: number = Date.now(),
): string {
  const r = messages.results;
  const lines: string[] = [];
  lines.push('IQ Test — ' + r.eyebrow);
  lines.push(formatLocalDateTime(generatedAt, locale));
  lines.push('');
  if (result.estimable && result.iq !== null && result.iqConfidenceInterval) {
    lines.push(
      `${r.scoreLabel}: ${formatInteger(result.iq, locale)} (${r.ciLabel}: ${formatInteger(result.iqConfidenceInterval[0], locale)}–${formatInteger(result.iqConfidenceInterval[1], locale)})`,
    );
    if (result.percentile !== null) {
      lines.push(`${r.percentileLabel}: ${formatInteger(result.percentile, locale)} / 100`);
    }
  } else {
    lines.push(`${r.scoreLabel}: ${r.scoreNotAvailable}`);
    lines.push(interpolate(r.lowDataNotice, { answered: result.answeredCount, total: result.totalQuestions }));
  }
  lines.push('');
  lines.push(
    `${r.metrics.raw}: ${interpolate(r.metrics.rawValue, { correct: result.rawScore, total: result.totalQuestions })}`,
  );
  lines.push(
    `${r.metrics.accuracy}: ${interpolate(r.metrics.accuracyValue, { percent: formatPercentValue(result.accuracy, locale) })}`,
  );
  lines.push(
    `${r.metrics.answered}: ${interpolate(r.metrics.answeredValue, { answered: result.answeredCount, total: result.totalQuestions })}`,
  );
  if (result.meanResponseTimeMs !== null) {
    lines.push(`${r.metrics.meanTime}: ${formatClock(result.meanResponseTimeMs)}`);
  }
  lines.push(`${r.metrics.totalTime}: ${formatClock(result.totalResponseTimeMs)}`);
  if (attempt.timedOut) {
    lines.push('');
    lines.push(r.timedOutNotice);
  }
  lines.push('');
  lines.push(r.categoriesTitle);
  for (const category of CATEGORY_IDS) {
    const breakdown = result.categoryBreakdown[category];
    const name = messages.home.categories[category].name;
    const value = interpolate(r.categoryValue, { correct: breakdown.correct, total: breakdown.total });
    const percent = interpolate(r.categoryPercent, { percent: formatPercentValue(breakdown.accuracy, locale) });
    lines.push(`- ${name}: ${value} (${percent})`);
  }
  lines.push('');
  lines.push(`${r.disclaimerTitle}: ${r.disclaimerBody}`);
  lines.push('');
  lines.push(`${messages.brand.name} — ${messages.brand.tagline}`);
  return lines.join('\n');
}

export function buildReportFilename(prefix: string, completedAt: number, extension: string): string {
  const date = new Date(completedAt);
  const pad = (n: number): string => String(n).padStart(2, '0');
  const stamp = `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
  return `iq-test-${prefix}-${stamp}.${extension}`;
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function downloadJsonReport(
  attempt: StoredAttempt,
  result: AssessmentResult,
  locale: Locale,
  messages: Messages,
): void {
  const payload = buildReportExport(attempt, result, locale, messages);
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  triggerBlobDownload(blob, buildReportFilename('report', attempt.completedAt, 'json'));
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to the legacy copy path.
  }
  try {
    if (typeof document === 'undefined') return false;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = typeof document.execCommand === 'function' ? document.execCommand('copy') : false;
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}
