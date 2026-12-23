import { useCallback, useEffect, useRef, useState, type ReactElement } from 'react';
import {
  ORDERED_QUESTIONS,
  TOTAL_QUESTIONS,
  type OptionId,
} from '../data/questions';
import { describeFigureOption } from '../i18n/describeFigure';
import {
  formatClock,
  formatElapsed,
  formatInteger,
  interpolate,
  type Locale,
  type Messages,
} from '../i18n';
import {
  currentQuestionElapsedMs,
  finalizeSession,
  goToQuestion,
  progressRatio,
  remainingMs,
  selectAnswer,
} from '../session/session';
import type { StoredAttempt, TestSession } from '../storage/persistence';
import { Figure } from './Figure';
import { Header } from './Header';
import { Icon } from './Icon';
import { Modal } from './Modal';
import { PuzzleVisual } from './PuzzleVisual';

export interface TestScreenProps {
  readonly locale: Locale;
  readonly messages: Messages;
  readonly session: TestSession;
  readonly onSessionChange: (next: TestSession) => void;
  readonly onFinish: (attempt: StoredAttempt) => void;
  readonly onOpenDownload: () => void;
  readonly onLocaleChange: (locale: Locale) => void;
}

function optionDisplayText(option: { readonly value: number }, locale: Locale): string {
  return formatInteger(option.value, locale);
}

