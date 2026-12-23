import { afterEach, describe, expect, it, vi } from 'vitest';
import { ORDERED_QUESTIONS, TOTAL_QUESTIONS, type OptionId } from '../data/questions';
import { LOCALES, getMessages } from '../i18n';
import type { AssessmentResult } from '../scoring/engine';
import { scoreAttempt } from '../scoring/engine';
import { buildAttemptFromSession, createSession, type StoredAttempt } from '../storage/persistence';
import { checkEmailService, isStaticPagesHost, sendReportEmail } from './emailClient';
import { buildEmailPayload } from './emailPayload';
import {
  buildReportExport,
  buildReportFilename,
  buildTextSummary,
  copyTextToClipboard,
  downloadJsonReport,
  triggerBlobDownload,
} from './exportReport';

const NOW = 1_800_100_000_000;

function makeAttempt(options: { readonly correctCount?: number; readonly timedOut?: boolean } = {}): StoredAttempt {
  const correctCount = options.correctCount ?? 19;
  const session = createSession(NOW);
  const answers: Record<string, OptionId> = {};
  const timeSpentMs: Record<string, number> = {};
  ORDERED_QUESTIONS.forEach((question, index) => {
    timeSpentMs[question.id] = 30_000 + index * 100;
    if (index < 28) {
      answers[question.id] = index < correctCount
        ? question.correctOptionId
        : (question.options.find((option) => option.id !== question.correctOptionId)?.id ?? 'a');
    }
  });
  return buildAttemptFromSession({ ...session, answers, timeSpentMs }, options.timedOut ?? false, NOW + 600_000);
}

function makeResult(attempt: StoredAttempt): AssessmentResult {
  return scoreAttempt(attempt);
}

describe('JSON report export', () => {
  it('exports a complete, deterministic schema with category and review data', () => {
    const attempt = makeAttempt();
    const result = makeResult(attempt);
    const messages = getMessages('it');
    const report = buildReportExport(attempt, result, 'it', messages, NOW + 1_000);
    expect(report.schema).toBe('iq-test-report/v1');
    expect(report.locale).toBe('it');
    expect(report.generatedAt).toBe(new Date(NOW + 1_000).toISOString());
    expect(report.app.scoringModelVersion).toBe('eap-3pl-v1');
    expect(report.app.bankVersion).toBe(result.bankVersion);
    expect(report.app.seed).toBe(result.seed);
    expect(report.app.testDurationSeconds).toBe(1500);
    expect(report.result.rawScore).toBe(19);
    expect(report.result.totalQuestions).toBe(TOTAL_QUESTIONS);
    expect(report.result.answeredCount).toBe(28);
    expect(report.result.unansweredCount).toBe(2);
    expect(report.result.estimatedIq).toBe(result.iq);
    expect(report.result.confidenceInterval95).toEqual(result.iqConfidenceInterval);
    expect(report.result.categories).toHaveLength(4);
    expect(report.result.categories.map((category) => category.id)).toEqual(['matrix', 'numerical', 'analogy', 'spatial']);
    expect(report.result.categories[0]?.name).toBe(messages.home.categories.matrix.name);
    expect(report.review).toHaveLength(30);
    expect(report.review.filter((entry) => !entry.answered)).toHaveLength(2);
    expect(report.disclaimer).toContain(messages.results.disclaimerTitle);
    expect(JSON.stringify(report)).not.toContain('undefined');
  });

  it('keeps non-estimable reports honest (null estimate, no fabricated IQ)', () => {
    const session = createSession(NOW);
    const attempt = buildAttemptFromSession(session, true, NOW + 60_000);
    const result = makeResult(attempt);
    const report = buildReportExport(attempt, result, 'en', getMessages('en'), NOW + 2_000);
    expect(report.result.estimable).toBe(false);
    expect(report.result.estimatedIq).toBeNull();
    expect(report.result.confidenceInterval95).toBeNull();
    expect(report.result.percentile).toBeNull();
    expect(report.attempt.timedOut).toBe(true);
  });

  it('builds a locale-aware filename', () => {
    const date = new Date(2026, 11, 23, 9, 5, 0).getTime();
    expect(buildReportFilename('report', date, 'json')).toBe('iq-test-report-20261223-0905.json');
  });
});

