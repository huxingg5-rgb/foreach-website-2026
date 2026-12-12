import type { LocalizedFittingIntroduction } from "./fitting-introductions.locales";
import { productOverviewHeadings } from "./product-overview-headings";
import { productIntroductionsZh } from "./product-introductions.zh";
export type FittingIntroZh = {
  title: string;
  image: { src: string; alt: string; width: number; height: number };
  paragraphs: string[];
  features: { title: string; description: string }[];
};

export const fittingOverviewHeadingZh = productOverviewHeadings.fittings.zh;

export const fittingOverviewParagraphsZh = productIntroductionsZh["fittings"];

export const hardTubeSelectionIntroZh: LocalizedFittingIntroduction = {
  title: "微型硬管接头可选法兰翻边、卡套、卡环和高压型",
  paragraphs: [
    "恒永达微型硬管接头用于分析仪器、体外诊断设备和自动化液路。常规仪器端口可选法兰翻边接头、无翻边卡套接头或卡环接头与配套套件。液相色谱等高压液路可选匹配锥面端口的高压接头。选型时先核对硬管外径、端口螺纹和密封面，再确认接头本体尺寸与安装空间。",
  ],
  groups: [
    {
      title: "法兰翻边接头：",
      description: "管端先加工出法兰翻边，装配时由垫片支承，使翻边压紧在平底端口上形成密封。以 HF 为例，提供 M6×1 和 1/4-28 UNF 螺纹，按型号适配外径 1.6、2.0、2.5、3.0 和 3.2 mm 的硬管，头部直径 8.2 mm、总长 20.5 mm。适合已有翻边管组件的试剂供给和清洗液路。",
    },
    {
      title: "无翻边卡套接头：",
      description: "平切硬管可直接装配，拧紧时卡箍夹持管外壁，并与端口密封面配合。以 HN6 的 1/4-28 UNF PEEK 款为例，适配外径 1.6 mm 的硬管，头部直径 6.4 mm、总长 15.5 mm。适合端口排布紧凑、现场不便加工翻边的仪器液路。",
    },
    {
      title: "卡环接头与卡环套件：",
      description: "HSF6 接头配 CL-1S 卡环套件，由不锈钢压套固定管端，PEEK 垫圈贴合端口形成密封。套件按管外径选配，有 1.6、2.0、2.5、3.0 和 3.2 mm 五种规格。空间更紧时，可选 6-40 UNF PEEK 微型接头配 CL-1X-16，适配外径 1.6 mm 硬管，接头头部直径 4.2 mm、总长 9 mm。",
    },
    {
      title: "液相色谱高压硬管接头：",
      description: "PNC 一体式 PEEK 高压接头将外径 1.6 mm 的硬管接到 10-32 UNF 锥面端口，用于液相色谱等高压分析液路。代表型号 PNC-U32-16-PK-N 的头部直径 9.15 mm、总长 20.8 mm，标示耐压 25 MPa。",
    },
  ],
};

