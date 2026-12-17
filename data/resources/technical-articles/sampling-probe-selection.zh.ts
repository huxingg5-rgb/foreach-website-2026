import type { DiaphragmPumpEngineeringArticleCopy } from "./diaphragm-pump-engineering-article.types";

export const samplingProbeDimensionsFigure = {
  type: "figure",
  src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-dimensions.webp",
  alt: "采样针安装剖面，标示内外径、壁厚、有效长度、最低侧孔和底部安全间隙",
  width: 2576,
  height: 1736,
  caption: "有效长度从安装基准面量至针尖。需考虑液位变化 Δh、进液口位置 s 和底部安全间隙 c。示意图未按实际比例绘制。"
} as const;

export const samplingProbeSelectionCopy = {
  metadata: {
    title: "采样针怎么选：内外径、有效长度、针尖与侧孔",
    seoTitle: "采样针怎么选：内外径、有效长度、针尖与侧孔｜恒永达 FOREACH",
    seoDescription: "生化分析仪和自动移液设备的采样针怎么选？用内径、压降和侧孔尺寸算例核对最低吸液位置，结合内壁粗糙度检测图和清洗范围排查残液。",
    coverImage: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probes-white-square-cover.webp",
    coverAlt: "三支恒永达采样针，两支带线束，一支带黑色针杆",
  },
  deck: "采样针能穿过管口，为什么最后一次吸液还是会吸到空气？先把针尖画在最低工作位置。此时进液口应完全浸没，针尖与容器底部之间还要留出安全间隙。",
  leadBlocks: [
    {
      type: "paragraph",
      text: "采样针能穿过管口，为什么最后一次吸液还是会吸到空气？先把针尖画在最低工作位置。此时进液口应完全浸没，针尖与容器底部之间还要留出安全间隙。"
    },
    {
      type: "paragraph",
      text: "选择样本针或试剂针时，先用目标吸液量和允许的吸液时间估算内径，再根据容器截面和 Z 轴行程核对外径、有效长度、针尖与侧孔。还要核对内壁粗糙度要求，并检查清洗站能否冲到整个浸液段。"
    }
  ],
  sections: [
    {
      title: "样本针和试剂针怎样匹配容器？",
      tocLabel: "样本针与试剂针",
      blocks: [
        {
          type: "links",
          items: [{
            prefix: "在",
            label: "生化分析仪",
            href: "/applications/ivd/?instrument=clinical",
            suffix: "上，样本针可能需要伸入样本管的锥底，试剂针则可能要穿过窄瓶口，伸到偏离瓶口中心的集液槽。分别在两张容器剖面图上标出最低液位、进液口上缘和针尖位置，再检查针杆偏摆时会不会碰壁。"
          }]
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/sampling-probe-selection-guide/probe-assembly-comparison-white.webp",
          width: 1440,
          height: 810,
          alt: "四支采样针的针杆、折弯、安装片和接口对比",
          caption: "比较各支针从安装面到针尖的距离。安装面上方的折弯和接口影响装配空间，下方的伸出量决定针尖能到达的位置。"
        },
        {
          type: "paragraph",
          text: "总长从针座接合面量到针尖。有效长度从安装基准面（如法兰底面或导向套端面）量到针尖。两支总长相同的针，如果安装段长度不同，装到仪器上后能到达的深度也不同。"
        },
        {
          type: "paragraph",
          text: "针管壁厚 t =（OD − ID）÷ 2。外径 OD 和内径 ID 共同决定管壁厚度，选型时还要给针座的焊接或粘接留出足够的壁厚。"
        },
        samplingProbeDimensionsFigure,
        {
          type: "table",
          headers: [
            "尺寸",
            "直接决定",
            "尺寸不合适时的常见问题"
          ],
          rows: [
            [
              "外径 OD",
              "能否进入容器、穿刺力、抗弯刚度、cLLD 电极外径",
              "进不到底、贴壁、撞底后针尖弯曲"
            ],
            [
              "内径 ID",
              "管内容积、管内流速、压力损失、抗堵余量",
              "吸不动、气泡析出、残留偏高"
            ],
            [
              "有效长度",
              "液位覆盖、底隙、Z 轴行程",
              "吸不到最低液位、撞底"
            ],
            [
              "针尖与侧孔",
              "贴底吸液的进液位置、堵塞概率、死体积",
              "端面封口吸空、孔口堵塞、清洗不净"
            ]
          ]
        }
      ]
    },
    {
      title: "采样针内壁粗糙度和清洗范围怎么确定？",
      tocLabel: "内壁粗糙度与清洗范围",
      blocks: [
        {
          type: "paragraph",
          text: "下图展示采样针内壁的三维形貌。颜色表示各点的相对高度，单位为纳米。Ra 是评定长度内粗糙度轮廓相对中线的偏差绝对值的算术平均值。"
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-surface-profile.gif",
          width: 966,
          height: 596,
          alt: "采样针内壁三维表面形貌图，下方依次显示四条轮廓曲线",
          caption: "采样针内壁的轮廓曲线。下方图表依次显示四条测线的轮廓，比较峰高前需核对各图的纵轴刻度。"
        },
        {
          type: "subheading",
          title: "内壁和外壁的粗糙度分开标注"
        },
        {
          type: "notice",
          label: "采样针内壁抛光",
          text: "恒永达采样针抛光内壁的表面粗糙度参考值为 Ra 0.02 µm。具体针型应根据内径和抛光长度，约定测量位置与检验方法。"
        },
        {
          type: "paragraph",
          text: "内壁要标出抛光长度以及需要检查的缩径段。外壁要标出接触液体的长度，并明确在哪个工序检测，例如在涂层前还是涂层后。"
        },
        {
          type: "paragraph",
          text: "比较同一针型不同批次的检测结果时，测量位置、评定长度和滤波设置应保持一致。确定限值时要为工艺波动和测量不确定度留出余量。批量验收以双方约定的图纸和检验方法为准。"
        },
        {
          type: "subheading",
          title: "放大观察针尖的缩径段"
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-optical-inspection.webp",
          width: 1440,
          height: 810,
          alt: "采样针水平固定在黄色夹具上，针端位于 20 倍物镜下方",
          caption: "针尖放大观察时的装夹位置。夹具水平固定针杆，针尖位于 20 倍物镜下方。"
        },
        {
          type: "paragraph",
          text: "沿针杆向针尖观察，检查缩径处是否有突起、端口边缘是否有毛刺。照片用于观察局部形貌，内壁粗糙度 Ra 需单独测量。"
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-tip-magnified.webp",
          width: 2798,
          height: 1433,
          alt: "采样针缩径段放大图，两个白圈分别标出缩径过渡处和针尖端口",
          caption: "左下方白圈标出缩径过渡处，右上方白圈标出针尖端口。"
        },
        {
          type: "subheading",
          title: "对比实际浸液长度与清洗覆盖范围"
        },
        {
          type: "paragraph",
          text: "如果采样针挂液，先确认液体留在针杆外壁、针腔还是侧孔附近。不同位置对应的冲洗路径不同。"
        },
        {
          type: "paragraph",
          text: "假设针杆从针尖向上有 12 mm 浸入液体，而清洗站只能冲到前 9 mm，靠近液面的 3 mm 就会漏洗。先核对清洗时的插入深度和喷口位置，再判断是否需要调整抛光要求。"
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-tip-above-fixture.webp",
          width: 1440,
          height: 810,
          alt: "缩径采样针对准工装的圆形开口，针尖悬在开口上方",
          caption: "针尖与工装入口对中。按实际工作深度核对外壁冲洗能否覆盖整个浸液段，再分别检查针腔和侧孔的冲洗情况。"
        },
        {
          type: "paragraph",
          text: "如果外壁看起来干净，下一次移液却仍有携带污染，应检查内腔冲洗路径及侧孔下方的盲段。用目标液体和实际清洗程序在仪器上验证携带污染。单凭粗糙度读数无法推算其大小。"
        },
        {
          type: "links",
          items: [{
            prefix: "如需",
            label: "定制采样针",
            href: "/products/probes/sampling-probes/",
            suffix: "，请一并提供针与容器图纸、最低液位、目标液量、清洗范围和验收要求。"
          }]
        }
      ]
    },
    {
      title: "采样针内径怎么选？",
      tocLabel: "内径怎么定",
      blocks: [
        {
          type: "paragraph",
          text: "以长度为 100 mm 的直针管为例，内径从 0.50 mm 增至 0.60 mm，管内容积从约 19.6 µL 增至 28.3 µL。在相同流量下，较大的内径可以降低压降，但也会增加需要充满的液体体积。选内径时要同时核对这两个量。"
        },
        {
          type: "list",
          items: [
            "管内容积：V = π(ID/2)² × L",
            "管内流速：v = Q/π(ID/2)²",
            "层流压降：Δp = 128μLQ/(πID⁴)"
          ]
        },
        {
          type: "paragraph",
          text: "式中，L 为直管长度，Q 为体积流量，μ 为动力黏度。在充分发展的层流条件下，液体、管长和流量相同时，内径减半，直管段的压降会增至原来的 16 倍。"
        },
        {
          type: "table",
          headers: [
            "内径 ID",
            "管内流速",
            "雷诺数 Re",
            "层流压降 Δp（100 mm）"
          ],
          rows: [
            [
              "0.4 mm",
              "7.96 m/s",
              "3183",
              "159 kPa"
            ],
            [
              "0.5 mm",
              "5.09 m/s",
              "2546",
              "65 kPa"
            ],
            [
              "0.6 mm",
              "3.54 m/s",
              "2122",
              "31 kPa"
            ]
          ]
        },
        {
          type: "paragraph",
          text: "表中以 20 ℃ 的水为例，动力黏度约为 1 mPa·s，直管长 100 mm，流量 1 mL/s。表内数据均为计算值。"
        },
        {
          type: "paragraph",
          text: "内径较小的两组工况接近或进入过渡流区，层流压降只能用来估算。入口和侧孔还会增加阻力。海平面敞口容器中，大气压与 20 ℃ 水的饱和蒸气压之差约为 99 kPa。内径 0.4 mm 的直管按公式就需要 159 kPa 的压差，这种条件下无法靠抽吸维持目标流量。"
        },
        {
          type: "paragraph",
          text: "内径保持 0.5 mm，吸取 1 mL 液体的时间从 1 秒延长到 3 秒，流量降至约 0.33 mL/s，按层流公式估算的压降降至约 22 kPa。"
        },
        {
          type: "paragraph",
          text: "实际选型可按以下顺序核对。"
        },
        {
          type: "list",
          items: [
            "用目标吸液量除以允许的吸液时间，得到所需流量 Q。",
            "从可用压差中扣除阀、接头和其他管路的损失，用余下的压差估算针管所需的内径。",
            "对于黏度较高或含纤维、凝块、细胞的样本，用实际样本检查针腔和侧孔是否容易堵塞。"
          ]
        }
      ]
    },
    {
      title: "怎样兼顾采样针外径、刚度和穿刺要求？",
      tocLabel: "外径怎么定",
      blocks: [
        {
          type: "paragraph",
          text: "先找出针杆沿途最窄的位置。微量管、锥底管和深孔板的入口能容纳针杆，靠近底部的位置却可能更窄。把针杆偏摆和容器定位误差一并计入，检查整个行程中的间隙。"
        },
        {
          type: "paragraph",
          text: "对于等截面悬臂，在相同横向载荷下，挠度 δ ∝ L³/(OD⁴ − ID⁴)。内径保持 0.5 mm，外径从 1.0 mm 减至 0.8 mm，截面惯性矩约剩 37%，同样悬伸下挠度约为原来的 2.7 倍。若外径固定为 1.0 mm，内径从 0.5 mm 增至 0.6 mm，截面惯性矩约剩 93%。"
        },
        {
          type: "paragraph",
          text: "增大外径有利于提高刚度。增大内径降低沿程阻力，同时也会减薄管壁。容器限制外径时，可以评估能否延长吸液时间、使用较小的内径。加大侧孔可以降低入口损失，针管本身的沿程压降仍需单独核算。"
        },
        {
          type: "paragraph",
          text: "穿刺封膜或瓶盖时，需同时评估针尖形状、穿刺力和针杆刚度。采用电容式液面检测（cLLD）时，针体充当电极。绝缘涂层会改变电容响应和插入间隙，图纸上应注明涂层后的外径。"
        }
      ]
    },
    {
      title: "如何根据最低液位和底隙确定有效长度？",
      tocLabel: "有效长度怎么定",
      blocks: [
        {
          type: "paragraph",
          text: "以下关系可用于初步估算有效长度，再结合针座位置和 Z 轴可用行程校核实际伸出量。"
        },
        {
          type: "formula",
          expression: "Lₑff ≥ Δh + s + c"
        },
        {
          type: "paragraph",
          text: "Δh 表示从最高液位到最低液位的变化量，需考虑低液位报警点。s 表示从针尖到最低侧孔的距离，图纸上要标明尺寸量到孔边还是中心线。c 为针尖与容器底部的安全间隙，受底形、偏摆和 Z 轴重复定位精度影响。总长还包含法兰、折弯和导向套等安装段。"
        },
        {
          type: "list",
          ordered: true,
          items: [
            "在容器剖面图上标出最高液位、最低液位和容器底面。",
            "结合底面形状、针尖偏摆和 Z 轴重复定位精度确定底隙 c。锥底管还要检查侧向间隙。",
            "计入 Δh、s 和 c。若侧孔标至中心线，还需加上孔半径和孔上缘所需的浸没深度，保证所有开放的侧孔都浸在液面以下。",
            "从安装基准面复核伸出量，再结合安装段与折弯尺寸确定总长。",
            "核对实际悬伸长度。材料、截面和横向载荷不变时，悬伸加长 20%，针尖挠度约增加 73%（1.2³ ≈ 1.73）。"
          ]
        },
        {
          type: "paragraph",
          text: "把 316L 直针按悬臂估算，取弹性模量 193 GPa，针尖横向载荷 0.05 N。外径 0.8 mm、内径 0.5 mm、悬伸 20 mm 时，挠度约 41 µm。外径增至 1.0 mm，挠度降至约 15 µm。保持原内外径，将悬伸加长到 24 mm，挠度则增至约 70 µm。"
        },
        {
          type: "subheading",
          title: "折弯后怎样核对针尖位置？"
        },
        {
          type: "paragraph",
          text: "对折弯针，图纸上应标注中心线折弯半径、角度与方向。成形后以安装基准复核针尖落点。折弯角度的细微偏差就可能让针尖碰到管壁。"
        },
        {
          type: "paragraph",
          text: "折弯过急可能压扁薄壁管。检查折弯处的最小内径，并在成形件上复核流量。选择弯曲半径时需同时考虑材料、壁厚与成形方法。"
        }
      ]
    },
    {
      title: "尖口、平口和 V 型口怎么选？",
      tocLabel: "针尖口型",
      blocks: [
        {
          type: "paragraph",
          text: "选针尖时，先确定是否要穿刺封膜，再检查针尖接近容器底部时，液体还能从哪里进入针管。"
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-tip-geometries.webp",
          alt: "采样针尖口、平口、V 型口和侧孔结构对比，h 为针尖到侧孔中心线的距离",
          width: 2560,
          height: 1392,
          caption: "以同一底面作为参照。平口贴底时可能被封住，V 形缺口或侧孔可以提供另一条进液通道。图中 h 从针尖量至侧孔中心线。"
        },
        {
          type: "list",
          items: [
            "尖口用于穿刺封膜或瓶盖。针尖受力集中，需结合封膜厚度、穿刺力和落点控制检查撞底风险。",
            "平口便于确定针尖高度。端面贴住平底容器时，进液口可能被封住，可预留底隙或设计侧孔。",
            "V 型口在端部留出进液通道。用于黏稠或含颗粒的液体时，还要验证缺口处是否积料，并检查针尖的抗撞能力。"
          ]
        }
      ]
    },
    {
      title: "侧孔开多大、开多高？",
      tocLabel: "侧孔的孔径、位置与残留",
      blocks: [
        {
          type: "paragraph",
          text: "针尖接近管底时，侧孔可以保留横向进液通道。要分别检查总开孔面积、最低液位时的浸没深度和针腔内可能留液的位置。"
        },
        {
          type: "paragraph",
          text: "对端面封闭、设有 n 个等径圆孔的针，先按侧孔总面积不小于内孔截面积估算单孔最小直径 dₕ。"
        },
        {
          type: "formula",
          expression: "n × (πdₕ²/4) ≥ πID²/4 ⇒ dₕ ≥ ID/√n"
        },
        {
          type: "paragraph",
          text: "内径 0.50 mm、开两个相同的侧孔时，按面积估算，每孔直径至少约 0.354 mm。两个直径 0.35 mm 的孔总面积略小于内孔截面积。设计时还要用孔径公差下限和内径公差上限复核，并验证实际流量。"
        },
        {
          type: "paragraph",
          text: "图中 h 量至侧孔中心线。若针尖距底部 0.30 mm，h 为 2.00 mm，圆孔直径为 0.36 mm，孔的上缘就距底部 2.48 mm。液面降到这一高度时，孔口刚好开始露出。设定最低可用液位时还要留出浸没余量，并考虑位置公差。"
        },
        {
          type: "paragraph",
          text: "将内孔简化为圆柱，侧孔中心线以下的几何容积约为 π(ID/2)² × h。内径为 0.50 mm、h 为 2.0 mm 时，计算值约为 0.39 µL。实际容积还取决于封闭端的形状。"
        },
        {
          type: "paragraph",
          text: "0.39 µL 只是几何估算值。容器中还剩多少液体，取决于容器底形和进液口高度。下一次移液会带入多少，则要看排液和清洗效果。"
        }
      ]
    }
  ],
  faqTitle: "常见问题",
  faqTocLabel: "常见问题",
  faqItems: [
    {
      question: "采样针有没有标准型号？",
      answer: "恒永达按仪器图纸定制采样针。请根据实际容器确认内外径、有效长度、针尖和安装接口。"
    },
    {
      question: "采样针内径越小，携带污染就越低吗？",
      answer: "内径变小，管内容积会减小，但在同一流量下，流速、剪切速率和压降都会增大。还要检查侧孔下方的盲段、内壁粗糙度和清洗程序，并用实际样本验证携带污染。"
    },
    {
      question: "已经撞底了，把有效长度加长一点行不行？",
      answer: "先核对底隙、Z 轴行程和重复定位精度。有效长度增加后，针尖可能伸得更深，悬伸增加还会使针杆更容易偏摆。"
    },
    {
      question: "侧孔是不是越多越好？",
      answer: "孔数以满足目标流量和防堵要求为宜。总流量相同时，增加相同直径的孔会降低各孔的平均流速，还会增加需要冲洗的孔口。"
    },
    {
      question: "采样针增加涂层后，电容式液面检测还需要校准吗？",
      answer: "需要重新核对触发位置。更换后，用实际样本和容器复核液面检测并校准，同时确认涂层后的外径仍满足插入间隙要求。"
    },
    {
      question: "图纸上应该标哪些尺寸？",
      answer: "标出内外径、总长、有效长度、安装基准、折弯、针尖结构、侧孔尺寸和位置。注明涂层后外径、底隙和需要抛光的区域。对有要求的表面分别给出 Ra 限值和检验方法。"
    }
  ],
  cta: {
    title: "采样针选型与来图定制",
    description: "采样针系列：试剂针、样本针与液位检测适配",
    contactLabel: "采样针选型与来图定制",
    productsLabel: "采样针系列：试剂针、样本针与液位检测适配",
    productsHref: "/products/probes/sampling-probes/"
  }
} satisfies DiaphragmPumpEngineeringArticleCopy;
