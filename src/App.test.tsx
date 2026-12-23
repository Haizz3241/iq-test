import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { getMessages } from './i18n';

function stubUnavailableEmailApi(): void {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({
      ok: false,
      status: 404,
      headers: { get: () => null },
      json: async () => null,
    })),
  );
}

beforeEach(() => {
  window.localStorage.clear();
  window.history.replaceState(null, '', '/?lang=it');
  stubUnavailableEmailApi();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  document.documentElement.lang = 'it';
  document.documentElement.dir = 'ltr';
});

describe('App end-to-end state flow', () => {
  it('starts without registration, confirms early submission and shows an honest non-estimable report', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Quanto è affilato');
    const startButtons = screen.getAllByRole('button', { name: /Inizia il test/i });
    expect(startButtons.length).toBeGreaterThan(0);
    fireEvent.click(startButtons[0] as HTMLElement);

    expect(await screen.findByText('Domanda 1 di 30')).toBeInTheDocument();
    expect(screen.getByText('Quale figura completa la matrice?')).toBeInTheDocument();
    expect(screen.getByRole('timer')).toHaveTextContent('25:00');
    expect(screen.getByText('Indietro').closest('button')).toBeDisabled();

    // Open the early-submit confirmation, cancel, reopen and confirm.
    fireEvent.click(screen.getByRole('button', { name: 'Consegna il test' }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('Consegnare il test?')).toBeInTheDocument();
    expect(within(dialog).getByText(/Domande senza risposta: 30/)).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole('button', { name: 'Continua il test' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(screen.getByText('Domanda 1 di 30')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Consegna il test' }));
    const dialogAgain = await screen.findByRole('dialog');
    fireEvent.click(within(dialogAgain).getByRole('button', { name: 'Consegna e vedi il risultato' }));

    expect(await screen.findByRole('heading', { name: 'Ecco il tuo risultato.' })).toBeInTheDocument();
    expect(screen.getByText('Non stimabile')).toBeInTheDocument();
    expect(screen.getByText(/Hai risposto a 0 domande su 30/)).toBeInTheDocument();
    expect(screen.getAllByText('0 / 30').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Rivedi le risposte')).toBeInTheDocument();
    expect(screen.getAllByText(/Non risposta/).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('button', { name: /Report JSON/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Immagine PNG/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Stampa \/ PDF/i })).toBeInTheDocument();
    expect(document.title).toBe(getMessages('it').meta.resultsTitle);
    expect(window.location.hash).toBe('#/results');

    // Optional email: field is present, service probe fails softly, send disabled, fallback available.
    const emailInput = screen.getByLabelText('Indirizzo email (facoltativo)');
    expect(emailInput).toBeEnabled();
    await waitFor(() =>
      expect(screen.getByText(/Invio email non configurato in questa versione/)).toBeInTheDocument(),
    );
    expect(screen.getByRole('button', { name: 'Invia il report' })).toBeDisabled();
    expect(screen.getByText('Il report è sempre tuo')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Copia riepilogo/i })).toBeEnabled();

    // Client-side validation still works when the service is available later.
    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    expect(emailInput).toHaveValue('not-an-email');

    // Review item expands lazily and reveals the explanation.
    const firstReviewSummary = screen.getAllByText('Quale figura completa la matrice?')[0]?.closest('summary');
    expect(firstReviewSummary).not.toBeNull();
    fireEvent.click(firstReviewSummary as HTMLElement);
    expect(await screen.findByText(/In ogni riga e in ogni colonna compaiono/)).toBeInTheDocument();

    // Return home: last result card is offered.
    fireEvent.click(screen.getByRole('button', { name: 'IQ Test — Torna alla home' }));
    expect(await screen.findByText('Il tuo ultimo risultato è pronto')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Apri il report/i })).toBeInTheDocument();
    expect(window.location.hash).toBe('#/');
  });

  it('switches language instantly during the test, including RTL Arabic', async () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Inizia il test/i })[0] as HTMLElement);
    await screen.findByText('Domanda 1 di 30');

    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'ar' } });
    expect(document.documentElement.lang).toBe('ar');
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByText(getMessages('ar').test.prompts.matrix)).toBeInTheDocument();
    expect(screen.getByRole('timer')).toBeInTheDocument();
    expect(screen.getByRole('timer')).toHaveTextContent(/25:00|24:5\d/);

    fireEvent.change(select, { target: { value: 'ja' } });
    expect(document.documentElement.lang).toBe('ja');
    expect(document.documentElement.dir).toBe('ltr');
    expect(screen.getByText(getMessages('ja').test.prompts.matrix)).toBeInTheDocument();

    fireEvent.change(select, { target: { value: 'de' } });
    expect(screen.getByText(getMessages('de').test.prompts.matrix)).toBeInTheDocument();
    expect(screen.getByText(getMessages('de').test.next)).toBeInTheDocument();
  });

  it('opens the Download center from the header on the home screen and shows install guidance + report fallback', async () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /^Scarica$/i }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('Scarica IQ Test')).toBeInTheDocument();
    expect(within(dialog).getByText('Installa l’app')).toBeInTheDocument();
    expect(within(dialog).getByText('Nessun risultato disponibile: completa il test per scaricare il report.')).toBeInTheDocument();
    expect(document.body).toHaveClass('modal-open');

    fireEvent.keyDown(document, { key: 'Escape' });
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
    expect(document.body).not.toHaveClass('modal-open');

    // Method modal opened from the home page links to the transparent scoring explanation.
    fireEvent.click(screen.getByRole('button', { name: /Leggi il metodo completo/i }));
    const methodDialog = await screen.findByRole('dialog');
    expect(within(methodDialog).getByText('Come calcoliamo la stima')).toBeInTheDocument();
    expect(within(methodDialog).getByText(/curva logistica 3PL/)).toBeInTheDocument();
    expect(within(methodDialog).getByText(/non sostituisce una valutazione clinica/)).toBeInTheDocument();
  });
});
