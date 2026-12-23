import type { IncomingMessage, ServerResponse } from 'node:http';
import { Readable } from 'node:stream';
import { describe, expect, it, vi } from 'vitest';
import { LOCALES } from '../src/i18n/config';
import { ORDERED_QUESTIONS, TOTAL_QUESTIONS, type OptionId } from '../src/data/questions';
import { buildEmailPayload, emailReportPayloadSchema, type EmailReportPayload } from '../src/report/emailPayload';
import { scoreAttempt } from '../src/scoring/engine';
import { buildAttemptFromSession, createSession } from '../src/storage/persistence';
import { buildReportEmail, type BuiltEmail } from './emailBuilder';
import { readEmailConfig, readEmailRuntime, type EmailConfig } from './emailConfig';
import { EMAIL_COPY } from './emailTemplates';
import {
  DEFAULT_RATE_LIMIT_MAX,
  SlidingWindowRateLimiter,
  createReportHandlers,
  type RateLimitVerdict,
  type ReportHandlerOptions,
} from './handlers';

const NOW = 1_800_000_000_000;
const ENV_RESEND: NodeJS.ProcessEnv = {
  RESEND_API_KEY: 're_test_key',
  EMAIL_FROM: 'IQ Test <report@example.test>',
  EMAIL_DRY_RUN: '0',
};

function validPayload(overrides: Partial<{ email: string; locale: EmailReportPayload['locale'] }> = {}): EmailReportPayload {
  const session = createSession(NOW);
  const answers: Record<string, OptionId> = {};
  ORDERED_QUESTIONS.forEach((question, index) => {
    if (index < 18) {
      answers[question.id] = index % 3 === 0
        ? question.correctOptionId
        : (question.options.find((option) => option.id !== question.correctOptionId)?.id ?? 'a');
    }
  });
  const attempt = buildAttemptFromSession({ ...session, answers }, false, NOW + 300_000);
  const result = scoreAttempt(attempt);
  return buildEmailPayload(overrides.email ?? 'User@Example.COM', overrides.locale ?? 'en', attempt, result);
}

function makeRequest(options: {
  readonly method: string;
  readonly body?: string;
  readonly headers?: Record<string, string>;
  readonly url?: string;
  readonly preParsedBody?: unknown;
  readonly remoteAddress?: string;
}): IncomingMessage {
  const stream = Readable.from(options.body !== undefined ? [options.body] : []) as unknown as IncomingMessage & {
    body?: unknown;
  };
  stream.method = options.method;
  stream.url = options.url ?? '/api/send-report';
  stream.headers = { ...(options.headers ?? {}) };
  if (options.remoteAddress) {
    Object.defineProperty(stream, 'socket', { value: { remoteAddress: options.remoteAddress }, configurable: true });
  } else {
    Object.defineProperty(stream, 'socket', { value: { remoteAddress: '127.0.0.1' }, configurable: true });
  }
  if (options.preParsedBody !== undefined) {
    stream.body = options.preParsedBody;
  }
  return stream;
}

function makeRequestWithChunks(chunks: readonly string[], headers: Record<string, string> = {}): IncomingMessage {
  const stream = Readable.from(chunks.map((chunk) => Buffer.from(chunk))) as unknown as IncomingMessage;
  stream.method = 'POST';
  stream.url = '/api/send-report';
  stream.headers = headers;
  Object.defineProperty(stream, 'socket', { value: { remoteAddress: '127.0.0.1' }, configurable: true });
  return stream;
}

interface MockResponse {
  readonly res: ServerResponse;
  readonly status: () => number;
  readonly headers: () => Record<string, string | number | readonly string[] | undefined>;
  readonly text: () => string;
  readonly json: () => unknown;
  readonly ended: () => boolean;
}

function makeResponse(): MockResponse {
  let statusCode = 200;
  let body = '';
  let ended = false;
  const headers: Record<string, string | number | readonly string[] | undefined> = {};
  const res = {
    get headersSent() {
      return ended;
    },
    setHeader(name: string, value: string | number | readonly string[]) {
      headers[name.toLowerCase()] = value;
    },
    getHeader(name: string) {
      return headers[name.toLowerCase()];
    },
    writeHead(code: number, values?: Record<string, string | number | readonly string[]>) {
      statusCode = code;
      if (values) {
        for (const [key, value] of Object.entries(values)) {
          headers[key.toLowerCase()] = value;
        }
      }
      return this;
    },
    end(chunk?: string | Buffer) {
      if (chunk !== undefined) body += typeof chunk === 'string' ? chunk : chunk.toString('utf8');
      ended = true;
      return this;
    },
  } as unknown as ServerResponse;

  return {
    res,
    status: () => statusCode,
    headers: () => headers,
    text: () => body,
    json: () => {
      try {
        return JSON.parse(body) as unknown;
      } catch {
        return null;
      }
    },
    ended: () => ended,
  };
}

