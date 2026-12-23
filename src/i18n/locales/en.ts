import type { Messages } from './it';

export const messages: Messages = {
  meta: {
    title: 'IQ Test — Discover how your mind reasons',
    description:
      'Original reasoning test: 30 questions, 4 cognitive areas, 25 minutes. No sign-up, downloadable report and an IQ estimate with a confidence interval.',
    testTitle: 'IQ Test — Test in progress',
    resultsTitle: 'IQ Test — Your report',
  },
  brand: {
    name: 'IQ Test',
    tagline: 'Reasoning, not labels.',
  },
  common: {
    download: 'Download',
    close: 'Close',
    cancel: 'Cancel',
    next: 'Next',
    previous: 'Previous',
    backHome: 'Back to home',
  },
  language: {
    label: 'Language',
  },
  home: {
    eyebrow: 'Reasoning test · 30 questions · 25 minutes',
    titleTop: 'How sharp is',
    titleAccent: 'your reasoning?',
    titleBottom: 'Find out for real.',
    lead: 'An original test of logic, numbers, analogies and space. No sign-up, no magic promises: just well-crafted questions and a transparent report.',
    primaryCta: 'Start the test',
    secondaryCta: 'How it works',
    trustNoSignup: 'No sign-up',
    trustOriginal: '30 original items',
    trustTransparent: 'Score explained',
    previewEyebrow: 'Test preview',
    previewCaption: 'Matrices, series, analogies and rotations: four ways to put your reasoning to the test.',
    resumeTitle: 'You have a test in progress',
    resumeBody: 'Pick up where you left off: the timer doesn’t stop.',
    resumeCta: 'Resume the test',
    lastResultTitle: 'Your latest result is ready',
    lastResultBody: 'You can review the report, download it or start a new test.',
    lastResultCta: 'Open the report',
    stats: [
      { value: '30', label: 'original questions' },
      { value: '4', label: 'reasoning areas' },
      { value: '25', label: 'minutes on the clock' },
      { value: '9', label: 'languages, including RTL' },
    ],
    areasEyebrow: 'What you have to solve',
    areasTitle: 'Four families, one goal: reasoning.',
    areasLead:
      'No general-knowledge quiz and no trick questions. Every item asks you to discover a rule and apply it.',
    categories: {
      matrix: {
        name: 'Logical matrices',
        description: 'Complete 3×3 grids by working out how shape, fill, rotation and pips change.',
      },
      numerical: {
        name: 'Numerical reasoning',
        description: 'Find the number that continues series built on differences, products, squares and alternating patterns.',
      },
      analogy: {
        name: 'Abstract analogies',
        description: 'Work out the transformation between two figures and apply it to a new pair. No vocabulary required.',
      },
      spatial: {
        name: 'Spatial relations',
        description: 'Follow rotations, cycles and interleaved sequences to work out which figure comes next.',
      },
    },
    methodEyebrow: 'Transparency',
    methodTitle: 'A score, not a label.',
    methodLead: 'The IQ estimate comes from your answers through an explicit statistical model, not from a hidden table.',
    methodPoints: [
      {
        title: 'Declared model',
        body: 'A 3-parameter logistic model (EAP-3PL-v1) with item difficulty derived from a design rubric and a guessing probability of 1/6.',
      },
      {
        title: 'Visible uncertainty',
        body: 'Alongside the estimate we always show the 95% confidence interval: nearby scores are not real differences.',
      },
      {
        title: 'Clear limits',
        body: 'It is not a clinical test or a standardised instrument: WAIS and Stanford-Binet require professional administration and norms.',
      },
    ],
    methodMore: 'Read the full method',
    methodModalTitle: 'How we calculate the estimate',
    methodModalLead: 'The score is reproducible: same answers, same result.',
    methodModalSteps: [
      'Raw score: the correct answers out of 30 count. Unanswered questions are worth 0.',
      'Model: each item has difficulty b = −1.6 + 0.55 × rubric score (0–6); the probability of a correct answer follows a 3PL logistic curve with a = 1.35 and random guessing c = 1/6.',
      'Estimate: from the prior N(0,1) and the answers we compute the posterior distribution of θ; IQ = 100 + 15θ. We report the posterior mean, the 95% interval and the percentile.',
      'Reliability: 6+ answers are required. Time does not change the estimate; the 25-minute limit makes unanswered questions count as incorrect.',
    ],
    methodModalNote:
      'The estimate is indicative and does not replace a clinical assessment. The parameters are design parameters and not normed on a population: the test is meant for practice and comparison, not for diagnosis.',
    methodModalClose: 'Got it',
    howEyebrow: 'How it works',
    howTitle: 'From first click to report in three steps.',
    steps: [
      {
        title: 'Start without an account',
        body: 'Choose your language, press “Start the test” and go. No email, no profile.',
      },
      {
        title: 'Answer at your own pace',
        body: 'You have 25 minutes and can move between questions. The timer and your progress are saved on your device.',
      },
      {
        title: 'Read, download, share',
        body: 'You get an estimate, an interval, accuracy by area and explanations. Export as JSON, PNG or PDF, or send the report by email if the service is enabled.',
      },
    ],
    faqEyebrow: 'Frequently asked questions',
    faqTitle: 'Before you start.',
    faq: [
      {
        q: 'Is the result a real clinical IQ?',
        a: 'No. It is an indicative estimate of the reasoning measured by this original test, with a confidence interval. A diagnosis or a clinical IQ requires standardised instruments such as WAIS or Stanford-Binet, administered by a professional.',
      },
      {
        q: 'Do I need an account or to leave my email?',
        a: 'No. The test starts right away and your data stays in the browser. Email is optional and only used to receive the report if the sending service is configured.',
      },
      {
        q: 'Can I install it on my phone or computer?',
        a: 'Yes. It is a PWA: from the “Download” button you can install it on Chrome/Edge (desktop and Android) and add it to the Home Screen on iPhone/iPad by following the guided instructions. After the first visit it works offline too.',
      },
      {
        q: 'Does the timer affect the score?',
        a: 'Time does not directly change the IQ estimate. The 25-minute limit exists to prevent outside consultation; when it runs out, unanswered questions count as incorrect. Average time is shown for information only.',
      },
      {
        q: 'Why are there no vocabulary questions?',
        a: 'To reduce language and cultural differences. The analogies are visual and abstract: the challenge is in the reasoning, not in knowing words.',
      },
      {
        q: 'Is my data sent anywhere?',
        a: 'No, unless you choose to send the report by email. Answers and results are stored only in the browser’s localStorage; any email sent contains only the report summary and the address you enter.',
      },
    ],
    finalTitle: 'Ready to find out how you reason?',
    finalBody: 'No sign-up. Just you, 30 questions and 25 minutes.',
    finalCta: 'Start now',
  },
  footer: {
    disclaimer:
      'IQ Test is a practice and self-exploration tool. It is not a clinical test and does not replace a professional assessment.',
    privacy: 'Your data stays on your device. No tracking, no account.',
    method: 'Method and scoring',
  },
  test: {
    questionOf: 'Question {current} of {total}',
    timeLeft: 'Time left',
    timeOnQuestion: 'On this question: {time}',
    keyboardHint: 'Tip: press 1–6 to choose an answer.',
    prompts: {
      matrix: 'Which figure completes the matrix?',
      numerical: 'Which number continues the series?',
      analogy: 'A is to B as C is to ?',
      spatial: 'Which figure continues the sequence?',
    },
    diagramAlts: {
      matrix: '3×3 matrix with the bottom-right cell missing',
      analogy: 'Visual analogy: A turns into B, C turns into ?',
      sequence: 'Sequence of figures to complete',
    },
    figureParts: {
      shape: 'Shape: {value}',
      fill: 'Fill: {value}',
      rotation: 'Rotation: {degrees}°',
      pips: 'Pips: {count}',
    },
    shapes: {
      circle: 'circle',
      square: 'square',
      triangle: 'triangle',
      diamond: 'diamond',
      hexagon: 'hexagon',
      arrow: 'arrow',
      flag: 'flag',
    },
    fills: {
      outline: 'outline',
      solid: 'solid',
      stripe: 'stripes',
    },
    optionLabel: 'Option {letter}',
    previous: 'Previous',
    next: 'Next',
    finish: 'See the result',
    submitNow: 'Submit the test',
    confirmTitle: 'Submit the test?',
    confirmAllAnswered: 'You have answered all the questions. Want to see your report right away?',
    confirmUnanswered:
      'Unanswered questions: {count}. Empty questions will be counted as incorrect. Submit anyway?',
    confirmSubmit: 'Submit and see the result',
    confirmCancel: 'Continue the test',
    timeUpTitle: 'Time’s up',
    timeUpBody: 'Your time is up. We are preparing your report with the answers recorded.',
  },
  results: {
    eyebrow: 'Reasoning report',
    title: 'Here is your result.',
    timedOutNotice: 'Time’s up: unanswered questions were counted as incorrect.',
    scoreLabel: 'IQ estimate',
    scoreNotAvailable: 'Not estimable',
    ciLabel: '95% confidence interval',
    percentileLabel: 'Estimated percentile',
    percentileValue: '{value}',
    lowDataNotice:
      'You answered {answered} of {total} questions. At least 6 answers are needed to calculate an IQ estimate: here you will still find your raw score and accuracy.',
    scaleNote: 'Mean 100 · standard deviation 15',
    disclaimerTitle: 'Read this before interpreting it',
    disclaimerBody:
      'This is an indicative estimate of the reasoning measured by 30 original items, not a clinical IQ. The 95% interval shows the model’s uncertainty; age, education, sleep and familiarity with tests affect performance. For a psychometric assessment, consult a professional (WAIS, Stanford-Binet).',
    methodButton: 'How the calculation works',
    metrics: {
      raw: 'Correct answers',
      rawValue: '{correct} / {total}',
      accuracy: 'Accuracy',
      accuracyValue: '{percent}%',
      answered: 'Questions answered',
      answeredValue: '{answered} / {total}',
      meanTime: 'Average time per answer',
      totalTime: 'Total time on questions',
    },
    categoriesTitle: 'Accuracy by area',
    categoriesLead: 'Only a few questions per area: read differences as hints, not diagnoses.',
    categoryValue: '{correct}/{total} correct',
    categoryPercent: '{percent}%',
    downloadsTitle: 'Take your report with you',
    downloadsLead:
      'Download the data, a shareable image or a printable PDF version. You can also install the app to use it offline.',
    downloadJson: 'JSON report',
    downloadPng: 'PNG image',
    printPdf: 'Print / PDF',
    installApp: 'Install the app',
    emailTitle: 'Want the report in your inbox?',
    emailLead:
      'Optional field. If the email service is configured, we only send the score summary. No newsletter, no account.',
    emailLabel: 'Email address (optional)',
    emailPlaceholder: 'name@example.com',
    emailButton: 'Send the report',
    emailSending: 'Sending…',
    emailSuccess: 'Report sent! Check your inbox (and spam folder).',
    emailInvalid: 'Enter a valid email address.',
    emailUnavailable:
      'Email sending is not configured in this version. No problem: use the download or copy the summary below.',
    emailChecking: 'Checking the email service…',
    emailFailed: 'We couldn’t send the email. You can still download or copy the report.',
    emailRateLimited: 'Too many attempts in a row. Wait a minute or download the report.',
    emailFallbackTitle: 'The report is always yours',
    emailFallbackBody: 'Copy the summary, download it as JSON/PNG or print it as PDF: it works offline too.',
    copySummary: 'Copy summary',
    copiedSummary: 'Summary copied to clipboard.',
    copyFailed: 'Copy failed: select the text and copy it manually.',
    reviewTitle: 'Review your answers',
    reviewLead: 'Open a question to see the solution and explanation.',
    reviewUnanswered: 'Unanswered',
    reviewCorrect: 'Correct',
    reviewIncorrect: 'Incorrect',
    reviewYourAnswer: 'Your answer: {answer}',
    reviewCorrectAnswer: 'Correct answer: {answer}',
    reviewTime: 'Time: {time}',
    newTest: 'Take a new test',
    home: 'Back to home',
    toastJson: 'JSON report downloaded.',
    toastPng: 'Report image downloaded.',
    toastError: 'Download failed. Try again or use print/PDF.',
  },
  download: {
    title: 'Download IQ Test',
    subtitle: 'Install the app on your device and take your reports with you.',
    installTitle: 'Install the app',
    installBody:
      'Runs full screen, starts from your home screen and keeps working offline after the first visit.',
    installCta: 'Install now',
    installed: 'App installed. You are using standalone mode.',
    iosTitle: 'iPhone and iPad (Safari)',
    iosSteps: [
      'Tap the Share button in Safari’s toolbar.',
      'Scroll and choose “Add to Home Screen”.',
      'Tap “Add”: IQ Test will appear among your apps.',
    ],
    androidTitle: 'Android (Chrome)',
    androidSteps: [
      'Open the menu with the three dots in the top right.',
      'Tap “Install app” or “Add to Home screen”.',
      'Confirm: IQ Test will be among your phone’s apps.',
    ],
    desktopTitle: 'Computer (Chrome or Edge)',
    desktopSteps: [
      'Look for the install icon in the address bar.',
      'Alternatively: browser menu → “Install IQ Test” or “App”.',
      'Confirm to open IQ Test in a dedicated window.',
    ],
    otherTitle: 'Other browsers',
    otherBody:
      'Safari on Mac: File menu → “Add to Dock”. Firefox does not support installing PWAs: use Chrome or Edge to install the app, or keep using it in the browser.',
    reportTitle: 'Test report',
    reportBody:
      'Download your report as JSON, as a PNG image or as a PDF. If you haven’t finished the test yet, answer the 30 questions first.',
    reportJson: 'Download JSON',
    reportPng: 'Download PNG',
    reportPrint: 'Print / PDF',
    noReport: 'No result available: complete the test to download the report.',
    offlineReady: 'App ready for offline use.',
    close: 'Close',
  },
  questionExplanations: {
    'matrix-01':
      'In every row and every column, a circle, a square and a triangle appear once each, all outline only. The third row is missing the square.',
    'matrix-02':
      'Shapes are constant by column (circle, square, triangle), while the fill changes by row: outline, solid, stripes. Missing: the striped triangle.',
    'matrix-03':
      'Each row shifts the sequence solid circle – outline square – striped triangle one position to the left. The missing cell is therefore the outline square.',
    'matrix-04':
      'The triangle rotates 90° clockwise at each step along rows and columns. After 270° it returns to 0° (its starting orientation); the fill stays outline.',
    'matrix-05':
      'Shapes move one position to the left in each row; pips increase by one at every step from left to right and from top to bottom. Needed: the outline square with 4 pips.',
    'matrix-06':
      'The shape depends on the column (circle, square, triangle) and the fill on the row (outline, solid, stripes). Pips add up: in the last column 2 + 3 = 5, and in the last row 2 + 3 = 5. Missing: the striped triangle with 5 pips.',
    'matrix-07':
      'Triangles rotate by 90° across rows and down columns (0° is missing); every row and column contains outline, solid and stripes once each, and pips follow a Latin square (1, 2, 3 in each row and column). The missing cell is the solid triangle at 0° with 1 pip.',
    'matrix-08':
      'Shapes follow a Latin square (arrow, triangle, flag): the third row is missing the triangle. Fill depends on the row (the third is striped), pips on the column (the third has 3 pips), and rotation increases by 90° across rows and down columns (270° + 90° = 0°).',
    'numeric-01': 'Each number is double the previous one: 48 × 2 = 96.',
    'numeric-02': 'These are the squares of the natural numbers: 1², 2², 3², 4², 5². The next is 6² = 36.',
    'numeric-03': 'Each number is the previous one divided by 3: 81 → 27 → 9 → 3 → 1.',
    'numeric-04': 'The differences grow by 2: +3, +5, +7, +9. The next is +11: 26 + 11 = 37.',
    'numeric-05':
      'Each number is the sum of the two before it: 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13. The next is 8 + 13 = 21.',
    'numeric-06': 'Multiply successively by 2, 3, 4, 5 and then 6: 120 × 6 = 720.',
    'numeric-07':
      'The rule alternates +3 and −2: 7 + 3 = 10, 10 − 2 = 8, 8 + 3 = 11, 11 − 2 = 9, 9 + 3 = 12. After 12, subtract 2: 10.',
    'numeric-08':
      'Terms follow n² × (n + 1): 1²·2 = 2, 2²·3 = 12, 3²·4 = 36, 4²·5 = 80, 5²·6 = 150. For n = 6: 36 × 7 = 252. Alternatively, the differences 10, 24, 44, 70 grow by 14, 20, 26, so the next difference is 102 and 150 + 102 = 252.',
    'analogy-01':
      'The transformation changes only the fill from outline to solid, leaving the shape unchanged. The outline square becomes a solid square.',
    'analogy-02':
      'The relation adds 2 pips while keeping shape and fill: from 1 to 3. The striped triangle with 1 pip becomes a striped triangle with 3 pips.',
    'analogy-03':
      'The relation does two things: turns the outline into solid and adds 2 pips. The outline circle becomes a solid circle with 2 pips.',
    'analogy-04':
      'The arrow changes from outline to solid and rotates 90° clockwise. The outline triangle therefore becomes a solid triangle rotated by 90°.',
    'analogy-05':
      'The fill flips (solid → outline) and pips increase by 2: 1 → 3. Applied to the solid diamond with 2 pips, this gives an outline diamond with 4 pips.',
    'analogy-06':
      'The transformation changes solid to stripes, rotates by 90° and adds 2 pips. The solid arrow with 1 pip becomes a striped arrow, rotated by 90°, with 3 pips.',
    'analogy-07':
      'The transformation changes solid to outline, rotates by 90° and adds 2 pips. The solid triangle with 1 pip becomes an outline triangle, rotated by 90°, with 3 pips.',
    'spatial-01':
      'The arrow rotates 90° clockwise at each step: 0°, 90°, 180°, 270°. After 270° it returns to 0°, with the fill still outline.',
    'spatial-02':
      'The sequence repeats the cycle circle → square → triangle, with 1, 2, 3 pips; all figures are solid. After the square with 2 pips comes the solid triangle with 3 pips.',
    'spatial-03':
      'The triangle rotates 45° clockwise at each step and alternates outline and solid. After the outline triangle at 180°, the required figure is the solid one at 225°.',
    'spatial-04':
      'The arrow rotates 45° clockwise, the fill follows the cycle outline → solid → stripes, and pips increase by 1. After the solid arrow at 180° with 4 pips comes the striped arrow at 225° with 5 pips.',
    'spatial-05':
      'Shapes alternate (arrow, triangle), rotate 45° clockwise at each step, and pips follow 1, 2, 1, 2… All figures are solid; after the arrow at 180° with 1 pip comes the solid triangle at 225° with 2 pips.',
    'spatial-06':
      'The shape follows the cycle flag → arrow → triangle, the fill outline → solid → stripes, and rotation increases by 45°. After the solid arrow at 180° comes the striped triangle rotated to 225°.',
    'spatial-07':
      'The sequence interleaves two patterns. The outline arrow (1st, 3rd, 5th figures) rotates by 90° and gains one pip each time (1, 2, 3). The triangle (2nd, 4th, 6th figures) rotates by 45°, cycles solid → stripes → outline and gains one pip (2, 3, 4). The sixth figure is therefore the outline triangle, rotated to 180°, with 4 pips.',
  },
};
