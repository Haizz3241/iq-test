import type { Locale } from '../src/i18n/config';

export interface EmailCategoryCopy {
  readonly matrix: string;
  readonly numerical: string;
  readonly analogy: string;
  readonly spatial: string;
}

export interface EmailCopy {
  readonly subject: string;
  readonly preheader: string;
  readonly title: string;
  readonly intro: string;
  readonly scoreLabel: string;
  readonly ciLabel: string;
  readonly percentileLabel: string;
  readonly rawLabel: string;
  readonly accuracyLabel: string;
  readonly answeredLabel: string;
  readonly categoriesLabel: string;
  readonly notEstimable: string;
  readonly timedOutNote: string;
  readonly disclaimer: string;
  readonly footer: string;
  readonly categories: EmailCategoryCopy;
}

export const EMAIL_COPY: Readonly<Record<Locale, EmailCopy>> = {
  it: {
    subject: 'Il tuo report IQ Test',
    preheader: 'La tua stima IQ e l’analisi per area, in un unico riepilogo.',
    title: 'Il tuo report IQ Test',
    intro: 'Grazie per aver completato il test. Ecco il riepilogo del tuo risultato.',
    scoreLabel: 'Stima IQ',
    ciLabel: 'Intervallo di confidenza 95%',
    percentileLabel: 'Percentile stimato',
    rawLabel: 'Risposte corrette',
    accuracyLabel: 'Accuratezza',
    answeredLabel: 'Domande risposte',
    categoriesLabel: 'Accuratezza per area',
    notEstimable: 'Stima non disponibile: rispondi ad almeno 6 domande per ottenere una stima IQ.',
    timedOutNote: 'Tempo scaduto: le domande senza risposta sono state conteggiate come non corrette.',
    disclaimer:
      'IQ Test è uno strumento di allenamento e auto-esplorazione. Non è un test clinico e non sostituisce una valutazione professionale.',
    footer: 'IQ Test · Stima indicativa, non clinica · Messaggio generato automaticamente.',
    categories: {
      matrix: 'Matrici logiche',
      numerical: 'Ragionamento numerico',
      analogy: 'Analogie astratte',
      spatial: 'Relazioni spaziali',
    },
  },
  en: {
    subject: 'Your IQ Test report',
    preheader: 'Your estimated IQ and category breakdown in one summary.',
    title: 'Your IQ Test report',
    intro: 'Thanks for completing the test. Here is a summary of your result.',
    scoreLabel: 'Estimated IQ',
    ciLabel: '95% confidence interval',
    percentileLabel: 'Estimated percentile',
    rawLabel: 'Correct answers',
    accuracyLabel: 'Accuracy',
    answeredLabel: 'Questions answered',
    categoriesLabel: 'Accuracy by area',
    notEstimable: 'Estimate unavailable: answer at least 6 questions to get an IQ estimate.',
    timedOutNote: 'Time expired: unanswered questions were counted as not correct.',
    disclaimer:
      'IQ Test is a practice and self-exploration tool. It is not a clinical test and does not replace a professional assessment.',
    footer: 'IQ Test · Indicative, non-clinical estimate · Automatically generated message.',
    categories: {
      matrix: 'Logical matrices',
      numerical: 'Numerical reasoning',
      analogy: 'Abstract analogies',
      spatial: 'Spatial relations',
    },
  },
  es: {
    subject: 'Tu informe de IQ Test',
    preheader: 'Tu IQ estimado y el desglose por área en un solo resumen.',
    title: 'Tu informe de IQ Test',
    intro: 'Gracias por completar el test. Este es el resumen de tu resultado.',
    scoreLabel: 'IQ estimado',
    ciLabel: 'Intervalo de confianza del 95%',
    percentileLabel: 'Percentil estimado',
    rawLabel: 'Respuestas correctas',
    accuracyLabel: 'Precisión',
    answeredLabel: 'Preguntas respondidas',
    categoriesLabel: 'Precisión por área',
    notEstimable: 'Estimación no disponible: responde al menos 6 preguntas para obtener una estimación de IQ.',
    timedOutNote: 'Tiempo agotado: las preguntas sin respuesta se contaron como incorrectas.',
    disclaimer:
      'IQ Test es una herramienta de práctica y autoconocimiento. No es una prueba clínica ni sustituye una valoración profesional.',
    footer: 'IQ Test · Estimación orientativa y no clínica · Mensaje generado automáticamente.',
    categories: {
      matrix: 'Matrices lógicas',
      numerical: 'Razonamiento numérico',
      analogy: 'Analogías abstractas',
      spatial: 'Relaciones espaciales',
    },
  },
  fr: {
    subject: 'Ton rapport IQ Test',
    preheader: 'Ton QI estimé et le détail par domaine dans un seul résumé.',
    title: 'Ton rapport IQ Test',
    intro: 'Merci d’avoir terminé le test. Voici le résumé de ton résultat.',
    scoreLabel: 'QI estimé',
    ciLabel: 'Intervalle de confiance à 95 %',
    percentileLabel: 'Centile estimé',
    rawLabel: 'Bonnes réponses',
    accuracyLabel: 'Précision',
    answeredLabel: 'Questions répondues',
    categoriesLabel: 'Précision par domaine',
    notEstimable: 'Estimation indisponible : réponds à au moins 6 questions pour obtenir une estimation du QI.',
    timedOutNote: 'Temps écoulé : les questions sans réponse ont été comptées comme fausses.',
    disclaimer:
      'IQ Test est un outil d’entraînement et d’exploration personnelle. Ce n’est pas un test clinique et il ne remplace pas une évaluation professionnelle.',
    footer: 'IQ Test · Estimation indicative et non clinique · Message généré automatiquement.',
    categories: {
      matrix: 'Matrices logiques',
      numerical: 'Raisonnement numérique',
      analogy: 'Analogies abstraites',
      spatial: 'Relations spatiales',
    },
  },
  de: {
    subject: 'Dein IQ-Test-Bericht',
    preheader: 'Dein geschätzter IQ und die Auswertung nach Bereichen in einer Übersicht.',
    title: 'Dein IQ-Test-Bericht',
    intro: 'Vielen Dank, dass du den Test abgeschlossen hast. Hier ist die Zusammenfassung deines Ergebnisses.',
    scoreLabel: 'Geschätzter IQ',
    ciLabel: '95%-Konfidenzintervall',
    percentileLabel: 'Geschätztes Perzentil',
    rawLabel: 'Richtige Antworten',
    accuracyLabel: 'Genauigkeit',
    answeredLabel: 'Beantwortete Fragen',
    categoriesLabel: 'Genauigkeit nach Bereich',
    notEstimable: 'Schätzung nicht verfügbar: Beantworte mindestens 6 Fragen, um eine IQ-Schätzung zu erhalten.',
    timedOutNote: 'Zeit abgelaufen: Unbeantwortete Fragen wurden als falsch gewertet.',
    disclaimer:
      'IQ Test ist ein Übungs- und Selbsterkundungstool. Es ist kein klinischer Test und ersetzt keine professionelle Beurteilung.',
    footer: 'IQ Test · Richtwert ohne klinische Aussagekraft · Automatisch generierte Nachricht.',
    categories: {
      matrix: 'Logische Matrizen',
      numerical: 'Numerisches Denken',
      analogy: 'Abstrakte Analogien',
      spatial: 'Räumliche Beziehungen',
    },
  },
  pt: {
    subject: 'Seu relatório do IQ Test',
    preheader: 'Seu QI estimado e o desempenho por área em um único resumo.',
    title: 'Seu relatório do IQ Test',
    intro: 'Obrigado por concluir o teste. Aqui está o resumo do seu resultado.',
    scoreLabel: 'QI estimado',
    ciLabel: 'Intervalo de confiança de 95%',
    percentileLabel: 'Percentil estimado',
    rawLabel: 'Respostas corretas',
    accuracyLabel: 'Precisão',
    answeredLabel: 'Perguntas respondidas',
    categoriesLabel: 'Precisão por área',
    notEstimable: 'Estimativa indisponível: responda a pelo menos 6 perguntas para obter uma estimativa de QI.',
    timedOutNote: 'Tempo esgotado: as perguntas sem resposta foram contadas como incorretas.',
    disclaimer:
      'O IQ Test é uma ferramenta de prática e autoconhecimento. Não é um teste clínico e não substitui uma avaliação profissional.',
    footer: 'IQ Test · Estimativa indicativa e não clínica · Mensagem gerada automaticamente.',
    categories: {
      matrix: 'Matrizes lógicas',
      numerical: 'Raciocínio numérico',
      analogy: 'Analogias abstratas',
      spatial: 'Relações espaciais',
    },
  },
  zh: {
    subject: '你的 IQ Test 报告',
    preheader: '一份汇总：估算 IQ 与各领域准确率。',
    title: '你的 IQ Test 报告',
    intro: '感谢完成测试。以下是你的结果摘要。',
    scoreLabel: '估算 IQ',
    ciLabel: '95% 置信区间',
    percentileLabel: '估算百分位',
    rawLabel: '答对题数',
    accuracyLabel: '准确率',
    answeredLabel: '已作答题数',
    categoriesLabel: '各领域准确率',
    notEstimable: '无法估算：至少回答 6 道题才能获得 IQ 估算。',
    timedOutNote: '时间到：未作答的题目按错误计。',
    disclaimer: 'IQ Test 是练习与自我探索工具，并非临床测试，也不能替代专业评估。',
    footer: 'IQ Test · 参考性非临床估算 · 此邮件由系统自动生成。',
    categories: {
      matrix: '逻辑矩阵',
      numerical: '数字推理',
      analogy: '抽象类比',
      spatial: '空间关系',
    },
  },
  ja: {
    subject: 'IQ Test レポート',
    preheader: '推定IQと分野別の結果を1つの概要にまとめました。',
    title: 'IQ Test レポート',
    intro: 'テストを完了していただきありがとうございます。結果の概要は以下のとおりです。',
    scoreLabel: '推定IQ',
    ciLabel: '95%信頼区間',
    percentileLabel: '推定パーセンタイル',
    rawLabel: '正解数',
    accuracyLabel: '正答率',
    answeredLabel: '解答した問題数',
    categoriesLabel: '分野別の正答率',
    notEstimable: '推定できません：IQを推定するには6問以上に解答してください。',
    timedOutNote: '時間切れ：未解答の問題は不正解として集計されました。',
    disclaimer: 'IQ Test は練習と自己理解のためのツールです。臨床テストではなく、専門家による評価の代わりにはなりません。',
    footer: 'IQ Test · 参考値（非臨床的推定） · このメッセージは自動送信されました。',
    categories: {
      matrix: '論理マトリクス',
      numerical: '数的推論',
      analogy: '抽象アナロジー',
      spatial: '空間関係',
    },
  },
  ar: {
    subject: 'تقرير اختبار IQ',
    preheader: 'تقدير الذكاء والتفصيل حسب المجالات في ملخص واحد.',
    title: 'تقرير اختبار IQ',
    intro: 'شكرًا لإكمالك الاختبار. إليك ملخص نتيجتك.',
    scoreLabel: 'تقدير الذكاء IQ',
    ciLabel: 'فترة الثقة 95%',
    percentileLabel: 'المئين المقدّر',
    rawLabel: 'الإجابات الصحيحة',
    accuracyLabel: 'الدقة',
    answeredLabel: 'الأسئلة المُجابة',
    categoriesLabel: 'الدقة حسب المجال',
    notEstimable: 'التقدير غير متاح: أجب عن 6 أسئلة على الأقل للحصول على تقدير IQ.',
    timedOutNote: 'انتهى الوقت: عُدّت الأسئلة غير المُجابة خاطئة.',
    disclaimer:
      'IQ Test أداة للتدريب والاستكشاف الذاتي، وليس اختبارًا سريريًا ولا يغني عن تقييم مهني متخصص.',
    footer: 'IQ Test · تقدير إرشادي غير سريري · رسالة أُنشئت تلقائيًا.',
    categories: {
      matrix: 'المصفوفات المنطقية',
      numerical: 'الاستدلال العددي',
      analogy: 'القياسات المجردة',
      spatial: 'العلاقات المكانية',
    },
  },
};
