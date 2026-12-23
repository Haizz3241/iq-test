# Metodo di scoring — IQ Test

**Modello:** `eap-3pl-v1` · **Bank:** `2026.12.1` · **Seed:** `20261223` · **Implementazione:** [`src/scoring/engine.ts`](../src/scoring/engine.ts)

> **Avvertenza.** IQ Test è uno strumento originale di allenamento e auto-esplorazione. La stima prodotta **non è un QI clinico** e non sostituisce una valutazione professionale (WAIS, Stanford-Binet o equivalenti). I parametri di difficoltà sono **assunzioni di progetto dichiarate**, non norme empiriche raccolte su un campione representative. Il documento rende ogni passaggio riproducibile e verificabile.

---

## 1. Cosa misura il test

Il test contiene **30 item originali** in quattro famiglie ispirate ai classici test di ragionamento (matrici progressive, serie numeriche, analogie, relazioni spaziali). Nessun item, figura, sequenza o opzione è copiato da test protetti da copyright: ogni consegna è definita come dato strutturato in [`src/data/questions.ts`](../src/data/questions.ts) e disegnata dal renderer SVG dell'app.

| Famiglia | ID (`category`) | N. item | Cosa richiede |
|---|---|---:|---|
| Matrici logiche | `matrix` | 8 | Individuare una o più regole in una griglia 3×3 (forma, riempimento, rotazione, punti) e completare la casella mancante. |
| Ragionamento numerico | `numerical` | 8 | Continuare serie numeriche costruite su prodotti, quadrati, divisioni, differenze, addizioni, schemi alterni e formule polinomiali. |
| Analogie astratte | `analogy` | 7 | Inferire la trasformazione tra due figure (A → B) e applicarla a una terza figura (C → ?). |
| Relazioni spaziali | `spatial` | 7 | Continuare sequenze visive con rotazioni, cicli di riempimento, conteggi di punti e schemi intrecciati. |

Le analogie sono volutamente **visive e astratte**, non verbali: la difficoltà non dipende dalla conoscenza lessicale o culturale. Tutte le consegne, le opzioni e le spiegazioni sono localizzate in 9 lingue (`it, en, es, fr, de, pt, zh, ja, ar`); la struttura matematica dell'item è identica in ogni lingua.

### 1.1 Difficoltà di progetto (rubrica 0–6)

Ogni item è valutato su tre dimensioni, ciascuna con valore `0`, `1` o `2`:

| Dimensione | 0 | 1 | 2 |
|---|---|---|---|
| `rules` — regole da coordinare | 1 regola | 2 regole | 3 o più regole |
| `inference` — carico inferenziale | lettura diretta | combinazione di indizi | integrazione multi-passo / pattern intrecciati |
| `memory` — carico di memoria e distrattori | basso | moderato | alto (più attributi simultanei o opzioni molto vicine) |

La somma `s = rules + inference + memory` (intero in `0…6`) viene mappata nel parametro di difficoltà `b` con la formula esplicita:

```text
b = −1,6 + 0,55 × s          (arrotondato a 2 decimali)
```

| `s` | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|---:|
| `b` | −1,60 | −1,05 | −0,50 | 0,05 | 0,60 | 1,15 | 1,70 |

La tabella completa dei 30 item (regola, dimensioni, `s`, `b`, risposta corretta) è in [`docs/items.md`](items.md). I valori di `b` sono **parametri di progetto**: descrivono la difficoltà attesa dell'item, non una calibrazione su persone reali.

### 1.2 Seed, versioning e ordine di presentazione

- `QUESTION_BANK_VERSION = '2026.12.1'`: identifica contenuto e regole del set. È salvato in sessione, tentative, report JSON/PNG/email e viene validato al caricamento dello storage.
- `QUESTION_BANK_SEED = 20261223`: alimenta un PRNG deterministico (`mulberry32`) usato per risolvere i pari difficoltà.
- `buildQuestionOrder(seed, bank)` ordina ogni famiglia per `difficultySum` crescente, mescola con il seed solo gli item a pari difficoltà, poi alterna le quattro famiglie a turno (round-robin). Gli ultimi due item sono i più difficili di matrici e numeri.
- Le opzioni sono in ordine fisso e documentato; la posizione della risposta corretta varia tra `A` e `F`.
- L'ordine è ricalcolato deterministicamente all'avvio; la sessione salvata include `bankVersion` e `seed`, quindi un cambio di versione invalida correttamente le sessioni vecchie invece di interpretarle con il nuovo set.