export function TestScreen({
  locale,
  messages,
  session,
  onSessionChange,
  onFinish,
  onOpenDownload,
  onLocaleChange,
}: TestScreenProps): ReactElement {
  const t = messages;
  const [now, setNow] = useState<number>(() => Date.now());
  const [confirmOpen, setConfirmOpen] = useState(false);
  const finishingRef = useRef(false);

  const question = ORDERED_QUESTIONS[session.currentIndex] ?? ORDERED_QUESTIONS[0];
  if (!question) {
    throw new Error('Question bank is empty');
  }
  const total = ORDERED_QUESTIONS.length;
  const currentNumber = session.currentIndex + 1;
  const remaining = remainingMs(session, now);
  const selectedOptionId: OptionId | undefined = session.answers[question.id];
  const isLast = session.currentIndex >= total - 1;
  const progress = progressRatio(session) * 100;
  const elapsedOnQuestion = currentQuestionElapsedMs(session, now);
  const unansweredCount = Math.max(0, TOTAL_QUESTIONS - Object.keys(session.answers).length);
  const hasFigureOptions = question.kind !== 'numerical';

  const finishOnce = useCallback(
    (timedOut: boolean): void => {
      if (finishingRef.current) return;
      finishingRef.current = true;
      const expired = timedOut || Date.now() >= session.deadlineAt;
      onFinish(finalizeSession(session, expired, Date.now()));
    },
    [onFinish, session],
  );

  // Countdown ticker. It runs on wall-clock deadlines, so background tabs and
  // reloads cannot pause the test.
  useEffect(() => {
    setNow(Date.now());
    const intervalId = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(intervalId);
  }, [session.startedAt]);

  // Automatic submission at 00:00.
  useEffect(() => {
    if (remaining <= 0) {
      finishOnce(true);
    }
  }, [finishOnce, remaining]);

  const handleSelect = useCallback(
    (optionId: OptionId): void => {
      if (Date.now() >= session.deadlineAt) {
        finishOnce(true);
        return;
      }
      onSessionChange(selectAnswer(session, question.id, optionId));
    },
    [finishOnce, onSessionChange, question.id, session],
  );

  const goRelative = useCallback(
    (delta: number): void => {
      const target = session.currentIndex + delta;
      if (target < 0 || target >= total) return;
      onSessionChange(goToQuestion(session, target, Date.now()));
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [onSessionChange, session, total],
  );

  // Keyboard shortcuts: 1–6 and A–F select an option unless a modal is open or
  // the user is typing in a control.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (confirmOpen || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target as HTMLElement | null;
      if (target) {
        const tag = target.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) return;
      }
      const key = event.key.toLowerCase();
      let index = -1;
      if (/^[1-6]$/.test(key)) {
        index = Number(key) - 1;
      } else if (/^[a-f]$/.test(key)) {
        index = key.charCodeAt(0) - 97;
      }
      if (index < 0) return;
      const option = question.options[index];
      if (!option) return;
      event.preventDefault();
      handleSelect(option.id);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmOpen, handleSelect, question.options]);

  const timerClass =
    remaining <= 60_000 ? 'test-timer test-timer--danger' : remaining <= 5 * 60_000 ? 'test-timer test-timer--warn' : 'test-timer';
  const prompt = t.test.prompts[question.category];
  const categoryName = t.home.categories[question.category].name;

  return (
    <div className="page test-page">
      <Header
        locale={locale}
        messages={t}
        variant="test"
        onLocaleChange={onLocaleChange}
        onDownload={onOpenDownload}
      />

      <main className="test-main container" id="main-content">
        <div className="test-topline">
          <div className="test-progress">
            <div className="test-progress__meta">
              <span className="test-progress__count">
                {interpolate(t.test.questionOf, { current: currentNumber, total })}
              </span>
              <span className={`category-chip category-chip--${question.category}`}>
                <Icon name={question.category} size={15} />
                {categoryName}
              </span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={total}
              aria-valuenow={currentNumber}
              aria-label={interpolate(t.test.questionOf, { current: currentNumber, total })}
            >
              <span className="progress-track__fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className={timerClass} role="timer" aria-label={t.test.timeLeft}>
            <span className="test-timer__icon" aria-hidden="true">
              <Icon name="clock" size={20} />
            </span>
            <span className="test-timer__text">
              <span className="test-timer__label">{t.test.timeLeft}</span>
              <strong className="test-timer__value" aria-live="off">
                {formatClock(remaining)}
              </strong>
            </span>
          </div>
        </div>

        <article className="question-card" aria-labelledby="question-prompt">
          <header className="question-card__head">
            <h1 className="question-card__prompt" id="question-prompt">
              {prompt}
            </h1>
            <p className="question-card__perq">
              <Icon name="clock" size={14} />
              <span>{interpolate(t.test.timeOnQuestion, { time: formatElapsed(elapsedOnQuestion) })}</span>
            </p>
          </header>

          <div className="question-card__visual">
            <PuzzleVisual question={question} messages={t} locale={locale} />
          </div>

          <div
            className={`options-grid ${hasFigureOptions ? 'options-grid--figures' : 'options-grid--numbers'}`}
            role="group"
            aria-label={prompt}
          >
            {question.options.map((option, index) => {
              const selected = selectedOptionId === option.id;
              const letter = option.id.toUpperCase();
              const isFigure = 'figure' in option;
              const ariaLabel = isFigure
                ? describeFigureOption(letter, option.figure, t)
                : `${interpolate(t.test.optionLabel, { letter })}. ${optionDisplayText(option, locale)}`;
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`option ${isFigure ? 'option--figure' : 'option--number'}${selected ? ' option--selected' : ''}`}
                  aria-pressed={selected}
                  aria-label={ariaLabel}
                  onClick={() => handleSelect(option.id)}
                >
                  <span className="option__letter" aria-hidden="true">
                    {letter}
                  </span>
                  {isFigure ? (
                    <span className="option__figure" aria-hidden="true">
                      <Figure figure={option.figure} />
                    </span>
                  ) : (
                    <span className="option__number" aria-hidden="true">
                      {optionDisplayText(option, locale)}
                    </span>
                  )}
                  <span className="option__state" aria-hidden="true">
                    {selected ? <Icon name="check" size={16} /> : <span className="option__keyhint">{index + 1}</span>}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="keyboard-hint">
            <Icon name="sparkles" size={15} />
            {t.test.keyboardHint}
          </p>
        </article>

        <nav className="test-nav" aria-label={interpolate(t.test.questionOf, { current: currentNumber, total })}>
          <button
            type="button"
            className="btn btn--outline test-nav__prev"
            onClick={() => goRelative(-1)}
            disabled={session.currentIndex === 0}
          >
            <Icon name="chevronLeft" size={18} className="icon-directional" />
            {t.test.previous}
          </button>
          <button type="button" className="test-nav__submit" onClick={() => setConfirmOpen(true)}>
            {t.test.submitNow}
          </button>
          <button
            type="button"
            className="btn btn--primary test-nav__next"
            onClick={() => (isLast ? setConfirmOpen(true) : goRelative(1))}
          >
            {isLast ? t.test.finish : t.test.next}
            <Icon name={isLast ? 'check' : 'chevronRight'} size={18} className={isLast ? undefined : 'icon-directional'} />
          </button>
        </nav>
      </main>

      {confirmOpen && (
        <Modal
          title={t.test.confirmTitle}
          closeLabel={t.common.close}
          onClose={() => setConfirmOpen(false)}
          size="sm"
        >
          <p className="confirm-text">
            {unansweredCount > 0
              ? interpolate(t.test.confirmUnanswered, { count: unansweredCount })
              : t.test.confirmAllAnswered}
          </p>
          <div className="confirm-actions">
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => setConfirmOpen(false)}
              data-modal-initial-focus
            >
              {t.test.confirmCancel}
            </button>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setConfirmOpen(false);
                finishOnce(Date.now() >= session.deadlineAt);
              }}
            >
              {t.test.confirmSubmit}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
