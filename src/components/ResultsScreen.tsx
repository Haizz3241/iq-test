import { useEffect, useState, type FormEvent, type ReactElement } from 'react';
import {
  CATEGORY_IDS,
  ORDERED_QUESTIONS,
  getOption,
  getQuestionById,
  type FigureOption,
  type NumberOption,
} from '../data/questions';
import { describeFigure } from '../i18n/describeFigure';
import {
  formatClock,
  formatElapsed,
  formatInteger,
  formatLocalDateTime,
  formatPercent,
  formatPercentValue,
  interpolate,
  type Locale,
  type Messages,
} from '../i18n';
import { buildEmailPayload, isValidEmailAddress } from '../report/emailPayload';
import { checkEmailService, sendReportEmail } from '../report/emailClient';
import { buildTextSummary, copyTextToClipboard } from '../report/exportReport';
import type { AssessmentResult, ReviewEntry } from '../scoring/engine';
import type { StoredAttempt } from '../storage/persistence';
import { Figure } from './Figure';
import { Footer } from './Footer';
import { Header } from './Header';
import { Icon } from './Icon';

export interface ResultsScreenProps {
  readonly locale: Locale;
  readonly messages: Messages;
  readonly attempt: StoredAttempt;
  readonly result: AssessmentResult;
  readonly onNewTest: () => void;
  readonly onHome: () => void;
  readonly onOpenDownload: () => void;
  readonly onOpenMethod: () => void;
  readonly onLocaleChange: (locale: Locale) => void;
  readonly onDownloadJson: () => void;
  readonly onDownloadPng: () => Promise<void>;
  readonly onPrint: () => void;
  readonly showToast: (message: string) => void;
}

const GAUGE_COLORS = ['#4F6BED', '#2E9E97', '#E9B13C', '#F2542D', '#D9436B'] as const;

function ScoreGauge({ iq }: { readonly iq: number | null }): ReactElement {
  const fraction = iq === null ? null : Math.min(1, Math.max(0, (iq - 55) / (145 - 55)));
  return (
    <div className={`score-gauge${iq === null ? ' score-gauge--empty' : ''}`} aria-hidden="true">
      <div className="score-gauge__track">
        {GAUGE_COLORS.map((color) => (
          <span key={color} style={{ backgroundColor: color }} />
        ))}
        {fraction !== null && (
          <span className="score-gauge__marker" style={{ left: `${(fraction * 100).toFixed(2)}%` }} />
        )}
      </div>
      <div className="score-gauge__scale">
        <span>55</span>
        <span>100</span>
        <span>145</span>
      </div>
    </div>
  );
}

function ReviewAnswerVisual({
  option,
  messages,
  locale,
}: {
  readonly option: FigureOption | NumberOption | undefined;
  readonly messages: Messages;
  readonly locale: Locale;
}): ReactElement | null {
  if (!option) return null;
  if ('figure' in option) {
    return (
      <span className="review-answer__figure">
        <Figure figure={option.figure} label={describeFigure(option.figure, messages)} />
      </span>
    );
  }
  return <span className="review-answer__number">{formatInteger(option.value, locale)}</span>;
}

