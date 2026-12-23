import type { IncomingMessage, ServerResponse } from 'node:http';
import { emailReportPayloadSchema } from '../src/report/emailPayload';
import { buildReportEmail } from './emailBuilder';
import { readEmailRuntime } from './emailConfig';
import { deliverEmail, type EmailSender } from './sendEmail';

export const MAX_BODY_BYTES = 32 * 1024;
export const DEFAULT_RATE_LIMIT_MAX = 5;
export const DEFAULT_RATE_LIMIT_WINDOW_MS = 60_000;

class HttpError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string) {
    super(code);
    this.name = 'HttpError';
    this.status = status;
    this.code = code;
  }
}

export interface RateLimitVerdict {
  readonly allowed: boolean;
  readonly retryAfterSeconds: number;
}

/** Small in-memory sliding-window limiter (best effort per serverless instance). */
export class SlidingWindowRateLimiter {
  private readonly hits = new Map<string, number[]>();
  private readonly max: number;
  private readonly windowMs: number;

  constructor(max: number = DEFAULT_RATE_LIMIT_MAX, windowMs: number = DEFAULT_RATE_LIMIT_WINDOW_MS) {
    this.max = Math.max(1, max);
    this.windowMs = Math.max(1, windowMs);
  }

  check(key: string, now: number): RateLimitVerdict {
    const cutoff = now - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((timestamp) => timestamp > cutoff);
    if (recent.length >= this.max) {
      this.hits.set(key, recent);
      const oldest = recent[0] ?? now;
      return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1000)) };
    }
    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > 500) {
      for (const [entryKey, timestamps] of this.hits) {
        if (timestamps.every((timestamp) => timestamp <= cutoff)) {
          this.hits.delete(entryKey);
        }
      }
    }
    return { allowed: true, retryAfterSeconds: 0 };
  }
}

export interface ReportHandlerOptions {
  /** Environment to read; defaults to process.env at request time. */
  readonly env?: NodeJS.ProcessEnv;
  readonly sendEmail?: EmailSender;
  readonly now?: () => number;
  readonly rateLimitMax?: number;
  readonly rateLimitWindowMs?: number;
  readonly logger?: Pick<Console, 'error'>;
}

export interface ReportHandlers {
  readonly status: (req: IncomingMessage, res: ServerResponse) => Promise<void>;
  readonly send: (req: IncomingMessage, res: ServerResponse) => Promise<void>;
}

type JsonRecord = Record<string, unknown>;

function sendJson(
  res: ServerResponse,
  statusCode: number,
  payload: JsonRecord,
  headers: Readonly<Record<string, string>> = {},
): void {
  if (res.headersSent) return;
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...headers,
  });
  res.end(JSON.stringify(payload));
}

