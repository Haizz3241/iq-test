import type { EmailReportPayload } from './emailPayload';

const RAW_API_BASE = import.meta.env.VITE_REPORT_API_URL;
export const REPORT_API_BASE = typeof RAW_API_BASE === 'string' ? RAW_API_BASE.trim().replace(/\/+$/, '') : '';

/**
 * The optional email card is hidden by default in the shipped app. Turn it on
 * only once a report API/provider is configured, with VITE_ENABLE_EMAIL_UI=1.
 */
export const EMAIL_UI_ENABLED = import.meta.env.VITE_ENABLE_EMAIL_UI === '1';

function apiUrl(path: string): string {
  return `${REPORT_API_BASE}${path}`;
}

async function fetchWithTimeout(input: string, init: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export type EmailServiceStatus = 'ready' | 'unavailable';

/**
 * GitHub Pages is purely static: without an explicit API origin there is no
 * `/api/report-status` endpoint, so probing would only log a noisy 404. Skip
 * the probe and go straight to the local fallback in that case.
 */
export function isStaticPagesHost(hostname: string, apiBase: string = REPORT_API_BASE): boolean {
  return apiBase.length === 0 && /\.github\.io$/i.test(hostname);
}

/**
 * Probe the optional report API. Any network failure, 404 (e.g. static GitHub
 * Pages hosting), timeout or non-JSON response resolves to "unavailable" so
 * the UI can show the copy/download fallback without throwing.
 */
export async function checkEmailService(): Promise<EmailServiceStatus> {
  if (typeof window !== 'undefined' && isStaticPagesHost(window.location.hostname)) {
    return 'unavailable';
  }
  try {
    const response = await fetchWithTimeout(
      apiUrl('/api/report-status'),
      { method: 'GET', headers: { Accept: 'application/json' }, cache: 'no-store' },
      4000,
    );
    if (!response.ok) return 'unavailable';
    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.toLowerCase().includes('application/json')) return 'unavailable';
    const data: unknown = await response.json();
    return isRecord(data) && data.emailConfigured === true ? 'ready' : 'unavailable';
  } catch {
    return 'unavailable';
  }
}

export type EmailSendErrorCode =
  | 'NOT_CONFIGURED'
  | 'RATE_LIMITED'
  | 'INVALID_PAYLOAD'
  | 'SEND_FAILED'
  | 'NETWORK';

export type EmailSendResult = { readonly ok: true } | { readonly ok: false; readonly code: EmailSendErrorCode };

export async function sendReportEmail(payload: EmailReportPayload): Promise<EmailSendResult> {
  try {
    const response = await fetchWithTimeout(
      apiUrl('/api/send-report'),
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      },
      12_000,
    );
    let data: unknown = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    if (response.ok && isRecord(data) && data.ok === true) {
      return { ok: true };
    }
    const code = isRecord(data) && typeof data.error === 'string' ? data.error : '';
    if (code === 'EMAIL_NOT_CONFIGURED') return { ok: false, code: 'NOT_CONFIGURED' };
    if (response.status === 429 || code === 'RATE_LIMITED') return { ok: false, code: 'RATE_LIMITED' };
    if (response.status === 400 || code === 'INVALID_PAYLOAD') return { ok: false, code: 'INVALID_PAYLOAD' };
    return { ok: false, code: 'SEND_FAILED' };
  } catch {
    return { ok: false, code: 'NETWORK' };
  }
}