function makeHandlers(overrides: Partial<ReportHandlerOptions> = {}) {
  const sent: { config: EmailConfig; email: BuiltEmail }[] = [];
  let currentNow = NOW;
  const logError = vi.fn();
  const sendEmail = vi.fn(async (config: EmailConfig, email: BuiltEmail) => {
    sent.push({ config, email });
  });
  const handlers = createReportHandlers({
    env: ENV_RESEND,
    now: () => currentNow,
    logger: { error: logError },
    sendEmail,
    rateLimitMax: 5,
    rateLimitWindowMs: 60_000,
    ...overrides,
  });
  return {
    handlers,
    sent,
    sendEmail,
    logError,
    advance: (ms: number) => {
      currentNow += ms;
    },
  };
}

describe('email configuration', () => {
  it('stays disabled with an empty or incomplete environment', () => {
    expect(readEmailConfig({})).toBeNull();
    expect(readEmailConfig({ RESEND_API_KEY: 're_only' })).toBeNull();
    expect(readEmailConfig({ EMAIL_FROM: 'report@example.test' })).toBeNull();
    expect(readEmailConfig({ EMAIL_FROM: 'a@b.c', SMTP_HOST: 'smtp.example.test' })).toBeNull();
    expect(readEmailConfig({ EMAIL_FROM: 'a@b.c', SMTP_HOST: 'smtp.example.test', SMTP_PORT: 'abc' })).toBeNull();
    expect(readEmailConfig({ EMAIL_FROM: 'a@b.c', SMTP_HOST: 'smtp.example.test', SMTP_PORT: '70000' })).toBeNull();
    expect(readEmailRuntime({}).config).toBeNull();
  });

  it('supports Resend with priority over SMTP', () => {
    const config = readEmailConfig({
      ...ENV_RESEND,
      SMTP_HOST: 'smtp.example.test',
      SMTP_PORT: '587',
    });
    expect(config).toEqual({
      provider: 'resend',
      apiKey: 're_test_key',
      from: 'IQ Test <report@example.test>',
    });
  });

  it('supports SMTP with port, TLS inference and optional auth', () => {
    const smtp = readEmailConfig({
      EMAIL_FROM: 'report@example.test',
      SMTP_HOST: 'smtp.example.test',
      SMTP_PORT: '465',
      SMTP_USER: 'apikey',
      SMTP_PASS: 'secret',
    });
    expect(smtp).toEqual({
      provider: 'smtp',
      host: 'smtp.example.test',
      port: 465,
      secure: true,
      user: 'apikey',
      pass: 'secret',
      from: 'report@example.test',
    });
    const noAuth = readEmailConfig({
      EMAIL_FROM: 'report@example.test',
      SMTP_HOST: 'smtp.example.test',
      SMTP_PORT: '587',
      SMTP_SECURE: 'false',
    });
    expect(noAuth).toMatchObject({ provider: 'smtp', port: 587, secure: false, user: null, pass: null });
    expect(
      readEmailConfig({
        EMAIL_FROM: 'report@example.test',
        SMTP_HOST: 'smtp.example.test',
        SMTP_PORT: '587',
        SMTP_USER: 'only-user',
      }),
    ).toBeNull();
  });

  it('reads the dry-run flag', () => {
    expect(readEmailRuntime({ ...ENV_RESEND, EMAIL_DRY_RUN: '1' })).toEqual({
      config: { provider: 'resend', apiKey: 're_test_key', from: 'IQ Test <report@example.test>' },
      dryRun: true,
    });
  });
});