describe('clipboard summary', () => {
  it('contains the score, CI, breakdown and disclaimer without double percent signs', () => {
    const attempt = makeAttempt();
    const result = makeResult(attempt);
    for (const locale of LOCALES) {
      const messages = getMessages(locale);
      const summary = buildTextSummary(attempt, result, locale, messages, NOW + 5_000);
      expect(summary).toContain('IQ Test');
      expect(summary).not.toContain('%%');
      expect(summary).not.toContain('null');
      expect(summary).not.toContain('undefined');
      expect(summary).toContain(messages.results.categoriesTitle);
      expect(summary).toContain(messages.results.disclaimerTitle);
      expect(summary).toContain(messages.home.categories.spatial.name);
      expect(summary).toContain(String(result.rawScore));
      if (result.iq !== null) expect(summary).toContain(String(result.iq));
    }
  });

  it('explains low-data, non-estimable attempts instead of printing an IQ', () => {
    const session = createSession(NOW);
    const q = ORDERED_QUESTIONS[0];
    if (!q) throw new Error('Missing question');
    const attempt = buildAttemptFromSession({ ...session, answers: { [q.id]: q.correctOptionId } }, false, NOW + 5_000);
    const result = makeResult(attempt);
    const summary = buildTextSummary(attempt, result, 'it', getMessages('it'), NOW + 6_000);
    expect(summary).toContain(getMessages('it').results.scoreNotAvailable);
    expect(summary).toContain('Hai risposto a 1 domande su 30');
    expect(summary).not.toContain(getMessages('it').results.scoreLabel + ': 1');
    expect(result.estimable).toBe(false);
  });

  it('uses the async clipboard API when available', async () => {
    const writeText = vi.fn(async () => undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    await expect(copyTextToClipboard('hello')).resolves.toBe(true);
    expect(writeText).toHaveBeenCalledWith('hello');
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
  });

  it('falls back to execCommand and reports failure cleanly', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
    const originalExec = document.execCommand;
    document.execCommand = vi.fn(() => true);
    await expect(copyTextToClipboard('fallback text')).resolves.toBe(true);
    expect(document.execCommand).toHaveBeenCalledWith('copy');

    document.execCommand = vi.fn(() => false);
    await expect(copyTextToClipboard('nope')).resolves.toBe(false);
    document.execCommand = originalExec;
  });
});

describe('browser download helpers', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('triggers a download for JSON and revokes the object URL', async () => {
    const attempt = makeAttempt();
    const result = makeResult(attempt);
    const blobs: Blob[] = [];
    const createObjectURL = vi.fn((blob: Blob) => {
      blobs.push(blob);
      return 'blob:mock-url';
    });
    const revokeObjectURL = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', { value: createObjectURL, configurable: true });
    Object.defineProperty(URL, 'revokeObjectURL', { value: revokeObjectURL, configurable: true });
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
      expect(this.download).toMatch(/^iq-test-report-\d{8}-\d{4}\.json$/);
    });

    downloadJsonReport(attempt, result, 'it', getMessages('it'));
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(blobs[0]?.type).toContain('application/json');
    const blob = blobs[0];
    if (!blob) throw new Error('Blob was not created');
    const text = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Unable to read blob'));
      reader.readAsText(blob);
    });
    const parsed = JSON.parse(text) as { schema: string; result: { estimatedIq: number | null } };
    expect(parsed.schema).toBe('iq-test-report/v1');
    expect(parsed.result.estimatedIq).toBe(result.iq);
  });

  it('creates and removes a temporary anchor, then schedules URL revocation', () => {
    vi.useFakeTimers();
    const createObjectURL = vi.fn(() => 'blob:xyz');
    const revokeObjectURL = vi.fn();
    Object.defineProperty(URL, 'createObjectURL', { value: createObjectURL, configurable: true });
    Object.defineProperty(URL, 'revokeObjectURL', { value: revokeObjectURL, configurable: true });
    const clickSpy = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
    triggerBlobDownload(new Blob(['x'], { type: 'text/plain' }), 'file.txt');
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(document.querySelectorAll('a[download="file.txt"]')).toHaveLength(0);
    expect(revokeObjectURL).not.toHaveBeenCalled();
    vi.advanceTimersByTime(4_000);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:xyz');
    vi.useRealTimers();
  });
});

