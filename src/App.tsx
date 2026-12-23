import { useCallback, useEffect, useMemo, useRef, useState, type ReactElement } from 'react';
import { DownloadModal } from './components/DownloadModal';
import { HomeScreen } from './components/HomeScreen';
import { MethodModal } from './components/MethodModal';
import { ResultsScreen } from './components/ResultsScreen';
import { TestScreen } from './components/TestScreen';
import {
  detectLocale,
  getMessages,
  isLocale,
  localeDirection,
  type Locale,
  type Messages,
} from './i18n';
import { useInstallPrompt } from './hooks/useInstallPrompt';
import { downloadJsonReport } from './report/exportReport';
import { downloadReportPng } from './report/renderReportPng';
import { scoreAttempt } from './scoring/engine';
import { finalizeSession } from './session/session';
import {
  clearSession,
  createSession,
  loadAttempt,
  loadSession,
  loadStoredLocale,
  saveAttempt,
  saveSession,
  saveStoredLocale,
  type StoredAttempt,
  type TestSession,
} from './storage/persistence';

type Screen = 'home' | 'test' | 'results';
type ModalName = 'download' | 'method' | null;

interface BootState {
  readonly session: TestSession | null;
  readonly attempt: StoredAttempt | null;
  readonly screen: Screen;
}

function hashForScreen(screen: Screen): string {
  if (screen === 'test') return '#/test';
  if (screen === 'results') return '#/results';
  return '#/';
}

/**
 * Restore persisted state on load:
 * - an expired in-progress session is finalized as timed out;
 * - `#/test` and `#/results` are honoured only when their data exists;
 * - a fresh launch with an active session resumes the test automatically.
 */
function bootApp(): BootState {
  const now = Date.now();
  let session = loadSession();
  let attempt = loadAttempt();

  if (session && session.deadlineAt <= now) {
    const finished = finalizeSession(session, true, now);
    attempt = finished;
    saveAttempt(finished);
    clearSession();
    session = null;
  }

  const hash = typeof window !== 'undefined' ? window.location.hash : '';
  let screen: Screen = 'home';
  if (hash === '#/results' && attempt) screen = 'results';
  else if (hash === '#/test' && session) screen = 'test';
  else if ((hash === '' || hash === '#/' || hash === '#') && session) screen = 'test';

  return { session, attempt, screen };
}

function initialLocale(): Locale {
  let query: string | null;
  try {
    query = new URLSearchParams(window.location.search).get('lang');
  } catch {
    query = null;
  }
  const browserLanguages =
    typeof navigator !== 'undefined'
      ? navigator.languages && navigator.languages.length > 0
        ? [...navigator.languages]
        : [navigator.language]
      : [];
  return detectLocale({ query, stored: loadStoredLocale(), browserLanguages });
}

function syncDocument(locale: Locale, messages: Messages, screen: Screen): void {
  const root = document.documentElement;
  root.lang = locale;
  root.dir = localeDirection(locale);
  document.title =
    screen === 'test'
      ? messages.meta.testTitle
      : screen === 'results'
        ? messages.meta.resultsTitle
        : messages.meta.title;
  const setMeta = (selector: string, value: string): void => {
    const element = document.querySelector(selector);
    if (element) element.setAttribute('content', value);
  };
  setMeta('meta[name="description"]', messages.meta.description);
  setMeta('meta[property="og:title"]', messages.meta.title);
  setMeta('meta[property="og:description"]', messages.meta.description);
}

