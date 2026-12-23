# IQ Test

**Test di ragionamento originale, multi-lingua e installabile come PWA.** 30 domande su 4 famiglie cognitive, nessuna registrazione, scoring trasparente e riproducibile, report scaricabile in JSON / PNG / PDF. Il modulo email opzionale è incluso nel codice ma è disattivato di default nella build pubblicata.

[![Live demo](https://img.shields.io/badge/demo-haizz3241.github.io%2Fiq--test-F2542D?style=flat-square)](https://haizz3241.github.io/iq-test/)
[![PWA](https://img.shields.io/badge/PWA-offline%20ready-12151F?style=flat-square)](#pwa--installazione)
[![License](https://img.shields.io/badge/license-MIT-2E9E97?style=flat-square)](LICENSE)

| | |
|---|---|
| **App online (GitHub Pages)** | https://haizz3241.github.io/iq-test/ |
| **Repository** | https://github.com/Haizz3241/iq-test |
| **Metodo di scoring** | [`docs/scoring.md`](docs/scoring.md) |
| **Inventario dei 30 item** | [`docs/items.md`](docs/items.md) |

![IQ Test — home desktop](public/screenshots/home-desktop.png)

![IQ Test — report risultati](docs/screenshots/results-desktop.png)

---

## Indice

- [Cosa c'è dentro](#cosa-cè-dentro)
- [Stack e struttura](#stack-e-struttura)
- [Avvio rapido](#avvio-rapido)
- [PWA e installazione](#pwa--installazione)
- [Email (modulo opzionale, disattivato di default)](#email-modulo-opzionale-disattivato-di-default)
- [Deploy](#deploy)
- [Scoring e trasparenza](#scoring-e-trasparenza)
- [Privacy e dati locali](#privacy-e-dati-locali)
- [Test e verifiche](#test-e-verifiche)
- [Limiti reali](#limiti-reali)
- [Licenza](#licenza)

---

## Cosa c'è dentro

- **Zero registrazioni.** Si apre l'app, si sceglie la lingua e si inizia. Non esistono account, login, cookie di tracciamento o analytics. Lo stato del test e l'ultimo report vivono solo nel `localStorage` del browser.
- **30 item originali e non copiati.** 8 matrici logiche, 8 serie numeriche, 7 analogie astratte, 7 relazioni spaziali. Ogni item è dato strutturato (forma, riempimento, rotazione, punti) renderizzato in SVG dall'app: nessun contenuto di terzi. Vedi [`docs/items.md`](docs/items.md).
- **9 lingue con RTL.** Italiano, English, Español, Français, Deutsch, Português, 中文, 日本語, العربية. Selettore nativo istantaneo nell'header, anche a test in corso. Tutte le stringhe UI, le consegne, le descrizioni accessibili delle figure, le spiegazioni e i report sono tradotti. L'arabo attiva automaticamente `dir="rtl"` e layout a proprietà logiche.
- **Timer di sessione da 25 minuti.** Countdown su orologio reale (`deadlineAt`), salvataggio della sessione, ripresa dopo reload, auto-consegna allo scadere. Il tempo per domanda è mostrato e accumulato; il tempo non altera direttamente la stima IQ.
- **Motore di scoring esplicito (`eap-3pl-v1`).** Modello logistico a 3 parametri con `a = 1.35`, `c = 1/6`, difficoltà `b` derivata da una rubrica di progetto; stima EAP su griglia `θ ∈ [−4.5, 4.5]` passo `0.01`, prior `N(0,1)`, intervallo credibile al 95%, percentile, accuratezza per categoria, tempo medio. Dettagli e vettori di riferimento in [`docs/scoring.md`](docs/scoring.md).
- **Niente punteggi inventati.** 0 risposte o meno di 6 risposte → nessuna stima IQ (`Non stimabile`), solo dati descrittivi. Tutte corrette → 140 con IC 95% 126–157; tutte errate → 66 con IC 48–80. Valori bloccati dai test.
- **Report completo.** Stima, intervallo, percentile, metriche, accuratezza per area, avvertenza clinica, revisione delle 30 risposte con soluzione e spiegazione.
- **Download e installazione.**
  - Pulsante **Scarica** sempre visibile nell'header (home, test, risultati) e nella schermata risultati.
  - PWA completa: `manifest.webmanifest` generato, service worker Workbox con precache, icone 192/512/maskable/apple-touch, screenshot per l'install prompt, `beforeinstallprompt` gestito, istruzioni rapide per iOS Safari, Android Chrome e desktop.
  - Report esportabile in **JSON**, **PNG** (card condivisibile 1200×1500) e **PDF** tramite stampa (foglio A4 dedicato).
  - Funziona **offline** dopo la prima visita (inclusi avvio del test, calcolo e download).
- **Download e copia riepilogo.** Nella schermata risultati: report **JSON**, immagine **PNG**, **stampa/PDF**, **Copia riepilogo** e **Installa l'app**, più il pulsante **Scarica** nell'header. Nessuna funzione “morta” a schermo.
- **Modulo email incluso ma spento.** Il codice per inviare il report via Resend/SMTP (API + fallback) resta nel repository e nei test, ma la card email non viene montata nella build pubblicata: si riattiva solo con `VITE_ENABLE_EMAIL_UI=1` quando un’API è davvero configurata. Per ora l’app pubblicata non mostra campi email.
- **Accessibilità e UX.** Focus visibile, modali con focus trap ed Escape, navigazione da tastiera con tasti `1–6` / `A–F`, testi alternativi generati per le figure, `prefers-reduced-motion`, layout responsive da 320 px in su.
- **Qualità.** TypeScript strict (`noUncheckedIndexedAccess`, `verbatimModuleSyntax`), Zod per la validazione dello storage e del payload email, ESLint senza warning, 90 test Vitest, build di produzione verificata, PWA verificata con Chrome DevTools Protocol.

## Stack e struttura

| Livello | Scelta |
|---|---|
| UI | React 19 + Vite 7 + TypeScript 5.9 strict |
| Stile | CSS custom con design tokens e proprietà logiche (nessun framework CSS runtime) |
| Font | Space Grotesk Variable + Manrope Variable locally bundled via `@fontsource-variable` (nessuna richiesta a Google Fonts) |
| PWA | `vite-plugin-pwa` 1.3 (Workbox `generateSW`, precache + auto-update) |
| Validazione | Zod 4 (sessioni, tentativi, payload email) |
| Test | Vitest 4 + Testing Library + jsdom |
| Email | Node handler condivisi: Resend HTTP API o SMTP (Nodemailer); Vercel Functions in `api/` + middleware Vite in dev/preview |
| Lint | ESLint 10 + typescript-eslint 8 |
| Grafica | Renderer SVG proprietario per figure, matrici, analogie e sequenze; Canvas 2D per la card PNG |

```text
iq-test/
├─ api/
│  ├─ report-status.ts            # Vercel Function: GET /api/report-status
│  └─ send-report.ts              # Vercel Function: POST /api/send-report
├─ docs/
│  ├─ scoring.md                  # modello, formule, vettori di riferimento, limiti, fonti
│  ├─ items.md                    # inventario dei 30 item e rubrica di difficoltà
│  └─ screenshots/                # screenshot usati nel README
├─ public/
│  ├─ icons/                      # icone PWA + apple-touch-icon
│  ├─ screenshots/                # screenshot manifest (home wide, test narrow)
│  ├─ favicon.svg · og-cover.png · robots.txt · sitemap.xml
├─ scripts/generate-icons.mjs     # rigenera icone e copertina OG con @napi-rs/canvas
├─ server/
│  ├─ emailConfig.ts · emailTemplates.ts · emailBuilder.ts
│  ├─ sendEmail.ts · handlers.ts  # logica testabile, CORS, rate limit, errori
│  └─ email.test.ts
├─ src/
│  ├─ data/questions.ts           # bank originale, seed, versioning, ordine deterministico
│  ├─ scoring/engine.ts           # EAP-3PL-v1
│  ├─ session/session.ts          # timer, navigazione, flush tempi, finalizzazione
│  ├─ storage/persistence.ts      # localStorage + schemi Zod + sanitizzazione
│  ├─ i18n/                       # 9 dizionari completi + helper di formattazione
│  ├─ report/                     # export JSON/testo, PNG Canvas, email client/payload
│  ├─ hooks/useInstallPrompt.ts   # beforeinstallprompt, standalone, detection dispositivo
│  ├─ components/                 # Home, Test, Results, modali, figure, header/footer
│  ├─ styles/global.css           # design system, responsive, RTL, print
│  └─ App.tsx · main.tsx
├─ .env.example · vercel.json · eslint.config.js · vite.config.ts · vitest.config.ts
└─ index.html · package.json · tsconfig.json
```

## Avvio rapido

Requisiti: **Node.js ≥ 20.19** (verificato con Node 26.15 e npm 11.21) e npm.

```bash
npm install
npm run dev
# http://localhost:5173
```

Il server di sviluppo Vite monta anche `/api/report-status` e `/api/send-report` con gli stessi handler delle Vercel Functions. Senza variabili provider rispondono `emailConfigured: false` / `503`. La card email però non è visibile nella UI di default: serve anche `VITE_ENABLE_EMAIL_UI=1` (vedi sotto).

Per provare la **build di produzione con PWA e service worker**:

```bash
npm run build
npm run preview
# http://localhost:4173/iq-test/
```

> La build usa `base = /iq-test/` per GitHub Pages (project site). `npm run preview` passa `--base /iq-test/` a Vite Preview così il sito è servito esattamente sotto quel percorso, come su GitHub Pages. Su Vercel (`VERCEL=1`) la base diventa automaticamente `/`.

### Script

| Comando | Cosa fa |
|---|---|
| `npm run dev` | Dev server Vite + API locale |
| `npm run build` | `tsc --noEmit` + build Vite + generazione PWA (`dist/`) |
| `npm run preview` | Serve `dist/` su `http://localhost:4173/iq-test/` con API locale |
| `npm run typecheck` | TypeScript strict, nessuna emissione |
| `npm run lint` | ESLint su tutto il repo, `--max-warnings=0` |
| `npm test` | Suite Vitest (90 test, 9 file) |
| `npm run test:watch` | Vitest in watch |
| `npm run check` | `lint` → `typecheck` → `test` → `build` |
| `npm run deploy` | Build + pubblicazione di `dist/` sul branch `gh-pages` |
| `npm run icons` | Rigenera icone PWA e `public/og-cover.png` |

## PWA e installazione

La PWA è generata da `vite-plugin-pwa`:

- `manifest.webmanifest`: `name`, `short_name`, `id`, `start_url`, `scope`, `display: standalone`, `theme_color #12151F`, `background_color #F4F0E8`, icone 192/512 + maskable 512, screenshot wide 1280×720 e narrow 720×1280.
- Service worker Workbox: precache di app shell, font, icone, screenshot e manifest (29 entry), `cleanupOutdatedCaches`, `clientsClaim`, `skipWaiting`, `autoUpdate`.
- `beforeinstallprompt`: l'evento viene catturato da `useInstallPrompt`, il pulsante **Installa ora** compare nel pannello **Scarica** e richiama `prompt()` solo dopo un clic esplicito.
- **iOS / iPadOS (Safari o browser con menu Condividi):** il pannello mostra i passi *Condividi → Aggiungi alla schermata Home → Aggiungi*. Non esiste un prompt programmatico su iOS.
- **Android (Chrome):** prompt nativo quando disponibile; in alternativa *menu ⋮ → Installa app / Aggiungi alla schermata Home*.
- **Desktop Chrome / Edge:** icona di installazione nella barra dell'indirizzo oppure *menu → Installa IQ Test / App*; il pannello guida anche chi usa Firefox o Safari Mac.
- **Offline:** dopo la prima visita il service worker serve l'app dalla cache; test, calcolo del risultato, revisione, JSON, PNG e PDF funzionano senza rete. La card email è nascosta di default; se riattivata richiede rete e un provider configurato.

Verifica fatta su build di produzione con Chrome headless (CDP):

```text
Page.getInstallabilityErrors → []
Page.getAppManifest.errors     → []
service worker attivo, scope /iq-test/
caches → ["workbox-precache-v2-http://…/iq-test/"]
ricaricamento offline → home + avvio test funzionanti
flusso sintetico beforeinstallprompt → prompt chiamato 1 volta, banner "App installata"
```

## Email (modulo opzionale, disattivato di default)

Nella build pubblicata su GitHub Pages **non compare alcuna card email**: la schermata risultati mostra solo download (JSON, PNG, PDF) e copia riepilogo. Il modulo di invio resta nel repository, testato, dietro il flag `VITE_ENABLE_EMAIL_UI=1`; si accende solo quando esiste davvero un’API con un provider.

Quando il flag è attivo, il client invia solo il riepilogo necessario (`schema`, `email`, `locale`, punteggi, intervallo, percentile, accuratezza per area); **non** invia il foglio risposte completo, il nome o altri identificatori.

### Con il flag attivo ma senza configurazione

`GET /api/report-status` non risponde JSON (404/HTML) oppure risponde `emailConfigured: false`. Dopo il probe (timeout 4 s) l'app:

1. lascia visibile e modificabile il campo email;
2. disabilita il pulsante **Invia il report**;
3. mostra il messaggio "Invio email non configurato in questa versione…";
4. evidenzia il fallback: **Copia riepilogo**, **Report JSON**, **Immagine PNG**, **Stampa / PDF**.

Nessun crash, nessuna promise non gestita: ogni errore di rete/timeout/risposta non valida diventa `unavailable`.

Su host statici GitHub Pages il probe viene saltato senza richieste di rete inutili (`isStaticPagesHost`).

### Con Resend

```dotenv
RESEND_API_KEY=re_xxxxxxxxx
EMAIL_FROM="IQ Test <report@tuo-dominio-verificato.it>"
```

### Con SMTP

```dotenv
EMAIL_FROM="IQ Test <report@tuo-dominio.it>"
SMTP_HOST=smtp.tuo-provider.it
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=apikey
SMTP_PASS=password
```

- Resend ha priorità se sono presenti sia `RESEND_API_KEY` sia `EMAIL_FROM`.
- `SMTP_SECURE=true` oppure porta `465` attiva TLS implicito.
- `EMAIL_DRY_RUN=1` esegue tutto il flusso (validazione, template, risposta 200) senza chiamare il provider: utile per test locali.
- `REPORT_API_ALLOWED_ORIGINS=https://haizz3241.github.io` abilita CORS per una API distribuita su un'origine diversa da GitHub Pages (separare con virgola più origini; `*` consentito).
- `VITE_REPORT_API_URL=https://la-tua-api.vercel.app` dice al frontend statico dove si trova l'API (default: stessa origine).

Copia `.env.example` in `.env` (ignorato da Git), aggiungi `VITE_ENABLE_EMAIL_UI=1` e riavvia `npm run dev`. Per una prova locale senza provider puoi usare `EMAIL_DRY_RUN=1` insieme a credenziali finte (`RESEND_API_KEY=test`, `EMAIL_FROM=test@example.test`): il pulsante si abilita e l'invio risponde `dryRun: true`.

### API su Vercel

Il repository contiene `api/report-status.ts`, `api/send-report.ts` e `vercel.json` (framework Vite, output `dist`). Su Vercel:

1. importa il repository come progetto (build command `npm run build`, output `dist`);
2. imposta le variabili provider (`RESEND_API_KEY` + `EMAIL_FROM` oppure `SMTP_*` + `EMAIL_FROM`);
3. facoltativamente `REPORT_API_ALLOWED_ORIGINS=https://haizz3241.github.io` se vuoi che anche la PWA su GitHub Pages usi questa API.

Su Vercel `VERCEL=1` rende automaticamente `base = '/'`.

### Sicurezza e robustezza dell'API

- Validazione Zod strict del payload: email con regex e massimo 254 caratteri (niente newline/header injection), locale tra i 9 supportati, punteggi coerenti (`estimable` ↔ IQ/CI/percentile, CI che contiene la stima, 4 categorie uniche).
- Corpo massimo 32 KB → `413 PAYLOAD_TOO_LARGE`; JSON malformato → `400 INVALID_JSON`; payload non valido → `400 INVALID_PAYLOAD`.
- Provider assente → `503 EMAIL_NOT_CONFIGURED` con `fallback: true`; errore provider → `502 EMAIL_SEND_FAILED` senza dettagli sensibili; log solo `error.name`, mai email o API key.
- Rate limit in memoria: 5 richieste/minuto per IP (`429 RATE_LIMITED`, header `Retry-After`). È best-effort per istanza serverless: per volumi reali usare un limiter distribuito (es. Upstash).
- Nessun salvataggio dell'email lato server; il messaggio viene composto e inoltrato al provider.
- Email HTML e testo sono generati da template server-side localizzati (`server/emailTemplates.ts`), con escaping dei testi e `dir="rtl"` per l'arabo.

## Deploy

### GitHub Pages (già configurato)

La demo è pubblicata dal branch **`gh-pages`** (root), che contiene solo il build statico di `dist/`. Il deploy si ripete con:

```bash
npm run deploy
```

Lo script esegue `npm run build` (base `/iq-test/`) e pubblica `dist/` sul branch `gh-pages` con `gh-pages`.

Per riprodurre la configurazione in un fork:

1. `npm run deploy` (crea/aggiorna il branch `gh-pages`);
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch → `gh-pages` / `/ (root)`**, oppure via API:

   ```bash
   gh api --method POST repos/OWNER/REPO/pages \
     --input - <<'JSON'
   {"source":{"branch":"gh-pages","path":"/"}}
   JSON
   ```

Il controllo qualità (`npm run check` = lint + typecheck + test + build) può essere eseguito in qualsiasi CI. Non è incluso un workflow GitHub Actions perché il token OAuth usato per creare il repository non aveva lo scope `workflow`; per aggiungerlo serve un token con quello scope (o il classico workflow "Deploy static content to Pages" creato da GitHub UI).

Se vuoi che la build Pages chiami una API remota, esegui il build con `VITE_REPORT_API_URL=https://la-tua-api.vercel.app npm run deploy`; senza di essa resta il fallback locale.

### Vercel

Import diretto del repo: Vite + funzioni `api/`. Variabili d'ambiente come sopra. Base path `/` automatico. Comando di build `npm run build`, output `dist` (già in `vercel.json`).

## Scoring e trasparenza

Tutto è documentato in [`docs/scoring.md`](docs/scoring.md). In sintesi:

```text
bᵢ = −1,6 + 0,55 · sᵢ                        sᵢ = rubrica 0…6
Pᵢ(θ) = 1/6 + (5/6) · σ(1,35 · (θ − bᵢ))
p(θ | risposte) ∝ φ(θ) · Πᵢ Pᵢ(θ)^uᵢ (1 − Pᵢ(θ))^(1−uᵢ)
θ̂ = EAP = Σ θₖ p(θₖ | risposte)              griglia −4,5…4,5 passo 0,01
IQ = 100 + 15·θ̂                               IC 95% = quantili 2,5%–97,5%
Percentile = 100 · Φ(θ̂)
```

- Le domande senza risposta (incluse quelle non raggiunte per timeout) contano come non corrette nella verosimiglianza.
- Servono **almeno 6 risposte** per la stima IQ; sotto questa soglia il risultato è `Non stimabile`.
- Il tempo non modifica la stima; il limite di 25 minuti decide solo quali risposte esistono allo scadere.
- `bankVersion = 2026.12.1`, `seed = 20261223`, `modelVersion = eap-3pl-v1` sono inclusi in sessione, tentativo, report JSON, PNG ed email.
- **Avvertenza**: è una stima indicativa, non un QI clinico. I parametri sono di progetto e non normati su una popolazione. Per valutazioni psicometriche servono strumenti standardizzati come WAIS-IV o Stanford-Binet, con professionisti abilitati. Fonti e limiti sono elencati in [`docs/scoring.md`](docs/scoring.md).

## Privacy e dati locali

| Chiave `localStorage` | Contenuto | Validazione |
|---|---|---|
| `iqtest.session.v1` | Sessione attiva: timestamp, deadline, indice, risposte, tempi | Schema Zod + controlli su `bankVersion`, `seed`, appartenenza di risposte e opzioni, intervallo indici |
| `iqtest.attempt.v1` | Ultimo tentativo completato (ricomputato al volo) | Schema Zod + sanitizzazione |
| `iqtest.locale.v1` | Lingua scelta | `isLocale` |

Nessun cookie, nessun analytics, nessun service worker di terze parti, nessuna richiesta di rete a runtime tranne l'eventuale API email same-origin/configurata. Tutti gli asset (font inclusi) sono self-hosted e precachati.

## Test e verifiche

Eseguiti prima della pubblicazione (Node 26.15.0, npm 11.21.3, Windows 11, Chrome stabile):

| Controllo | Comando | Esito |
|---|---|---|
| Lint | `npm run lint` | 0 errori, 0 warning |
| TypeScript strict | `npm run typecheck` | 0 errori |
| Unit/integration test | `npm test` | **90/90** test, 9 file |
| Build produzione + PWA | `npm run build` | successo; precache 29 entry, `sw.js` + `workbox-*.js` generati |
| PWA installability (CDP) | `Page.getInstallabilityErrors` | `[]` |
| Manifest (CDP) | `Page.getAppManifest` | nessun errore; `start_url` e `scope` `/iq-test/` |
| Offline | build preview, modalità offline Chrome | home + inizio test ok senza rete |
| Flusso UI | E2E Puppeteer su build/dev | 30/30 → stima 140, IC 126–157; download JSON (9,1 KB), PNG (≈191 KB), PDF 1 pagina; RTL arabo senza overflow |
| Email dry-run (modulo opzionale) | preview con `EMAIL_DRY_RUN=1` | stato `emailConfigured: true`, invio 200 `dryRun: true`, UI in stato successo (con `VITE_ENABLE_EMAIL_UI=1`) |
| Email nella build pubblicata | live check | card assente di default; restano download JSON/PNG/PDF e copia riepilogo |

Copertura dei test:

- `src/data/questions.test.ts` — validità bank, opzioni uniche, risposte attese dei 30 item, rubrica → `b`, seed/ordine.
- `src/scoring/engine.test.ts` — 3PL, CDF normale, 0 risposte, soglia 6, tutte giuste/errate, monotonicità, tempi, timeout, dati invalidi, vettori di riferimento.
- `src/session/session.test.ts` — flush tempi, rivisite, navigazione, finalizzazione manuale e timeout.
- `src/storage/persistence.test.ts` — round-trip, schema, sanitizzazione, corruzione, versioni.
- `src/i18n/i18n.test.ts` — parità struttura 9 lingue, segnaposto, 30 spiegazioni per lingua, rilevamento lingua, RTL, formattazione.
- `src/report/report.test.ts` — export JSON, riepilogo testuale, clipboard, download, client email e mappatura errori.
- `server/email.test.ts` — configurazione Resend/SMTP, payload strict, template 9 lingue, handler HTTP, CORS, rate limit, errori.
- `src/components/TestScreen.test.tsx` — click/tastiera, navigazione, conferma, auto-invio allo scadere.
- `src/App.test.tsx` — flusso senza registrazione, report non stimabile, cambio lingua RTL live, modali Download/Metodo.

## Limiti reali

- **Non è un test clinico né standardizzato.** La stima IQ è un output di modello (EAP-3PL) con parametri di progetto, non norme empiriche. Non va usata per diagnosi, assunzioni, ammissioni o decisioni su persone.
- **Email disattivata di default.** La build pubblicata non mostra la card email: per riattivarla servono `VITE_ENABLE_EMAIL_UI=1`, un provider (Resend o SMTP) e un’API distribuita (Vercel o simile). Senza API key non parte nessuna email; il modulo resta coperto dai test e dal dry-run.
- **Installazione iOS manuale.** iOS/iPadOS non espone `beforeinstallprompt`: l'installazione richiede *Condividi → Aggiungi alla schermata Home* (mostrato nel pannello). Su Firefox desktop l'installazione PWA non è supportata: si usa Chrome/Edge oppure il browser.
- **Rate limit email in memoria.** Su Vercel ogni istanza ha il proprio contatore; per uso pubblico ad alto volume serve un rate limiter condiviso.
- **Timer e storage sono lato client.** Un utente tecnico può modificare `localStorage` o l'orologio; adatto a self-assessment, non a esami proctored.
- **Traduzioni.** Le 9 lingue sono complete e verificate strutturalmente dai test, ma non validate da un panel professionale né con studi di equivalenza culturale. Arabo, cinese e giapponese usano font di sistema per i glifi non latini (i font Latin self-hosted coprono l'alfabeto latino).
- **Precisione statistica.** 30 item e 6–8 domande per categoria danno intervalli ampi e indicatori di categoria solo descrittivi; ai estremi (tutte giuste / tutte errate) la stima dipende dal prior.
- **Build.** Il bundle JS include tutte le 9 lingue per garantire cambio istantaneo e offline (≈586 KB minificati, ≈179 KB gzip). È una scelta consapevole; nessun code splitting per lingua.

## Licenza

[MIT](LICENSE) © 2026 Giulio Ottaviani