export const fittingSelectionIntrosZh: Partial<Record<string, LocalizedFittingIntroduction>> = {
  "barbed-fittings": {
    title: "微型软管宝塔接头选型",
    paragraphs: [
      "软管宝塔接头也称倒钩接头或倒刺接头。两段软管沿原方向对接可选直通，直角转向可选 90° 弯头，主管侧面引出支路可选 T 型三通，两路斜向分流或汇流可选 Y 型三通，封闭末端可选宝塔堵头。接管规格按软管内径选择，直通、弯头和三通合计覆盖 1.6–12.7 mm。本体常用 PP 或 PA，部分变径直通款另有 PVDF。",
    ],
  },
  "quick-connect-fittings": {
    title: "液路用微型快插接头",
    paragraphs: [
      "试剂瓶、清洗液桶或废液桶需要定期更换时，可在设备与容器之间安装快插接头。按下母端按键即可分开公母端，软管和设备螺纹端仍留在各自的接头上。接软管选宝塔尾端（又称倒钩或倒刺），接设备螺纹口选匹配的 NPT 尾端。需要把拆接点固定在机壳上时选穿板款，断开后需要保液的一侧选带阀款。",
      "Q20、Q40、Q60 的公称通径分别为 1/8″、1/4″ 和 3/8″，公母端在同一系列内配对。宝塔款覆盖 1.6–19.0 mm 软管内径。同样接 6.4 mm 内径软管，Q20 和 Q40 都有对应规格，可比较目标流量下的压降再选。Q20、Q40 可选白色 POM 本体配 NBR 密封圈，或米黄色 PP 本体配 EPDM 密封圈。Q60 为灰色 PP 本体配 EPDM 密封圈。",
    ],
  },
  "thread-to-barbed-fittings": {
    title: "微型螺纹转宝塔接头",
    paragraphs: [
      "把泵、阀或歧管的螺纹端口接入软管时，先确认端口密封位置。SA 直通款和 SAL 90° 弯头在螺纹配合处密封，SB、SBS 和 SBR 采用平底端面密封。端口前方空间充足时可选直通，需从侧面出管时可选 90° 弯头，装配时需要调整软管端相对位置可选 SBR。配合端为外螺纹时，可选 SC 内螺纹转宝塔接头。",
      "螺纹按结构可选 M5×0.8、M6×1、1/4-28 UNF、10-32 UNF 或专用锥螺纹，宝塔端适配内径 1.6–4.8 mm 的软管，本体按规格可选 PP、PA 或 POM。",
    ],
  },
  "luer-fittings": {
    title: "公母鲁尔锁紧接头与公鲁尔堵头",
    paragraphs: [
      "两段软管直通对接时，可用 LP 一体式公鲁尔配 LS 母鲁尔。软管已固定时，可选能单独拧紧锁圈的 LPR 公端。需要把接口固定在面板上，可用 PMLS 穿板母端配旋转锁圈公端或固定锁圈公端。备用的 LS 母鲁尔口可用 LPBL 公鲁尔堵头封闭。",
      "公母接头两侧分别按软管内径选 1.6、2.4 或 3.2 mm。PMLS 穿板母端的安装螺纹为 1/4-28 UNF，允许板厚不超过 3.5 mm。接头本体按规格可选 PP 或 PA，公端有本色及白、黑、红、绿、蓝、橙、黄等颜色。",
    ],
  },
  "female-thread-adapters": {
    title: "液路用内螺纹直通、三通及穿板接头",
    paragraphs: [
      "两段液路沿原方向续接可选 U 标准直通或 US 方形直通。主管侧面需要引出支路可选 UT 型三通，两路液体斜向分流或汇流可选 UY 型三通。需要把直通接口固定在面板上，可选 PMU 穿板接头。",
      "各型号的液路端口采用同一规格内螺纹，可选 M6×1 或 1/4-28 UNF，内部通径按结构可选 0.5、1.0、1.5 或 2.0 mm。本体按型号可选本色 PP、黑色 POM 或黑色 PPS。PMU 两端为 1/4-28 UNF 内螺纹，通径 2.0 mm，中部用 M12×1.5 安装螺纹与螺母固定，允许板厚不超过 12.5 mm。",
    ],
  },
  "bulkhead-barbed-fittings": {
    title: "双端宝塔穿板直通接头",
    paragraphs: [
      "PMB 系列用本体挡肩和配套螺母固定在仪器外壳或隔板上，使两侧软管直通。供液、清洗或排液软管均可在面板两侧分别装拆。",
      "两端接同内径软管，可选 1.6、2.4 或 3.2 mm，本体有本色 PP 和白色 PA。中部安装螺纹为 1/4-28 UNF，允许板厚不超过 3.5 mm。开孔的孔径和孔形按图纸核对，并为螺母拧紧和软管插装预留空间。",
    ],
  },
  "filters": {
    title: "宝塔式单向阀与管路过滤器",
    paragraphs: [
      "供液管路需要拦截颗粒时，可选 F-PE 在线过滤器，并核对目标流量下的压降。停泵后可能因液位差发生回流的支路，可按流向安装 CV-BE 膜片式单向阀，核对启动时的开启压差和停泵后的反向密封。",
      "两类产品均适配内径 3.2 mm 的软管。F-PE 采用 HDPE 滤材和 PP 壳体，可选 40–60 μm 或 80–100 μm 的过滤精度。CV-BE 采用 PP 壳体和 EPDM 膜片。",
    ],
  },
  "degassing-modules": {
    title: "工业喷墨供墨管路用在线真空脱气膜组件",
    paragraphs: [
      "EF-AG3-B 串接在工业喷墨供墨管路中。墨水流经 PMP 中空纤维外侧，溶解气体透过膜壁，从独立的真空口抽走，减少墨水析气形成的气泡。",
      "进液口、出液口和真空口均为 1/8 NPT 内螺纹，液体侧最高压力为 200 kPa（表压）。按实际供墨流量、墨水温度和真空侧绝对压力核对脱气效果与液侧压降，并确认墨水和清洗液与接液材料的相容性。",
    ],
  },
};