L'ordine risultante per `2026.12.1` / `20261223` è:

```text
matrix-01, numeric-01, analogy-01, spatial-01,
matrix-02, numeric-02, analogy-02, spatial-02,
matrix-04, numeric-05, analogy-03, spatial-03,
matrix-03, numeric-04, analogy-04, spatial-05,
matrix-05, numeric-03, analogy-05, spatial-04,
matrix-06, numeric-07, analogy-06, spatial-06,
matrix-07, numeric-06, analogy-07, spatial-07,
matrix-08, numeric-08
```

---

## 2. Dati raccolti e punteggio grezzo

Per ogni domanda il client registra:

- `answers[questionId]`: l'ID dell'opzione scelta (`a`…`f`), solo se appartiene davvero alla domanda;
- `timeSpentMs[questionId]`: tempo accumulato sulla domanda (visitata anche più volte), con limite all'istante di scadenza della sessione.

Il timer di sessione è di **25 minuti** (`TEST_DURATION_SECONDS = 1500`). Il tempo scorre su orologio reale: chiudere la scheda o ricaricare non lo ferma. Al raggiungimento di `deadlineAt` il tentativo viene finalizzato automaticamente con `timedOut = true`.

| Metrica | Definizione |
|---|---|
| `rawScore` | Numero di risposte corrette su 30. |
| `accuracy` | `rawScore / totalQuestions` (0–1). |
| `answeredCount` | Domande con un'opzione valida selezionata. |
| `unansweredCount` | `totalQuestions − answeredCount`. |
| `meanResponseTimeMs` | Media di `timeSpentMs` **solo sulle domande risposte**; `null` se nessuna risposta. |
| `totalResponseTimeMs` | Somma di `timeSpentMs` su tutte le domande (incluse quelle non risposte). |
| Accuratezza per categoria | `corrette / totali` della categoria (8, 8, 7, 7 item). |

**Domande senza risposta.** Un item non risposto — saltato, lasciato vuoto o non raggiunto per timeout — non è mai corretto e concorre alla verosimiglianza come risposta errata. Il tempo medio esclude le domande non risposte per non mescolare tempi di rinuncia e tempi di risposta.

**Il tempo non modifica direttamente la stima IQ.** Non esistono bonus di velocità o penalità oltre al fatto che, allo scadere del tempo, gli item non risposti valgono come errati. Il tempo medio e totale è riportato solo come informazione descrittiva.

---

## 3. Modello statistico

### 3.1 Curva caratteristica dell'item (3PL)

Per un'abilità latente `θ` e un item `i` con difficoltà `bᵢ`, il modello logistico a tre parametri usato è:

```text
Pᵢ(θ) = cᵢ + (1 − cᵢ) · σ( a · (θ − bᵢ) )
σ(x)  = 1 / (1 + e^(−x))
```

con parametri fissi e dichiarati:

| Parametro | Valore | Motivazione |
|---|---|---|
| `a` — discriminazione | `1,35` | Pendenza comune a tutti gli item, scala metrica di `θ` in unità di deviazione standard. |
| `cᵢ` — guessing | `1 / numero_opzioni = 1/6 ≈ 0,1667` | Tutti gli item hanno 6 opzioni; rappresenta la probabilità di rispondere correttamente a caso. |
| `bᵢ` — difficoltà | `−1,6 + 0,55·sᵢ` | Derivata dalla rubrica di progetto (sezione 1.1). |
| `θ` — abilità | `N(0, 1)` a priori | Media 0, deviazione standard 1. |

La curva 3PL è lo standard per item a scelta multipla con possibilità di indovinare (Birnbaum, 1968; cfr. anche Rasch, 1960 per il modello logistico a un parametro).

### 3.2 Verosimiglianza e distribuzione a posteriori

Sia `uᵢ = 1` se l'item `i` è corretto e `uᵢ = 0` altrimenti (incluse le omesse). Con prior gaussiano standard:

```text
L(θ) = Πᵢ Pᵢ(θ)^uᵢ · (1 − Pᵢ(θ))^(1 − uᵢ)
p(θ | risposte) ∝ L(θ) · φ(θ)
φ(θ) = (1/√(2π)) · e^(−θ²/2)
```

La distribuzione a posteriori viene valutata numericamente su una griglia fissa:

- `θ` da `−4,5` a `+4,5`, passo `0,01` → **901 punti**;
- log-verosimiglianza sommata in log e normalizzata tramite softmax numerico (stabile anche con pattern estremi);
- nessuna simulazione, nessuna casualità: a parità di risposte e versione del bank il risultato è identico bit per bit.

### 3.3 Stima, intervallo e conversione in IQ

- **Stima puntuale:** media a posteriori (EAP, *Expected A Posteriori*; Bock & Mislevy, 1982):
  `θ̂ = Σₖ θₖ · p(θₖ | risposte)`.
- **Intervallo di confidenza al 95%:** quantili 2,5% e 97,5% della distribuzione a posteriori (interpolazione lineare tra punti della griglia). È un intervallo credibile bayesiano sotto il prior dichiarato.
- **Conversione alla scala IQ:** `IQ = 100 + 15 · θ` (media 100, deviazione standard 15, convenzione Wechsler; cfr. Wechsler, 2008; Flanagan & Harrison, 2012). Stima e estremi sono arrotondati all'intero; l'intervallo viene espanso di 1 punto se necessario per contenere la stima arrotondata.
- **Percentile:** `100 · Φ(θ̂)`, dove `Φ` è la funzione di ripartizione normale standard (approssimazione di Abramowitz & Stegun 7.1.26 per `erf`, errore assoluto < `1,5·10⁻⁷`). Il percentile mostrato è arrotondato a 1 decimale nei dati e all'intero nella UI.

### 3.4 Soglia minima di evidenza

La stima IQ viene calcolata solo con **almeno 6 risposte valide** (`SCORING_CONFIG.minAnsweredForEstimate = 6`, 20% del test). Con 0–5 risposte:

- `estimable = false`, `nonEstimableReason = 'insufficient-evidence'`;
- `iq`, `theta`, `iqConfidenceInterval`, `percentile`, `posteriorSdTheta` sono `null`;
- restano disponibili punteggio grezzo, accuratezza, conteggi e tempi.

Questa soglia evita di presentare come “QI” la semplice ricaduta del prior (100) quando non c'è evidenza. Il caso limite **0 risposte** è quindi sempre gestito senza valori inventati.

---

## 4. Vettori di riferimento (riproducibili)

Questi valori sono prodotti dall'implementazione corrente e bloccati dai test (`src/scoring/engine.test.ts`, test “matches the reference vectors…”). Le risposte sono assegnate nell'ordine di presentazione; nei vettori “first N correct” i primi N item sono corretti e tutti gli altri errati.

| Caso | Corrette | `θ̂` | IQ | IC 95% | Percentile | SD post. `θ` |
|---|---:|---:|---:|---|---:|---:|
| Tutte corrette | 30/30 | 2,6716 | 140 | 126–157 | 99,6 | 0,5250 |
| Tutte errate | 0/30 | −2,2898 | 66 | 48–80 | 1,1 | 0,5417 |
| Prime 27 corrette | 27/30 | 1,8711 | 128 | 116–141 | 96,9 | 0,4153 |
| Prime 15 corrette | 15/30 | 0,1401 | 102 | 92–112 | 55,6 | 0,3404 |
| 0 risposte | 0/30 | — | non stimabile | — | — | — |
| 5 risposte | 0–5/30 | — | non stimabile | — | — | — |

Nota: l'estremo superiore dell'IC per 30/30 corrette è 157 e la stima 140, non “160+”: il prior e la probabilità di indovinare `1/6` impediscono estrapolazioni precise oltre la copertura informativa di 30 item. Il percentile 99,6 viene mostrato come `100 / 100` nella UI per arrotondamento all'intero; il dato numerico nel JSON resta 99.6.

### 4.1 Esempio di calcolo manuale (prima domanda)

