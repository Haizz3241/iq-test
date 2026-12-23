import { z } from 'zod';
import { CATEGORY_IDS, TOTAL_QUESTIONS } from '../data/questions';
import { LOCALES } from '../i18n/config';
import type { AssessmentResult } from '../scoring/engine';
import type { StoredAttempt } from '../storage/persistence';

/**
 * Data the browser sends to the optional email API. It contains only what is
 * needed to render the summary email — never the full answer sheet or any
 * account identifier.
 */
export const emailReportPayloadSchema = z
  .object({
    schema: z.literal('iq-test-report/v1'),
    email: z.string().trim().toLowerCase().max(254).regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
    locale: z.enum(LOCALES),
    report: z
      .object({
        generatedAt: z.string().min(10).max(40),
        completedAt: z.string().min(10).max(40),
        timedOut: z.boolean(),
        rawScore: z.number().int().min(0).max(TOTAL_QUESTIONS),
        totalQuestions: z.number().int().min(1).max(200),
        answeredCount: z.number().int().min(0).max(200),
        accuracy: z.number().min(0).max(1),
        estimable: z.boolean(),
        estimatedIq: z.number().int().min(40).max(200).nullable(),
        confidenceInterval95: z.tuple([z.number().int().min(40).max(200), z.number().int().min(40).max(200)]).nullable(),
        percentile: z.number().min(0).max(100).nullable(),
        modelVersion: z.string().min(1).max(40),
        bankVersion: z.string().min(1).max(40),
        categories: z
          .array(
            z
              .object({
                id: z.enum(CATEGORY_IDS),
                correct: z.number().int().min(0).max(200),
                total: z.number().int().min(1).max(200),
                accuracy: z.number().min(0).max(1),
              })
              .strict(),
          )
          .length(CATEGORY_IDS.length),
      })
      .strict()
      .superRefine((report, ctx) => {
        if (report.estimable) {
          if (report.estimatedIq === null || report.confidenceInterval95 === null || report.percentile === null) {
            ctx.addIssue({ code: 'custom', message: 'Estimable report requires IQ, CI and percentile' });
          }
          if (
            report.confidenceInterval95 &&
            (report.confidenceInterval95[0] > report.confidenceInterval95[1] ||
              report.confidenceInterval95[0] > (report.estimatedIq ?? 0) ||
              report.confidenceInterval95[1] < (report.estimatedIq ?? 0))
          ) {
            ctx.addIssue({ code: 'custom', message: 'Confidence interval must contain the estimate' });
          }
        } else if (report.estimatedIq !== null || report.confidenceInterval95 !== null || report.percentile !== null) {
          ctx.addIssue({ code: 'custom', message: 'Non-estimable report must not carry an IQ estimate' });
        }
        const ids = new Set(report.categories.map((category) => category.id));
        if (ids.size !== CATEGORY_IDS.length) {
          ctx.addIssue({ code: 'custom', message: 'Each category must appear exactly once' });
        }
      }),
  })
  .strict();

export type EmailReportPayload = z.infer<typeof emailReportPayloadSchema>;

export type EmailReportData = EmailReportPayload['report'];

function round(value: number, decimals = 4): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/** Whitelisted projection of a local result into the email payload. */
export function buildEmailReportData(attempt: StoredAttempt, result: AssessmentResult): EmailReportData {
  return {
    generatedAt: new Date().toISOString(),
    completedAt: new Date(attempt.completedAt).toISOString(),
    timedOut: attempt.timedOut,
    rawScore: result.rawScore,
    totalQuestions: result.totalQuestions,
    answeredCount: result.answeredCount,
    accuracy: round(result.accuracy),
    estimable: result.estimable,
    estimatedIq: result.estimable ? result.iq : null,
    confidenceInterval95:
      result.estimable && result.iqConfidenceInterval
        ? [result.iqConfidenceInterval[0], result.iqConfidenceInterval[1]]
        : null,
    percentile: result.estimable ? result.percentile : null,
    modelVersion: result.modelVersion,
    bankVersion: result.bankVersion,
    categories: CATEGORY_IDS.map((category) => {
      const breakdown = result.categoryBreakdown[category];
      return {
        id: category,
        correct: breakdown.correct,
        total: breakdown.total,
        accuracy: round(breakdown.accuracy),
      };
    }),
  };
}

export function buildEmailPayload(
  email: string,
  locale: EmailReportPayload['locale'],
  attempt: StoredAttempt,
  result: AssessmentResult,
): EmailReportPayload {
  return {
    schema: 'iq-test-report/v1',
    email: email.trim().toLowerCase(),
    locale,
    report: buildEmailReportData(attempt, result),
  };
}

export function isValidEmailAddress(value: string): boolean {
  return emailReportPayloadSchema.shape.email.safeParse(value).success;
}