function fakeResponse(status: number, body: unknown, contentType = 'application/json'): Response {
  const text = typeof body === 'string' ? body : JSON.stringify(body);
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get: (name: string) => (name.toLowerCase() === 'content-type' ? contentType : null) },
    json: async () => JSON.parse(text) as unknown,
  } as unknown as Response;
}

describe('optional report email client', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('skips the status probe on static GitHub Pages hosts unless an API origin is set', () => {
    expect(isStaticPagesHost('haizz3241.github.io', '')).toBe(true);
    expect(isStaticPagesHost('haizz3241.github.io', 'https://api.example.test')).toBe(false);
    expect(isStaticPagesHost('iq-test.example.com', '')).toBe(false);
    expect(isStaticPagesHost('localhost', '')).toBe(false);
  });

  it('probes the status endpoint and degrades gracefully', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    fetchMock.mockResolvedValueOnce(fakeResponse(200, { ok: true, emailConfigured: true, provider: 'resend' }));
    await expect(checkEmailService()).resolves.toBe('ready');

    fetchMock.mockResolvedValueOnce(fakeResponse(200, { ok: true, emailConfigured: false, provider: null }));
    await expect(checkEmailService()).resolves.toBe('unavailable');

    fetchMock.mockResolvedValueOnce(fakeResponse(404, '<html>Not Found</html>', 'text/html'));
    await expect(checkEmailService()).resolves.toBe('unavailable');

    fetchMock.mockResolvedValueOnce(fakeResponse(200, '<html>SPA fallback</html>', 'text/html'));
    await expect(checkEmailService()).resolves.toBe('unavailable');

    fetchMock.mockRejectedValueOnce(new Error('network down'));
    await expect(checkEmailService()).resolves.toBe('unavailable');

    expect(fetchMock).toHaveBeenCalledWith('/api/report-status', expect.objectContaining({ method: 'GET' }));
  });

  it('maps send responses to explicit UI outcomes', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const payload = buildEmailPayload('user@example.com', 'en', makeAttempt(), makeResult(makeAttempt()));

    fetchMock.mockResolvedValueOnce(fakeResponse(200, { ok: true, provider: 'resend' }));
    await expect(sendReportEmail(payload)).resolves.toEqual({ ok: true });
    const call = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(call[0]).toBe('/api/send-report');
    expect(call[1].method).toBe('POST');
    expect(JSON.parse(String(call[1].body))).toMatchObject({ schema: 'iq-test-report/v1', email: 'user@example.com' });

    fetchMock.mockResolvedValueOnce(fakeResponse(503, { ok: false, error: 'EMAIL_NOT_CONFIGURED' }));
    await expect(sendReportEmail(payload)).resolves.toEqual({ ok: false, code: 'NOT_CONFIGURED' });

    fetchMock.mockResolvedValueOnce(fakeResponse(429, { ok: false, error: 'RATE_LIMITED' }));
    await expect(sendReportEmail(payload)).resolves.toEqual({ ok: false, code: 'RATE_LIMITED' });

    fetchMock.mockResolvedValueOnce(fakeResponse(400, { ok: false, error: 'INVALID_PAYLOAD' }));
    await expect(sendReportEmail(payload)).resolves.toEqual({ ok: false, code: 'INVALID_PAYLOAD' });

    fetchMock.mockResolvedValueOnce(fakeResponse(502, { ok: false, error: 'EMAIL_SEND_FAILED' }));
    await expect(sendReportEmail(payload)).resolves.toEqual({ ok: false, code: 'SEND_FAILED' });

    fetchMock.mockResolvedValueOnce(fakeResponse(404, '<html>missing</html>', 'text/html'));
    await expect(sendReportEmail(payload)).resolves.toEqual({ ok: false, code: 'SEND_FAILED' });

    fetchMock.mockRejectedValueOnce(new Error('offline'));
    await expect(sendReportEmail(payload)).resolves.toEqual({ ok: false, code: 'NETWORK' });
  });
});