function ReviewItem({
  entry,
  index,
  messages: t,
  locale,
  isOpen,
  onToggle,
}: {
  readonly entry: ReviewEntry;
  readonly index: number;
  readonly messages: Messages;
  readonly locale: Locale;
  readonly isOpen: boolean;
  readonly onToggle: (questionId: string, open: boolean) => void;
}): ReactElement | null {
  const question = getQuestionById(entry.questionId);
  if (!question) return null;
  const selected = entry.selectedOptionId ? getOption(question, entry.selectedOptionId) : undefined;
  const correct = getOption(question, entry.correctOptionId);
  const status = !entry.answered ? 'unanswered' : entry.isCorrect ? 'correct' : 'incorrect';
  const statusLabel =
    status === 'correct'
      ? t.results.reviewCorrect
      : status === 'incorrect'
        ? t.results.reviewIncorrect
        : t.results.reviewUnanswered;
  const categoryName = t.home.categories[question.category].name;
  const explanation = (t.questionExplanations as Readonly<Record<string, string>>)[question.id] ?? '';
  const selectedLetter = entry.selectedOptionId?.toUpperCase() ?? '';
  const correctLetter = entry.correctOptionId.toUpperCase();

  return (
    <details
      className={`review-item review-item--${status}`}
      onToggle={(event) => onToggle(question.id, event.currentTarget.open)}
    >
      <summary>
        <span className="review-item__num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="review-item__title">
          <span className="review-item__prompt">{t.test.prompts[question.category]}</span>
          <span className="review-item__meta">
            {categoryName} · {interpolate(t.results.reviewTime, { time: formatElapsed(entry.timeSpentMs) })}
          </span>
        </span>
        <span className={`status-pill status-pill--${status}`}>
          <Icon name={status === 'correct' ? 'check' : status === 'incorrect' ? 'close' : 'info'} size={14} />
          {statusLabel}
        </span>
        <span className="review-item__chevron" aria-hidden="true">
          <Icon name="chevronRight" size={18} />
        </span>
      </summary>
      {isOpen && (
        <div className="review-item__body">
          <div className="review-answers">
            {entry.answered && selected ? (
              <div className="review-answer">
                <p>{interpolate(t.results.reviewYourAnswer, { answer: selectedLetter })}</p>
                <span className="answer-chip">
                  <span className="answer-chip__letter">{selectedLetter}</span>
                  <ReviewAnswerVisual option={selected} messages={t} locale={locale} />
                </span>
              </div>
            ) : (
              <div className="review-answer review-answer--empty">
                <p>{t.results.reviewUnanswered}</p>
                <span className="answer-chip answer-chip--empty">
                  <Icon name="close" size={16} />
                </span>
              </div>
            )}
            <div className="review-answer review-answer--correct">
              <p>{interpolate(t.results.reviewCorrectAnswer, { answer: correctLetter })}</p>
              <span className="answer-chip">
                <span className="answer-chip__letter">{correctLetter}</span>
                <ReviewAnswerVisual option={correct} messages={t} locale={locale} />
              </span>
            </div>
          </div>
          <div className="review-explanation">
            <span className="review-explanation__icon" aria-hidden="true">
              <Icon name="sparkles" size={18} />
            </span>
            <p>{explanation}</p>
          </div>
        </div>
      )}
    </details>
  );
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

export function ResultsScreen({
  locale,
  messages: t,
  attempt,
  result,
  onNewTest,
  onHome,
  onOpenDownload,
  onOpenMethod,
  onLocaleChange,
  onDownloadJson,
  onDownloadPng,
  onPrint,
  showToast,
}: ResultsScreenProps): ReactElement {
  const [emailService, setEmailService] = useState<EmailServiceState>('checking');
  const [email, setEmail] = useState('');
  const [emailState, setEmailState] = useState<EmailUiState>('idle');
  const [pngBusy, setPngBusy] = useState(false);
  const [openReviews, setOpenReviews] = useState<ReadonlySet<string>>(() => new Set<string>());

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
  const orderedEntries = ORDERED_QUESTIONS.map(
    (question) => result.review.find((entry) => entry.questionId === question.id),
  ).filter((entry): entry is ReviewEntry => entry !== undefined);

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

  const handlePng = async (): Promise<void> => {
    if (pngBusy) return;
    setPngBusy(true);
    try {
      await onDownloadPng();
    } finally {
      setPngBusy(false);
    }
  };

  const handleReviewToggle = (questionId: string, open: boolean): void => {
    setOpenReviews((previous) => {
      const next = new Set(previous);
      if (open) next.add(questionId);
      else next.delete(questionId);
      return next;
    });
  };

  const categories = t.home.categories;

  return (
    <div className="page results-page">
      <Header
        locale={locale}
        messages={t}
        variant="results"
        onLocaleChange={onLocaleChange}
        onDownload={onOpenDownload}
        onHome={onHome}
      />

      <main className="results-main container" id="main-content">
        <div className="results-head">
          <div>
            <p className="eyebrow">{t.results.eyebrow}</p>
            <h1>{t.results.title}</h1>
          </div>
          <p className="results-head__date">
            <Icon name="clock" size={15} />
            {formatLocalDateTime(attempt.completedAt, locale)}
          </p>
        </div>

        {attempt.timedOut && (
          <div className="banner banner--warning" role="status">
            <Icon name="clock" size={18} />
            <span>{t.results.timedOutNotice}</span>
          </div>
        )}

        <section className="score-hero" aria-labelledby="score-label">
          <div className="score-hero__main">
            <p className="score-hero__label" id="score-label">
              {t.results.scoreLabel}
            </p>
            {result.estimable && result.iq !== null ? (
              <div className="score-hero__score-row">
                <div className="score-hero__value" aria-label={`${t.results.scoreLabel}: ${formatInteger(result.iq, locale)}`}>
                  {formatInteger(result.iq, locale)}
                </div>
                <div className="score-hero__pills">
                  {result.iqConfidenceInterval && (
                    <div className="score-pill">
                      <span>{t.results.ciLabel}</span>
                      <strong>
                        {formatInteger(result.iqConfidenceInterval[0], locale)}–{formatInteger(result.iqConfidenceInterval[1], locale)}
                      </strong>
                    </div>
                  )}
                  {result.percentile !== null && (
                    <div className="score-pill">
                      <span>{t.results.percentileLabel}</span>
                      <strong>
                        {formatInteger(result.percentile, locale)}
                        <small> / 100</small>
                      </strong>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="score-hero__not-estimable">
                <div className="score-hero__value score-hero__value--empty">{t.results.scoreNotAvailable}</div>
                <p>
                  {interpolate(t.results.lowDataNotice, {
                    answered: result.answeredCount,
                    total: result.totalQuestions,
                  })}
                </p>
              </div>
            )}
          </div>
          <div className="score-hero__side">
            <ScoreGauge iq={result.estimable ? result.iq : null} />
            <p className="score-hero__scale">{t.results.scaleNote}</p>
            <button type="button" className="btn btn--light btn--sm" onClick={onOpenMethod}>
              <Icon name="info" size={16} />
              {t.results.methodButton}
            </button>
          </div>
        </section>

        <div className="disclaimer-card">
          <span className="disclaimer-card__icon" aria-hidden="true">
            <Icon name="shield" size={22} />
          </span>
          <div>
            <h2>{t.results.disclaimerTitle}</h2>
            <p>{t.results.disclaimerBody}</p>
          </div>
        </div>

        <dl className="metrics-grid">
          <div className="metric-card">
            <dt>{t.results.metrics.raw}</dt>
            <dd>
              {interpolate(t.results.metrics.rawValue, {
                correct: formatInteger(result.rawScore, locale),
                total: formatInteger(result.totalQuestions, locale),
              })}
            </dd>
          </div>
          <div className="metric-card">
            <dt>{t.results.metrics.accuracy}</dt>
            <dd>{interpolate(t.results.metrics.accuracyValue, { percent: formatPercentValue(result.accuracy, locale) })}</dd>
          </div>
          <div className="metric-card">
            <dt>{t.results.metrics.answered}</dt>
            <dd>
              {interpolate(t.results.metrics.answeredValue, {
                answered: formatInteger(result.answeredCount, locale),
                total: formatInteger(result.totalQuestions, locale),
              })}
            </dd>
          </div>
          <div className="metric-card">
            <dt>{t.results.metrics.meanTime}</dt>
            <dd>{result.meanResponseTimeMs !== null ? formatClock(result.meanResponseTimeMs) : '—'}</dd>
          </div>
          <div className="metric-card">
            <dt>{t.results.metrics.totalTime}</dt>
            <dd>{formatClock(result.totalResponseTimeMs)}</dd>
          </div>
        </dl>

        <section className="results-section" aria-labelledby="categories-title">
          <div className="results-section__head">
            <h2 id="categories-title">{t.results.categoriesTitle}</h2>
            <p>{t.results.categoriesLead}</p>
          </div>
          <div className="category-results">
            {CATEGORY_IDS.map((categoryId) => {
              const category = result.categoryBreakdown[categoryId];
              const percent = formatPercent(category.accuracy, locale);
              return (
                <article className={`category-result category-result--${categoryId}`} key={categoryId}>
                  <div className="category-result__top">
                    <span className="category-result__icon" aria-hidden="true">
                      <Icon name={categoryId} size={20} />
                    </span>
                    <h3>{categories[categoryId].name}</h3>
                    <strong className="category-result__percent">{percent}</strong>
                  </div>
                  <div
                    className="category-result__bar"
                    role="progressbar"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(category.accuracy * 100)}
                    aria-label={categories[categoryId].name}
                  >
                    <span style={{ width: `${Math.round(category.accuracy * 100)}%` }} />
                  </div>
                  <p className="category-result__value">
                    {interpolate(t.results.categoryValue, {
                      correct: formatInteger(category.correct, locale),
                      total: formatInteger(category.total, locale),
                    })}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="downloads-panel" aria-labelledby="downloads-title">
          <div className="downloads-panel__copy">
            <span className="downloads-panel__icon" aria-hidden="true">
              <Icon name="download" size={24} />
            </span>
            <div>
              <h2 id="downloads-title">{t.results.downloadsTitle}</h2>
              <p>{t.results.downloadsLead}</p>
            </div>
          </div>
          <div className="downloads-panel__actions">
            <button type="button" className="btn btn--primary" onClick={onDownloadJson}>
              <Icon name="fileJson" size={18} />
              {t.results.downloadJson}
            </button>
            <button type="button" className="btn btn--soft" onClick={() => void handlePng()} disabled={pngBusy} aria-busy={pngBusy}>
              <Icon name="image" size={18} />
              {t.results.downloadPng}
            </button>
            <button type="button" className="btn btn--soft" onClick={onPrint}>
              <Icon name="printer" size={18} />
              {t.results.printPdf}
            </button>
            <button type="button" className="btn btn--outline" onClick={onOpenDownload}>
              <Icon name="install" size={18} />
              {t.results.installApp}
            </button>
          </div>
        </section>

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

        <section className="review-section" aria-labelledby="review-title">
          <div className="results-section__head">
            <h2 id="review-title">{t.results.reviewTitle}</h2>
            <p>{t.results.reviewLead}</p>
          </div>
          <div className="review-list">
            {orderedEntries.map((entry, index) => (
              <ReviewItem
                key={entry.questionId}
                entry={entry}
                index={index}
                messages={t}
                locale={locale}
                isOpen={openReviews.has(entry.questionId)}
                onToggle={handleReviewToggle}
              />
            ))}
          </div>
        </section>

        <div className="results-footer-actions">
          <button type="button" className="btn btn--primary btn--lg" onClick={onNewTest}>
            <Icon name="refresh" size={19} />
            {t.results.newTest}
          </button>
          <button type="button" className="btn btn--outline btn--lg" onClick={onHome}>
            <Icon name="home" size={19} />
            {t.results.home}
          </button>
        </div>
      </main>

      <Footer messages={t} onOpenMethod={onOpenMethod} />
    </div>
  );
}