export const fittingIntrosZh: Partial<Record<string, FittingIntroZh>> = {
  "hard-tube-fittings": {
    "title": "微流体硬管接头：平底翻边、卡箍、卡环与高压连接",
    "image": {
      "src": "/images/products/fittings/series/catalog-a02-hard-tube-fittings.webp",
      "alt": "FOREACH 平底、卡箍、卡环及高压硬管接头组合",
      "width": 1376,
      "height": 665
    },
    "paragraphs": productIntroductionsZh["fittings:hard-tube-fittings"],
    "features": []
  },
  "barbed-fittings": {
    "title": "微型软管倒刺接头：直通、转向、分流与变径连接",
    "image": {
      "src": "/images/products/fittings/series/catalog-a02-barbed-fittings.webp",
      "alt": "FOREACH 直通、L 型、T 型与 Y 型等软管倒刺接头",
      "width": 769,
      "height": 630
    },
    "paragraphs": productIntroductionsZh["fittings:barbed-fittings"],
    "features": []
  },
  "thread-to-barbed-fittings": {
    "title": "螺纹转倒刺接头：螺纹端口与软管连接转换",
    "image": {
      "src": "/images/products/fittings/series/catalog-a02-thread-to-barbed-fittings.webp",
      "alt": "FOREACH 直通、L 型及可旋转螺纹转倒刺接头组合",
      "width": 893,
      "height": 621
    },
    "paragraphs": productIntroductionsZh["fittings:thread-to-barbed-fittings"],
    "features": []
  },
  "luer-fittings": {
    "title": "鲁尔接头：公母端连接、锁紧结构与管路转接",
    "image": {
      "src": "/images/products/fittings/series/catalog-a02-luer-fittings.webp",
      "alt": "FOREACH 公母鲁尔接头、锁圈、穿板螺母与颜色识别环",
      "width": 1122,
      "height": 679
    },
    "paragraphs": productIntroductionsZh["fittings:luer-fittings"],
    "features": []
  },
  "quick-connect-fittings": {
    "title": "微流体快插接头：快速拆装、带阀连接与面板安装",
    "image": {
      "src": "/images/products/fittings/series/catalog-a02-quick-connect-fittings.webp",
      "alt": "FOREACH Q20、Q40、Q60 快插接头公母端与穿板配置",
      "width": 1342,
      "height": 895
    },
    "paragraphs": productIntroductionsZh["fittings:quick-connect-fittings"],
    "features": []
  },
  "female-thread-adapters": {
    "title": "内螺纹连接件与转接头：管路对接、接口转换与分流汇流",
    "image": {
      "src": "/images/products/fittings/series/catalog-a02-female-thread-adapters.webp",
      "alt": "FOREACH 内螺纹二通、方形二通、T 型、Y 型及穿板连接件",
      "width": 1147,
      "height": 609
    },
    "paragraphs": productIntroductionsZh["fittings:female-thread-adapters"],
    "features": []
  },
  "bulkhead-barbed-fittings": {
    "title": "穿板倒刺接头：面板固定与软管贯通连接",
    "image": {
      "src": "/images/products/fittings/series/catalog-a02-bulkhead-barbed-fittings.webp",
      "alt": "FOREACH PMB 穿板倒刺接头与 PMBSN 六角螺母",
      "width": 607,
      "height": 250
    },
    "paragraphs": productIntroductionsZh["fittings:bulkhead-barbed-fittings"],
    "features": []
  },
  "filters": {
    "title": "管路过滤器与单向阀：颗粒过滤与防倒流",
    "image": {
      "src": "/images/products/fittings/series/catalog-a02-filters.webp",
      "alt": "FOREACH 画册中的管路过滤器组合",
      "width": 1000,
      "height": 500
    },
    "paragraphs": productIntroductionsZh["fittings:filters"],
    "features": []
  },
  "degassing-modules": {
    "title": "工业喷墨用中空纤维脱气膜组件",
    "image": {
      "src": "/images/products/fittings/degassing-modules/ef-ag3-b/ef-ag3-b-reverse-angle.webp",
      "alt": "EF-AG3-B 脱气膜组件斜视图",
      "width": 1500,
      "height": 1500
    },
    "paragraphs": productIntroductionsZh["fittings:degassing-modules"],
    "features": []
  }
};
