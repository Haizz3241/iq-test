/**
 * Italian (it) — source locale and shape of every other translation.
 * Plain object without `as const`: property types widen to string/arrays so
 * other locales can be checked with `const messages: Messages = { ... }`.
 */
export const messages = {
  meta: {
    title: 'IQ Test — Scopri come ragiona la tua mente',
    description:
      'Test di ragionamento originale: 30 domande, 4 aree cognitive, 25 minuti. Nessuna registrazione, report scaricabile e stima IQ con intervallo di confidenza.',
    testTitle: 'IQ Test — Test in corso',
    resultsTitle: 'IQ Test — Il tuo report',
  },
  brand: {
    name: 'IQ Test',
    tagline: 'Ragionamento, non etichette.',
  },
  common: {
    download: 'Scarica',
    close: 'Chiudi',
    cancel: 'Annulla',
    next: 'Avanti',
    previous: 'Indietro',
    backHome: 'Torna alla home',
  },
  language: {
    label: 'Lingua',
  },
  home: {
    eyebrow: 'Test di ragionamento · 30 domande · 25 minuti',
    titleTop: 'Quanto è affilato',
    titleAccent: 'il tuo ragionamento?',
    titleBottom: 'Scoprilo davvero.',
    lead: 'Un test originale di logica, numeri, analogie e spazio. Nessuna registrazione, nessuna promessa magica: solo domande ben costruite e un report trasparente.',
    primaryCta: 'Inizia il test',
    secondaryCta: 'Come funziona',
    trustNoSignup: 'Zero registrazioni',
    trustOriginal: '30 item originali',
    trustTransparent: 'Punteggio spiegato',
    previewEyebrow: 'Anteprima del test',
    previewCaption: 'Matrici, serie, analogie e rotazioni: quattro modi di mettere alla prova il ragionamento.',
    resumeTitle: 'Hai un test in corso',
    resumeBody: 'Riprendi da dove eri rimasto: il timer non si ferma.',
    resumeCta: 'Riprendi il test',
    lastResultTitle: 'Il tuo ultimo risultato è pronto',
    lastResultBody: 'Puoi rivedere il report, scaricarlo o iniziare un nuovo test.',
    lastResultCta: 'Apri il report',
    stats: [
      { value: '30', label: 'domande originali' },
      { value: '4', label: 'aree di ragionamento' },
      { value: '25', label: 'minuti a disposizione' },
      { value: '9', label: 'lingue, anche RTL' },
    ],
    areasEyebrow: 'Cosa devi risolvere',
    areasTitle: 'Quattro famiglie, un solo obiettivo: ragionare.',
    areasLead:
      'Niente quiz di cultura generale né domande a trabocchetto. Ogni item chiede di scoprire una regola e applicarla.',
    categories: {
      matrix: {
        name: 'Matrici logiche',
        description: 'Completa griglie 3×3 scoprendo come cambiano forma, riempimento, rotazione e punti.',
      },
      numerical: {
        name: 'Ragionamento numerico',
        description: 'Trova il numero che continua serie costruite su differenze, prodotti, quadrati e schemi alterni.',
      },
      analogy: {
        name: 'Analogie astratte',
        description: 'Intuisci la trasformazione tra due figure e applicala a una nuova coppia. Nessun vocabolario richiesto.',
      },
      spatial: {
        name: 'Relazioni spaziali',
        description: 'Segui rotazioni, cicli e sequenze intrecciate per capire quale figura viene dopo.',
      },
    },
    methodEyebrow: 'Trasparenza',
    methodTitle: 'Un punteggio, non un’etichetta.',
    methodLead: 'La stima IQ nasce dalle tue risposte con un modello statistico esplicito, non da una tabella segreta.',
    methodPoints: [
      {
        title: 'Modello dichiarato',
        body: 'Un modello logistico a 3 parametri (EAP-3PL-v1) con difficoltà degli item derivata da una rubrica di progetto e probabilità di indovinare pari a 1/6.',
      },
      {
        title: 'Incertezza visibile',
        body: 'Oltre alla stima mostriamo sempre l’intervallo di confidenza al 95%: punteggi vicini non sono differenze reali.',
      },
      {
        title: 'Limiti chiari',
        body: 'Non è un test clinico né uno strumento standardizzato: WAIS e Stanford-Binet richiedono somministrazione e norme professionali.',
      },
    ],
    methodMore: 'Leggi il metodo completo',
    methodModalTitle: 'Come calcoliamo la stima',
    methodModalLead: 'Il punteggio è riproducibile: stesse risposte, stesso risultato.',
    methodModalSteps: [
      'Punteggio grezzo: contano le risposte corrette su 30. Le domande senza risposta valgono 0.',
      'Modello: ogni item ha difficoltà b = −1,6 + 0,55 × punteggio di rubrica (0–6); la probabilità di risposta corretta segue una curva logistica 3PL con a = 1,35 e tentativi casuali c = 1/6.',
      'Stima: dal prior N(0,1) e dalle risposte si calcola la distribuzione a posteriori di θ; IQ = 100 + 15θ. Riportiamo media posteriore, intervallo al 95% e percentile.',
      'Affidabilità: servono almeno 6 risposte. Il tempo non modifica la stima; il limite di 25 minuti fa valere come non corrette le domande non risposte.',
    ],
    methodModalNote:
      'La stima è indicativa e non sostituisce una valutazione clinica. I parametri sono di progetto e non normati su una popolazione: il test è pensato per allenarsi e confrontarsi, non per diagnosticare.',
    methodModalClose: 'Ho capito',
    howEyebrow: 'Come funziona',
    howTitle: 'Dal primo clic al report in tre passi.',
    steps: [
      {
        title: 'Inizia senza account',
        body: 'Scegli la lingua, premi “Inizia il test” e parti. Nessuna email, nessun profilo.',
      },
      {
        title: 'Rispondi con calma',
        body: 'Hai 25 minuti e puoi muoverti tra le domande. Il timer e i progressi restano salvati sul dispositivo.',
      },
      {
        title: 'Leggi, scarica, condividi',
        body: 'Ricevi stima, intervallo, accuratezza per area e spiegazioni. Esporta in JSON, PNG o PDF, oppure invia il report via email se il servizio è attivo.',
      },
    ],
    faqEyebrow: 'Domande frequenti',
    faqTitle: 'Prima di iniziare.',
    faq: [
      {
        q: 'Il risultato è un vero QI clinico?',
        a: 'No. È una stima indicativa del ragionamento misurato da questo test originale, con un intervallo di confidenza. Una diagnosi o un QI clinico richiedono strumenti standardizzati come WAIS o Stanford-Binet, somministrati da un professionista.',
      },
      {
        q: 'Serve un account o lasciare l’email?',
        a: 'No. Il test parte subito e i dati restano nel browser. L’email è facoltativa e serve solo a ricevere il report se il servizio di invio è configurato.',
      },
      {
        q: 'Posso installarlo sul telefono o sul computer?',
        a: 'Sì. È una PWA: dal pulsante “Scarica” puoi installarla su Chrome/Edge (desktop e Android) e aggiungerla alla schermata Home su iPhone/iPad seguendo le istruzioni guidate. Dopo la prima visita funziona anche offline.',
      },
      {
        q: 'Il timer influisce sul punteggio?',
        a: 'Il tempo non modifica direttamente la stima IQ. Il limite di 25 minuti esiste per evitare consultazioni esterne; quando scade, le domande senza risposta contano come non corrette. Il tempo medio viene mostrato solo come informazione.',
      },
      {
        q: 'Perché non ci sono domande di vocabolario?',
        a: 'Per ridurre le differenze linguistiche e culturali. Le analogie sono visive e astratte: la difficoltà è nel ragionamento, non nella conoscenza delle parole.',
      },
      {
        q: 'I miei dati vengono inviati da qualche parte?',
        a: 'No, salvo che tu scelga di inviare il report via email. Risposte e risultati sono salvati solo nel localStorage del browser; l’eventuale invio contiene solo il riepilogo del report e l’indirizzo che inserisci.',
      },
    ],
    finalTitle: 'Pronto a scoprire come ragioni?',
    finalBody: 'Nessuna registrazione. Solo tu, 30 domande e 25 minuti.',
    finalCta: 'Inizia ora',
  },
  footer: {
    disclaimer:
      'IQ Test è uno strumento di allenamento e auto-esplorazione. Non è un test clinico e non sostituisce una valutazione professionale.',
    privacy: 'I dati restano sul tuo dispositivo. Nessun tracciamento, nessun account.',
    method: 'Metodo e punteggio',
  },
  test: {
    questionOf: 'Domanda {current} di {total}',
    timeLeft: 'Tempo rimasto',
    timeOnQuestion: 'Su questa domanda: {time}',
    keyboardHint: 'Suggerimento: premi 1–6 per scegliere una risposta.',
    prompts: {
      matrix: 'Quale figura completa la matrice?',
      numerical: 'Quale numero continua la serie?',
      analogy: 'A sta a B come C sta a ?',
      spatial: 'Quale figura continua la sequenza?',
    },
    diagramAlts: {
      matrix: 'Matrice 3×3 con la casella in basso a destra mancante',
      analogy: 'Analogia visiva: A si trasforma in B, C si trasforma in ?',
      sequence: 'Sequenza di figure da completare',
    },
    figureParts: {
      shape: 'Figura: {value}',
      fill: 'Riempimento: {value}',
      rotation: 'Rotazione: {degrees}°',
      pips: 'Punti: {count}',
    },
    shapes: {
      circle: 'cerchio',
      square: 'quadrato',
      triangle: 'triangolo',
      diamond: 'rombo',
      hexagon: 'esagono',
      arrow: 'freccia',
      flag: 'bandierina',
    },
    fills: {
      outline: 'contorno',
      solid: 'pieno',
      stripe: 'righe',
    },
    optionLabel: 'Opzione {letter}',
    previous: 'Indietro',
    next: 'Avanti',
    finish: 'Vedi il risultato',
    submitNow: 'Consegna il test',
    confirmTitle: 'Consegnare il test?',
    confirmAllAnswered: 'Hai risposto a tutte le domande. Vuoi vedere subito il tuo report?',
    confirmUnanswered:
      'Domande senza risposta: {count}. Le domande vuote verranno conteggiate come non corrette. Consegnare comunque?',
    confirmSubmit: 'Consegna e vedi il risultato',
    confirmCancel: 'Continua il test',
    timeUpTitle: 'Tempo scaduto',
    timeUpBody: 'Il tempo a disposizione è terminato. Stiamo preparando il tuo report con le risposte registrate.',
  },
  results: {
    eyebrow: 'Report di ragionamento',
    title: 'Ecco il tuo risultato.',
    timedOutNotice: 'Tempo scaduto: le domande senza risposta sono state conteggiate come non corrette.',
    scoreLabel: 'Stima IQ',
    scoreNotAvailable: 'Non stimabile',
    ciLabel: 'Intervallo di confidenza 95%',
    percentileLabel: 'Percentile stimato',
    percentileValue: '{value}°',
    lowDataNotice:
      'Hai risposto a {answered} domande su {total}. Servono almeno 6 risposte per calcolare una stima IQ: qui trovi comunque punteggio grezzo e accuratezza.',
    scaleNote: 'Scala media 100 · deviazione standard 15',
    disclaimerTitle: 'Leggi prima di interpretarlo',
    disclaimerBody:
      'Questa è una stima indicativa del ragionamento misurato da 30 item originali, non un QI clinico. L’intervallo al 95% mostra l’incertezza del modello; età, istruzione, sonno e familiarità con i test influenzano la prestazione. Per una valutazione psicometrica rivolgiti a un professionista (WAIS, Stanford-Binet).',
    methodButton: 'Come funziona il calcolo',
    metrics: {
      raw: 'Risposte corrette',
      rawValue: '{correct} / {total}',
      accuracy: 'Accuratezza',
      accuracyValue: '{percent}%',
      answered: 'Domande risposte',
      answeredValue: '{answered} / {total}',
      meanTime: 'Tempo medio per risposta',
      totalTime: 'Tempo totale sulle domande',
    },
    categoriesTitle: 'Accuratezza per area',
    categoriesLead: 'Poche domande per area: le differenze vanno lette come indizi, non come diagnosi.',
    categoryValue: '{correct}/{total} corrette',
    categoryPercent: '{percent}%',
    downloadsTitle: 'Porta con te il report',
    downloadsLead:
      'Scarica i dati, un’immagine da condividere o una versione stampabile in PDF. Puoi anche installare l’app per usarla offline.',
    downloadJson: 'Report JSON',
    downloadPng: 'Immagine PNG',
    printPdf: 'Stampa / PDF',
    installApp: 'Installa l’app',
    emailTitle: 'Vuoi il report nella tua casella?',
    emailLead:
      'Campo facoltativo. Se il servizio email è configurato, inviamo solo il riepilogo del punteggio. Nessuna newsletter, nessun account.',
    emailLabel: 'Indirizzo email (facoltativo)',
    emailPlaceholder: 'nome@esempio.com',
    emailButton: 'Invia il report',
    emailSending: 'Invio in corso…',
    emailSuccess: 'Report inviato! Controlla la casella di posta (anche lo spam).',
    emailInvalid: 'Inserisci un indirizzo email valido.',
    emailUnavailable:
      'Invio email non configurato in questa versione. Nessun problema: usa il download o copia il riepilogo qui sotto.',
    emailChecking: 'Verifica del servizio email…',
    emailFailed: 'Non siamo riusciti a inviare l’email. Puoi comunque scaricare o copiare il report.',
    emailRateLimited: 'Troppi tentativi ravvicinati. Attendi un minuto oppure scarica il report.',
    emailFallbackTitle: 'Il report è sempre tuo',
    emailFallbackBody: 'Copia il riepilogo, scaricalo in JSON/PNG o stampalo in PDF: funziona anche offline.',
    copySummary: 'Copia riepilogo',
    copiedSummary: 'Riepilogo copiato negli appunti.',
    copyFailed: 'Copia non riuscita: seleziona il testo e copialo manualmente.',
    reviewTitle: 'Rivedi le risposte',
    reviewLead: 'Apri una domanda per vedere la soluzione e la spiegazione.',
    reviewUnanswered: 'Non risposta',
    reviewCorrect: 'Corretta',
    reviewIncorrect: 'Errata',
    reviewYourAnswer: 'La tua risposta: {answer}',
    reviewCorrectAnswer: 'Risposta corretta: {answer}',
    reviewTime: 'Tempo: {time}',
    newTest: 'Fai un nuovo test',
    home: 'Torna alla home',
    toastJson: 'Report JSON scaricato.',
    toastPng: 'Immagine del report scaricata.',
    toastError: 'Download non riuscito. Riprova o usa la stampa/PDF.',
  },
  download: {
    title: 'Scarica IQ Test',
    subtitle: 'Installa l’app sul dispositivo e porta con te i tuoi report.',
    installTitle: 'Installa l’app',
    installBody:
      'Funziona a schermo intero, parte dalla Home e continua a funzionare anche offline dopo la prima visita.',
    installCta: 'Installa ora',
    installed: 'App installata. Stai usando la modalità standalone.',
    iosTitle: 'iPhone e iPad (Safari)',
    iosSteps: [
      'Tocca il pulsante Condividi nella barra di Safari.',
      'Scorri e scegli “Aggiungi alla schermata Home”.',
      'Tocca “Aggiungi”: IQ Test comparirà tra le tue app.',
    ],
    androidTitle: 'Android (Chrome)',
    androidSteps: [
      'Apri il menu con i tre puntini in alto a destra.',
      'Tocca “Installa app” oppure “Aggiungi alla schermata Home”.',
      'Conferma: IQ Test sarà tra le app del telefono.',
    ],
    desktopTitle: 'Computer (Chrome o Edge)',
    desktopSteps: [
      'Cerca l’icona di installazione nella barra dell’indirizzo.',
      'In alternativa: menu del browser → “Installa IQ Test” o “App”.',
      'Conferma per aprire IQ Test in una finestra dedicata.',
    ],
    otherTitle: 'Altri browser',
    otherBody:
      'Safari su Mac: menu File → “Aggiungi al Dock”. Firefox non supporta l’installazione delle PWA: usa Chrome o Edge per installare l’app, oppure continua nel browser.',
    reportTitle: 'Report del test',
    reportBody:
      'Scarica il tuo report in JSON, come immagine PNG o in PDF. Se non hai ancora completato il test, prima rispondi alle 30 domande.',
    reportJson: 'Scarica JSON',
    reportPng: 'Scarica PNG',
    reportPrint: 'Stampa / PDF',
    noReport: 'Nessun risultato disponibile: completa il test per scaricare il report.',
    offlineReady: 'App pronta per l’uso offline.',
    close: 'Chiudi',
  },
  questionExplanations: {
    'matrix-01':
      'In ogni riga e in ogni colonna compaiono una volta cerchio, quadrato e triangolo, tutti con il solo contorno. Nella terza riga manca il quadrato.',
    'matrix-02':
      'Le forme sono costanti per colonna (cerchio, quadrato, triangolo), mentre il riempimento cambia per riga: contorno, pieno, righe. Manca il triangolo a righe.',
    'matrix-03':
      'Ogni riga sposta di una posizione verso sinistra la sequenza cerchio pieno – quadrato vuoto – triangolo a righe. La casella mancante è quindi il quadrato vuoto.',
    'matrix-04':
      'Il triangolo ruota di 90° in senso orario a ogni passo lungo righe e colonne. Dopo 270° si torna a 0° (orientamento iniziale), con contorno.',
    'matrix-05':
      'Le forme si spostano di una posizione a sinistra in ogni riga; i punti aumentano di uno a ogni passo da sinistra a destra e dall’alto verso il basso. Serve un quadrato con 4 punti.',
    'matrix-06':
      'La forma dipende dalla colonna (cerchio, quadrato, triangolo), il riempimento dalla riga (contorno, pieno, righe). I punti si sommano: nell’ultima colonna 2 + 3 = 5 e nell’ultima riga 2 + 3 = 5. Manca il triangolo a righe con 5 punti.',
    'matrix-07':
      'I triangoli ruotano di 90° per riga e per colonna (manca 0°), ogni riga e colonna contiene contorno, pieno e righe una volta sola, e i punti seguono un quadrato latino (1, 2, 3 per riga e colonna). La casella mancante è il triangolo pieno a 0° con 1 punto.',
    'matrix-08':
      'Le forme seguono uno schema latino (freccia, triangolo, bandierina): nella terza riga manca il triangolo. Il riempimento è per riga (la terza è a righe), i punti per colonna (la terza ha 3 punti) e la rotazione aumenta di 90° lungo righe e colonne (270° + 90° = 0°).',
    'numeric-01': 'Ogni numero è il doppio del precedente: 48 × 2 = 96.',
    'numeric-02': 'Sono i quadrati dei numeri naturali: 1², 2², 3², 4², 5². Il prossimo è 6² = 36.',
    'numeric-03': 'Ogni numero si ottiene dividendo il precedente per 3: 81 → 27 → 9 → 3 → 1.',
    'numeric-04': 'Le differenze crescono di 2: +3, +5, +7, +9. La prossima è +11: 26 + 11 = 37.',
    'numeric-05':
      'Ogni numero è la somma dei due precedenti: 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13. Il successivo è 8 + 13 = 21.',
    'numeric-06': 'Si moltiplica progressivamente per 2, 3, 4, 5 e poi 6: 120 × 6 = 720.',
    'numeric-07':
      'La regola alterna +3 e −2: 7 + 3 = 10, 10 − 2 = 8, 8 + 3 = 11, 11 − 2 = 9, 9 + 3 = 12. Dopo il 12 si sottrae 2: 10.',
    'numeric-08':
      'I termini seguono n² × (n + 1): 1²·2 = 2, 2²·3 = 12, 3²·4 = 36, 4²·5 = 80, 5²·6 = 150. Per n = 6: 36 × 7 = 252. In alternativa, le differenze 10, 24, 44, 70 crescono di 14, 20, 26, quindi la prossima differenza è 102 e 150 + 102 = 252.',
    'analogy-01':
      'La trasformazione cambia solo il riempimento da contorno a pieno, lasciando la forma uguale. Il quadrato vuoto diventa un quadrato pieno.',
    'analogy-02':
      'La relazione aggiunge 2 punti mantenendo forma e riempimento: da 1 a 3. Il triangolo a righe con 1 punto diventa un triangolo a righe con 3 punti.',
    'analogy-03':
      'La relazione fa due cose: trasforma il contorno in pieno e aggiunge 2 punti. Il cerchio vuoto diventa un cerchio pieno con 2 punti.',
    'analogy-04':
      'La freccia cambia da vuota a piena e ruota di 90° in senso orario. Il triangolo vuoto diventa quindi un triangolo pieno ruotato di 90°.',
    'analogy-05':
      'Il riempimento si inverte (pieno → contorno) e i punti aumentano di 2: 1 → 3. Applicato al rombo pieno con 2 punti dà un rombo con contorno e 4 punti.',
    'analogy-06':
      'La trasformazione cambia il pieno in righe, ruota di 90° e aggiunge 2 punti. La freccia piena con 1 punto diventa una freccia a righe, ruotata di 90°, con 3 punti.',
    'analogy-07':
      'La trasformazione cambia il pieno in contorno, ruota di 90° e aggiunge 2 punti. Il triangolo pieno con 1 punto diventa un triangolo con contorno, ruotato di 90°, con 3 punti.',
    'spatial-01':
      'La freccia ruota di 90° in senso orario a ogni passaggio: 0°, 90°, 180°, 270°. Dopo il 270° torna a 0°, con contorno.',
    'spatial-02':
      'La sequenza ripete il ciclo cerchio → quadrato → triangolo, con 1, 2, 3 punti. Dopo il quadrato con 2 punti arriva il triangolo pieno con 3 punti.',
    'spatial-03':
      'Il triangolo ruota di 45° in senso orario a ogni passo e alterna contorno e pieno. Dopo il triangolo con contorno a 180° serve quello pieno a 225°.',
    'spatial-04':
      'La freccia ruota di 45° in senso orario, il riempimento segue il ciclo contorno → pieno → righe e i punti aumentano di 1. Dopo il 180° pieno con 4 punti arriva la freccia a 225° a righe con 5 punti.',
    'spatial-05':
      'Le forme si alternano (freccia, triangolo), ruotano di 45° in senso orario a ogni passo e i punti seguono 1, 2, 1, 2… Dopo la freccia a 180° con 1 punto arriva il triangolo pieno a 225° con 2 punti.',
    'spatial-06':
      'La forma segue il ciclo bandierina → freccia → triangolo, il riempimento contorno → pieno → righe e la rotazione aumenta di 45°. Dopo la freccia piena a 180° arriva il triangolo a righe ruotato di 225°.',
    'spatial-07':
      'La sequenza intreccia due schemi. La freccia (1ª, 3ª e 5ª figura) ha sempre il contorno, ruota di 90° e guadagna un punto (1, 2, 3). Il triangolo (2ª, 4ª e 6ª figura) ruota di 45°, alterna pieno → righe → contorno e guadagna un punto (2, 3, 4). La sesta figura è quindi il triangolo con contorno, ruotato di 180°, con 4 punti.',
  },
};

export type Messages = typeof messages;
