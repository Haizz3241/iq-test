# Inventario degli item originali — Bank `2026.12.1`

Questo documento elenca i 30 item costruiti per IQ Test. Tutti gli item sono **originali**: sono generati da specifiche strutturate (forma, riempimento, rotazione, punti) e disegnati dal renderer interno; nessun contenuto proviene da test protetti da copyright.

- **Seed:** `20261223` · **Versione bank:** `2026.12.1`
- **Legenda figura:** `forma | riempimento | rotazione (°) | punti`
  - forme: `circle`, `square`, `triangle`, `diamond`, `hexagon`, `arrow`, `flag`
  - riempimenti: `outline` (contorno), `solid` (pieno), `stripe` (righe)
- **Rubrica:** `R` = regole (0–2), `I` = inferenza (0–2), `M` = memoria/distrattori (0–2); `s = R+I+M`; `b = −1,6 + 0,55·s`.
- Le risposte correnti sono verificate da `src/data/questions.test.ts`, che controlla anche l'assenza di opzioni duplicate e la presenza di una sola opzione corretta per item.

---

## Matrici logiche (`matrix`, 8 item)

| ID | Regola da scoprire | R | I | M | s | b | Risposta corretta |
|---|---|---:|---:|---:|---:|---:|---|
| `matrix-01` | In ogni riga/colonna compaiono una volta cerchio, quadrato e triangolo, tutti con solo contorno (quadrato latino di forme). | 1 | 0 | 0 | 1 | −1,05 | `square \| outline \| 0 \| 0` |
| `matrix-02` | Forma costante per colonna (cerchio, quadrato, triangolo); riempimento per riga (contorno → pieno → righe). | 2 | 0 | 0 | 2 | −0,50 | `triangle \| stripe \| 0 \| 0` |
| `matrix-03` | Ogni riga sposta a sinistra la sequenza cerchio pieno – quadrato vuoto – triangolo a righe (diagonali costanti). | 2 | 1 | 0 | 3 | 0,05 | `square \| outline \| 0 \| 0` |
| `matrix-04` | Triangolo con contorno che ruota di +90° a ogni passo lungo righe e colonne (270° → 0°). | 1 | 1 | 1 | 3 | 0,05 | `triangle \| outline \| 0 \| 0` |
| `matrix-05` | Le forme slittano a sinistra di una posizione per riga; i punti aumentano di 1 lungo righe e colonne (griglia additiva `r+c`). | 2 | 1 | 1 | 4 | 0,60 | `square \| outline \| 0 \| 4` |
| `matrix-06` | Forma per colonna, riempimento per riga (contorno/pieno/righe); i punti si sommano lungo l'ultima riga e colonna (2+3=5). | 2 | 2 | 1 | 5 | 1,15 | `triangle \| stripe \| 0 \| 5` |
| `matrix-07` | Triangoli: rotazione +90° per riga/colonna (270°→0°); contorno, pieno e righe formano un quadrato latino; punti 1–2–3 in ogni riga/colonna. | 2 | 2 | 2 | 6 | 1,70 | `triangle \| solid \| 0 \| 1` |
| `matrix-08` | Forme a schema latino (freccia, triangolo, bandierina); riempimento per riga (contorno/pieno/righe); punti per colonna (1/2/3); rotazione +90° per riga/colonna. | 2 | 2 | 2 | 6 | 1,70 | `triangle \| stripe \| 0 \| 3` |

## Ragionamento numerico (`numerical`, 8 item)

| ID | Serie | Regola | R | I | M | s | b | Risposta |
|---|---|---|---|---|---:|---:|---:|---:|---:|
| `numeric-01` | `3, 6, 12, 24, 48, ?` | Ogni termine è il doppio del precedente (`×2`). | 1 | 0 | 0 | 1 | −1,05 | **96** |
| `numeric-02` | `1, 4, 9, 16, 25, ?` | Quadrati dei numeri naturali (`n²`). | 1 | 1 | 0 | 2 | −0,50 | **36** |
| `numeric-03` | `81, 27, 9, 3, ?` | Divisione per 3 a ogni passo. | 1 | 1 | 1 | 3 | 0,05 | **1** |
| `numeric-04` | `2, 5, 10, 17, 26, ?` | Differenze dispari crescenti: +3, +5, +7, +9, poi +11. | 1 | 1 | 1 | 3 | 0,05 | **37** |
| `numeric-05` | `2, 3, 5, 8, 13, ?` | Ogni termine è la somma dei due precedenti (stile Fibonacci). | 1 | 1 | 1 | 3 | 0,05 | **21** |
| `numeric-06` | `1, 2, 6, 24, 120, ?` | Moltiplicazioni successive per 2, 3, 4, 5 e poi 6: `120 × 6 = 720`. | 1 | 2 | 1 | 4 | 0,60 | **720** |
| `numeric-07` | `7, 10, 8, 11, 9, 12, ?` | Schema alterno `+3, −2, +3, −2, +3`, poi `−2`. | 2 | 1 | 1 | 4 | 0,60 | **10** |
| `numeric-08` | `2, 12, 36, 80, 150, ?` | Formula `n²(n+1)` per `n=1…6`; in alternativa differenze con incrementi 14, 20, 26, 32. | 2 | 2 | 2 | 6 | 1,70 | **252** |