describe('email payload validation', () => {
  it('accepts the whitelisted payload built from a real scored attempt', () => {
    const payload = validPayload();
    expect(emailReportPayloadSchema.safeParse(payload).success).toBe(true);
    expect(payload.email).toBe('user@example.com');
    expect(payload.report.totalQuestions).toBe(TOTAL_QUESTIONS);
    expect(payload.report.categories).toHaveLength(4);
    expect(payload.report).not.toHaveProperty('answers');
    expect(payload.report).not.toHaveProperty('review');
  });

  it('rejects malformed emails, header injection attempts and extra fields', () => {
    const base = validPayload();
    for (const email of ['not-an-email', 'a@b', 'user@example.com\r\nBcc: evil@example.com', '', 'a b@example.com']) {
      expect(emailReportPayloadSchema.safeParse({ ...base, email }).success, email).toBe(false);
    }
    expect(emailReportPayloadSchema.safeParse({ ...base, extra: true }).success).toBe(false);
    expect(
      emailReportPayloadSchema.safeParse({ ...base, report: { ...base.report, extra: 'x' } }).success,
    ).toBe(false);
  });

  it('rejects out-of-range, inconsistent or incomplete reports', () => {
    const base = validPayload();
    const { estimatedIq, confidenceInterval95, percentile, ...withoutEstimate } = base.report;
    expect(estimatedIq).not.toBeNull();
    expect(confidenceInterval95).not.toBeNull();
    expect(percentile).not.toBeNull();

    expect(emailReportPayloadSchema.safeParse({ ...base, report: { ...base.report, estimatedIq: 500 } }).success).toBe(false);
    expect(
      emailReportPayloadSchema.safeParse({
        ...base,
        report: { ...base.report, confidenceInterval95: [(estimatedIq ?? 100) + 3, (estimatedIq ?? 100) + 8] },
      }).success,
    ).toBe(false);
    expect(
      emailReportPayloadSchema.safeParse({
        ...base,
        report: {
          ...base.report,
          confidenceInterval95: [(estimatedIq ?? 100) + 4, (estimatedIq ?? 100) + 9],
        },
      }).success,
    ).toBe(false);
    expect(
      emailReportPayloadSchema.safeParse({
        ...base,
        report: { ...base.report, estimable: false, estimatedIq: null, confidenceInterval95: null, percentile: null },
      }).success,
    ).toBe(true);
    expect(
      emailReportPayloadSchema.safeParse({
        ...base,
        report: { ...base.report, estimable: false },
      }).success,
    ).toBe(false);
    expect(
      emailReportPayloadSchema.safeParse({
        ...base,
        report: { ...withoutEstimate, estimable: true, estimatedIq: null, confidenceInterval95: null, percentile: null },
      }).success,
    ).toBe(false);
    expect(
      emailReportPayloadSchema.safeParse({
        ...base,
        report: { ...base.report, categories: base.report.categories.slice(0, 3) },
      }).success,
    ).toBe(false);
    expect(
      emailReportPayloadSchema.safeParse({
        ...base,
        report: {
          ...base.report,
          categories: base.report.categories.map((category, index) => ({
            ...category,
            id: index === 3 ? base.report.categories[0]?.id : category.id,
          })),
        },
      }).success,
    ).toBe(false);
  });
});

describe('localized report email', () => {
  it('builds a complete subject, HTML and text version in all nine languages', () => {
    for (const locale of LOCALES) {
      const email = buildReportEmail(validPayload({ locale, email: 'person@example.org' }));
      expect(email.to).toBe('person@example.org');
      expect(email.subject).toBe(EMAIL_COPY[locale].subject);
      expect(email.subject.length).toBeGreaterThan(4);
      expect(email.html).toContain(`lang="${locale}"`);
      expect(email.html).toContain(locale === 'ar' ? 'dir="rtl"' : 'dir="ltr"');
      expect(email.html).toContain(EMAIL_COPY[locale].title);
      expect(email.html).toContain(EMAIL_COPY[locale].categories.matrix);
      expect(email.text).toContain(EMAIL_COPY[locale].title);
      expect(email.text.split('\n').length).toBeGreaterThan(12);
    }
  });

  it('renders timed-out and non-estimable notes instead of inventing a score', () => {
    const base = validPayload();
    const timedOut = { ...base, report: { ...base.report, timedOut: true } };
    expect(buildReportEmail(timedOut).text).toContain(EMAIL_COPY.en.timedOutNote);
    expect(buildReportEmail(timedOut).html).toContain('8A3418');

    const notEstimable: EmailReportPayload = {
      ...base,
      report: {
        ...base.report,
        timedOut: false,
        estimable: false,
        estimatedIq: null,
        confidenceInterval95: null,
        percentile: null,
      },
    };
    const email = buildReportEmail(notEstimable);
    expect(email.text).toContain(EMAIL_COPY.en.notEstimable);
    expect(email.text).not.toContain(`${EMAIL_COPY.en.scoreLabel}: null`);
    expect(email.html).not.toContain('confidenceInterval');
  });
});

