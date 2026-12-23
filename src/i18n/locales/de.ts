/**
 * German (de) — modern, natural German in the friendly "du" form.
 */
import type { Messages } from './it';

export const messages: Messages = {
  meta: {
    title: 'IQ Test — Finde heraus, wie du denkst',
    description:
      'Originaler Denktest: 30 Fragen, 4 kognitive Bereiche, 25 Minuten. Keine Registrierung, herunterladbarer Bericht und IQ-Schätzung mit Konfidenzintervall.',
    testTitle: 'IQ Test — Laufender Test',
    resultsTitle: 'IQ Test — Dein Bericht',
  },
  brand: {
    name: 'IQ Test',
    tagline: 'Denken statt Schubladen.',
  },
  common: {
    download: 'Herunterladen',
    close: 'Schließen',
    cancel: 'Abbrechen',
    next: 'Weiter',
    previous: 'Zurück',
    backHome: 'Zur Startseite',
  },
  language: {
    label: 'Sprache',
  },
  home: {
    eyebrow: 'Denktest · 30 Fragen · 25 Minuten',
    titleTop: 'Wie scharf',
    titleAccent: 'ist dein Verstand?',
    titleBottom: 'Finde es wirklich heraus.',
    lead: 'Ein originaler Test zu Logik, Zahlen, Analogien und Raum. Keine Registrierung, keine magischen Versprechen: nur gut konstruierte Fragen und ein transparenter Bericht.',
    primaryCta: 'Test starten',
    secondaryCta: 'So funktioniert’s',
    trustNoSignup: 'Keine Registrierung',
    trustOriginal: '30 eigene Aufgaben',
    trustTransparent: 'Punktwert erklärt',
    previewEyebrow: 'Testvorschau',
    previewCaption: 'Matrizen, Zahlenreihen, Analogien und Drehungen: vier Wege, dein Denken auf die Probe zu stellen.',
    resumeTitle: 'Du hast einen laufenden Test',
    resumeBody: 'Mach dort weiter, wo du aufgehört hast: Die Zeit läuft weiter.',
    resumeCta: 'Test fortsetzen',
    lastResultTitle: 'Dein letztes Ergebnis ist bereit',
    lastResultBody: 'Du kannst den Bericht ansehen, herunterladen oder einen neuen Test starten.',
    lastResultCta: 'Bericht öffnen',
    stats: [
      { value: '30', label: 'eigene Fragen' },
      { value: '4', label: 'Denkbereiche' },
      { value: '25', label: 'Minuten Zeit' },
      { value: '9', label: 'Sprachen, auch RTL' },
    ],
    areasEyebrow: 'Was du löst',
    areasTitle: 'Vier Bereiche, ein Ziel: Denken.',
    areasLead:
      'Kein Allgemeinwissensquiz und keine Fangfragen. Jede Aufgabe verlangt, eine Regel zu erkennen und anzuwenden.',
    categories: {
      matrix: {
        name: 'Logische Matrizen',
        description:
          'Vervollständige 3×3-Raster, indem du erkennst, wie sich Form, Füllung, Drehung und Punkte verändern.',
      },
      numerical: {
        name: 'Numerisches Denken',
        description:
          'Finde die Zahl, die die Reihe fortsetzt – mit Differenzen, Produkten, Quadratzahlen und wechselnden Mustern.',
      },
      analogy: {
        name: 'Abstrakte Analogien',
        description:
          'Erkenne die Umwandlung zwischen zwei Figuren und wende sie auf ein neues Paar an. Kein Wortschatz nötig.',
      },
      spatial: {
        name: 'Räumliche Beziehungen',
        description:
          'Folge Drehungen, Zyklen und verschränkten Reihen, um zu erkennen, welche Figur als Nächstes kommt.',
      },
    },
    methodEyebrow: 'Transparenz',
    methodTitle: 'Ein Punktwert, kein Etikett.',
    methodLead:
      'Die IQ-Schätzung entsteht aus deinen Antworten mit einem offenen statistischen Modell, nicht aus einer geheimen Tabelle.',
    methodPoints: [
      {
        title: 'Offengelegtes Modell',
        body: 'Ein logistisches Modell mit drei Parametern (EAP-3PL-v1): Die Aufgabenschwierigkeit stammt aus einer Rubrik, die Ratewahrscheinlichkeit liegt bei 1/6.',
      },
      {
        title: 'Sichtbare Unsicherheit',
        body: 'Neben der Schätzung zeigen wir immer das 95-%-Konfidenzintervall: Werte, die nah beieinanderliegen, sind keine echten Unterschiede.',
      },
      {
        title: 'Klare Grenzen',
        body: 'Kein klinischer Test und kein standardisiertes Verfahren: WAIS und Stanford-Binet erfordern eine professionelle Durchführung und Normierung.',
      },
    ],
    methodMore: 'Die ganze Methode lesen',
    methodModalTitle: 'So berechnen wir die Schätzung',
    methodModalLead: 'Der Punktwert ist reproduzierbar: gleiche Antworten, gleiches Ergebnis.',
    methodModalSteps: [
      'Rohwert: Gezählt wird, wie viele der 30 Fragen richtig beantwortet sind. Unbeantwortete Fragen zählen 0.',
      'Modell: Jede Aufgabe hat eine Schwierigkeit b = −1,6 + 0,55 × Rubrikwert (0–6); die Wahrscheinlichkeit einer richtigen Antwort folgt einem logistischen 3PL-Modell mit a = 1,35 und Ratewahrscheinlichkeit c = 1/6.',
      'Schätzung: Aus dem Prior N(0,1) und den Antworten wird die Posterior-Verteilung von θ berechnet; IQ = 100 + 15θ. Angegeben werden Posterior-Mittelwert, 95-%-Intervall und Perzentil.',
      'Zuverlässigkeit: Mindestens 6 Antworten sind nötig. Die Zeit verändert die Schätzung nicht; die Grenze von 25 Minuten lässt unbeantwortete Fragen als nicht korrekt gelten.',
    ],
    methodModalNote:
      'Die Schätzung ist ein Richtwert und ersetzt keine klinische Abklärung. Die Parameter stammen aus dem Entwurf und sind nicht an einer Population normiert: Der Test ist zum Üben und Vergleichen gedacht, nicht zum Diagnostizieren.',
    methodModalClose: 'Verstanden',
    howEyebrow: 'So funktioniert’s',
    howTitle: 'Vom ersten Klick zum Bericht in drei Schritten.',
    steps: [
      {
        title: 'Ohne Konto starten',
        body: 'Wähle die Sprache, tippe auf „Test starten“ und leg los. Keine E-Mail, kein Profil.',
      },
      {
        title: 'In Ruhe antworten',
        body: 'Du hast 25 Minuten und kannst zwischen den Fragen wechseln. Timer und Fortschritt bleiben auf deinem Gerät gespeichert.',
      },
      {
        title: 'Lesen, herunterladen, teilen',
        body: 'Du bekommst Schätzung, Intervall, Genauigkeit pro Bereich und Erklärungen. Exportiere als JSON, PNG oder PDF – oder lass dir den Bericht per E-Mail schicken, wenn der Dienst aktiv ist.',
      },
    ],
    faqEyebrow: 'Häufige Fragen',
    faqTitle: 'Bevor du startest.',
    faq: [
      {
        q: 'Ist das Ergebnis ein echter klinischer IQ?',
        a: 'Nein. Es ist eine Richtwert-Schätzung des Denkens, das dieser originale Test misst, mit einem Konfidenzintervall. Für eine Diagnose oder einen klinischen IQ braucht es standardisierte Verfahren wie WAIS oder Stanford-Binet, angewendet von Fachleuten.',
      },
      {
        q: 'Brauche ich ein Konto oder muss ich meine E-Mail-Adresse angeben?',
        a: 'Nein. Der Test startet sofort und die Daten bleiben im Browser. Die E-Mail-Adresse ist freiwillig und dient nur dazu, dir den Bericht zu schicken, wenn der Versanddienst eingerichtet ist.',
      },
      {
        q: 'Kann ich die App auf dem Handy oder Computer installieren?',
        a: 'Ja. Sie ist eine PWA: Über „Herunterladen“ kannst du sie auf Chrome/Edge (Desktop und Android) installieren und auf iPhone/iPad den Anweisungen folgend zum Home-Bildschirm hinzufügen. Nach dem ersten Besuch funktioniert sie auch offline.',
      },
      {
        q: 'Beeinflusst der Timer den Punktwert?',
        a: 'Die Zeit verändert die IQ-Schätzung nicht direkt. Die Grenze von 25 Minuten soll verhindern, dass du extern nachschlägst; ist sie abgelaufen, zählen unbeantwortete Fragen als falsch. Die durchschnittliche Zeit wird nur zur Information angezeigt.',
      },
      {
        q: 'Warum gibt es keine Wortschatzfragen?',
        a: 'Um sprachliche und kulturelle Unterschiede zu verringern. Die Analogien sind visuell und abstrakt: Die Schwierigkeit liegt im Denken, nicht im Wortwissen.',
      },
      {
        q: 'Werden meine Daten irgendwohin gesendet?',
        a: 'Nein, außer du entscheidest dich, den Bericht per E-Mail zu senden. Antworten und Ergebnisse werden nur im localStorage des Browsers gespeichert; ein eventueller Versand enthält nur die Zusammenfassung des Berichts und die Adresse, die du eingibst.',
      },
    ],
    finalTitle: 'Bereit herauszufinden, wie du denkst?',
    finalBody: 'Keine Registrierung. Nur du, 30 Fragen und 25 Minuten.',
    finalCta: 'Jetzt starten',
  },
  footer: {
    disclaimer:
      'IQ Test ist ein Übungs- und Selbsterkundungstool. Es ist kein klinischer Test und ersetzt keine professionelle Einschätzung.',
    privacy: 'Deine Daten bleiben auf deinem Gerät. Kein Tracking, kein Konto.',
    method: 'Methode und Punktwert',
  },
  test: {
    questionOf: 'Frage {current} von {total}',
    timeLeft: 'Verbleibende Zeit',
    timeOnQuestion: 'Für diese Frage: {time}',
    keyboardHint: 'Tipp: Drücke 1–6, um eine Antwort auszuwählen.',
    prompts: {
      matrix: 'Welche Figur vervollständigt die Matrix?',
      numerical: 'Welche Zahl setzt die Reihe fort?',
      analogy: 'A verhält sich zu B wie C zu ?',
      spatial: 'Welche Figur setzt die Sequenz fort?',
    },
    diagramAlts: {
      matrix: '3×3-Matrix mit fehlendem Feld unten rechts',
      analogy: 'Visuelle Analogie: A wird zu B, C wird zu ?',
      sequence: 'Figurenreihe, die vervollständigt werden muss',
    },
    figureParts: {
      shape: 'Form: {value}',
      fill: 'Füllung: {value}',
      rotation: 'Drehung: {degrees}°',
      pips: 'Punkte: {count}',
    },
    shapes: {
      circle: 'Kreis',
      square: 'Quadrat',
      triangle: 'Dreieck',
      diamond: 'Raute',
      hexagon: 'Sechseck',
      arrow: 'Pfeil',
      flag: 'Fähnchen',
    },
    fills: {
      outline: 'Umriss',
      solid: 'gefüllt',
      stripe: 'gestreift',
    },
    optionLabel: 'Option {letter}',
    previous: 'Zurück',
    next: 'Weiter',
    finish: 'Ergebnis ansehen',
    submitNow: 'Test abgeben',
    confirmTitle: 'Test abgeben?',
    confirmAllAnswered: 'Du hast alle Fragen beantwortet. Möchtest du dein Ergebnis sofort sehen?',
    confirmUnanswered:
      'Unbeantwortete Fragen: {count}. Sie werden als falsch gewertet. Trotzdem abgeben?',
    confirmSubmit: 'Abgeben und Ergebnis ansehen',
    confirmCancel: 'Test fortsetzen',
    timeUpTitle: 'Zeit abgelaufen',
    timeUpBody:
      'Die Zeit ist um. Wir erstellen deinen Bericht mit den gespeicherten Antworten.',
  },
  results: {
    eyebrow: 'Denkbericht',
    title: 'Hier ist dein Ergebnis.',
    timedOutNotice: 'Zeit abgelaufen: Unbeantwortete Fragen wurden als falsch gewertet.',
    scoreLabel: 'IQ-Schätzung',
    scoreNotAvailable: 'Nicht schätzbar',
    ciLabel: '95-%-Konfidenzintervall',
    percentileLabel: 'Geschätztes Perzentil',
    percentileValue: '{value}.',
    lowDataNotice:
      'Du hast {answered} von {total} Fragen beantwortet. Für eine IQ-Schätzung sind mindestens 6 Antworten nötig: Hier findest du trotzdem Rohwert und Genauigkeit.',
    scaleNote: 'Skala: Mittelwert 100 · Standardabweichung 15',
    disclaimerTitle: 'Lies das, bevor du es interpretierst',
    disclaimerBody:
      'Dies ist eine Richtwert-Schätzung des Denkens, das 30 eigene Aufgaben messen – kein klinischer IQ. Das 95-%-Intervall zeigt die Unsicherheit des Modells; Alter, Bildung, Schlaf und Vertrautheit mit Tests beeinflussen die Leistung. Für eine psychometrische Einschätzung wende dich an eine Fachperson (WAIS, Stanford-Binet).',
    methodButton: 'So funktioniert die Berechnung',
    metrics: {
      raw: 'Richtige Antworten',
      rawValue: '{correct} / {total}',
      accuracy: 'Genauigkeit',
      accuracyValue: '{percent}%',
      answered: 'Beantwortete Fragen',
      answeredValue: '{answered} / {total}',
      meanTime: 'Durchschnittliche Zeit pro Antwort',
      totalTime: 'Gesamtzeit bei den Fragen',
    },
    categoriesTitle: 'Genauigkeit nach Bereich',
    categoriesLead: 'Nur wenige Fragen pro Bereich: Unterschiede sind Hinweise, keine Diagnose.',
    categoryValue: '{correct}/{total} richtig',
    categoryPercent: '{percent}%',
    downloadsTitle: 'Nimm deinen Bericht mit',
    downloadsLead:
      'Lade die Daten, ein Bild zum Teilen oder eine druckbare PDF-Version herunter. Du kannst die App auch installieren, um sie offline zu nutzen.',
    downloadJson: 'JSON-Bericht',
    downloadPng: 'PNG-Bild',
    printPdf: 'Drucken / PDF',
    installApp: 'App installieren',
    emailTitle: 'Möchtest du den Bericht in deinem Postfach?',
    emailLead:
      'Freiwillige Angabe. Wenn der E-Mail-Dienst eingerichtet ist, senden wir nur die Zusammenfassung des Punktwerts. Kein Newsletter, kein Konto.',
    emailLabel: 'E-Mail-Adresse (freiwillig)',
    emailPlaceholder: 'name@beispiel.de',
    emailButton: 'Bericht senden',
    emailSending: 'Wird gesendet…',
    emailSuccess: 'Bericht gesendet! Sieh in deinem Postfach nach (auch im Spam).',
    emailInvalid: 'Gib eine gültige E-Mail-Adresse ein.',
    emailUnavailable:
      'E-Mail-Versand ist in dieser Version nicht eingerichtet. Kein Problem: Nutze den Download oder kopiere die Zusammenfassung unten.',
    emailChecking: 'E-Mail-Dienst wird geprüft…',
    emailFailed:
      'Der E-Mail-Versand hat nicht geklappt. Du kannst den Bericht trotzdem herunterladen oder kopieren.',
    emailRateLimited: 'Zu viele Versuche in kurzer Folge. Warte eine Minute oder lade den Bericht herunter.',
    emailFallbackTitle: 'Der Bericht gehört dir',
    emailFallbackBody:
      'Kopiere die Zusammenfassung, lade sie als JSON/PNG herunter oder drucke sie als PDF: Das funktioniert auch offline.',
    copySummary: 'Zusammenfassung kopieren',
    copiedSummary: 'Zusammenfassung in die Zwischenablage kopiert.',
    copyFailed: 'Kopieren fehlgeschlagen: Markiere den Text und kopiere ihn von Hand.',
    reviewTitle: 'Antworten durchsehen',
    reviewLead: 'Öffne eine Frage, um Lösung und Erklärung zu sehen.',
    reviewUnanswered: 'Nicht beantwortet',
    reviewCorrect: 'Richtig',
    reviewIncorrect: 'Falsch',
    reviewYourAnswer: 'Deine Antwort: {answer}',
    reviewCorrectAnswer: 'Richtige Antwort: {answer}',
    reviewTime: 'Zeit: {time}',
    newTest: 'Neuen Test starten',
    home: 'Zur Startseite',
    toastJson: 'JSON-Bericht heruntergeladen.',
    toastPng: 'Berichtsbild heruntergeladen.',
    toastError: 'Download fehlgeschlagen. Versuch es erneut oder nutze Drucken/PDF.',
  },
  download: {
    title: 'IQ Test herunterladen',
    subtitle: 'Installiere die App auf deinem Gerät und nimm deine Berichte überall mit.',
    installTitle: 'App installieren',
    installBody:
      'Läuft im Vollbildmodus, startet vom Home-Bildschirm aus und funktioniert nach dem ersten Besuch auch offline.',
    installCta: 'Jetzt installieren',
    installed: 'App installiert. Du nutzt den Standalone-Modus.',
    iosTitle: 'iPhone und iPad (Safari)',
    iosSteps: [
      'Tippe in der Safari-Leiste auf „Teilen“.',
      'Scrolle und wähle „Zum Home-Bildschirm hinzufügen“.',
      'Tippe auf „Hinzufügen“: IQ Test erscheint bei deinen Apps.',
    ],
    androidTitle: 'Android (Chrome)',
    androidSteps: [
      'Öffne das Menü mit den drei Punkten oben rechts.',
      'Tippe auf „App installieren“ oder „Zum Home-Bildschirm hinzufügen“.',
      'Bestätige: IQ Test wird zu deinen Apps hinzugefügt.',
    ],
    desktopTitle: 'Computer (Chrome oder Edge)',
    desktopSteps: [
      'Suche das Installationssymbol in der Adressleiste.',
      'Alternativ: Browser-Menü → „IQ Test installieren“ oder „App“.',
      'Bestätige, um IQ Test in einem eigenen Fenster zu öffnen.',
    ],
    otherTitle: 'Andere Browser',
    otherBody:
      'Safari auf dem Mac: Menü „Ablage“ → „Zum Dock hinzufügen“. Firefox unterstützt die Installation von PWAs nicht: Nutze Chrome oder Edge, um die App zu installieren, oder mach im Browser weiter.',
    reportTitle: 'Bericht zum Test',
    reportBody:
      'Lade deinen Bericht als JSON, als PNG-Bild oder als PDF herunter. Wenn du den Test noch nicht abgeschlossen hast, beantworte zuerst die 30 Fragen.',
    reportJson: 'JSON herunterladen',
    reportPng: 'PNG herunterladen',
    reportPrint: 'Drucken / PDF',
    noReport: 'Kein Ergebnis verfügbar: Schließe zuerst den Test ab, um den Bericht herunterzuladen.',
    offlineReady: 'App ist für die Offline-Nutzung bereit.',
    close: 'Schließen',
  },
  questionExplanations: {
    'matrix-01':
      'In jeder Zeile und jeder Spalte kommen Kreis, Quadrat und Dreieck je einmal vor, alle nur mit Umriss. In der dritten Zeile fehlt das Quadrat.',
    'matrix-02':
      'Die Formen sind pro Spalte konstant (Kreis, Quadrat, Dreieck), die Füllung wechselt pro Zeile: Umriss, gefüllt, gestreift. Es fehlt das gestreifte Dreieck.',
    'matrix-03':
      'Die Folge gefüllter Kreis – Quadrat mit Umriss – gestreiftes Dreieck rückt in jeder Zeile um eine Position nach links. Das fehlende Feld ist daher das Quadrat mit Umriss.',
    'matrix-04':
      'Das Dreieck dreht sich mit jedem Schritt entlang der Zeilen und Spalten um 90° im Uhrzeigersinn. Nach 270° folgt wieder 0° (die Ausgangslage), mit Umriss.',
    'matrix-05':
      'Die Formen rücken in jeder Zeile um eine Position nach links; die Punkte nehmen von links nach rechts und von oben nach unten um je eins zu. Gesucht ist ein Quadrat mit 4 Punkten.',
    'matrix-06':
      'Die Form hängt von der Spalte ab (Kreis, Quadrat, Dreieck), die Füllung von der Zeile (Umriss, gefüllt, gestreift). Die Punkte addieren sich: in der letzten Spalte 2 + 3 = 5, in der letzten Zeile 2 + 3 = 5. Es fehlt das gestreifte Dreieck mit 5 Punkten.',
    'matrix-07':
      'Die Dreiecke drehen sich pro Zeile und pro Spalte um 90° (der fehlende Wert ist 0°), jede Zeile und jede Spalte enthält Umriss, gefüllt und gestreift genau einmal, und die Punkte folgen einem lateinischen Quadrat (1, 2, 3 pro Zeile und Spalte). Das fehlende Feld ist das gefüllte Dreieck bei 0° mit 1 Punkt.',
    'matrix-08':
      'Die Formen folgen einem lateinischen Quadrat (Pfeil, Dreieck, Fähnchen): In der dritten Zeile fehlt das Dreieck. Die Füllung richtet sich nach der Zeile (die dritte ist gestreift), die Punkte nach der Spalte (die dritte hat 3 Punkte) und die Drehung nimmt entlang Zeilen und Spalten um 90° zu (270° + 90° = 0°).',
    'numeric-01': 'Jede Zahl ist das Doppelte der vorherigen: 48 × 2 = 96.',
    'numeric-02':
      'Es sind die Quadratzahlen der natürlichen Zahlen: 1², 2², 3², 4², 5². Die nächste ist 6² = 36.',
    'numeric-03': 'Jede Zahl entsteht, indem man die vorherige durch 3 teilt: 81 → 27 → 9 → 3 → 1.',
    'numeric-04': 'Die Differenzen wachsen um 2: +3, +5, +7, +9. Die nächste ist +11: 26 + 11 = 37.',
    'numeric-05':
      'Jede Zahl ist die Summe der beiden vorherigen: 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13. Die nächste ist 8 + 13 = 21.',
    'numeric-06': 'Man multipliziert der Reihe nach mit 2, 3, 4, 5 und dann 6: 120 × 6 = 720.',
    'numeric-07':
      'Die Regel wechselt zwischen +3 und −2: 7 + 3 = 10, 10 − 2 = 8, 8 + 3 = 11, 11 − 2 = 9, 9 + 3 = 12. Nach der 12 folgt 12 − 2 = 10.',
    'numeric-08':
      'Die Terme folgen n² × (n + 1): 1²·2 = 2, 2²·3 = 12, 3²·4 = 36, 4²·5 = 80, 5²·6 = 150. Für n = 6: 36 × 7 = 252. Alternativ betrachtet: Die Differenzen 10, 24, 44, 70 wachsen um 14, 20, 26 (jeweils +6), also ist die nächste Differenz 70 + 32 = 102 und 150 + 102 = 252.',
    'analogy-01':
      'Die Umwandlung ändert nur die Füllung von Umriss zu gefüllt und lässt die Form gleich. Das Quadrat mit Umriss wird zum gefüllten Quadrat.',
    'analogy-02':
      'Die Beziehung fügt 2 Punkte hinzu, während Form und Füllung gleich bleiben: aus 1 wird 3. Das gestreifte Dreieck mit 1 Punkt wird zum gestreiften Dreieck mit 3 Punkten.',
    'analogy-03':
      'Die Beziehung ändert zweierlei: aus Umriss wird gefüllt, und es kommen 2 Punkte hinzu. Der Kreis mit Umriss wird zum gefüllten Kreis mit 2 Punkten.',
    'analogy-04':
      'Der Pfeil wechselt von Umriss zu gefüllt und dreht sich um 90° im Uhrzeigersinn. Das Dreieck mit Umriss wird daher zum gefüllten Dreieck, um 90° gedreht.',
    'analogy-05':
      'Die Füllung kehrt sich um (gefüllt → Umriss) und die Punkte nehmen um 2 zu: 1 → 3. Auf die gefüllte Raute mit 2 Punkten angewendet, ergibt das eine Raute mit Umriss und 4 Punkten.',
    'analogy-06':
      'Die Umwandlung ändert gefüllt zu gestreift, dreht um 90° und fügt 2 Punkte hinzu. Der gefüllte Pfeil mit 1 Punkt wird zum gestreiften Pfeil, um 90° gedreht, mit 3 Punkten.',
    'analogy-07':
      'Die Umwandlung ändert gefüllt zu Umriss, dreht um 90° und fügt 2 Punkte hinzu. Das gefüllte Dreieck mit 1 Punkt wird zum Dreieck mit Umriss, um 90° gedreht, mit 3 Punkten.',
    'spatial-01':
      'Der Pfeil dreht sich bei jedem Schritt um 90° im Uhrzeigersinn: 0°, 90°, 180°, 270°. Nach 270° geht es zurück auf 0°, mit Umriss.',
    'spatial-02':
      'Die Sequenz wiederholt den Zyklus Kreis → Quadrat → Dreieck mit 1, 2, 3 Punkten. Nach dem Quadrat mit 2 Punkten kommt das gefüllte Dreieck mit 3 Punkten.',
    'spatial-03':
      'Das Dreieck dreht sich bei jedem Schritt um 45° im Uhrzeigersinn und wechselt zwischen Umriss und gefüllt. Nach dem Dreieck mit Umriss bei 180° folgt das gefüllte bei 225°.',
    'spatial-04':
      'Der Pfeil dreht sich um 45° im Uhrzeigersinn, die Füllung folgt dem Zyklus Umriss → gefüllt → gestreift und die Punkte nehmen um 1 zu. Nach dem gefüllten Pfeil bei 180° mit 4 Punkten kommt der gestreifte Pfeil bei 225° mit 5 Punkten.',
    'spatial-05':
      'Die Formen wechseln sich ab (Pfeil, Dreieck), drehen sich bei jedem Schritt um 45° im Uhrzeigersinn und die Punkte folgen 1, 2, 1, 2… Nach dem Pfeil bei 180° mit 1 Punkt kommt das gefüllte Dreieck bei 225° mit 2 Punkten.',
    'spatial-06':
      'Die Form folgt dem Zyklus Fähnchen → Pfeil → Dreieck, die Füllung Umriss → gefüllt → gestreift und die Drehung nimmt um 45° zu. Nach dem gefüllten Pfeil bei 180° kommt das gestreifte Dreieck, gedreht auf 225°.',
    'spatial-07':
      'Die Sequenz verschränkt zwei Muster. Bei den Pfeilen (1., 3. und 5. Position) dreht sich der Pfeil mit Umriss um 90° und gewinnt einen Punkt hinzu (1, 2, 3). Bei den Dreiecken (2., 4. und 6. Position) dreht sich das Dreieck um 45°, wechselt gefüllt → gestreift → Umriss und gewinnt einen Punkt hinzu (2, 3, 4). Die sechste Figur ist daher das Dreieck mit Umriss, um 180° gedreht, mit 4 Punkten.',
  },
};
