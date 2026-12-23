import type { Messages } from './it';

export const messages: Messages = {
  meta: {
    title: 'IQ Test — 看看你的大脑如何推理',
    description:
      '原创推理测试：30 道题，4 个认知领域，25 分钟。无需注册，可下载报告，并提供带置信区间的 IQ 估计。',
    testTitle: 'IQ Test — 测试进行中',
    resultsTitle: 'IQ Test — 你的报告',
  },
  brand: {
    name: 'IQ Test',
    tagline: '重推理，不贴标签。',
  },
  common: {
    download: '下载',
    close: '关闭',
    cancel: '取消',
    next: '下一步',
    previous: '上一步',
    backHome: '返回首页',
  },
  language: {
    label: '语言',
  },
  home: {
    eyebrow: '推理测试 · 30 道题 · 25 分钟',
    titleTop: '你的推理',
    titleAccent: '有多敏锐？',
    titleBottom: '来真正测一测。',
    lead: '一套原创测试，覆盖逻辑、数字、类比与空间。无需注册，也没有夸张的承诺：只有精心设计的题目和一份透明的报告。',
    primaryCta: '开始测试',
    secondaryCta: '了解测试方式',
    trustNoSignup: '无需注册',
    trustOriginal: '30 道原创题目',
    trustTransparent: '评分方式公开',
    previewEyebrow: '测试预览',
    previewCaption: '矩阵、数列、类比与旋转：四种方式考验你的推理能力。',
    resumeTitle: '你有一个未完成的测试',
    resumeBody: '从上次停下的地方继续：计时器不会暂停。',
    resumeCta: '继续测试',
    lastResultTitle: '你上一次的结果已就绪',
    lastResultBody: '你可以查看报告、下载报告，或开始新的测试。',
    lastResultCta: '打开报告',
    stats: [
      { value: '30', label: '道原创题目' },
      { value: '4', label: '个推理领域' },
      { value: '25', label: '分钟作答时间' },
      { value: '9', label: '种语言，含 RTL' },
    ],
    areasEyebrow: '你需要解决什么',
    areasTitle: '四类题目，一个目标：推理。',
    areasLead: '没有常识问答，也没有陷阱题。每道题都要求你发现一条规律并把它用出来。',
    categories: {
      matrix: {
        name: '逻辑矩阵',
        description: '补全 3×3 方格，找出图形、填充、旋转和圆点的变化规律。',
      },
      numerical: {
        name: '数字推理',
        description: '找出数列中的下一个数字：这些数列由差值、乘积、平方和交替规律构成。',
      },
      analogy: {
        name: '抽象类比',
        description: '看出两幅图形之间的变换，并把它应用到另一对图形上。不需要任何词汇量。',
      },
      spatial: {
        name: '空间关系',
        description: '跟随旋转、循环和交错序列，判断下一幅图形。',
      },
    },
    methodEyebrow: '透明公开',
    methodTitle: '一个分数，不是一张标签。',
    methodLead: 'IQ 估计由你的作答通过明确的统计模型得出，而不是来自一张秘密换算表。',
    methodPoints: [
      {
        title: '模型公开',
        body: '三参数逻辑斯蒂模型（EAP-3PL-v1）：题目难度由本项目的评分量规推导，随机猜测答对的概率为 1/6。',
      },
      {
        title: '不确定性看得见',
        body: '除了估计值，我们始终给出 95% 置信区间：相近的分数并不代表存在真实差异。',
      },
      {
        title: '局限讲清楚',
        body: '这不是临床测试，也不是标准化工具：WAIS 和 Stanford-Binet 需要由专业人员施测并采用专业常模。',
      },
    ],
    methodMore: '阅读完整方法说明',
    methodModalTitle: '我们如何计算估计值',
    methodModalLead: '评分可复现：相同的回答，相同的结果。',
    methodModalSteps: [
      '原始分：统计 30 道题中答对的数量。未作答的题目计 0 分。',
      '模型：每道题的难度为 b = −1.6 + 0.55 × 评分量规得分（0–6）；答对的概率遵循 3PL 逻辑斯蒂曲线，区分度 a = 1.35，随机猜测参数 c = 1/6。',
      '估计：由先验 N(0,1) 和作答情况计算 θ 的后验分布；IQ = 100 + 15θ。我们报告后验均值、95% 区间和百分位数。',
      '可靠性：至少需要 6 道作答。用时不会改变估计值；25 分钟时限一到，未作答的题目按答错计。',
    ],
    methodModalNote:
      '该估计仅供参考，不能替代临床评估。模型参数来自项目设计，并非基于人群常模：本测试面向练习和自我对照，不用于诊断。',
    methodModalClose: '明白了',
    howEyebrow: '测试流程',
    howTitle: '从第一次点击到生成报告，只需三步。',
    steps: [
      {
        title: '无需账号即可开始',
        body: '选择语言，点击“开始测试”即可开始。无需邮箱，无需个人资料。',
      },
      {
        title: '从容作答',
        body: '你有 25 分钟，可以在题目之间自由切换。计时和进度会保存在你的设备上。',
      },
      {
        title: '查看、下载、分享',
        body: '你会看到估计值、置信区间、各领域正确率和解析。可导出为 JSON、PNG 或 PDF；如果邮件服务已启用，也可以把报告发送到邮箱。',
      },
    ],
    faqEyebrow: '常见问题',
    faqTitle: '开始之前。',
    faq: [
      {
        q: '结果是真正的临床 IQ 吗？',
        a: '不是。它只是对本测试所测推理能力的一个参考性估计，并附带置信区间。诊断或临床 IQ 需要由专业人员使用 WAIS、Stanford-Binet 等标准化工具施测。',
      },
      {
        q: '需要账号或留下邮箱吗？',
        a: '不需要。测试会立即开始，数据保存在浏览器中。邮箱是可选的，仅用于在邮件服务已配置时接收报告。',
      },
      {
        q: '可以安装到手机或电脑上吗？',
        a: '可以。这是一款 PWA：通过“下载”按钮，你可以在 Chrome/Edge（桌面端和 Android）上安装它，也可以在 iPhone/iPad 上按引导步骤添加到主屏幕。首次访问后，离线也能使用。',
      },
      {
        q: '计时会影响分数吗？',
        a: '时间不会直接改变 IQ 估计。25 分钟时限是为了避免查阅外部资料；时间一到，未作答的题目按答错计算。平均用时仅作信息展示。',
      },
      {
        q: '为什么没有词汇题？',
        a: '为了减少语言和文化带来的差异。类比题是视觉化、抽象化的：难在推理，而不在词汇知识。',
      },
      {
        q: '我的数据会被发送到别处吗？',
        a: '不会，除非你选择通过邮件发送报告。作答和结果只保存在浏览器的 localStorage 中；发送邮件时也仅包含报告摘要和你填写的邮箱地址。',
      },
    ],
    finalTitle: '准备好看看自己如何推理了吗？',
    finalBody: '无需注册。只有你、30 道题和 25 分钟。',
    finalCta: '立即开始',
  },
  footer: {
    disclaimer: 'IQ Test 是一个用于练习和自我探索的工具，并非临床测试，也不能替代专业评估。',
    privacy: '数据保留在你的设备上。不追踪，无账号。',
    method: '方法与评分',
  },
  test: {
    questionOf: '第 {current} 题，共 {total} 题',
    timeLeft: '剩余时间',
    timeOnQuestion: '本题用时：{time}',
    keyboardHint: '提示：按 1–6 键选择答案。',
    prompts: {
      matrix: '哪幅图形能补全矩阵？',
      numerical: '哪个数字能接续数列？',
      analogy: 'A 之于 B，如同 C 之于 ？',
      spatial: '哪幅图形能接续序列？',
    },
    diagramAlts: {
      matrix: '3×3 矩阵，右下角一格缺失',
      analogy: '视觉类比：A 变为 B，C 变为 ？',
      sequence: '待补全的图形序列',
    },
    figureParts: {
      shape: '图形：{value}',
      fill: '填充：{value}',
      rotation: '旋转：{degrees}°',
      pips: '圆点：{count}',
    },
    shapes: {
      circle: '圆形',
      square: '正方形',
      triangle: '三角形',
      diamond: '菱形',
      hexagon: '六边形',
      arrow: '箭头',
      flag: '旗形',
    },
    fills: {
      outline: '空心',
      solid: '实心',
      stripe: '条纹',
    },
    optionLabel: '选项 {letter}',
    previous: '上一题',
    next: '下一题',
    finish: '查看结果',
    submitNow: '交卷',
    confirmTitle: '确认交卷？',
    confirmAllAnswered: '你已答完全部题目。要立即查看报告吗？',
    confirmUnanswered: '未作答的题目：{count} 道。空题将按答错计算。仍要交卷吗？',
    confirmSubmit: '交卷并查看结果',
    confirmCancel: '继续答题',
    timeUpTitle: '时间到',
    timeUpBody: '作答时间已结束。我们正在根据已记录的答案生成你的报告。',
  },
  results: {
    eyebrow: '推理报告',
    title: '这是你的结果。',
    timedOutNotice: '时间到：未作答的题目已按答错计算。',
    scoreLabel: 'IQ 估计',
    scoreNotAvailable: '无法估计',
    ciLabel: '95% 置信区间',
    percentileLabel: '估计百分位',
    percentileValue: '第 {value} 百分位',
    lowDataNotice:
      '你回答了 {answered} 道题（共 {total} 道）。至少需要 6 道作答才能计算 IQ 估计；这里仍会显示你的原始分和正确率。',
    scaleNote: '量表均值 100 · 标准差 15',
    disclaimerTitle: '解读前请先阅读',
    disclaimerBody:
      '这是对 30 道原创题目所测推理能力的参考性估计，不是临床 IQ。95% 区间反映了模型的不确定性；年龄、教育背景、睡眠状况和对测试的熟悉程度都会影响表现。如需心理测量学评估，请咨询专业人士（WAIS、Stanford-Binet）。',
    methodButton: '计算方式是怎样的',
    metrics: {
      raw: '答对题数',
      rawValue: '{correct} / {total}',
      accuracy: '正确率',
      accuracyValue: '{percent}%',
      answered: '作答题数',
      answeredValue: '{answered} / {total}',
      meanTime: '平均每题用时',
      totalTime: '题目总用时',
    },
    categoriesTitle: '各领域正确率',
    categoriesLead: '每个领域的题目较少：差异只能当作线索，而非诊断。',
    categoryValue: '{correct}/{total} 正确',
    categoryPercent: '{percent}%',
    downloadsTitle: '带走你的报告',
    downloadsLead:
      '下载数据、可分享的图片或可打印的 PDF 版本。你也可以安装应用，离线使用。',
    downloadJson: 'JSON 报告',
    downloadPng: 'PNG 图片',
    printPdf: '打印 / PDF',
    installApp: '安装应用',
    emailTitle: '想把报告发到邮箱？',
    emailLead:
      '选填。如果邮件服务已配置，我们只发送分数摘要。不发营销邮件，也不创建账号。',
    emailLabel: '邮箱地址（选填）',
    emailPlaceholder: 'name@example.com',
    emailButton: '发送报告',
    emailSending: '正在发送…',
    emailSuccess: '报告已发送！请查收邮箱（也看看垃圾邮件箱）。',
    emailInvalid: '请输入有效的邮箱地址。',
    emailUnavailable:
      '此版本未配置邮件发送功能。没关系：你可以使用下载功能，或复制下方的摘要。',
    emailChecking: '正在检查邮件服务…',
    emailFailed: '邮件发送失败。你仍然可以下载或复制报告。',
    emailRateLimited: '短时间内尝试次数过多。请等待一分钟，或直接下载报告。',
    emailFallbackTitle: '报告始终属于你',
    emailFallbackBody: '复制摘要，下载为 JSON/PNG，或打印成 PDF：离线也能用。',
    copySummary: '复制摘要',
    copiedSummary: '摘要已复制到剪贴板。',
    copyFailed: '复制失败：请选中文本并手动复制。',
    reviewTitle: '回顾答案',
    reviewLead: '打开任意题目，查看正确答案和解析。',
    reviewUnanswered: '未作答',
    reviewCorrect: '正确',
    reviewIncorrect: '错误',
    reviewYourAnswer: '你的答案：{answer}',
    reviewCorrectAnswer: '正确答案：{answer}',
    reviewTime: '用时：{time}',
    newTest: '重新测试',
    home: '返回首页',
    toastJson: 'JSON 报告已下载。',
    toastPng: '报告图片已下载。',
    toastError: '下载失败。请重试，或使用打印/PDF。',
  },
  download: {
    title: '下载 IQ Test',
    subtitle: '将应用安装到设备上，把你的报告带在身边。',
    installTitle: '安装应用',
    installBody:
      '可全屏运行，从主屏幕启动，首次访问后离线也能继续使用。',
    installCta: '立即安装',
    installed: '应用已安装。你正在以独立窗口模式使用。',
    iosTitle: 'iPhone 和 iPad（Safari）',
    iosSteps: [
      '点击 Safari 工具栏中的“分享”按钮。',
      '向下滚动，选择“添加到主屏幕”。',
      '点击“添加”：IQ Test 就会出现在你的应用列表中。',
    ],
    androidTitle: 'Android（Chrome）',
    androidSteps: [
      '打开右上角的三点菜单。',
      '点击“安装应用”或“添加到主屏幕”。',
      '确认后，IQ Test 就会出现在手机的应用列表中。',
    ],
    desktopTitle: '电脑（Chrome 或 Edge）',
    desktopSteps: [
      '在地址栏中寻找安装图标。',
      '或者：浏览器菜单 →“安装 IQ Test”或“应用”。',
      '确认后，IQ Test 会在独立窗口中打开。',
    ],
    otherTitle: '其他浏览器',
    otherBody:
      'Safari（Mac）：菜单“文件”→“添加到程序坞”。Firefox 不支持安装 PWA：请使用 Chrome 或 Edge 安装应用，或继续在浏览器中使用。',
    reportTitle: '测试报告',
    reportBody:
      '以 JSON、PNG 图片或 PDF 格式下载你的报告。如果你还没有完成测试，请先回答 30 道题。',
    reportJson: '下载 JSON',
    reportPng: '下载 PNG',
    reportPrint: '打印 / PDF',
    noReport: '暂无可用的结果：完成测试后即可下载报告。',
    offlineReady: '应用已准备好离线使用。',
    close: '关闭',
  },
  questionExplanations: {
    'matrix-01':
      '每一行和每一列中，圆形、正方形和三角形都各出现一次，且全部为空心。第三行缺少的是空心正方形。',
    'matrix-02':
      '图形按列保持不变（圆形、正方形、三角形），填充按行变化：空心、实心、条纹。缺少的是条纹三角形。',
    'matrix-03':
      '每一行都将“实心圆形—空心正方形—条纹三角形”的序列向左移动一位。因此缺失的一格是空心正方形。',
    'matrix-04':
      '三角形沿每一行、每一列每步顺时针旋转 90°。旋转 270° 之后回到 0°（初始朝向），且保持空心。',
    'matrix-05':
      '每行中图形都向左移动一位；圆点从左到右、从上到下每步增加 1 个。缺少的是带 4 个圆点的空心正方形。',
    'matrix-06':
      '图形由列决定（圆形、正方形、三角形），填充由行决定（空心、实心、条纹）。圆点数量逐格相加：最后一列 2 + 3 = 5，最后一行也是 2 + 3 = 5。缺少的是带 5 个圆点的条纹三角形。',
    'matrix-07':
      '三角形沿每行、每列都旋转 90°（缺 0°）；每行和每列中空心、实心、条纹各出现一次；圆点数量构成拉丁方阵（每行、每列均为 1、2、3）。缺失的一格是 0° 朝向、带 1 个圆点的实心三角形。',
    'matrix-08':
      '图形遵循拉丁方阵规律（箭头、三角形、旗形）：第三行缺少三角形。填充按行变化（第三行为条纹），圆点按列变化（第三列有 3 个圆点），旋转沿行和列每步增加 90°（270° + 90° = 0°）。',
    'numeric-01': '每个数都是前一个数的 2 倍：48 × 2 = 96。',
    'numeric-02': '这些是自然数的平方：1²、2²、3²、4²、5²。下一个是 6² = 36。',
    'numeric-03': '每个数都是前一个数除以 3 得到的：81 → 27 → 9 → 3 → 1。',
    'numeric-04': '相邻两项的差依次增加 2：+3、+5、+7、+9。下一个差是 +11：26 + 11 = 37。',
    'numeric-05':
      '每个数都是前两个数之和：2 + 3 = 5，3 + 5 = 8，5 + 8 = 13。下一个是 8 + 13 = 21。',
    'numeric-06': '依次乘以 2、3、4、5，再乘 6：120 × 6 = 720。',
    'numeric-07':
      '规律是交替 +3 和 −2：7 + 3 = 10，10 − 2 = 8，8 + 3 = 11，11 − 2 = 9，9 + 3 = 12。12 之后要减 2，得到 10。',
    'numeric-08':
      '各项满足 n² × (n + 1)：1²·2 = 2，2²·3 = 12，3²·4 = 36，4²·5 = 80，5²·6 = 150。当 n = 6 时：36 × 7 = 252。另一种看法是相邻差 10、24、44、70 依次增加 14、20、26，所以下一个差是 102，150 + 102 = 252。',
    'analogy-01':
      '变换只改变填充，从空心变为实心，图形保持不变。空心正方形变为实心正方形。',
    'analogy-02':
      '这一关系在保持图形和填充不变的同时增加 2 个圆点：从 1 个变为 3 个。带 1 个圆点的条纹三角形变为带 3 个圆点的条纹三角形。',
    'analogy-03':
      '这一关系包含两步：把空心变为实心，并增加 2 个圆点。空心圆形变为带 2 个圆点的实心圆形。',
    'analogy-04':
      '箭头由空心变为实心，并顺时针旋转 90°。因此空心三角形变为旋转 90° 的实心三角形。',
    'analogy-05':
      '填充反转（实心 → 空心），圆点增加 2 个：1 → 3。应用到带 2 个圆点的实心菱形上，得到带 4 个圆点的空心菱形。',
    'analogy-06':
      '变换把实心变为条纹，旋转 90°，并增加 2 个圆点。带 1 个圆点的实心箭头变为旋转 90°、带 3 个圆点的条纹箭头。',
    'analogy-07':
      '变换把实心变为空心，旋转 90°，并增加 2 个圆点。带 1 个圆点的实心三角形变为旋转 90°、带 3 个圆点的空心三角形。',
    'spatial-01':
      '箭头每步顺时针旋转 90°：0°、90°、180°、270°。旋转 270° 之后回到 0°，并保持空心。',
    'spatial-02':
      '序列循环重复圆形 → 正方形 → 三角形，圆点依次为 1、2、3 个。带 2 个圆点的正方形之后，是带 3 个圆点的实心三角形。',
    'spatial-03':
      '三角形每步顺时针旋转 45°，并在空心与实心之间交替。空心三角形旋转到 180° 之后，接下来是旋转到 225° 的实心三角形。',
    'spatial-04':
      '箭头每步顺时针旋转 45°，填充按空心 → 实心 → 条纹循环，圆点每步增加 1 个。180° 的实心箭头（4 个圆点）之后，是 225° 的条纹箭头（5 个圆点）。',
    'spatial-05':
      '图形交替出现（箭头、三角形），每步顺时针旋转 45°，圆点按 1、2、1、2……交替。180° 的箭头（1 个圆点）之后，是 225° 的实心三角形（2 个圆点）。',
    'spatial-06':
      '图形按旗形 → 箭头 → 三角形循环，填充按空心 → 实心 → 条纹循环，旋转每步增加 45°。180° 的实心箭头之后，是旋转到 225° 的条纹三角形。',
    'spatial-07':
      '这个序列交错着两条规律。偶数位上，空心箭头每次旋转 90° 并增加 1 个圆点（1、2、3）；奇数位上，三角形每次旋转 45°，填充按实心 → 条纹 → 空心循环，并增加 1 个圆点（2、3、4）。因此第六幅图是旋转到 180°、带 4 个圆点的空心三角形。',
  },
};