describe('report API handlers', () => {
  it('answers status probes with or without a configured provider', async () => {
    const disabled = makeHandlers({ env: {} });
    const r1 = makeResponse();
    await disabled.handlers.status(makeRequest({ method: 'GET' }), r1.res);
    expect(r1.status()).toBe(200);
    expect(r1.json()).toEqual({ ok: true, emailConfigured: false, provider: null });

    const enabled = makeHandlers();
    const r2 = makeResponse();
    await enabled.handlers.status(makeRequest({ method: 'GET' }), r2.res);
    expect(r2.json()).toEqual({ ok: true, emailConfigured: true, provider: 'resend' });

    const r3 = makeResponse();
    await enabled.handlers.status(makeRequest({ method: 'POST' }), r3.res);
    expect(r3.status()).toBe(405);
    expect(r3.headers().allow).toBe('GET, HEAD, OPTIONS');

    const r4 = makeResponse();
    await enabled.handlers.status(makeRequest({ method: 'HEAD' }), r4.res);
    expect(r4.status()).toBe(200);
    expect(r4.text()).toBe('');
    expect(r4.ended()).toBe(true);
  });

  it('emits CORS headers only for allow-listed origins', async () => {
    const { handlers } = makeHandlers({ env: { ...ENV_RESEND, REPORT_API_ALLOWED_ORIGINS: 'https://app.example.test' } });
    const allowed = makeResponse();
    await handlers.status(
      makeRequest({ method: 'OPTIONS', headers: { origin: 'https://app.example.test' } }),
      allowed.res,
    );
    expect(allowed.status()).toBe(204);
    expect(allowed.headers()['access-control-allow-origin']).toBe('https://app.example.test');

    const denied = makeResponse();
    await handlers.status(
      makeRequest({ method: 'OPTIONS', headers: { origin: 'https://evil.example.test' } }),
      denied.res,
    );
    expect(denied.headers()['access-control-allow-origin']).toBeUndefined();
  });

  it('returns 503 EMAIL_NOT_CONFIGURED when the provider is absent', async () => {
    const { handlers, sendEmail } = makeHandlers({ env: {} });
    const response = makeResponse();
    await handlers.send(makeRequest({ method: 'POST', body: JSON.stringify(validPayload()) }), response.res);
    expect(response.status()).toBe(503);
    expect(response.json()).toMatchObject({ ok: false, error: 'EMAIL_NOT_CONFIGURED', fallback: true });
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it('sends a validated report exactly once and returns success', async () => {
    const { handlers, sent, sendEmail } = makeHandlers();
    const response = makeResponse();
    await handlers.send(
      makeRequest({
        method: 'POST',
        body: JSON.stringify(validPayload({ email: 'Person@Example.Org', locale: 'it' })),
        headers: { 'content-type': 'application/json' },
      }),
      response.res,
    );
    expect(response.status()).toBe(200);
    expect(response.json()).toEqual({ ok: true, provider: 'resend', dryRun: false });
    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(sent[0]?.email).toMatchObject({ to: 'person@example.org', subject: EMAIL_COPY.it.subject });
    expect(response.headers()['cache-control']).toBe('no-store');
  });

  it('supports a pre-parsed body (Vercel) and dry-run mode', async () => {
    const { handlers, sendEmail, sent } = makeHandlers({ env: { ...ENV_RESEND, EMAIL_DRY_RUN: '1' } });
    const response = makeResponse();
    await handlers.send(makeRequest({ method: 'POST', preParsedBody: validPayload() }), response.res);
    expect(response.status()).toBe(200);
    expect(response.json()).toEqual({ ok: true, provider: 'resend', dryRun: true });
    expect(sendEmail).not.toHaveBeenCalled();
    expect(sent).toHaveLength(0);
  });

  it('rejects wrong methods, malformed JSON, invalid payloads and oversized bodies', async () => {
    const { handlers, sendEmail } = makeHandlers();
    const wrongMethod = makeResponse();
    await handlers.send(makeRequest({ method: 'GET' }), wrongMethod.res);
    expect(wrongMethod.status()).toBe(405);

    const malformed = makeResponse();
    await handlers.send(makeRequest({ method: 'POST', body: '{bad json' }), malformed.res);
    expect(malformed.status()).toBe(400);
    expect(malformed.json()).toMatchObject({ error: 'INVALID_JSON', fallback: true });

    const invalid = makeResponse();
    await handlers.send(makeRequest({ method: 'POST', body: JSON.stringify({ email: 'nope' }) }), invalid.res);
    expect(invalid.status()).toBe(400);
    expect(invalid.json()).toMatchObject({ error: 'INVALID_PAYLOAD', fallback: true });

    const tooBig = makeResponse();
    await handlers.send(makeRequestWithChunks(['{"email":"', 'x'.repeat(40_000), '"}']), tooBig.res);
    expect(tooBig.status()).toBe(413);
    expect(tooBig.json()).toMatchObject({ error: 'PAYLOAD_TOO_LARGE', fallback: true });

    const empty = makeResponse();
    await handlers.send(makeRequest({ method: 'POST', body: '' }), empty.res);
    expect(empty.status()).toBe(400);
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it('returns 502 EMAIL_SEND_FAILED when the provider fails, without leaking details', async () => {
    const logError = vi.fn();
    const failingSender = vi.fn(async () => {
      throw new Error('provider said: secret-api-key');
    });
    const { handlers } = makeHandlers({
      sendEmail: failingSender,
      logger: { error: logError },
    });
    const response = makeResponse();
    await handlers.send(makeRequest({ method: 'POST', body: JSON.stringify(validPayload()) }), response.res);
    expect(failingSender).toHaveBeenCalledTimes(1);
    expect(response.status()).toBe(502);
    expect(response.json()).toEqual({ ok: false, error: 'EMAIL_SEND_FAILED', fallback: true });
    expect(response.text()).not.toContain('secret-api-key');
    expect(logError).toHaveBeenCalledWith('[email] delivery failed:', 'Error');
  });

  it('rate-limits repeated requests per client and recovers after the window', async () => {
    const { handlers, sendEmail, advance } = makeHandlers({ rateLimitMax: 2, rateLimitWindowMs: 60_000 });
    const payload = JSON.stringify(validPayload());
    const headers = { 'x-forwarded-for': '203.0.113.7, 10.0.0.1' };

    for (let attempt = 0; attempt < 2; attempt += 1) {
      const response = makeResponse();
      await handlers.send(makeRequest({ method: 'POST', body: payload, headers }), response.res);
      expect(response.status()).toBe(200);
    }
    const blocked = makeResponse();
    await handlers.send(makeRequest({ method: 'POST', body: payload, headers }), blocked.res);
    expect(blocked.status()).toBe(429);
    expect(blocked.json()).toMatchObject({ error: 'RATE_LIMITED', fallback: false });
    expect(Number(blocked.headers()['retry-after'])).toBeGreaterThan(0);

    const otherClient = makeResponse();
    await handlers.send(
      makeRequest({ method: 'POST', body: payload, headers: { 'x-forwarded-for': '203.0.113.8' } }),
      otherClient.res,
    );
    expect(otherClient.status()).toBe(200);
    expect(sendEmail).toHaveBeenCalledTimes(3);

    advance(61_000);
    const recovered = makeResponse();
    await handlers.send(makeRequest({ method: 'POST', body: payload, headers }), recovered.res);
    expect(recovered.status()).toBe(200);
  });

  it('implements the sliding-window limiter independently of HTTP', () => {
    const limiter = new SlidingWindowRateLimiter(2, 10_000);
    expect(DEFAULT_RATE_LIMIT_MAX).toBe(5);
    const first: RateLimitVerdict = limiter.check('client', 1_000);
    expect(first).toEqual({ allowed: true, retryAfterSeconds: 0 });
    expect(limiter.check('client', 2_000).allowed).toBe(true);
    const blocked = limiter.check('client', 5_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBe(6);
    expect(limiter.check('client', 11_001).allowed).toBe(true);
    expect(limiter.check('other', 11_001).allowed).toBe(true);
  });
});
