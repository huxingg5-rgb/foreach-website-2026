import type { DiaphragmPumpEngineeringArticleCopy } from "../diaphragm-pump-engineering-article.types";

const curve = "/images/resources/technical-articles/dpgl800-gas-liquid-diaphragm-pump/dpgl800-5l-vacuum-build-up-time-curve.webp";
const product = "/products/pumps/miniature-diaphragm-pumps/dpgl800-bs/";

export const pumpDownAnchors = [
  "pump-down-formula", "input-parameters", "five-litre-example",
  "slow-pump-down", "dpgl800-test", "required-pumping-speed",
] as const;

export const pumpDownCopy = {
  metadata: {
    title: "微型真空泵抽空时间怎么计算？附计算公式与在线计算器",
    seoTitle: "微型真空泵抽空时间计算器｜计算公式与抽速选型｜恒永达",
    seoDescription: "真空泵需要多久才能抽到目标压力？使用在线计算器估算抽空时间，按设备节拍反算所需有效抽速，并结合恒永达 DPGL800 的 5 L 真空腔实测曲线，排查抽空过慢的原因，核对真空泵选型。",
    coverImage: "/images/resources/technical-articles/vacuum-pump-down-time-calculator/dpgl800-bs-vacuum-pump-down-time-calculator.webp",
    coverAlt: "实验台上的恒永达 DPGL800-BS 隔膜泵和 5 L 真空腔，电脑显示抽空时间计算示例",
  },
  deck: "5 L 真空腔从 100 kPa 抽到 20 kPa 需要多久？在线计算抽空时间，按设备节拍反算所需抽速，再用 DPGL800 的 5 L 实测曲线核对选型条件。",
  leadBlocks: [
    {
      type: "paragraph",
      lead: "真空泵抽空时间是设备设计和真空泵选型中的重要参数。",
      text: "真空泵抽空时间是设备设计和真空泵选型中的重要参数。本文介绍真空泵抽空时间的计算方法，并提供在线计算器，帮助工程师估算不同容积和目标真空度下的抽空时间，反算满足设备节拍要求的有效抽速。结合恒永达 DPGL800 微型隔膜真空泵的 5 L 真空腔实测数据，进一步分析影响抽空效率的关键因素，为真空系统设计和真空泵选型提供参考。",
    },
  ],
  sections: [
    {
      title: "真空泵抽空时间的计算公式怎么用？",
      tocLabel: "抽空时间公式",
      blocks: [
        { type: "paragraph", text: "先确定起始绝压和目标绝压。同一个腔体从常压开始抽气，降到一半绝压和降到十分之一绝压，所需时间相差很大。若腔体端的有效抽速在这段压力范围内近似恒定，可用下式估算。" },
        { type: "formula", expression: "t ≈ (V / S) × ln(p₀ / p₁)", note: "V 为气相容积（L），S 为腔体端有效抽速（L/min），t 为时间（min）。p₀ 和 p₁ 是单位相同的起始绝压和目标绝压，ln 表示自然对数。" },
        { type: "paragraph", lead: "为什么不能用容积直接除以流量？", text: "为什么不能用容积直接除以流量？抽气时，腔内气体逐渐变稀。即使泵每分钟吸入相同体积的气体，每分钟带走的分子数也会减少。经过 V / S 这么长的时间，腔内绝压仍约为起始值的 37%。这段时间称为时间常数。" },
        { type: "notice", label: "计算前先核对泵能否达到目标压力", text: "这个模型假设气相容积固定、温度变化小，漏气、蒸发和额外放气可以忽略。目标绝压应明显高于泵的极限绝压。接近极限时，请查实际抽空曲线，计算器无法判断某台泵能否到压。" },
      ],
    },
    {
      title: "气相容积、压力和有效抽速分别怎么填？",
      tocLabel: "计算参数",
      blocks: [
        { type: "subheading", title: "把需要一起抽空的气体空间加起来" },
        { type: "paragraph", text: "一只 5 L 刚性容器装了 1 L 液体，液面上方还有约 4 L 空间。若连通的管路和过滤器另有 0.2 L 气体空间，计算容积约为 4.2 L。液体在降压过程中可能释放气体，带料时间还需要单独测。" },
        { type: "subheading", title: "将真空表读数换成绝压" },
        { type: "paragraph", lead: "绝压等于当地大气压加表压。", text: "绝压等于当地大气压加表压。假设当地大气压为 101.3 kPa，真空表从 0 降至 −80 kPa，公式中的起始绝压就是 101.3 kPa，目标绝压是 21.3 kPa。在计算器中选择表压即可自动换算，负表压不能直接代入对数。" },
        { type: "subheading", title: "取腔体接口处的有效抽速" },
        { type: "paragraph", text: "长软管、小孔阀和过滤器都会限制气流。即使泵入口的抽速相同，换一段更细的管路，腔体端的有效抽速也可能下降。只有空载流量时，可以先反算抽速要求，再核对目标压力附近的抽速曲线和测试接法。" },
      ],
    },
    {
      title: "5 L 真空腔从 100 kPa 抽到 20 kPa 要多久？",
      tocLabel: "5 L 计算实例",
      blocks: [
        { type: "paragraph", text: "假设全程有效抽速为 2 L/min。先算出时间常数 5 ÷ 2 = 2.5 分钟，再乘以起始绝压与目标绝压之比的自然对数。" },
        { type: "formula", expression: "t ≈ 2.5 × ln(100 ÷ 20) ≈ 4.02 min ≈ 241.4 s" },
        { type: "paragraph", text: "按恒定抽速计算的分段时间" },
        { type: "table", headers: ["绝压区间", "本段用时", "累计时间"], rows: [
          ["100 至 50 kPa", "1.73 min", "1.73 min"],
          ["50 至 25 kPa", "1.73 min", "3.47 min"],
          ["25 至 20 kPa", "0.56 min", "4.02 min"],
        ] },
        { type: "paragraph", text: "第一段降了 50 kPa，第二段只降了 25 kPa，却都用了约 1.73 分钟。因为两段的绝压都减半了。在容积和抽速相同时，起止绝压之比相同的两段用时也相同。表中分段和累计时间均用未取整的数据计算，再分别保留两位小数。" },
      ],
    },
    {
      title: "实际抽空比计算慢，先检查哪里？",
      tocLabel: "实际时间偏差",
      blocks: [
        { type: "paragraph", text: "把压力传感器放在腔体端，记录从启动到首次到达目标压力的时间。保留整条压力曲线，找出慢在前段、后段，还是只在装料后出现。每次只改变一个条件。" },
        { type: "subheading", title: "从启动起就慢" },
        { type: "paragraph", text: "核对实际连通容积、阀门开度和管径。在相同起始压力下，对比短管直连与整机管路的空腔曲线。若差异明显，优先检查接头、阀和滤芯带来的阻力。" },
        { type: "subheading", title: "接近目标时变慢，甚至不再下降" },
        { type: "paragraph", text: "先核对泵的极限绝压与目标值。若抽速随压力明显变化，可按压力区间分别取有效抽速，逐段算时间再求和。若压力稳定在目标之上，还要检查密封和持续放气。" },
        { type: "subheading", title: "空腔正常，装料后变慢" },
        { type: "paragraph", text: "记录装料量和温度。液体挥发、溶解气体逸出或多孔材料放气，可能抵消气相容积减小带来的时间收益。把带料曲线和空腔曲线放在一起比较，才能判断材料对抽气时间的影响。" },
      ],
    },
    {
      title: "DPGL800 抽 5 L 空腔，最后 10 kPa 为什么用了约 5.7 分钟？",
      tocLabel: "5 L 实测曲线",
      blocks: [
        { type: "links", items: [{
          prefix: "从恒永达 ", label: "DPGL800-BS 双头气液混合隔膜泵", href: product,
          suffix: " 对应的 5 L 建压曲线上可以读出，表压从 0 降至 −80 kPa 约用了 3.3 分钟。继续抽到 −90 kPa，累计时间已接近 9 分钟。最后 10 kPa 用了约 5.7 分钟，占全程的 63% 左右。",
        }] },
        { type: "figure", src: curve, width: 2367, height: 1025,
          alt: "DPGL800 在 5 L 容器中从零表压抽到 −60、−80 和 −90 kPa，累计约 1.1、3.3 和 9 分钟",
          caption: "DPGL800 在 5 L 测试腔中的真空建压时间",
          captionDescription: "横轴为表压，纵轴为累计时间。横轴上相邻两点的压差并不相同。" },
        { type: "paragraph", text: "同样降低 10 kPa，起始绝压越低，起止绝压之比就越大。泵的抽气能力也会随入口压力改变。仅凭这张图，无法把延长的时间逐项归因给泵、管路或气体负载。" },
        { type: "notice", label: "如何比较这两组 5 L 数据？", text: "前文的 4.02 分钟按恒定抽速估算。上图记录了 DPGL800 抽空 5 L 测试腔的实测时间，图中未注明两个泵头的接法。更换容积、改接法或装入材料后，需重新测量到压时间。" },
      ],
    },
    {
      title: "要求 90 秒抽完，真空泵需要多大抽速？",
      tocLabel: "反算所需抽速",
      blocks: [
        { type: "paragraph", text: "假设设备每批允许 120 秒，其中有 30 秒用于与抽气不重叠的阀门动作和工序等待。留给抽气的只有 90 秒，即 1.5 分钟。仍以 5 L 空腔从 100 kPa 抽到 20 kPa 绝压为例，将公式改写为求抽速。" },
        { type: "formula", expression: "S ≈ (V / t) × ln(p₀ / p₁)", note: "5 ÷ 1.5 × ln(100 ÷ 20) ≈ 5.36 L/min" },
        { type: "paragraph", text: "5.36 L/min 是恒定抽速模型下的腔体端要求。仅凭 6 L/min 的空载流量，无法判断能否在 90 秒内达到目标压力。先查目标压力是否可达，再结合抽速曲线和管路阻力筛选，最后在实际设备上计时。" },
        { type: "links", items: [{ prefix: "核对两个泵头的流量和工作压力时，可参考 ", label: "DPGL800 选型指南中的流量与压力曲线", href: "/resources/technical-articles/dpgl800-gas-liquid-diaphragm-pump-selection-guide/", suffix: "。" }] },
      ],
    },
  ],
  faqTitle: "用抽空时间选泵，哪些数据容易混淆？",
  faqTocLabel: "选型常见问题",
  faqItems: [
    {
      question: "单头空载 6 L/min，双头能按 12 L/min 计算吗？",
      answer: "DPGL800 的 6 L/min 是单头空载气体流量。只有两头并联，且每路在相同空载条件下都能提供 6 L/min 时，合计空载流量才可按 12 L/min 估算。装机后还要看各路在工作压力下的抽速和共用管路的阻力。两头串联时，气体依次通过两级，流量不能相加。若各自抽不同容器，就分开计算。",
    },
    {
      question: "只有一条实测曲线，能估算某一段的有效抽速吗？",
      answer: "可以。若气相容积和温度稳定，额外气体负载很小，取该段起止绝压和实际用时，代入反算公式，得到这段压力区间的等效抽速。若系统持续漏气或材料持续放气，结果也包含这些影响，不能直接当作泵本身的性能参数。",
    },
    {
      question: "达到目标真空度，树脂脱泡就完成了吗？",
      answer: "压力表只能说明腔体已到达设定压力。树脂黏度、温度、装料深度和可操作时间都会影响气泡逸出。按材料供应商的工艺要求分别记录到压时间、泡沫回落和保压时间，再检查固化样件中的残余气泡。",
    },
  ],
  cta: {
    title: "按设备节拍核对真空泵选型",
    description: "请提供气相容积、起始与目标压力、表压或绝压、允许抽气时间，以及介质、管路和泵头接法，便于核对工作压力下的抽速。",
    contactLabel: "获取选型支持",
    productsLabel: "查看 DPGL800-BS",
    productsHref: product,
  },
} satisfies DiaphragmPumpEngineeringArticleCopy;