export function App(): ReactElement {
  const [boot] = useState<BootState>(() => bootApp());
  const [screen, setScreen] = useState<Screen>(boot.screen);
  const [session, setSession] = useState<TestSession | null>(boot.session);
  const [attempt, setAttempt] = useState<StoredAttempt | null>(boot.attempt);
  const [locale, setLocale] = useState<Locale>(() => initialLocale());
  const [modal, setModal] = useState<ModalName>(null);
  const [toast, setToast] = useState<{ readonly id: number; readonly message: string } | null>(null);
  const toastCounter = useRef(0);
  const install = useInstallPrompt();

  const messages = useMemo<Messages>(() => getMessages(locale), [locale]);
  const result = useMemo(() => (attempt ? scoreAttempt(attempt) : null), [attempt]);

  const showToast = useCallback((message: string): void => {
    toastCounter.current += 1;
    setToast({ id: toastCounter.current, message });
  }, []);

  useEffect(() => {
    syncDocument(locale, messages, screen);
  }, [locale, messages, screen]);

  useEffect(() => {
    const expected = hashForScreen(screen);
    if (window.location.hash !== expected) {
      window.history.replaceState(null, '', expected);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [screen]);

  // Browser back/forward support for the hash-based screens.
  useEffect(() => {
    const handleLocationChange = (): void => {
      const hash = window.location.hash;
      let next: Screen = 'home';
      if (hash === '#/results' && attempt) next = 'results';
      else if (hash === '#/test' && session && session.deadlineAt > Date.now()) next = 'test';
      if (hash !== '#/' && hash !== hashForScreen(next)) {
        window.history.replaceState(null, '', '#/');
      }
      setScreen(next);
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, [attempt, session]);

  useEffect(() => {
    if (!toast) return undefined;
    const timerId = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timerId);
  }, [toast]);

  const navigate = useCallback((next: Screen): void => {
    const expected = hashForScreen(next);
    if (window.location.hash !== expected) {
      window.history.pushState(null, '', expected);
    }
    setScreen(next);
  }, []);

  const changeLocale = useCallback((next: Locale): void => {
    if (!isLocale(next)) return;
    setLocale(next);
    saveStoredLocale(next);
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.delete('lang');
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
      }
    } catch {
      // Updating the URL is cosmetic; the preference is already saved.
    }
  }, []);

  const updateSession = useCallback((next: TestSession): void => {
    setSession(next);
    saveSession(next);
  }, []);

  const beginFreshTest = useCallback((): void => {
    const fresh = createSession(Date.now());
    setSession(fresh);
    saveSession(fresh);
    navigate('test');
  }, [navigate]);

  const startOrResume = useCallback((): void => {
    if (session) {
      if (session.deadlineAt > Date.now()) {
        navigate('test');
        return;
      }
      const finished = finalizeSession(session, true, Date.now());
      setAttempt(finished);
      saveAttempt(finished);
      setSession(null);
      clearSession();
      navigate('results');
      return;
    }
    beginFreshTest();
  }, [beginFreshTest, navigate, session]);

  const handleFinish = useCallback(
    (finished: StoredAttempt): void => {
      setAttempt(finished);
      saveAttempt(finished);
      setSession(null);
      clearSession();
      navigate('results');
    },
    [navigate],
  );

  const goHome = useCallback((): void => {
    navigate('home');
  }, [navigate]);

  const openDownloadModal = useCallback((): void => {
    setModal('download');
  }, []);
  const openMethodModal = useCallback((): void => {
    setModal('method');
  }, []);
  const closeModal = useCallback((): void => {
    setModal(null);
  }, []);

  const handleDownloadJson = useCallback((): boolean => {
    if (!attempt || !result) return false;
    try {
      downloadJsonReport(attempt, result, locale, messages);
      showToast(messages.results.toastJson);
      return true;
    } catch {
      showToast(messages.results.toastError);
      return false;
    }
  }, [attempt, locale, messages, result, showToast]);

  const handleDownloadPng = useCallback(async (): Promise<boolean> => {
    if (!attempt || !result) return false;
    try {
      await downloadReportPng({ attempt, result, locale, messages });
      showToast(messages.results.toastPng);
      return true;
    } catch {
      showToast(messages.results.toastError);
      return false;
    }
  }, [attempt, locale, messages, result, showToast]);

  const handlePrint = useCallback((): void => {
    window.setTimeout(() => {
      window.print();
    }, 90);
  }, []);

  const hasActiveSession = session !== null && session.deadlineAt > Date.now();

  let content: ReactElement;
  if (screen === 'test' && session) {
    content = (
      <TestScreen
        key={session.startedAt}
        locale={locale}
        messages={messages}
        session={session}
        onSessionChange={updateSession}
        onFinish={handleFinish}
        onOpenDownload={openDownloadModal}
        onLocaleChange={changeLocale}
      />
    );
  } else if (screen === 'results' && attempt && result) {
    content = (
      <ResultsScreen
        locale={locale}
        messages={messages}
        attempt={attempt}
        result={result}
        onNewTest={beginFreshTest}
        onHome={goHome}
        onOpenDownload={openDownloadModal}
        onOpenMethod={openMethodModal}
        onLocaleChange={changeLocale}
        onDownloadJson={() => {
          handleDownloadJson();
        }}
        onDownloadPng={async () => {
          await handleDownloadPng();
        }}
        onPrint={handlePrint}
        showToast={showToast}
      />
    );
  } else {
    content = (
      <HomeScreen
        locale={locale}
        messages={messages}
        hasActiveSession={hasActiveSession}
        hasLastResult={attempt !== null}
        onStart={startOrResume}
        onOpenResult={() => navigate('results')}
        onOpenDownload={openDownloadModal}
        onOpenMethod={openMethodModal}
        onLocaleChange={changeLocale}
      />
    );
  }

  return (
    <>
      {content}

      {modal === 'download' && (
        <DownloadModal
          messages={messages}
          hasReport={attempt !== null && result !== null}
          install={install}
          onClose={closeModal}
          onJson={() => {
            handleDownloadJson();
          }}
          onPng={async () => {
            await handleDownloadPng();
          }}
          onPrint={handlePrint}
        />
      )}
      {modal === 'method' && <MethodModal messages={messages} onClose={closeModal} />}

      {toast && (
        <div className="toast" role="status" aria-live="polite" key={toast.id}>
          {toast.message}
        </div>
      )}
    </>
  );
}