## Analogie astratte (`analogy`, 7 item)

Ogni item mostra A → B e C → ?; le due relazioni usano la stessa trasformazione.

| ID | Relazione A → B (applicata a C) | R | I | M | s | b | Risposta |
|---|---|---:|---:|---:|---:|---:|---|
| `analogy-01` | Contorno → pieno, forma invariata. | 1 | 0 | 0 | 1 | −1,05 | `square \| solid \| 0 \| 0` |
| `analogy-02` | Aggiunge 2 punti, forma e riempimento invariati. | 1 | 1 | 0 | 2 | −0,50 | `triangle \| stripe \| 0 \| 3` |
| `analogy-03` | Contorno → pieno e aggiunge 2 punti. | 2 | 1 | 0 | 3 | 0,05 | `circle \| solid \| 0 \| 2` |
| `analogy-04` | Contorno → pieno e rotazione di +90°. | 2 | 1 | 1 | 4 | 0,60 | `triangle \| solid \| 90 \| 0` |
| `analogy-05` | Inverte il riempimento (pieno → contorno) e aggiunge 2 punti (1→3, 2→4). | 2 | 1 | 1 | 4 | 0,60 | `diamond \| outline \| 0 \| 4` |
| `analogy-06` | Pieno → righe, rotazione +90° e aggiunge 2 punti. | 2 | 2 | 2 | 6 | 1,70 | `arrow \| stripe \| 90 \| 3` |
| `analogy-07` | Pieno → contorno, rotazione +90° e aggiunge 2 punti. | 2 | 2 | 2 | 6 | 1,70 | `triangle \| outline \| 90 \| 3` |

## Relazioni spaziali (`spatial`, 7 item)

| ID | Sequenza / regola | R | I | M | s | b | Risposta |
|---|---|---|---:|---:|---:|---:|---:|---|
| `spatial-01` | Freccia con contorno: rotazione +90° a ogni passo (0°, 90°, 180°, 270°, poi 0°). | 1 | 0 | 0 | 1 | −1,05 | `arrow \| outline \| 0 \| 0` |
| `spatial-02` | Ciclo di forme cerchio → quadrato → triangolo e punti 1 → 2 → 3, tutti pieni. | 2 | 0 | 0 | 2 | −0,50 | `triangle \| solid \| 0 \| 3` |
| `spatial-03` | Triangolo: rotazione +45° a ogni passo; riempimento alterno contorno/pieno. | 2 | 1 | 0 | 3 | 0,05 | `triangle \| solid \| 225 \| 0` |
| `spatial-04` | Freccia: rotazione +45°, riempimento in ciclo contorno → pieno → righe, punti +1 (0…5). | 2 | 1 | 1 | 4 | 0,60 | `arrow \| stripe \| 225 \| 5` |
| `spatial-05` | Forme alternate freccia/triangolo, rotazione +45°, punti alterni 1, 2, 1, 2…, piene. | 2 | 1 | 1 | 4 | 0,60 | `triangle \| solid \| 225 \| 2` |
| `spatial-06` | Forma in ciclo bandierina → freccia → triangolo; riempimento contorno → pieno → righe; rotazione +45°. | 2 | 1 | 2 | 5 | 1,15 | `triangle \| stripe \| 225 \| 0` |
| `spatial-07` | Due schemi intrecciati: la freccia (1ª, 3ª, 5ª figura) resta con contorno, ruota di +90° e guadagna 1 punto (1, 2, 3); il triangolo (2ª, 4ª, 6ª figura) ruota di +45°, alterna pieno → righe → contorno e guadagna 1 punto (2, 3, 4). | 2 | 2 | 2 | 6 | 1,70 | `triangle \| outline \| 180 \| 4` |

---

## Distribuzione della difficoltà

- Somma dei punteggi di rubrica: `s = 1` (4 item), `s = 2` (4 item), `s = 3` (7 item), `s = 4` (7 item), `s = 5` (2 item), `s = 6` (6 item).
- Media di `b` sul set: `0,362` circa; a `θ = 0` la probabilità media di risposta corretta, tenendo conto del guessing `1/6`, è vicina al 50%, coerente con un test pensato per una prestazione media intorno a 100.
- La sequenza di presentazione (round-robin per famiglie, difficoltà crescente) è generata da `buildQuestionOrder()` ed è bloccata nei test.