function getAllowedOrigins(env: NodeJS.ProcessEnv): readonly string[] {
  return (env.REPORT_API_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

function corsHeaders(req: IncomingMessage, env: NodeJS.ProcessEnv): Record<string, string> {
  const origin = typeof req.headers.origin === 'string' ? req.headers.origin : null;
  if (!origin) return {};
  const allowed = getAllowedOrigins(env);
  if (allowed.length === 0) return {};
  if (!allowed.includes('*') && !allowed.includes(origin)) return {};
  return {
    'Access-Control-Allow-Origin': allowed.includes('*') ? '*' : origin,
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '600',
  };
}

function clientKey(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  const raw = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (typeof raw === 'string' && raw.trim()) {
    return raw.split(',')[0]?.trim() || 'unknown';
  }
  return req.socket?.remoteAddress || 'unknown';
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const reqWithBody = req as IncomingMessage & { body?: unknown };
  if (reqWithBody.body !== undefined) {
    if (typeof reqWithBody.body === 'string') {
      try {
        return JSON.parse(reqWithBody.body) as unknown;
      } catch {
        throw new HttpError(400, 'INVALID_JSON');
      }
    }
    if (Buffer.isBuffer(reqWithBody.body)) {
      try {
        return JSON.parse(reqWithBody.body.toString('utf8')) as unknown;
      } catch {
        throw new HttpError(400, 'INVALID_JSON');
      }
    }
    return reqWithBody.body;
  }

  return new Promise<unknown>((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    let settled = false;

    req.on('data', (chunk: Buffer | string) => {
      if (settled) return;
      const buffer = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
      size += buffer.length;
      if (size > MAX_BODY_BYTES) {
        settled = true;
        reject(new HttpError(413, 'PAYLOAD_TOO_LARGE'));
        return;
      }
      chunks.push(buffer);
    });
    req.on('end', () => {
      if (settled) return;
      settled = true;
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw.trim()) {
        resolve(null);
        return;
      }
      try {
        resolve(JSON.parse(raw) as unknown);
      } catch {
        reject(new HttpError(400, 'INVALID_JSON'));
      }
    });
    req.on('error', () => {
      if (settled) return;
      settled = true;
      reject(new HttpError(400, 'INVALID_BODY'));
    });
  });
}

export function createReportHandlers(options: ReportHandlerOptions = {}): ReportHandlers {
  const limiter = new SlidingWindowRateLimiter(
    options.rateLimitMax ?? DEFAULT_RATE_LIMIT_MAX,
    options.rateLimitWindowMs ?? DEFAULT_RATE_LIMIT_WINDOW_MS,
  );
  const now = options.now ?? Date.now;
  const sendEmail = options.sendEmail ?? deliverEmail;
  const logger = options.logger ?? console;
  const activeEnv = (): NodeJS.ProcessEnv => options.env ?? process.env;

  const status = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    const env = activeEnv();
    const cors = corsHeaders(req, env);
    const runtime = readEmailRuntime(env);
    if (req.method === 'OPTIONS') {
      res.writeHead(204, { ...cors, 'Cache-Control': 'no-store' });
      res.end();
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendJson(res, 405, { ok: false, error: 'METHOD_NOT_ALLOWED' }, { ...cors, Allow: 'GET, HEAD, OPTIONS' });
      return;
    }
    const payload = {
      ok: true,
      emailConfigured: runtime.config !== null,
      provider: runtime.config?.provider ?? null,
    };
    if (req.method === 'HEAD') {
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
        ...cors,
      });
      res.end();
      return;
    }
    sendJson(res, 200, payload, cors);
  };

  const send = async (req: IncomingMessage, res: ServerResponse): Promise<void> => {
    const env = activeEnv();
    const cors = corsHeaders(req, env);
    if (req.method === 'OPTIONS') {
      res.writeHead(204, { ...cors, 'Cache-Control': 'no-store' });
      res.end();
      return;
    }
    if (req.method !== 'POST') {
      sendJson(res, 405, { ok: false, error: 'METHOD_NOT_ALLOWED' }, { ...cors, Allow: 'POST, OPTIONS' });
      return;
    }

    const runtime = readEmailRuntime(env);
    if (!runtime.config) {
      sendJson(res, 503, { ok: false, error: 'EMAIL_NOT_CONFIGURED', fallback: true }, cors);
      return;
    }

    const verdict = limiter.check(clientKey(req), now());
    if (!verdict.allowed) {
      sendJson(
        res,
        429,
        { ok: false, error: 'RATE_LIMITED', fallback: false },
        { ...cors, 'Retry-After': String(verdict.retryAfterSeconds) },
      );
      return;
    }

    let body: unknown;
    try {
      body = await readJsonBody(req);
    } catch (error) {
      if (error instanceof HttpError) {
        sendJson(res, error.status, { ok: false, error: error.code, fallback: true }, cors);
        return;
      }
      sendJson(res, 400, { ok: false, error: 'INVALID_BODY', fallback: true }, cors);
      return;
    }

    const parsed = emailReportPayloadSchema.safeParse(body);
    if (!parsed.success) {
      sendJson(res, 400, { ok: false, error: 'INVALID_PAYLOAD', fallback: true }, cors);
      return;
    }

    const email = buildReportEmail(parsed.data);
    try {
      if (!runtime.dryRun) {
        await sendEmail(runtime.config, email);
      }
      sendJson(res, 200, { ok: true, provider: runtime.config.provider, dryRun: runtime.dryRun }, cors);
    } catch (error) {
      logger.error('[email] delivery failed:', error instanceof Error ? error.name : 'UnknownError');
      sendJson(res, 502, { ok: false, error: 'EMAIL_SEND_FAILED', fallback: true }, cors);
    }
  };

  return { status, send };
}

const defaultHandlers = createReportHandlers();

export const handleReportStatus = defaultHandlers.status;
export const handleSendReport = defaultHandlers.send;
