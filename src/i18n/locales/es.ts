import type { Messages } from './it';

export const messages: Messages = {
  meta: {
    title: 'IQ Test — Descubre cómo razona tu mente',
    description:
      'Test de razonamiento original: 30 preguntas, 4 áreas cognitivas, 25 minutos. Sin registro, informe descargable y estimación de IQ con intervalo de confianza.',
    testTitle: 'IQ Test — Test en curso',
    resultsTitle: 'IQ Test — Tu informe',
  },
  brand: {
    name: 'IQ Test',
    tagline: 'Razonamiento, no etiquetas.',
  },
  common: {
    download: 'Descargar',
    close: 'Cerrar',
    cancel: 'Cancelar',
    next: 'Siguiente',
    previous: 'Anterior',
    backHome: 'Volver al inicio',
  },
  language: {
    label: 'Idioma',
  },
  home: {
    eyebrow: 'Test de razonamiento · 30 preguntas · 25 minutos',
    titleTop: '¿Qué tan afilado',
    titleAccent: 'es tu razonamiento?',
    titleBottom: 'Descúbrelo de verdad.',
    lead: 'Un test original de lógica, números, analogías y espacio. Sin registro, sin promesas mágicas: solo preguntas bien construidas y un informe transparente.',
    primaryCta: 'Empieza el test',
    secondaryCta: 'Cómo funciona',
    trustNoSignup: 'Cero registros',
    trustOriginal: '30 ítems originales',
    trustTransparent: 'Puntuación explicada',
    previewEyebrow: 'Vista previa del test',
    previewCaption: 'Matrices, series, analogías y rotaciones: cuatro formas de poner a prueba tu razonamiento.',
    resumeTitle: 'Tienes un test en curso',
    resumeBody: 'Retoma el test donde lo dejaste: el temporizador no se detiene.',
    resumeCta: 'Reanudar el test',
    lastResultTitle: 'Tu último resultado está listo',
    lastResultBody: 'Puedes revisar el informe, descargarlo o empezar un test nuevo.',
    lastResultCta: 'Abrir el informe',
    stats: [
      { value: '30', label: 'preguntas originales' },
      { value: '4', label: 'áreas de razonamiento' },
      { value: '25', label: 'minutos disponibles' },
      { value: '9', label: 'idiomas, también RTL' },
    ],
    areasEyebrow: 'Qué tienes que resolver',
    areasTitle: 'Cuatro familias, un solo objetivo: razonar.',
    areasLead:
      'Nada de preguntas de cultura general ni con trampa. Cada ítem te pide descubrir una regla y aplicarla.',
    categories: {
      matrix: {
        name: 'Matrices lógicas',
        description: 'Completa cuadrículas de 3×3 descubriendo cómo cambian la forma, el relleno, la rotación y los puntos.',
      },
      numerical: {
        name: 'Razonamiento numérico',
        description: 'Encuentra el número que continúa series construidas con diferencias, productos, cuadrados y patrones alternos.',
      },
      analogy: {
        name: 'Analogías abstractas',
        description: 'Intuye la transformación entre dos figuras y aplícala a una pareja nueva. No hace falta vocabulario.',
      },
      spatial: {
        name: 'Relaciones espaciales',
        description: 'Sigue rotaciones, ciclos y secuencias entrelazadas para descubrir qué figura viene después.',
      },
    },
    methodEyebrow: 'Transparencia',
    methodTitle: 'Una puntuación, no una etiqueta.',
    methodLead: 'La estimación de IQ nace de tus respuestas con un modelo estadístico explícito, no de una tabla secreta.',
    methodPoints: [
      {
        title: 'Modelo declarado',
        body: 'Un modelo logístico de 3 parámetros (EAP-3PL-v1) con dificultad de los ítems derivada de una rúbrica de diseño y probabilidad de acertar por azar de 1/6.',
      },
      {
        title: 'Incertidumbre visible',
        body: 'Además de la estimación, mostramos siempre el intervalo de confianza del 95%: puntuaciones cercanas no son diferencias reales.',
      },
      {
        title: 'Límites claros',
        body: 'No es un test clínico ni una herramienta estandarizada: WAIS y Stanford-Binet requieren administración y baremos profesionales.',
      },
    ],
    methodMore: 'Lee el método completo',
    methodModalTitle: 'Cómo calculamos la estimación',
    methodModalLead: 'La puntuación es reproducible: mismas respuestas, mismo resultado.',
    methodModalSteps: [
      'Puntuación bruta: cuentan las respuestas correctas sobre 30. Las preguntas sin responder valen 0.',
      'Modelo: cada ítem tiene una dificultad b = −1,6 + 0,55 × puntuación de rúbrica (0–6); la probabilidad de respuesta correcta sigue un modelo logístico 3PL con a = 1,35 y c = 1/6 como probabilidad de acierto por azar.',
      'Estimación: a partir del prior N(0,1) y de tus respuestas se calcula la distribución posterior de θ; IQ = 100 + 15θ. Mostramos la media posterior, el intervalo al 95% y el percentil.',
      'Fiabilidad: se necesitan al menos 6 respuestas. El tiempo no modifica la estimación; el límite de 25 minutos hace que las preguntas sin responder cuenten como incorrectas.',
    ],
    methodModalNote:
      'La estimación es orientativa y no sustituye una evaluación clínica. Los parámetros son de diseño y no están normalizados en una población: el test está pensado para practicar y compararte, no para diagnosticar.',
    methodModalClose: 'Entendido',
    howEyebrow: 'Cómo funciona',
    howTitle: 'Del primer clic al informe en tres pasos.',
    steps: [
      {
        title: 'Empieza sin cuenta',
        body: 'Elige el idioma, pulsa “Empieza el test” y ya está. Sin correo electrónico ni perfil.',
      },
      {
        title: 'Responde con calma',
        body: 'Tienes 25 minutos y puedes moverte entre las preguntas. El temporizador y el progreso se guardan en tu dispositivo.',
      },
      {
        title: 'Lee, descarga, comparte',
        body: 'Recibes la estimación, el intervalo, la precisión por área y las explicaciones. Exporta en JSON, PNG o PDF, o envía el informe por correo electrónico si el servicio está activo.',
      },
    ],
    faqEyebrow: 'Preguntas frecuentes',
    faqTitle: 'Antes de empezar.',
    faq: [
      {
        q: '¿El resultado es un IQ clínico real?',
        a: 'No. Es una estimación orientativa del razonamiento medido por este test original, con un intervalo de confianza. Un diagnóstico o un IQ clínico requieren instrumentos estandarizados como WAIS o Stanford-Binet, administrados por un profesional.',
      },
      {
        q: '¿Hace falta una cuenta o dejar tu correo electrónico?',
        a: 'No. El test empieza de inmediato y los datos se quedan en el navegador. El correo electrónico es opcional y solo sirve para recibir el informe si el servicio de envío está configurado.',
      },
      {
        q: '¿Puedo instalarlo en el teléfono o en la computadora?',
        a: 'Sí. Es una PWA: desde el botón “Descargar” puedes instalarla en Chrome/Edge (computadora y Android) y añadirla a la pantalla de inicio en iPhone/iPad siguiendo las instrucciones guiadas. Después de la primera visita también funciona sin conexión.',
      },
      {
        q: '¿El temporizador influye en la puntuación?',
        a: 'El tiempo no modifica directamente la estimación de IQ. El límite de 25 minutos existe para evitar consultas externas; cuando se agota, las preguntas sin responder cuentan como incorrectas. El tiempo medio se muestra solo como información.',
      },
      {
        q: '¿Por qué no hay preguntas de vocabulario?',
        a: 'Para reducir las diferencias lingüísticas y culturales. Las analogías son visuales y abstractas: la dificultad está en el razonamiento, no en el conocimiento de las palabras.',
      },
      {
        q: '¿Mis datos se envían a algún sitio?',
        a: 'No, salvo que elijas enviar el informe por correo electrónico. Las respuestas y los resultados se guardan solo en el localStorage del navegador; el envío, si lo haces, contiene únicamente el resumen del informe y la dirección que introduces.',
      },
    ],
    finalTitle: '¿Listo para descubrir cómo razonas?',
    finalBody: 'Sin registro. Solo tú, 30 preguntas y 25 minutos.',
    finalCta: 'Empieza ahora',
  },
  footer: {
    disclaimer:
      'IQ Test es una herramienta de práctica y autoexploración. No es un test clínico ni sustituye una evaluación profesional.',
    privacy: 'Los datos se quedan en tu dispositivo. Sin rastreo, sin cuentas.',
    method: 'Método y puntuación',
  },
  test: {
    questionOf: 'Pregunta {current} de {total}',
    timeLeft: 'Tiempo restante',
    timeOnQuestion: 'En esta pregunta: {time}',
    keyboardHint: 'Sugerencia: pulsa 1–6 para elegir una respuesta.',
    prompts: {
      matrix: '¿Qué figura completa la matriz?',
      numerical: '¿Qué número continúa la serie?',
      analogy: 'A es a B como C es a ?',
      spatial: '¿Qué figura continúa la secuencia?',
    },
    diagramAlts: {
      matrix: 'Matriz 3×3 con la casilla inferior derecha sin completar',
      analogy: 'Analogía visual: A se transforma en B, C se transforma en ?',
      sequence: 'Secuencia de figuras por completar',
    },
    figureParts: {
      shape: 'Figura: {value}',
      fill: 'Relleno: {value}',
      rotation: 'Rotación: {degrees}°',
      pips: 'Puntos: {count}',
    },
    shapes: {
      circle: 'círculo',
      square: 'cuadrado',
      triangle: 'triángulo',
      diamond: 'rombo',
      hexagon: 'hexágono',
      arrow: 'flecha',
      flag: 'bandera',
    },
    fills: {
      outline: 'contorno',
      solid: 'sólido',
      stripe: 'rayas',
    },
    optionLabel: 'Opción {letter}',
    previous: 'Anterior',
    next: 'Siguiente',
    finish: 'Ver el resultado',
    submitNow: 'Entregar el test',
    confirmTitle: '¿Entregar el test?',
    confirmAllAnswered: 'Has respondido a todas las preguntas. ¿Quieres ver tu informe ahora mismo?',
    confirmUnanswered:
      'Preguntas sin responder: {count}. Las preguntas en blanco contarán como incorrectas. ¿Entregar de todos modos?',
    confirmSubmit: 'Entregar y ver el resultado',
    confirmCancel: 'Seguir con el test',
    timeUpTitle: 'Se acabó el tiempo',
    timeUpBody: 'El tiempo disponible ha terminado. Estamos preparando tu informe con las respuestas registradas.',
  },
  results: {
    eyebrow: 'Informe de razonamiento',
    title: 'Este es tu resultado.',
    timedOutNotice: 'Tiempo agotado: las preguntas sin responder se han contado como incorrectas.',
    scoreLabel: 'Estimación de IQ',
    scoreNotAvailable: 'No estimable',
    ciLabel: 'Intervalo de confianza del 95%',
    percentileLabel: 'Percentil estimado',
    percentileValue: '{value}°',
    lowDataNotice:
      'Has respondido a {answered} de {total} preguntas. Hacen falta al menos 6 respuestas para calcular una estimación de IQ: aquí tienes igualmente la puntuación bruta y la precisión.',
    scaleNote: 'Escala de media 100 · desviación estándar 15',
    disclaimerTitle: 'Lee antes de interpretarlo',
    disclaimerBody:
      'Esta es una estimación orientativa del razonamiento medido por 30 ítems originales, no un IQ clínico. El intervalo del 95% muestra la incertidumbre del modelo; la edad, la educación, el sueño y la familiaridad con los tests influyen en el rendimiento. Para una evaluación psicométrica, acude a un profesional (WAIS, Stanford-Binet).',
    methodButton: 'Cómo funciona el cálculo',
    metrics: {
      raw: 'Respuestas correctas',
      rawValue: '{correct} / {total}',
      accuracy: 'Precisión',
      accuracyValue: '{percent}%',
      answered: 'Preguntas respondidas',
      answeredValue: '{answered} / {total}',
      meanTime: 'Tiempo medio por respuesta',
      totalTime: 'Tiempo total en las preguntas',
    },
    categoriesTitle: 'Precisión por área',
    categoriesLead: 'Pocas preguntas por área: las diferencias deben leerse como indicios, no como diagnósticos.',
    categoryValue: '{correct}/{total} correctas',
    categoryPercent: '{percent}%',
    downloadsTitle: 'Llévate el informe',
    downloadsLead:
      'Descarga los datos, una imagen para compartir o una versión imprimible en PDF. También puedes instalar la app para usarla sin conexión.',
    downloadJson: 'Informe JSON',
    downloadPng: 'Imagen PNG',
    printPdf: 'Imprimir / PDF',
    installApp: 'Instalar la app',
    emailTitle: '¿Quieres el informe en tu bandeja de entrada?',
    emailLead:
      'Campo opcional. Si el servicio de correo está configurado, enviamos solo el resumen de la puntuación. Sin boletines ni cuentas.',
    emailLabel: 'Dirección de correo electrónico (opcional)',
    emailPlaceholder: 'nombre@ejemplo.com',
    emailButton: 'Enviar el informe',
    emailSending: 'Enviando…',
    emailSuccess: '¡Informe enviado! Revisa tu bandeja de entrada (también el spam).',
    emailInvalid: 'Introduce una dirección de correo electrónico válida.',
    emailUnavailable:
      'Envío por correo no configurado en esta versión. No pasa nada: usa la descarga o copia el resumen de aquí abajo.',
    emailChecking: 'Comprobando el servicio de correo…',
    emailFailed: 'No hemos podido enviar el correo. De todos modos, puedes descargar o copiar el informe.',
    emailRateLimited: 'Demasiados intentos seguidos. Espera un minuto o descarga el informe.',
    emailFallbackTitle: 'El informe sigue siendo tuyo',
    emailFallbackBody: 'Copia el resumen, descárgalo en JSON/PNG o imprímelo en PDF: funciona incluso sin conexión.',
    copySummary: 'Copiar resumen',
    copiedSummary: 'Resumen copiado al portapapeles.',
    copyFailed: 'No se pudo copiar: selecciona el texto y cópialo manualmente.',
    reviewTitle: 'Revisa tus respuestas',
    reviewLead: 'Abre una pregunta para ver la solución y la explicación.',
    reviewUnanswered: 'Sin responder',
    reviewCorrect: 'Correcta',
    reviewIncorrect: 'Incorrecta',
    reviewYourAnswer: 'Tu respuesta: {answer}',
    reviewCorrectAnswer: 'Respuesta correcta: {answer}',
    reviewTime: 'Tiempo: {time}',
    newTest: 'Hacer un test nuevo',
    home: 'Volver al inicio',
    toastJson: 'Informe JSON descargado.',
    toastPng: 'Imagen del informe descargada.',
    toastError: 'No se pudo descargar. Inténtalo de nuevo o usa Imprimir/PDF.',
  },
  download: {
    title: 'Descarga IQ Test',
    subtitle: 'Instala la app en tu dispositivo y llévate tus informes a todas partes.',
    installTitle: 'Instala la app',
    installBody:
      'Funciona a pantalla completa, se inicia desde la pantalla de inicio y sigue funcionando sin conexión después de la primera visita.',
    installCta: 'Instalar ahora',
    installed: 'App instalada. Estás usando el modo independiente.',
    iosTitle: 'iPhone e iPad (Safari)',
    iosSteps: [
      'Toca el botón Compartir en la barra de Safari.',
      'Desplázate y elige “Añadir a pantalla de inicio”.',
      'Toca “Añadir”: IQ Test aparecerá entre tus apps.',
    ],
    androidTitle: 'Android (Chrome)',
    androidSteps: [
      'Abre el menú con los tres puntos de arriba a la derecha.',
      'Toca “Instalar app” o “Añadir a pantalla de inicio”.',
      'Confirma: IQ Test estará entre las apps del teléfono.',
    ],
    desktopTitle: 'Computadora (Chrome o Edge)',
    desktopSteps: [
      'Busca el icono de instalación en la barra de direcciones.',
      'También puedes usar el menú del navegador → “Instalar IQ Test” o “App”.',
      'Confirma para abrir IQ Test en una ventana propia.',
    ],
    otherTitle: 'Otros navegadores',
    otherBody:
      'Safari en Mac: menú Archivo → “Añadir al Dock”. Firefox no permite instalar PWA: usa Chrome o Edge para instalar la app o sigue en el navegador.',
    reportTitle: 'Informe del test',
    reportBody:
      'Descarga tu informe en JSON, como imagen PNG o en PDF. Si aún no has completado el test, responde primero a las 30 preguntas.',
    reportJson: 'Descargar JSON',
    reportPng: 'Descargar PNG',
    reportPrint: 'Imprimir / PDF',
    noReport: 'No hay resultados disponibles: completa el test para descargar el informe.',
    offlineReady: 'App lista para usarse sin conexión.',
    close: 'Cerrar',
  },
  questionExplanations: {
    'matrix-01':
      'En cada fila y en cada columna aparecen una vez el círculo, el cuadrado y el triángulo, todos solo con contorno. En la tercera fila falta el cuadrado.',
    'matrix-02':
      'Las formas son constantes por columna (círculo, cuadrado, triángulo), mientras que el relleno cambia por fila: contorno, relleno sólido y rayas. Falta el triángulo a rayas.',
    'matrix-03':
      'En cada fila, la secuencia círculo relleno – cuadrado con contorno – triángulo a rayas se desplaza una posición hacia la izquierda. La casilla que falta es, por tanto, el cuadrado con contorno.',
    'matrix-04':
      'El triángulo gira 90° en sentido horario en cada paso a lo largo de filas y columnas. Después de 270° vuelve a 0° (orientación inicial), con contorno.',
    'matrix-05':
      'Las formas se desplazan una posición a la izquierda en cada fila; los puntos aumentan de uno en uno en cada paso de izquierda a derecha y de arriba abajo. Hace falta un cuadrado con 4 puntos.',
    'matrix-06':
      'La forma depende de la columna (círculo, cuadrado, triángulo) y el relleno de la fila (contorno, relleno sólido, rayas). Los puntos se suman: en la última columna 2 + 3 = 5 y en la última fila 2 + 3 = 5. Falta el triángulo a rayas con 5 puntos.',
    'matrix-07':
      'Los triángulos giran 90° por fila y por columna (falta 0°); en cada fila y en cada columna aparecen una vez contorno, relleno sólido y rayas, y los puntos siguen un cuadrado latino (1, 2, 3 por fila y columna). La casilla que falta es el triángulo relleno a 0° con 1 punto.',
    'matrix-08':
      'Las formas siguen un patrón latino (flecha, triángulo, bandera): en la tercera fila falta el triángulo. El relleno va por fila (la tercera es a rayas), los puntos por columna (la tercera tiene 3 puntos) y la rotación aumenta de 90° en 90° a lo largo de filas y columnas (270° + 90° = 0°).',
    'numeric-01': 'Cada número es el doble del anterior: 48 × 2 = 96.',
    'numeric-02': 'Son los cuadrados de los números naturales: 1², 2², 3², 4², 5². El siguiente es 6² = 36.',
    'numeric-03': 'Cada número se obtiene dividiendo el anterior entre 3: 81 → 27 → 9 → 3 → 1.',
    'numeric-04': 'Las diferencias crecen de 2 en 2: +3, +5, +7, +9. La próxima es +11: 26 + 11 = 37.',
    'numeric-05':
      'Cada número es la suma de los dos anteriores: 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13. El siguiente es 8 + 13 = 21.',
    'numeric-06': 'Se multiplica sucesivamente por 2, 3, 4 y 5, y luego por 6: 120 × 6 = 720.',
    'numeric-07':
      'La regla alterna +3 y −2: 7 + 3 = 10, 10 − 2 = 8, 8 + 3 = 11, 11 − 2 = 9, 9 + 3 = 12. Después del 12 se resta 2: 10.',
    'numeric-08':
      'Los términos siguen n² × (n + 1): 1²·2 = 2, 2²·3 = 12, 3²·4 = 36, 4²·5 = 80, 5²·6 = 150. Para n = 6: 36 × 7 = 252. De forma alternativa, las diferencias 10, 24, 44 y 70 aumentan en 14, 20 y 26 (cada vez 6 más), así que la siguiente diferencia es 102 y 150 + 102 = 252.',
    'analogy-01':
      'La transformación solo cambia el relleno, de contorno a relleno sólido, y deja la misma forma. El cuadrado con contorno se convierte en un cuadrado relleno.',
    'analogy-02':
      'La relación añade 2 puntos manteniendo la forma y el relleno: de 1 a 3. El triángulo a rayas con 1 punto se convierte en un triángulo a rayas con 3 puntos.',
    'analogy-03':
      'La relación hace dos cosas: convierte el contorno en relleno sólido y añade 2 puntos. El círculo con contorno se convierte en un círculo relleno con 2 puntos.',
    'analogy-04':
      'La flecha pasa de contorno a relleno y gira 90° en sentido horario. Por tanto, el triángulo con contorno se convierte en un triángulo relleno girado 90°.',
    'analogy-05':
      'El relleno se invierte (de relleno sólido a contorno) y los puntos aumentan en 2: de 1 a 3. Aplicado al rombo relleno con 2 puntos da un rombo con contorno y 4 puntos.',
    'analogy-06':
      'La transformación cambia el relleno sólido por rayas, gira 90° y añade 2 puntos. La flecha rellena con 1 punto se convierte en una flecha a rayas, girada 90°, con 3 puntos.',
    'analogy-07':
      'La transformación cambia el relleno sólido por contorno, gira 90° y añade 2 puntos. El triángulo relleno con 1 punto se convierte en un triángulo con contorno, girado 90°, con 3 puntos.',
    'spatial-01':
      'La flecha gira 90° en sentido horario en cada paso: 0°, 90°, 180°, 270°. Después de 270° vuelve a 0°, con contorno.',
    'spatial-02':
      'La secuencia repite el ciclo círculo → cuadrado → triángulo, con 1, 2 y 3 puntos. Después del cuadrado con 2 puntos viene el triángulo relleno con 3 puntos.',
    'spatial-03':
      'El triángulo gira 45° en sentido horario en cada paso y alterna contorno y relleno. Después del triángulo con contorno a 180° viene el triángulo relleno a 225°.',
    'spatial-04':
      'La flecha gira 45° en sentido horario, el relleno sigue el ciclo contorno → relleno → rayas y los puntos aumentan de 1 en 1. Después de la flecha rellena a 180° con 4 puntos viene la flecha a 225° con rayas y 5 puntos.',
    'spatial-05':
      'Las formas se alternan (flecha, triángulo), giran 45° en sentido horario en cada paso y los puntos siguen 1, 2, 1, 2… Después de la flecha a 180° con 1 punto viene el triángulo relleno a 225° con 2 puntos.',
    'spatial-06':
      'La forma sigue el ciclo bandera → flecha → triángulo, el relleno contorno → relleno → rayas y la rotación aumenta de 45° en 45°. Después de la flecha rellena a 180° viene el triángulo a rayas girado 225°.',
    'spatial-07':
      'La secuencia entrelaza dos patrones. En los pasos impares (1.º, 3.º y 5.º), la flecha con contorno gira 90° y gana un punto (1, 2, 3). En los pasos pares (2.º, 4.º y 6.º), el triángulo gira 45°, alterna relleno → rayas → contorno y gana un punto (2, 3, 4). La sexta figura es, por tanto, el triángulo con contorno, girado 180°, con 4 puntos.',
  },
};
