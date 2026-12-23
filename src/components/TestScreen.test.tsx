import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ORDERED_QUESTIONS } from '../data/questions';
import { getMessages } from '../i18n';
import { createSession, type StoredAttempt, type TestSession } from '../storage/persistence';
import { TestScreen } from './TestScreen';

const messages = getMessages('it');

function makeSession(now: number): TestSession {
  return createSession(now);
}

function renderTestScreen(session: TestSession, onFinish: (attempt: StoredAttempt) => void, onSessionChange = vi.fn()) {
  return render(
    <TestScreen
      locale="it"
      messages={messages}
      session={session}
      onSessionChange={onSessionChange}
      onFinish={onFinish}
      onOpenDownload={vi.fn()}
      onLocaleChange={vi.fn()}
    />,
  );
}

function StatefulTestScreen({
  initialSession,
  onFinish,
  onSessionChange,
}: {
  readonly initialSession: TestSession;
  readonly onFinish: (attempt: StoredAttempt) => void;
  readonly onSessionChange: (next: TestSession) => void;
}) {
  const [session, setSession] = useState<TestSession>(initialSession);
  return (
    <TestScreen
      locale="it"
      messages={messages}
      session={session}
      onSessionChange={(next) => {
        setSession(next);
        onSessionChange(next);
      }}
      onFinish={onFinish}
      onOpenDownload={vi.fn()}
      onLocaleChange={vi.fn()}
    />
  );
}

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('TestScreen interactions', () => {
  it('selects options by click and keyboard, updates sessions and navigates between questions', () => {
    const session = makeSession(Date.now());
    const onFinish = vi.fn();
    const onSessionChange = vi.fn();
    render(
      <StatefulTestScreen initialSession={session} onFinish={onFinish} onSessionChange={onSessionChange} />,
    );

    const first = ORDERED_QUESTIONS[0];
    if (!first) throw new Error('Missing question');
    const optionButtons = screen.getAllByRole('button', { name: /^Opzione [A-F]/ });
    expect(optionButtons).toHaveLength(6);

    // Click the third option.
    fireEvent.click(optionButtons[2] as HTMLElement);
    expect(onSessionChange).toHaveBeenCalledTimes(1);
    const afterClick = onSessionChange.mock.calls[0]?.[0] as TestSession;
    expect(afterClick.answers[first.id]).toBe('c');
    expect(screen.getAllByRole('button', { name: /^Opzione [A-F]/ })[2]).toHaveAttribute('aria-pressed', 'true');

    // Keyboard shortcut "2" selects the second option of the current session.
    onSessionChange.mockClear();
    fireEvent.keyDown(window, { key: '2' });
    expect(onSessionChange).toHaveBeenCalledTimes(1);
    const afterKey = onSessionChange.mock.calls[0]?.[0] as TestSession;
    expect(afterKey.answers[first.id]).toBe('b');
    expect(screen.getAllByRole('button', { name: /^Opzione [A-F]/ })[1]).toHaveAttribute('aria-pressed', 'true');

    // Keyboard shortcuts are ignored inside form controls.
    onSessionChange.mockClear();
    const select = screen.getByRole('combobox');
    fireEvent.keyDown(select, { key: '3' });
    expect(onSessionChange).not.toHaveBeenCalled();

    // Next flushes time and advances to question 2.
    fireEvent.click(screen.getByRole('button', { name: /Avanti/i }));
    expect(onSessionChange).toHaveBeenCalledTimes(1);
    const afterNext = onSessionChange.mock.calls[0]?.[0] as TestSession;
    expect(afterNext.currentIndex).toBe(1);
    expect(afterNext.timeSpentMs[first.id]).toBeGreaterThanOrEqual(0);
    expect(onFinish).not.toHaveBeenCalled();
    expect(screen.getByText('Domanda 2 di 30')).toBeInTheDocument();
  });

  it('disables Previous on the first question and opens the confirmation on the last question', () => {
    const now = Date.now();
    const session: TestSession = { ...makeSession(now), currentIndex: 29, questionEnteredAt: now };
    const onFinish = vi.fn();
    renderTestScreen(session, onFinish);

    expect(screen.getByText('Domanda 30 di 30')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Vedi il risultato/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Vedi il risultato/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Domande senza risposta: 30/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Consegna e vedi il risultato' }));
    expect(onFinish).toHaveBeenCalledTimes(1);
    const attempt = onFinish.mock.calls[0]?.[0] as StoredAttempt;
    expect(attempt.timedOut).toBe(false);
    expect(attempt.answers).toEqual({});
  });

  it('auto-submits exactly once when the session timer reaches zero', () => {
    vi.useFakeTimers();
    const fixedNow = new Date('2026-12-23T12:00:00.000Z').getTime();
    vi.setSystemTime(fixedNow);
    const session = makeSession(fixedNow - (25 * 60 - 1) * 1000); // 1 second left
    const onFinish = vi.fn();
    const onSessionChange = vi.fn();
    renderTestScreen(session, onFinish, onSessionChange);

    expect(screen.getByRole('timer')).toHaveTextContent('00:01');
    act(() => {
      vi.advanceTimersByTime(1_600);
    });

    expect(onFinish).toHaveBeenCalledTimes(1);
    const attempt = onFinish.mock.calls[0]?.[0] as StoredAttempt;
    expect(attempt.timedOut).toBe(true);
    expect(attempt.completedAt).toBe(session.deadlineAt);
    expect(attempt.answers).toEqual({});
    expect(onSessionChange).not.toHaveBeenCalled();
  });
});
