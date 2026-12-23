import type { Messages } from './it';

/**
 * Portuguese (pt) — Brazilian Portuguese, natural and friendly ("você").
 * Same keys, array lengths and shapes as the Italian source locale.
 */
export const messages: Messages = {
  meta: {
    title: 'IQ Test — Descubra como a sua mente raciocina',
    description:
      'Teste de raciocínio original: 30 perguntas, 4 áreas cognitivas, 25 minutos. Sem cadastro, relatório para baixar e estimativa de QI com intervalo de confiança.',
    testTitle: 'IQ Test — Teste em andamento',
    resultsTitle: 'IQ Test — Seu relatório',
  },
  brand: {
    name: 'IQ Test',
    tagline: 'Raciocínio, não rótulos.',
  },
  common: {
    download: 'Baixar',
    close: 'Fechar',
    cancel: 'Cancelar',
    next: 'Avançar',
    previous: 'Voltar',
    backHome: 'Voltar ao início',
  },
  language: {
    label: 'Idioma',
  },
  home: {
    eyebrow: 'Teste de raciocínio · 30 perguntas · 25 minutos',
    titleTop: 'Quão afiado é',
    titleAccent: 'o seu raciocínio?',
    titleBottom: 'Descubra de verdade.',
    lead: 'Um teste original de lógica, números, analogias e espaço. Sem cadastro, sem promessa mágica: só perguntas bem construídas e um relatório transparente.',
    primaryCta: 'Começar o teste',
    secondaryCta: 'Como funciona',
    trustNoSignup: 'Zero cadastros',
    trustOriginal: '30 itens originais',
    trustTransparent: 'Pontuação explicada',
    previewEyebrow: 'Prévia do teste',
    previewCaption: 'Matrizes, sequências, analogias e rotações: quatro modos de testar o raciocínio.',
    resumeTitle: 'Você tem um teste em andamento',
    resumeBody: 'Retome de onde parou: o cronômetro não para.',
    resumeCta: 'Retomar o teste',
    lastResultTitle: 'Seu último resultado está pronto',
    lastResultBody: 'Você pode rever o relatório, baixá-lo ou começar um novo teste.',
    lastResultCta: 'Abrir o relatório',
    stats: [
      { value: '30', label: 'perguntas originais' },
      { value: '4', label: 'áreas de raciocínio' },
      { value: '25', label: 'minutos disponíveis' },
      { value: '9', label: 'idiomas, inclusive RTL' },
    ],
    areasEyebrow: 'O que você vai resolver',
    areasTitle: 'Quatro famílias, um só objetivo: raciocinar.',
    areasLead:
      'Nada de perguntas de cultura geral nem pegadinhas. Cada item pede para você descobrir uma regra e aplicá-la.',
    categories: {
      matrix: {
        name: 'Matrizes lógicas',
        description: 'Complete grades 3×3 descobrindo como mudam forma, preenchimento, rotação e pontos.',
      },
      numerical: {
        name: 'Raciocínio numérico',
        description: 'Encontre o número que continua séries construídas com diferenças, produtos, quadrados e padrões alternados.',
      },
      analogy: {
        name: 'Analogias abstratas',
        description: 'Perceba a transformação entre duas figuras e aplique-a a um novo par. Nenhum vocabulário é necessário.',
      },
      spatial: {
        name: 'Relações espaciais',
        description: 'Acompanhe rotações, ciclos e sequências intercaladas para descobrir qual figura vem depois.',
      },
    },
    methodEyebrow: 'Transparência',
    methodTitle: 'Uma pontuação, não um rótulo.',
    methodLead: 'A estimativa de QI nasce das suas respostas com um modelo estatístico explícito, não de uma tabela secreta.',
    methodPoints: [
      {
        title: 'Modelo declarado',
        body: 'Um modelo logístico de 3 parâmetros (EAP-3PL-v1) com dificuldade dos itens derivada de uma rubrica do projeto e probabilidade de acerto por chute igual a 1/6.',
      },
      {
        title: 'Incerteza visível',
        body: 'Além da estimativa, mostramos sempre o intervalo de confiança de 95%: pontuações próximas não são diferenças reais.',
      },
      {
        title: 'Limites claros',
        body: 'Não é um teste clínico nem um instrumento padronizado: WAIS e Stanford-Binet exigem aplicação e normas profissionais.',
      },
    ],
    methodMore: 'Leia o método completo',
    methodModalTitle: 'Como calculamos a estimativa',
    methodModalLead: 'A pontuação é reproduzível: mesmas respostas, mesmo resultado.',
    methodModalSteps: [
      'Pontuação bruta: contam as respostas corretas entre 30. Perguntas sem resposta valem 0.',
      'Modelo: cada item tem dificuldade b = −1,6 + 0,55 × pontuação de rubrica (0–6); a probabilidade de resposta correta segue uma curva logística 3PL com a = 1,35 e tentativas aleatórias c = 1/6.',
      'Estimativa: a partir da priori N(0,1) e das respostas, calcula-se a distribuição a posteriori de θ; IQ = 100 + 15θ. Mostramos a média posterior, o intervalo de 95% e o percentil.',
      'Confiabilidade: são necessárias pelo menos 6 respostas. O tempo não altera a estimativa; o limite de 25 minutos faz com que as perguntas não respondidas valham como incorretas.',
    ],
    methodModalNote:
      'A estimativa é indicativa e não substitui uma avaliação clínica. Os parâmetros são do projeto e não foram normatizados em uma população: o teste serve para praticar e se comparar, não para diagnosticar.',
    methodModalClose: 'Entendi',
    howEyebrow: 'Como funciona',
    howTitle: 'Do primeiro clique ao relatório em três passos.',
    steps: [
      {
        title: 'Comece sem conta',
        body: 'Escolha o idioma, clique em “Começar o teste” e vá em frente. Sem e-mail, sem perfil.',
      },
      {
        title: 'Responda com calma',
        body: 'Você tem 25 minutos e pode navegar entre as perguntas. O cronômetro e o progresso ficam salvos no dispositivo.',
      },
      {
        title: 'Leia, baixe, compartilhe',
        body: 'Receba estimativa, intervalo, acurácia por área e explicações. Exporte em JSON, PNG ou PDF ou envie o relatório por e-mail, se o serviço estiver ativo.',
      },
    ],
    faqEyebrow: 'Perguntas frequentes',
    faqTitle: 'Antes de começar.',
    faq: [
      {
        q: 'O resultado é um QI clínico de verdade?',
        a: 'Não. É uma estimativa indicativa do raciocínio medido por este teste original, com um intervalo de confiança. Um diagnóstico ou um QI clínico exige instrumentos padronizados como WAIS ou Stanford-Binet, aplicados por um profissional.',
      },
      {
        q: 'Preciso de conta ou deixar meu e-mail?',
        a: 'Não. O teste começa na hora e os dados ficam no navegador. O e-mail é opcional e serve apenas para receber o relatório, se o serviço de envio estiver configurado.',
      },
      {
        q: 'Posso instalar no celular ou no computador?',
        a: 'Sim. É uma PWA: pelo botão “Baixar” você pode instalá-la no Chrome/Edge (desktop e Android) e adicioná-la à Tela de Início no iPhone/iPad seguindo as instruções guiadas. Depois da primeira visita, funciona até offline.',
      },
      {
        q: 'O cronômetro influencia na pontuação?',
        a: 'O tempo não altera diretamente a estimativa de QI. O limite de 25 minutos existe para evitar consultas externas; quando acaba, as perguntas sem resposta contam como incorretas. O tempo médio é mostrado apenas como informação.',
      },
      {
        q: 'Por que não há perguntas de vocabulário?',
        a: 'Para reduzir diferenças linguísticas e culturais. As analogias são visuais e abstratas: a dificuldade está no raciocínio, não no conhecimento das palavras.',
      },
      {
        q: 'Meus dados são enviados para algum lugar?',
        a: 'Não, a menos que você escolha enviar o relatório por e-mail. Respostas e resultados ficam salvos apenas no localStorage do navegador; o eventual envio contém só o resumo do relatório e o endereço que você digitar.',
      },
    ],
    finalTitle: 'Pronto para descobrir como você raciocina?',
    finalBody: 'Sem cadastro. Só você, 30 perguntas e 25 minutos.',
    finalCta: 'Começar agora',
  },
  footer: {
    disclaimer:
      'O IQ Test é uma ferramenta de treino e autoconhecimento. Não é um teste clínico e não substitui uma avaliação profissional.',
    privacy: 'Os dados ficam no seu dispositivo. Sem rastreamento, sem conta.',
    method: 'Método e pontuação',
  },
  test: {
    questionOf: 'Pergunta {current} de {total}',
    timeLeft: 'Tempo restante',
    timeOnQuestion: 'Nesta pergunta: {time}',
    keyboardHint: 'Dica: pressione 1–6 para escolher uma resposta.',
    prompts: {
      matrix: 'Qual figura completa a matriz?',
      numerical: 'Qual número continua a série?',
      analogy: 'A está para B assim como C está para ?',
      spatial: 'Qual figura continua a sequência?',
    },
    diagramAlts: {
      matrix: 'Matriz 3×3 com a casa inferior direita faltando',
      analogy: 'Analogia visual: A se transforma em B, C se transforma em ?',
      sequence: 'Sequência de figuras para completar',
    },
    figureParts: {
      shape: 'Figura: {value}',
      fill: 'Preenchimento: {value}',
      rotation: 'Rotação: {degrees}°',
      pips: 'Pontos: {count}',
    },
    shapes: {
      circle: 'círculo',
      square: 'quadrado',
      triangle: 'triângulo',
      diamond: 'losango',
      hexagon: 'hexágono',
      arrow: 'seta',
      flag: 'bandeirinha',
    },
    fills: {
      outline: 'contorno',
      solid: 'preenchido',
      stripe: 'listrado',
    },
    optionLabel: 'Opção {letter}',
    previous: 'Voltar',
    next: 'Avançar',
    finish: 'Ver o resultado',
    submitNow: 'Entregar o teste',
    confirmTitle: 'Entregar o teste?',
    confirmAllAnswered: 'Você respondeu a todas as perguntas. Quer ver seu relatório agora?',
    confirmUnanswered:
      'Perguntas sem resposta: {count}. As perguntas em branco serão contadas como incorretas. Entregar mesmo assim?',
    confirmSubmit: 'Entregar e ver o resultado',
    confirmCancel: 'Continuar o teste',
    timeUpTitle: 'Tempo esgotado',
    timeUpBody: 'O tempo disponível acabou. Estamos preparando seu relatório com as respostas registradas.',
  },
  results: {
    eyebrow: 'Relatório de raciocínio',
    title: 'Aqui está o seu resultado.',
    timedOutNotice: 'Tempo esgotado: as perguntas sem resposta foram contadas como incorretas.',
    scoreLabel: 'Estimativa de QI',
    scoreNotAvailable: 'Não estimável',
    ciLabel: 'Intervalo de confiança de 95%',
    percentileLabel: 'Percentil estimado',
    percentileValue: '{value}°',
    lowDataNotice:
      'Você respondeu a {answered} de {total} perguntas. São necessárias pelo menos 6 respostas para calcular uma estimativa de QI: aqui você encontra, de todo modo, a pontuação bruta e a acurácia.',
    scaleNote: 'Escala com média 100 · desvio padrão 15',
    disclaimerTitle: 'Leia antes de interpretar',
    disclaimerBody:
      'Esta é uma estimativa indicativa do raciocínio medido por 30 itens originais, não um QI clínico. O intervalo de 95% mostra a incerteza do modelo; idade, escolaridade, sono e familiaridade com testes influenciam o desempenho. Para uma avaliação psicométrica, procure um profissional (WAIS, Stanford-Binet).',
    methodButton: 'Como funciona o cálculo',
    metrics: {
      raw: 'Respostas corretas',
      rawValue: '{correct} / {total}',
      accuracy: 'Acurácia',
      accuracyValue: '{percent}%',
      answered: 'Perguntas respondidas',
      answeredValue: '{answered} / {total}',
      meanTime: 'Tempo médio por resposta',
      totalTime: 'Tempo total nas perguntas',
    },
    categoriesTitle: 'Acurácia por área',
    categoriesLead: 'Poucas perguntas por área: as diferenças devem ser lidas como indícios, não como diagnósticos.',
    categoryValue: '{correct}/{total} corretas',
    categoryPercent: '{percent}%',
    downloadsTitle: 'Leve o relatório com você',
    downloadsLead:
      'Baixe os dados, uma imagem para compartilhar ou uma versão para imprimir em PDF. Você também pode instalar o app para usá-lo offline.',
    downloadJson: 'Relatório JSON',
    downloadPng: 'Imagem PNG',
    printPdf: 'Imprimir / PDF',
    installApp: 'Instalar o app',
    emailTitle: 'Quer o relatório na sua caixa de entrada?',
    emailLead:
      'Campo opcional. Se o serviço de e-mail estiver configurado, enviamos apenas o resumo da pontuação. Sem newsletter, sem conta.',
    emailLabel: 'Endereço de e-mail (opcional)',
    emailPlaceholder: 'nome@exemplo.com',
    emailButton: 'Enviar o relatório',
    emailSending: 'Enviando…',
    emailSuccess: 'Relatório enviado! Confira sua caixa de entrada (inclusive o spam).',
    emailInvalid: 'Digite um endereço de e-mail válido.',
    emailUnavailable:
      'Envio por e-mail não configurado nesta versão. Sem problema: use o download ou copie o resumo abaixo.',
    emailChecking: 'Verificando o serviço de e-mail…',
    emailFailed: 'Não conseguimos enviar o e-mail. Você ainda pode baixar ou copiar o relatório.',
    emailRateLimited: 'Muitas tentativas seguidas. Aguarde um minuto ou baixe o relatório.',
    emailFallbackTitle: 'O relatório é sempre seu',
    emailFallbackBody: 'Copie o resumo, baixe em JSON/PNG ou imprima em PDF: funciona até offline.',
    copySummary: 'Copiar resumo',
    copiedSummary: 'Resumo copiado para a área de transferência.',
    copyFailed: 'Não foi possível copiar: selecione o texto e copie manualmente.',
    reviewTitle: 'Revise as respostas',
    reviewLead: 'Abra uma pergunta para ver a solução e a explicação.',
    reviewUnanswered: 'Sem resposta',
    reviewCorrect: 'Correta',
    reviewIncorrect: 'Incorreta',
    reviewYourAnswer: 'Sua resposta: {answer}',
    reviewCorrectAnswer: 'Resposta correta: {answer}',
    reviewTime: 'Tempo: {time}',
    newTest: 'Fazer um novo teste',
    home: 'Voltar ao início',
    toastJson: 'Relatório JSON baixado.',
    toastPng: 'Imagem do relatório baixada.',
    toastError: 'Falha no download. Tente novamente ou use a impressão/PDF.',
  },
  download: {
    title: 'Baixar o IQ Test',
    subtitle: 'Instale o app no dispositivo e leve seus relatórios com você.',
    installTitle: 'Instalar o app',
    installBody:
      'Funciona em tela cheia, abre a partir da Tela de Início e continua funcionando offline depois da primeira visita.',
    installCta: 'Instalar agora',
    installed: 'App instalado. Você está usando o modo standalone.',
    iosTitle: 'iPhone e iPad (Safari)',
    iosSteps: [
      'Toque no botão Compartilhar na barra do Safari.',
      'Role e escolha “Adicionar à Tela de Início”.',
      'Toque em “Adicionar”: o IQ Test aparecerá entre seus apps.',
    ],
    androidTitle: 'Android (Chrome)',
    androidSteps: [
      'Abra o menu com os três pontinhos no canto superior direito.',
      'Toque em “Instalar app” ou “Adicionar à tela inicial”.',
      'Confirme: o IQ Test estará entre os apps do celular.',
    ],
    desktopTitle: 'Computador (Chrome ou Edge)',
    desktopSteps: [
      'Procure o ícone de instalação na barra de endereços.',
      'Como alternativa: menu do navegador → “Instalar IQ Test” ou “App”.',
      'Confirme para abrir o IQ Test em uma janela dedicada.',
    ],
    otherTitle: 'Outros navegadores',
    otherBody:
      'Safari no Mac: menu Arquivo → “Adicionar ao Dock”. O Firefox não oferece suporte à instalação de PWAs: use Chrome ou Edge para instalar o app ou continue no navegador.',
    reportTitle: 'Relatório do teste',
    reportBody:
      'Baixe seu relatório em JSON, como imagem PNG ou em PDF. Se você ainda não concluiu o teste, primeiro responda às 30 perguntas.',
    reportJson: 'Baixar JSON',
    reportPng: 'Baixar PNG',
    reportPrint: 'Imprimir / PDF',
    noReport: 'Nenhum resultado disponível: conclua o teste para baixar o relatório.',
    offlineReady: 'App pronto para uso offline.',
    close: 'Fechar',
  },
  questionExplanations: {
    'matrix-01':
      'Em cada linha e em cada coluna aparecem uma vez o círculo, o quadrado e o triângulo, todos só com contorno. Na terceira linha falta o quadrado.',
    'matrix-02':
      'As formas são constantes por coluna (círculo, quadrado, triângulo), enquanto o preenchimento muda por linha: contorno, preenchido, listrado. Falta o triângulo listrado.',
    'matrix-03':
      'Cada linha desloca uma posição para a esquerda a sequência círculo preenchido – quadrado com contorno – triângulo listrado. A casa que falta é, portanto, o quadrado com contorno.',
    'matrix-04':
      'O triângulo gira 90° no sentido horário a cada passo ao longo das linhas e das colunas. Depois de 270°, volta a 0° (orientação inicial), com contorno.',
    'matrix-05':
      'As formas se deslocam uma posição para a esquerda em cada linha; os pontos aumentam de um em um da esquerda para a direita e de cima para baixo. Falta um quadrado com 4 pontos.',
    'matrix-06':
      'A forma depende da coluna (círculo, quadrado, triângulo), o preenchimento depende da linha (contorno, preenchido, listrado). Os pontos se somam: na última coluna, 2 + 3 = 5, e na última linha, 2 + 3 = 5. Falta o triângulo listrado com 5 pontos.',
    'matrix-07':
      'Os triângulos giram 90° por linha e por coluna (falta 0°), cada linha e cada coluna contém contorno, preenchido e listrado uma única vez, e os pontos seguem um quadrado latino (1, 2, 3 por linha e por coluna). A casa que falta é o triângulo preenchido a 0° com 1 ponto.',
    'matrix-08':
      'As formas seguem um padrão latino (seta, triângulo, bandeirinha): na terceira linha falta o triângulo. O preenchimento é por linha (a terceira é listrada), os pontos são por coluna (a terceira tem 3 pontos) e a rotação aumenta 90° ao longo das linhas e das colunas (270° + 90° = 0°).',
    'numeric-01': 'Cada número é o dobro do anterior: 48 × 2 = 96.',
    'numeric-02': 'São os quadrados dos números naturais: 1², 2², 3², 4², 5². O próximo é 6² = 36.',
    'numeric-03': 'Cada número é obtido dividindo o anterior por 3: 81 → 27 → 9 → 3 → 1.',
    'numeric-04': 'As diferenças crescem de 2 em 2: +3, +5, +7, +9. A próxima é +11: 26 + 11 = 37.',
    'numeric-05':
      'Cada número é a soma dos dois anteriores: 2 + 3 = 5, 3 + 5 = 8, 5 + 8 = 13. O próximo é 8 + 13 = 21.',
    'numeric-06': 'Multiplica-se sucessivamente por 2, 3, 4, 5 e depois 6: 120 × 6 = 720.',
    'numeric-07':
      'A regra alterna +3 e −2: 7 + 3 = 10, 10 − 2 = 8, 8 + 3 = 11, 11 − 2 = 9, 9 + 3 = 12. Depois do 12, subtrai-se 2: 10.',
    'numeric-08':
      'Os termos seguem n² × (n + 1): 1²·2 = 2, 2²·3 = 12, 3²·4 = 36, 4²·5 = 80, 5²·6 = 150. Para n = 6: 36 × 7 = 252. Como alternativa, as diferenças 10, 24, 44, 70 crescem em 14, 20, 26, então a próxima diferença é 102 e 150 + 102 = 252.',
    'analogy-01':
      'A transformação muda apenas o preenchimento de contorno para preenchido, mantendo a mesma forma. O quadrado com contorno vira um quadrado preenchido.',
    'analogy-02':
      'A relação acrescenta 2 pontos mantendo forma e preenchimento: de 1 para 3. O triângulo listrado com 1 ponto vira um triângulo listrado com 3 pontos.',
    'analogy-03':
      'A relação faz duas coisas: transforma contorno em preenchido e acrescenta 2 pontos. O círculo com contorno vira um círculo preenchido com 2 pontos.',
    'analogy-04':
      'A seta passa de contorno para preenchida e gira 90° no sentido horário. O triângulo com contorno vira, portanto, um triângulo preenchido girado 90°.',
    'analogy-05':
      'O preenchimento se inverte (preenchido → contorno) e os pontos aumentam em 2: 1 → 3. Aplicado ao losango preenchido com 2 pontos, dá um losango com contorno e 4 pontos.',
    'analogy-06':
      'A transformação troca preenchido por listrado, gira 90° e acrescenta 2 pontos. A seta preenchida com 1 ponto vira uma seta listrada, girada 90°, com 3 pontos.',
    'analogy-07':
      'A transformação troca preenchido por contorno, gira 90° e acrescenta 2 pontos. O triângulo preenchido com 1 ponto vira um triângulo com contorno, girado 90°, com 3 pontos.',
    'spatial-01':
      'A seta gira 90° no sentido horário a cada passagem: 0°, 90°, 180°, 270°. Depois de 270°, volta a 0°, com contorno.',
    'spatial-02':
      'A sequência repete o ciclo círculo → quadrado → triângulo, com 1, 2, 3 pontos. Depois do quadrado com 2 pontos, vem o triângulo preenchido com 3 pontos.',
    'spatial-03':
      'O triângulo gira 45° no sentido horário a cada passo e alterna contorno e preenchido. Depois do triângulo com contorno a 180°, falta o preenchido a 225°.',
    'spatial-04':
      'A seta gira 45° no sentido horário, o preenchimento segue o ciclo contorno → preenchido → listrado e os pontos aumentam em 1. Depois da seta a 180° preenchida com 4 pontos, vem a seta a 225° listrada com 5 pontos.',
    'spatial-05':
      'As formas se alternam (seta, triângulo), giram 45° no sentido horário a cada passo e os pontos seguem 1, 2, 1, 2… Depois da seta a 180° com 1 ponto, vem o triângulo preenchido a 225° com 2 pontos.',
    'spatial-06':
      'A forma segue o ciclo bandeirinha → seta → triângulo, o preenchimento segue contorno → preenchido → listrado e a rotação aumenta 45°. Depois da seta preenchida a 180°, vem o triângulo listrado girado 225°.',
    'spatial-07':
      'A sequência entrelaça dois padrões. Nas posições ímpares, a seta com contorno gira 90° e ganha um ponto (1, 2, 3). Nas posições pares, o triângulo gira 45°, alterna preenchido → listrado → contorno e ganha um ponto (2, 3, 4). A sexta figura é, portanto, o triângulo com contorno, girado 180°, com 4 pontos.',
  },
};
