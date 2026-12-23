import type { Messages } from './it';

export const messages: Messages = {
  meta: {
    title: 'IQ Test — Découvre comment raisonne ton esprit',
    description:
      'Test de raisonnement original : 30 questions, 4 domaines cognitifs, 25 minutes. Sans inscription, rapport téléchargeable et estimation du QI avec intervalle de confiance.',
    testTitle: 'IQ Test — Test en cours',
    resultsTitle: 'IQ Test — Ton rapport',
  },
  brand: {
    name: 'IQ Test',
    tagline: 'Du raisonnement, pas des étiquettes.',
  },
  common: {
    download: 'Télécharger',
    close: 'Fermer',
    cancel: 'Annuler',
    next: 'Suivant',
    previous: 'Précédent',
    backHome: 'Retour à l’accueil',
  },
  language: {
    label: 'Langue',
  },
  home: {
    eyebrow: 'Test de raisonnement · 30 questions · 25 minutes',
    titleTop: 'Ton raisonnement est-il',
    titleAccent: 'bien affûté ?',
    titleBottom: 'Découvre-le vraiment.',
    lead: 'Un test original de logique, de nombres, d’analogies et d’espace. Sans inscription, sans promesse magique : juste des questions bien conçues et un rapport transparent.',
    primaryCta: 'Commencer le test',
    secondaryCta: 'Comment ça marche',
    trustNoSignup: 'Zéro inscription',
    trustOriginal: '30 items originaux',
    trustTransparent: 'Score expliqué',
    previewEyebrow: 'Aperçu du test',
    previewCaption: 'Matrices, suites, analogies et rotations : quatre façons de mettre ton raisonnement à l’épreuve.',
    resumeTitle: 'Tu as un test en cours',
    resumeBody: 'Reprends là où tu t’étais arrêté : le minuteur ne s’arrête pas.',
    resumeCta: 'Reprendre le test',
    lastResultTitle: 'Ton dernier résultat est prêt',
    lastResultBody: 'Tu peux revoir le rapport, le télécharger ou commencer un nouveau test.',
    lastResultCta: 'Ouvrir le rapport',
    stats: [
      { value: '30', label: 'questions originales' },
      { value: '4', label: 'domaines de raisonnement' },
      { value: '25', label: 'minutes disponibles' },
      { value: '9', label: 'langues, y compris RTL' },
    ],
    areasEyebrow: 'Ce que tu dois résoudre',
    areasTitle: 'Quatre familles, un seul objectif : raisonner.',
    areasLead:
      'Pas de quiz de culture générale ni de questions pièges. Chaque item te demande de découvrir une règle et de l’appliquer.',
    categories: {
      matrix: {
        name: 'Matrices logiques',
        description: 'Complète des grilles 3×3 en découvrant comment évoluent forme, remplissage, rotation et points.',
      },
      numerical: {
        name: 'Raisonnement numérique',
        description: 'Trouve le nombre qui prolonge des suites construites sur des différences, des produits, des carrés et des schémas alternés.',
      },
      analogy: {
        name: 'Analogies abstraites',
        description: 'Devine la transformation entre deux figures et applique-la à une nouvelle paire. Aucun vocabulaire requis.',
      },
      spatial: {
        name: 'Relations spatiales',
        description: 'Suis les rotations, les cycles et les séquences entrelacées pour comprendre quelle figure vient ensuite.',
      },
    },
    methodEyebrow: 'Transparence',
    methodTitle: 'Un score, pas une étiquette.',
    methodLead: 'L’estimation du QI découle de tes réponses grâce à un modèle statistique explicite, pas d’une table secrète.',
    methodPoints: [
      {
        title: 'Modèle déclaré',
        body: 'Un modèle logistique à 3 paramètres (EAP-3PL-v1), avec une difficulté des items issue d’une rubrique de conception et une probabilité de deviner la bonne réponse de 1/6.',
      },
      {
        title: 'Incertitude visible',
        body: 'En plus de l’estimation, nous affichons toujours l’intervalle de confiance à 95 % : des scores proches ne correspondent pas à des différences réelles.',
      },
      {
        title: 'Limites claires',
        body: 'Ce n’est pas un test clinique ni un outil standardisé : le WAIS et le Stanford-Binet exigent une passation et des normes professionnelles.',
      },
    ],
    methodMore: 'Lire la méthode complète',
    methodModalTitle: 'Comment nous calculons l’estimation',
    methodModalLead: 'Le score est reproductible : mêmes réponses, même résultat.',
    methodModalSteps: [
      'Score brut : on compte les bonnes réponses sur 30. Les questions sans réponse valent 0.',
      'Modèle : chaque item a une difficulté b = −1,6 + 0,55 × score de rubrique (0–6) ; la probabilité de bonne réponse suit une courbe logistique 3PL avec a = 1,35 et une probabilité de réponse au hasard c = 1/6.',
      'Estimation : à partir du prior N(0,1) et des réponses, on calcule la distribution a posteriori de θ ; IQ = 100 + 15θ. Nous indiquons la moyenne a posteriori, l’intervalle à 95 % et le percentile.',
      'Fiabilité : il faut au moins 6 réponses. Le temps ne modifie pas l’estimation ; la limite de 25 minutes fait compter comme fausses les questions sans réponse.',
    ],
    methodModalNote:
      'L’estimation est indicative et ne remplace pas une évaluation clinique. Les paramètres sont ceux du projet et ne sont pas normés sur une population : le test est conçu pour s’entraîner et se comparer, pas pour diagnostiquer.',
    methodModalClose: 'J’ai compris',
    howEyebrow: 'Comment ça marche',
    howTitle: 'Du premier clic au rapport en trois étapes.',
    steps: [
      {
        title: 'Commence sans compte',
        body: 'Choisis la langue, appuie sur « Commencer le test » et c’est parti. Pas d’e-mail, pas de profil.',
      },
      {
        title: 'Réponds tranquillement',
        body: 'Tu as 25 minutes et tu peux passer librement d’une question à l’autre. Le minuteur et ta progression restent enregistrés sur l’appareil.',
      },
      {
        title: 'Lis, télécharge, partage',
        body: 'Tu reçois une estimation, un intervalle, un taux de réussite par domaine et des explications. Exporte en JSON, PNG ou PDF, ou envoie le rapport par e-mail si le service est actif.',
      },
    ],
    faqEyebrow: 'Questions fréquentes',
    faqTitle: 'Avant de commencer.',
    faq: [
      {
        q: 'Le résultat est-il un vrai QI clinique ?',
        a: 'Non. C’est une estimation indicative du raisonnement mesuré par ce test original, accompagnée d’un intervalle de confiance. Un diagnostic ou un QI clinique nécessite des outils standardisés comme le WAIS ou le Stanford-Binet, administrés par un professionnel.',
      },
      {
        q: 'Faut-il un compte ou laisser son e-mail ?',
        a: 'Non. Le test démarre tout de suite et les données restent dans le navigateur. L’e-mail est facultatif et sert uniquement à recevoir le rapport si le service d’envoi est configuré.',
      },
      {
        q: 'Puis-je l’installer sur mon téléphone ou mon ordinateur ?',
        a: 'Oui. C’est une PWA : depuis le bouton « Télécharger », tu peux l’installer sur Chrome/Edge (ordinateur et Android) et l’ajouter à l’écran d’accueil sur iPhone/iPad en suivant les instructions guidées. Après la première visite, elle fonctionne aussi hors ligne.',
      },
      {
        q: 'Le minuteur influe-t-il sur le score ?',
        a: 'Le temps ne modifie pas directement l’estimation du QI. La limite de 25 minutes sert à éviter les recherches externes ; une fois écoulée, les questions sans réponse comptent comme fausses. Le temps moyen est affiché à titre indicatif uniquement.',
      },
      {
        q: 'Pourquoi n’y a-t-il pas de questions de vocabulaire ?',
        a: 'Pour réduire les différences linguistiques et culturelles. Les analogies sont visuelles et abstraites : la difficulté réside dans le raisonnement, pas dans la connaissance des mots.',
      },
      {
        q: 'Mes données sont-elles envoyées quelque part ?',
        a: 'Non, sauf si tu choisis d’envoyer le rapport par e-mail. Les réponses et les résultats sont enregistrés uniquement dans le localStorage du navigateur ; l’éventuel envoi ne contient que le résumé du rapport et l’adresse que tu saisis.',
      },
    ],
    finalTitle: 'Prêt à découvrir comment tu raisonnes ?',
    finalBody: 'Aucune inscription. Juste toi, 30 questions et 25 minutes.',
    finalCta: 'Commencer maintenant',
  },
  footer: {
    disclaimer:
      'IQ Test est un outil d’entraînement et d’exploration personnelle. Ce n’est pas un test clinique et il ne remplace pas une évaluation professionnelle.',
    privacy: 'Tes données restent sur ton appareil. Aucun suivi, aucun compte.',
    method: 'Méthode et score',
  },
  test: {
    questionOf: 'Question {current} sur {total}',
    timeLeft: 'Temps restant',
    timeOnQuestion: 'Sur cette question : {time}',
    keyboardHint: 'Astuce : appuie sur 1–6 pour choisir une réponse.',
    prompts: {
      matrix: 'Quelle figure complète la matrice ?',
      numerical: 'Quel nombre prolonge la suite ?',
      analogy: 'A est à B ce que C est à ?',
      spatial: 'Quelle figure prolonge la séquence ?',
    },
    diagramAlts: {
      matrix: 'Matrice 3×3 avec la case en bas à droite manquante',
      analogy: 'Analogie visuelle : A se transforme en B, C se transforme en ?',
      sequence: 'Séquence de figures à compléter',
    },
    figureParts: {
      shape: 'Figure : {value}',
      fill: 'Remplissage : {value}',
      rotation: 'Rotation : {degrees}°',
      pips: 'Points : {count}',
    },
    shapes: {
      circle: 'cercle',
      square: 'carré',
      triangle: 'triangle',
      diamond: 'losange',
      hexagon: 'hexagone',
      arrow: 'flèche',
      flag: 'drapeau',
    },
    fills: {
      outline: 'contour',
      solid: 'plein',
      stripe: 'rayures',
    },
    optionLabel: 'Option {letter}',
    previous: 'Précédent',
    next: 'Suivant',
    finish: 'Voir le résultat',
    submitNow: 'Rendre le test',
    confirmTitle: 'Rendre le test ?',
    confirmAllAnswered: 'Tu as répondu à toutes les questions. Tu veux voir ton rapport tout de suite ?',
    confirmUnanswered:
      'Questions sans réponse : {count}. Les questions vides seront comptées comme fausses. Rendre quand même ?',
    confirmSubmit: 'Rendre et voir le résultat',
    confirmCancel: 'Continuer le test',
    timeUpTitle: 'Temps écoulé',
    timeUpBody: 'Le temps imparti est terminé. Nous préparons ton rapport avec les réponses enregistrées.',
  },
  results: {
    eyebrow: 'Rapport de raisonnement',
    title: 'Voici ton résultat.',
    timedOutNotice: 'Temps écoulé : les questions sans réponse ont été comptées comme fausses.',
    scoreLabel: 'Estimation du QI',
    scoreNotAvailable: 'Non estimable',
    ciLabel: 'Intervalle de confiance à 95 %',
    percentileLabel: 'Percentile estimé',
    percentileValue: '{value}e',
    lowDataNotice:
      'Tu as répondu à {answered} questions sur {total}. Il faut au moins 6 réponses pour calculer une estimation du QI : tu trouveras quand même ici le score brut et le taux de réussite.',
    scaleNote: 'Échelle : moyenne 100 · écart-type 15',
    disclaimerTitle: 'À lire avant d’interpréter',
    disclaimerBody:
      'Il s’agit d’une estimation indicative du raisonnement mesuré par 30 items originaux, et non d’un QI clinique. L’intervalle à 95 % montre l’incertitude du modèle ; l’âge, le niveau d’études, le sommeil et l’habitude des tests influencent la performance. Pour une évaluation psychométrique, consulte un professionnel (WAIS, Stanford-Binet).',
    methodButton: 'Comment fonctionne le calcul',
    metrics: {
      raw: 'Bonnes réponses',
      rawValue: '{correct} / {total}',
      accuracy: 'Taux de réussite',
      accuracyValue: '{percent}%',
      answered: 'Questions répondues',
      answeredValue: '{answered} / {total}',
      meanTime: 'Temps moyen par réponse',
      totalTime: 'Temps total sur les questions',
    },
    categoriesTitle: 'Taux de réussite par domaine',
    categoriesLead: 'Peu de questions par domaine : lis les différences comme des indices, pas comme des diagnostics.',
    categoryValue: '{correct}/{total} bonnes réponses',
    categoryPercent: '{percent}%',
    downloadsTitle: 'Emporte ton rapport',
    downloadsLead:
      'Télécharge les données, une image à partager ou une version imprimable en PDF. Tu peux aussi installer l’application pour l’utiliser hors ligne.',
    downloadJson: 'Rapport JSON',
    downloadPng: 'Image PNG',
    printPdf: 'Imprimer / PDF',
    installApp: 'Installer l’application',
    emailTitle: 'Tu veux le rapport dans ta boîte mail ?',
    emailLead:
      'Champ facultatif. Si le service d’e-mail est configuré, nous envoyons uniquement le résumé du score. Aucune newsletter, aucun compte.',
    emailLabel: 'Adresse e-mail (facultative)',
    emailPlaceholder: 'nom@exemple.com',
    emailButton: 'Envoyer le rapport',
    emailSending: 'Envoi en cours…',
    emailSuccess: 'Rapport envoyé ! Vérifie ta boîte de réception (et tes spams).',
    emailInvalid: 'Saisis une adresse e-mail valide.',
    emailUnavailable:
      'Envoi d’e-mails non configuré dans cette version. Pas de souci : utilise le téléchargement ou copie le résumé ci-dessous.',
    emailChecking: 'Vérification du service d’e-mail…',
    emailFailed: 'Nous n’avons pas pu envoyer l’e-mail. Tu peux quand même télécharger ou copier le rapport.',
    emailRateLimited: 'Trop de tentatives rapprochées. Patiente une minute ou télécharge le rapport.',
    emailFallbackTitle: 'Le rapport reste à toi',
    emailFallbackBody: 'Copie le résumé, télécharge-le en JSON/PNG ou imprime-le en PDF : ça marche aussi hors ligne.',
    copySummary: 'Copier le résumé',
    copiedSummary: 'Résumé copié dans le presse-papiers.',
    copyFailed: 'Copie impossible : sélectionne le texte et copie-le manuellement.',
    reviewTitle: 'Revois tes réponses',
    reviewLead: 'Ouvre une question pour voir la solution et l’explication.',
    reviewUnanswered: 'Sans réponse',
    reviewCorrect: 'Correcte',
    reviewIncorrect: 'Incorrecte',
    reviewYourAnswer: 'Ta réponse : {answer}',
    reviewCorrectAnswer: 'Bonne réponse : {answer}',
    reviewTime: 'Temps : {time}',
    newTest: 'Faire un nouveau test',
    home: 'Retour à l’accueil',
    toastJson: 'Rapport JSON téléchargé.',
    toastPng: 'Image du rapport téléchargée.',
    toastError: 'Téléchargement impossible. Réessaie ou utilise l’impression/PDF.',
  },
  download: {
    title: 'Télécharger IQ Test',
    subtitle: 'Installe l’application sur ton appareil et emporte tes rapports partout.',
    installTitle: 'Installer l’application',
    installBody:
      'Elle fonctionne en plein écran, se lance depuis l’écran d’accueil et continue de fonctionner hors ligne après la première visite.',
    installCta: 'Installer maintenant',
    installed: 'Application installée. Tu utilises le mode autonome.',
    iosTitle: 'iPhone et iPad (Safari)',
    iosSteps: [
      'Touche le bouton Partager dans la barre de Safari.',
      'Fais défiler et choisis « Sur l’écran d’accueil ».',
      'Touche « Ajouter » : IQ Test apparaîtra parmi tes applis.',
    ],
    androidTitle: 'Android (Chrome)',
    androidSteps: [
      'Ouvre le menu avec les trois points en haut à droite.',
      'Touche « Installer l’application » ou « Ajouter à l’écran d’accueil ».',
      'Confirme : IQ Test figurera parmi les applications de ton téléphone.',
    ],
    desktopTitle: 'Ordinateur (Chrome ou Edge)',
    desktopSteps: [
      'Cherche l’icône d’installation dans la barre d’adresse.',
      'Sinon : menu du navigateur → « Installer IQ Test » ou « Applications ».',
      'Confirme pour ouvrir IQ Test dans une fenêtre dédiée.',
    ],
    otherTitle: 'Autres navigateurs',
    otherBody:
      'Safari sur Mac : menu Fichier → « Ajouter au Dock ». Firefox ne prend pas en charge l’installation des PWA : utilise Chrome ou Edge pour installer l’application, ou continue dans le navigateur.',
    reportTitle: 'Rapport du test',
    reportBody:
      'Télécharge ton rapport en JSON, en image PNG ou en PDF. Si tu n’as pas encore terminé le test, réponds d’abord aux 30 questions.',
    reportJson: 'Télécharger le JSON',
    reportPng: 'Télécharger le PNG',
    reportPrint: 'Imprimer / PDF',
    noReport: 'Aucun résultat disponible : termine le test pour télécharger le rapport.',
    offlineReady: 'Application prête à l’emploi hors ligne.',
    close: 'Fermer',
  },
  questionExplanations: {
    'matrix-01':
      'Dans chaque ligne et chaque colonne, le cercle, le carré et le triangle apparaissent une fois, tous en contour. Il manque le carré dans la troisième ligne.',
    'matrix-02':
      'Les formes sont constantes par colonne (cercle, carré, triangle), tandis que le remplissage change par ligne : contour, plein, rayures. Il manque le triangle à rayures.',
    'matrix-03':
      'Chaque ligne décale d’une position vers la gauche la séquence cercle plein – carré en contour – triangle à rayures. La case manquante est donc le carré en contour.',
    'matrix-04':
      'Le triangle tourne de 90° dans le sens horaire à chaque pas, le long des lignes et des colonnes. Après 270°, on revient à 0° (orientation initiale), en contour.',
    'matrix-05':
      'Les formes se décalent d’une position vers la gauche à chaque ligne ; les points augmentent d’une unité à chaque pas, de gauche à droite et de haut en bas. Il faut un carré en contour avec 4 points.',
    'matrix-06':
      'La forme dépend de la colonne (cercle, carré, triangle), le remplissage de la ligne (contour, plein, rayures). Les points s’additionnent : dans la dernière colonne 2 + 3 = 5 et dans la dernière ligne 2 + 3 = 5. Il manque le triangle à rayures avec 5 points.',
    'matrix-07':
      'Les triangles tournent de 90° d’une ligne à l’autre et d’une colonne à l’autre (il manque 0°), chaque ligne et chaque colonne contient contour, plein et rayures une seule fois, et les points suivent un carré latin (1, 2, 3 par ligne et par colonne). La case manquante est le triangle plein à 0° avec 1 point.',
    'matrix-08':
      'Les formes suivent un schéma latin (flèche, triangle, drapeau) : dans la troisième ligne, il manque le triangle. Le remplissage est par ligne (la troisième est à rayures), les points par colonne (la troisième a 3 points) et la rotation augmente de 90° le long des lignes et des colonnes (270° + 90° = 0°).',
    'numeric-01': 'Chaque nombre est le double du précédent : 48 × 2 = 96.',
    'numeric-02': 'Ce sont les carrés des entiers naturels : 1², 2², 3², 4², 5². Le suivant est 6² = 36.',
    'numeric-03': 'Chaque nombre s’obtient en divisant le précédent par 3 : 81 → 27 → 9 → 3 → 1.',
    'numeric-04': 'Les différences augmentent de 2 : +3, +5, +7, +9. La suivante est +11 : 26 + 11 = 37.',
    'numeric-05':
      'Chaque nombre est la somme des deux précédents : 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13. Le suivant est 8 + 13 = 21.',
    'numeric-06': 'On multiplie successivement par 2, 3, 4, 5 puis 6 : 120 × 6 = 720.',
    'numeric-07':
      'La règle alterne +3 et −2 : 7 + 3 = 10, 10 − 2 = 8, 8 + 3 = 11, 11 − 2 = 9, 9 + 3 = 12. Après 12, on soustrait 2 : 10.',
    'numeric-08':
      'Les termes suivent n² × (n + 1) : 1²·2 = 2, 2²·3 = 12, 3²·4 = 36, 4²·5 = 80, 5²·6 = 150. Pour n = 6 : 36 × 7 = 252. Autre méthode : les différences 10, 24, 44, 70 augmentent de 14, 20, 26, donc la différence suivante est 102 et 150 + 102 = 252.',
    'analogy-01':
      'La transformation change seulement le remplissage, qui passe de contour à plein, en laissant la forme identique. Le carré vide devient un carré plein.',
    'analogy-02':
      'La relation ajoute 2 points en conservant la forme et le remplissage : de 1 à 3. Le triangle à rayures avec 1 point devient un triangle à rayures avec 3 points.',
    'analogy-03':
      'La relation fait deux choses : elle transforme le contour en plein et ajoute 2 points. Le cercle vide devient un cercle plein avec 2 points.',
    'analogy-04':
      'La flèche passe de vide à pleine et tourne de 90° dans le sens horaire. Le triangle vide devient donc un triangle plein tourné de 90°.',
    'analogy-05':
      'Le remplissage s’inverse (plein → contour) et les points augmentent de 2 : 1 → 3. Appliqué au losange plein avec 2 points, cela donne un losange en contour avec 4 points.',
    'analogy-06':
      'La transformation remplace le plein par des rayures, tourne de 90° et ajoute 2 points. La flèche pleine avec 1 point devient une flèche à rayures, tournée de 90°, avec 3 points.',
    'analogy-07':
      'La transformation remplace le plein par du contour, tourne de 90° et ajoute 2 points. Le triangle plein avec 1 point devient un triangle en contour, tourné de 90°, avec 3 points.',
    'spatial-01':
      'La flèche tourne de 90° dans le sens horaire à chaque étape : 0°, 90°, 180°, 270°. Après 270°, elle revient à 0°, en contour.',
    'spatial-02':
      'La séquence répète le cycle cercle → carré → triangle, avec 1, 2, 3 points. Après le carré avec 2 points vient le triangle plein avec 3 points.',
    'spatial-03':
      'Le triangle tourne de 45° dans le sens horaire à chaque pas et alterne contour et plein. Après le triangle en contour à 180°, il faut celui plein à 225°.',
    'spatial-04':
      'La flèche tourne de 45° dans le sens horaire, le remplissage suit le cycle contour → plein → rayures et les points augmentent de 1. Après la flèche pleine à 180° avec 4 points vient la flèche à rayures à 225° avec 5 points.',
    'spatial-05':
      'Les formes alternent (flèche, triangle), tournent de 45° dans le sens horaire à chaque pas et les points suivent 1, 2, 1, 2… Après la flèche à 180° avec 1 point vient le triangle plein à 225° avec 2 points.',
    'spatial-06':
      'La forme suit le cycle drapeau → flèche → triangle, le remplissage contour → plein → rayures, et la rotation augmente de 45°. Après la flèche pleine à 180° vient le triangle à rayures tourné de 225°.',
    'spatial-07':
      'La séquence entrelace deux motifs. Aux positions impaires (1re, 3e et 5e figures), la flèche en contour tourne de 90° et gagne un point (1, 2, 3). Aux positions paires (2e, 4e et 6e figures), le triangle tourne de 45°, alterne plein → rayures → contour et gagne un point (2, 3, 4). La sixième figure est donc le triangle en contour, tourné de 180°, avec 4 points.',
  },
};