Per `matrix-01`: rubrica `(1, 0, 0)` → `s = 1` → `b = −1,6 + 0,55 = −1,05`. A `θ = 0`:

```text
P(θ = 0) = 1/6 + (5/6) · σ(1,35 · (0 − (−1,05)))
         = 0,1667 + 0,8333 · σ(1,4175)
         ≈ 0,1667 + 0,8333 · 0,8050
         ≈ 0,8375
```

La risposta corretta a questo item aumenta la densità a posteriori intorno a `θ = 0` di circa `0,8375`; una risposta errata la moltiplica per `1 − 0,8375 = 0,1625`. Il prodotto di questi fattori su tutti i 30 item, moltiplicato per il prior, viene normalizzato sui 901 punti della griglia.

---

## 5. Timeout, sessioni e persistenza

- **Sessione attiva:** `iqtest.session.v1` in `localStorage`, validata con schema Zod (`version: 1`, `bankVersion`, `seed` esatti, `currentIndex` in `0…29`, risposte e opzioni appartenenti al bank, tempi finiti non negativi, `deadlineAt` coerente). Valori estranei o corrotti vengono scartati; una sessione non valida non viene mai eseguita.
- **Scadenza:** se la sessione salvata è già scaduta all'avvio, viene finalizzata come timeout e si apre direttamente il report. Se scade durante il test, il componente `TestScreen` invia una sola volta il tentativo (`finishingRef`) con `timedOut = true`; il tempo sull'ultima domanda viene limitato a `deadlineAt`.
- **Tentativo completato:** `iqtest.attempt.v1` conserva risposte e tempi; il risultato viene ricalcolato deterministicamente da questo snapshot con il bank corrente. Nessun punteggio è memorizzato come numero fisso.
- **Ripresa:** ricaricando la pagina durante il test la sessione riparte dall'indice salvato e il timer continua dal `deadlineAt` originale. Il tempo trascorso sulla domanda corrente viene accumulato e limitato alla scadenza.
- **Dati non validi:** risposte a domande inesistenti, opzioni non appartenenti alla domanda, tempi negativi o `NaN` vengono ignorati dal motore di scoring e dalla sanitizzazione dello storage.

---

## 6. Test automatici e riproducibilità

`npm test` esegue 90 test (Vitest) che coprono, tra l'altro:

- **Validità del bank:** 30 item, 8/8/7/7 per famiglia, 6 opzioni `a–f` per item, un solo `correctOptionId`, assenza di opzioni duplicate (firme delle figure o valori numerici), figure entro domini validi, celle matrice `9` con solo l'indice `8` mancante, risposte attese dei 30 item, coerenza rubrica → `b`, determinismo dell'ordine e uso del seed.
- **Motore di scoring:** funzioni logistica/normale, 3PL con `a=1.35`, `c=1/6`, `P(b) = c + (1−c)/2`; 0 risposte; soglia 5 vs 6 risposte; tutte corrette; tutte errate; monotonicità; determinismo; vettori di riferimento; timeout con 10 risposte (5 corrette) e 20 omesse; equivalenza tra item omessi e item errati; dati invalidi; lista domande vuota.
- **Sessioni e storage:** flush dei tempi, rivisite, limiti alla scadenza, finalizzazione manuale/timeout, schema e sanitizzazione di sessione/tentativo, scarto di JSON corrotto o versioni diverse.
- **Localizzazione:** parità strutturale delle 9 lingue, stessi segnaposto, nessuna stringa vuota, 30 spiegazioni presenti in ogni lingua, RTL solo per arabo, rilevamento della lingua.
- **Email opzionale:** configurazione Resend/SMTP, validazione del payload, generazione email localizzata, handler HTTP (503 senza provider, 200 con invio, dry-run, 400/413/405/429/502, rate limit, CORS), client con fallback.
- **Interfaccia:** flusso completo senza registrazione, conferma di consegna anticipata, report non stimabile onesto, cambio lingua istantaneo anche RTL, modali Download/Metodo, selezione da tastiera, countdown e auto-invio allo scadere.

