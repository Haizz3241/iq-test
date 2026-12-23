import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import type { Locale, Messages } from '../i18n';
import { buildEmailPayload, isValidEmailAddress } from '../report/emailPayload';
import { checkEmailService, sendReportEmail } from '../report/emailClient';
import { buildTextSummary, copyTextToClipboard } from '../report/exportReport';
import type { AssessmentResult } from '../scoring/engine';
import type { StoredAttempt } from '../storage/persistence';
import { Icon } from './Icon';

export interface EmailReportCardProps {
  readonly locale: Locale;
  readonly messages: Messages;
  readonly attempt: StoredAttempt;
  readonly result: AssessmentResult;
  readonly showToast: (message: string) => void;
}

type EmailUiState = 'idle' | 'sending' | 'success' | 'invalid' | 'error' | 'rate_limited' | 'unavailable';
type EmailServiceState = 'checking' | 'ready' | 'unavailable';

function emailStatusMessage(
  service: EmailServiceState,
  state: EmailUiState,
  t: Messages,
): { message: string; tone: 'neutral' | 'success' | 'error' } {
  if (state === 'invalid') return { message: t.results.emailInvalid, tone: 'error' };
  if (state === 'success') return { message: t.results.emailSuccess, tone: 'success' };
  if (state === 'error') return { message: t.results.emailFailed, tone: 'error' };
  if (state === 'rate_limited') return { message: t.results.emailRateLimited, tone: 'error' };
  if (state === 'unavailable' || service === 'unavailable') {
    return { message: t.results.emailUnavailable, tone: 'neutral' };
  }
  if (service === 'checking') return { message: t.results.emailChecking, tone: 'neutral' };
  if (state === 'sending') return { message: t.results.emailSending, tone: 'neutral' };
  return { message: '', tone: 'neutral' };
}

/**
 * Optional email delivery card. It is mounted by ResultsScreen only when
 * VITE_ENABLE_EMAIL_UI=1; the shipped PWA keeps it off until a report API and
 * provider are actually configured, so users never see a dead form.
 */
export function EmailReportCard({
  locale,
  messages: t,
  attempt,
  result,
  showToast,
}: EmailReportCardProps): ReactElement {
  const [emailService, setEmailService] = useState<EmailServiceState>('checking');
  const [email, setEmail] = useState('');
  const [emailState, setEmailState] = useState<EmailUiState>('idle');

  useEffect(() => {
    let active = true;
    void checkEmailService().then((status) => {
      if (active) setEmailService(status);
    });
    return () => {
      active = false;
    };
  }, []);

  const status = emailStatusMessage(emailService, emailState, t);
  const emailReady = emailService === 'ready' && emailState !== 'sending';

  const handleEmailSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (emailState === 'sending') return;
    const trimmed = email.trim();
    if (!isValidEmailAddress(trimmed)) {
      setEmailState('invalid');
      return;
    }
    if (emailService !== 'ready') {
      setEmailState('unavailable');
      return;
    }
    setEmailState('sending');
    try {
      const response = await sendReportEmail(buildEmailPayload(trimmed, locale, attempt, result));
      if (response.ok) {
        setEmailState('success');
        showToast(t.results.emailSuccess);
        return;
      }
      switch (response.code) {
        case 'NOT_CONFIGURED':
          setEmailService('unavailable');
          setEmailState('unavailable');
          break;
        case 'RATE_LIMITED':
          setEmailState('rate_limited');
          break;
        case 'INVALID_PAYLOAD':
          setEmailState('invalid');
          break;
        default:
          setEmailState('error');
      }
    } catch {
      setEmailState('error');
    }
  };

  const handleCopySummary = async (): Promise<void> => {
    const summary = buildTextSummary(attempt, result, locale, t, Date.now());
    const copied = await copyTextToClipboard(summary);
    showToast(copied ? t.results.copiedSummary : t.results.copyFailed);
  };

  return (
    <section className="email-card" aria-labelledby="email-title">
      <div className="email-card__intro">
        <span className="email-card__icon" aria-hidden="true">
          <Icon name="mail" size={22} />
        </span>
        <h2 id="email-title">{t.results.emailTitle}</h2>
        <p>{t.results.emailLead}</p>
      </div>
      <form className="email-form" onSubmit={(event) => void handleEmailSubmit(event)} noValidate>
        <label className="email-form__label" htmlFor="report-email">
          {t.results.emailLabel}
        </label>
        <div className="email-form__row">
          <input
            id="report-email"
            className="email-form__input"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            placeholder={t.results.emailPlaceholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (emailState !== 'idle' && emailState !== 'sending') setEmailState('idle');
            }}
            aria-invalid={emailState === 'invalid'}
            aria-describedby="email-status"
            disabled={emailState === 'sending'}
          />
          <button type="submit" className="btn btn--primary" disabled={!emailReady} aria-busy={emailState === 'sending'}>
            {emailState === 'sending' ? t.results.emailSending : t.results.emailButton}
          </button>
        </div>
        <p id="email-status" className={`email-status email-status--${status.tone}`} role="status" aria-live="polite">
          {status.message}
        </p>
        <div className={`email-fallback${emailService === 'unavailable' ? ' email-fallback--highlight' : ''}`}>
          <div>
            <strong>{t.results.emailFallbackTitle}</strong>
            <p>{t.results.emailFallbackBody}</p>
          </div>
          <button type="button" className="btn btn--soft btn--sm" onClick={() => void handleCopySummary()}>
            <Icon name="copy" size={17} />
            {t.results.copySummary}
          </button>
        </div>
      </form>
    </section>
  );
}