Oltre ai test unitari, la verifica di rilascio include build di produzione, controllo PWA con Chrome DevTools Protocol (`Page.getInstallabilityErrors` vuoto), service worker attivo, ricaricamento offline e download reali di JSON/PNG/PDF.

---

## 7. Limiti e uso responsabile

1. **Non è un test clinico.** Non è standardizzato, non ha norme per età, scolarità o cultura e non può essere usato per diagnosi, selezione o decisioni su persone. Strumenti come WAIS-IV o Stanford-Binet richiedono somministrazione individuale, materiali protetti e professionisti abilitati.
2. **Parametri di progetto, non calibrazione empirica.** `b`, `a` e `c` sono scelte dichiarate ex ante. La “stima IQ” è quindi una trasformazione statistica coerente delle risposte secondo un modello esplicito, non una misura normativa della popolazione.
3. **Campione di 30 item.** La precisione è limitata: l'intervallo al 95% è ampio (tipicamente 15–30 punti) e agli estremi la stima dipende fortemente dal prior. Differenze di pochi punti non sono interpretabili come differenze reali.
4. **Poche domande per area.** Le accuratezze per categoria (7–8 item) hanno incertezza molto elevata e sono indicatori descrittivi, non punteggi di abilità.
5. **Effetti noti dei test cognitivi.** Familiarità con il formato, stanchezza, ansia da prestazione, lingua e cultura possono influenzare le risposte. La ricerca sui test di matrici documenta variazioni dei punteggi nel tempo e tra culture (Raven, 2000): nessun punteggio è eterno o universale.
6. **Timer lato client.** Il limite di 25 minuti è gestito nel browser e può essere aggirato da chi modifica lo storage: è adeguato a un test di auto-valutazione, non a un esame ad alta posta.
7. **Email opzionale, disattivata di default.** La card email non è montata nella build pubblicata (`VITE_ENABLE_EMAIL_UI=1` per mostrarla). Anche attivandola, senza provider configurato il servizio non invia nulla e l'app mostra il fallback; su hosting puramente statico (GitHub Pages) l'API deve essere distribuita separatamente o su Vercel. Il rate limit in memoria è per istanza serverless.
8. **Traduzioni.** Le 9 lingue sono tradotte e verificate strutturalmente, ma non sono state validate da un panel di madrelingua professionisti né con studi di equivalenza psicometrica.

---

## 8. Riferimenti

- American Psychological Association. (2018). *Raven’s Progressive Matrices*. APA Dictionary of Psychology. https://dictionary.apa.org/ravens-progressive-matrices
- Raven, J. (2000). The Raven’s Progressive Matrices: Change and stability over culture and time. *Cognitive Psychology, 41*(1), 1–48. https://doi.org/10.1006/cogp.1999.0735
- Wechsler, D. (2008). *Wechsler Adult Intelligence Scale—Fourth Edition (WAIS-IV): Technical and interpretive manual*. Pearson.
- Flanagan, D. P., & Harrison, P. L. (Eds.). (2012). *Contemporary intellectual assessment: Theories, tests, and issues* (3rd ed.). Guilford Press.
- Cogn-IQ. (2026). *Deviation IQ*. Cogn-IQ Encyclopedia. https://www.cogn-iq.org/learn/theory/deviation-iq (consultato per la convenzione media 100 / DS 15 e la formula `IQ = 100 + 15z`).
- Birnbaum, A. (1968). Some latent trait models and their use in inferring an examinee’s ability. In F. M. Lord & M. R. Novick, *Statistical theories of mental test scores*. Addison-Wesley.
- Rasch, G. (1960). *Probabilistic models for some intelligence and attainment tests*. Danish Institute for Educational Research.
- Bock, R. D., & Mislevy, R. J. (1982). Adaptive EAP estimation of ability in a microcomputer environment. *Applied Psychological Measurement, 6*(4), 431–444. https://doi.org/10.1177/014662168200600405
- Abramowitz, M., & Stegun, I. A. (1964). *Handbook of mathematical functions with formulas, graphs, and mathematical tables*. National Bureau of Standards. (Approssimazione 7.1.26 di `erf`.)
- MDN Web Docs. *Making PWAs installable*. https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable
- MDN Web Docs. *Window: beforeinstallprompt event*. https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeinstallprompt_event
