import { fittingGroupIntrosZh } from "./fitting-group-intros.zh";
import { quickConnectCategoryDetailCopyZh } from "./quick-connect-category-detail-copy.zh";

type CardCopy = { name: string; description: string };

// Use Chinese product terminology while preserving the specifications of the English catalogue.
const cards: Readonly<Record<string, CardCopy>> = {
  "hard-tube-fittings/hf": {
    name: "HF 标准型平底翻边接头",
    description: "用于将带法兰翻边的硬管接到仪器平底端口，装配时配用支承垫片。接头主体可选 PEEK、PVDF 或 PPS，头部直径 8.2 mm，总长 20.5 mm。提供 M6×1 和 1/4-28 UNF 两种螺纹，适配外径为 1.6、2.0、2.5、3.0 或 3.2 mm 的硬管。",
  },
  "hard-tube-fittings/hfl": {
    name: "HFL PVDF 短体平底翻边接头",
    description: "用于将翻边硬管连接到平底端口。头部直径 10 mm，总长 16.5 mm，适合轴向安装空间有限的场合。提供 M6×1 和 1/4-28 UNF 两种螺纹，按硬管的实际外径选型，可选 1.6、2.0、2.5、3.0 和 3.2 mm。",
  },
  "hard-tube-fittings/hf6": {
    name: "HF6 紧凑型平底翻边接头",
    description: "主体可选 PEEK、PVDF 或 PPS，头部直径 6.4 mm，总长 17.6 mm。M6×1 和 1/4-28 UNF 规格均适配外径为 1.6、2.0、2.5、3.0 或 3.2 mm 的硬管。配用支承垫片和预翻边硬管，较窄的本体适合端口间距较小的布置。",
  },
  "hard-tube-fittings/hfl6": {
    name: "HFL6 细头平底翻边接头",
    description: "M6×1 和 1/4-28 UNF 规格采用 PPS 主体，头部直径 6 mm，总长 20 mm。6-40 UNF 微型款采用 PEEK，本体直径 4.2 mm、总长 9 mm，适配外径 1.6 mm 的硬管。两种结构均可配用支承垫片和预翻边硬管，装在匹配的平底端口上。",
  },
  "hard-tube-fittings/hn": {
    name: "HN 标准型硬管卡箍接头",
    description: "搭配卡箍夹紧硬管，管端无需翻边。头部直径 8.2 mm，总长 18.1 mm，提供 M6×1 和 1/4-28 UNF 两种螺纹。线上可选 PEEK 或 PVDF 型号，系列规格另含 POM 和 PPS。",
  },
  "hard-tube-fittings/hnf": {
    name: "HNF PVDF 短体硬管卡箍接头",
    description: "头部直径 10 mm，总长 16.5 mm。M6×1 和 1/4-28 UNF 规格均覆盖外径 1.6、2.0、2.5、3.0 或 3.2 mm 的硬管。配合卡箍和硬管使用，适合轴向空间有限的安装位置。",
  },
  "hard-tube-fittings/hn6": {
    name: "HN6 紧凑型硬管卡箍接头",
    description: "头部直径 6.4 mm，总长 15.5 mm。现有型号采用 PEEK 或 PVDF，适配 M6×1 或 1/4-28 UNF 端口。配用卡箍和硬管，较窄的本体适合端口间距较小的布置。",
  },
  "hard-tube-fittings/hnf6": {
    name: "HNF6 PPS 细头硬管卡箍接头",
    description: "头部直径 6 mm，总长 20 mm，适配 M6×1 或 1/4-28 UNF 端口。与卡箍、硬管配合使用时，细头结构可为端口周围留出更多空间。",
  },
  "hard-tube-fittings/hsf6": {
    name: "HSF6 紧凑型硬管卡环接头",
    description: "M6×1 规格采用黑色 PPS，1/4-28 UNF 规格可选黑色 PPS 或本色 PEEK。图示 PPS 本体长 20 mm，PEEK 本体长 15.5 mm。配用由不锈钢压套和 PEEK 密封垫圈组成的 CL-1S 卡环套件，标准组合适配外径 1.6、2.0、2.5、3.0 或 3.2 mm 的硬管。",
  },
  "hard-tube-fittings/hfl6-u40": {
    name: "HFL6-U40 PEEK 微型卡环接头（6-40 UNF）",
    description: "采用本色 PEEK，本体直径 4.2 mm，总长 9 mm。配用微型卡环套件及外径 1.6 mm 的硬管，可组成紧凑的管路组件。",
  },
  "hard-tube-fittings/cl-1": {
    name: "CL-1 仪器硬管用卡环套件",
    description: "每套包含不锈钢压套和 PEEK 密封垫圈。CL-1S 配用 HSF6，适配外径 1.6、2.0、2.5、3.0 或 3.2 mm 的硬管。微型 CL-1X-16 配用 HFL6-U40，适配外径 1.6 mm 的硬管。",
  },
  "hard-tube-fittings/pnc": {
    name: "PNC PEEK 一体式液相色谱高压接头（10-32 UNF）",
    description: "头部直径 9.15 mm，总长 20.8 mm。用于将外径 1.6 mm 的硬管连接到匹配的 10-32 UNF 锥面端口，标示耐压为 25 MPa。",
  },
  "hard-tube-fittings/pnc6": {
    name: "PNC6 PEEK 细头液相色谱高压接头（10-32 UNF）",
    description: "采用一体式细头结构，头部直径 7.33 mm，总长 28.1 mm，适合端口周围空间有限的液相色谱（HPLC）管路。用于将外径 1.6 mm 的硬管连接到匹配的 10-32 UNF 锥面端口，标示耐压为 25 MPa。",
  },
  "hard-tube-fittings/pnf": {
    name: "PNF 不锈钢液相色谱高压接头套件",
    description: "包含一个不锈钢接头和一个独立的金属卡箍。接头头部直径 7.3 mm，本体长 18.4 mm，用于将外径 1.6 mm 的硬管连接到匹配的 10-32 UNF 锥面端口，标示耐压为 25 MPa。",
  },
  "hard-tube-fittings/pu": {
    name: "PU 分析仪器用高压直通接头（通径 0.8 mm）",
    description: "不锈钢本体宽 8 mm。长 21.8 mm 的规格连接两个 10-32 UNF 接口，长 18.4 mm 的规格用于在 10-32 UNF 与 1/4-28 UNF 之间转接。两种规格的标示耐压均为 25 MPa。",
  },
  "hard-tube-fittings/put": {
    name: "PUT 分析仪器用高压三通接头（通径 0.5 mm）",
    description: "采用不锈钢本体，外径 23.4 mm。三个端口均为 10-32 UNF 内螺纹，用于高压液路分流或汇流，标示耐压为 25 MPa。",
  },
  "hard-tube-fittings/hbl": {
    name: "HBL PVDF 滚花螺纹堵头",
    description: "用于封堵仪器液路中的闲置端口，滚花头直径 9.4 mm。M6×1 规格总长 16.8 mm，1/4-28 UNF 规格总长 16.5 mm。选型时核对端口螺纹和密封面。",
  },
  "hard-tube-fittings/hbl6": {
    name: "HBL6 PPS 窄头螺纹堵头",
    description: "外径 6.3 mm，总长 21.5 mm，提供 M6×1 和 1/4-28 UNF 两种螺纹。较窄的握持段适合端口周围空间有限的布置。选型时核对端口深度和工具操作空间。",
  },
  "hard-tube-fittings/hbl6x": {
    name: "HBL6X PVDF 一字槽螺纹堵头",
    description: "采用短体顶丝结构，总长 6.5 mm，提供 M6×1 和 1/4-28 UNF 两种螺纹。安装空间有限时，核对端口的有效螺纹深度，并确认一字螺丝刀可以伸入操作。",
  },
  "barbed-fittings/tee": {
    name: "T 型三通宝塔接头",
    description: "BT 系列用于从直通主管垂直引出一条支路。等径款三端接管内径覆盖 1.6–12.7 mm。变径款直通端覆盖 1.6–9.5 mm，侧支路覆盖 1.6–6.4 mm。材质按规格可选 PP 或 PA。",
  },
  "barbed-fittings/elbow": {
    name: "90° 软管宝塔弯头",
    description: "BL 系列用于软管的 90° 转向。等径款接管内径覆盖 1.6–12.7 mm，变径款可选 1.6 转 2.4 mm、1.6 转 3.2 mm、2.4 转 3.2 mm。材质按规格可选 PP 或 PA。",
  },
  "barbed-fittings/y": {
    name: "Y 型三通宝塔接头",
    description: "BY 系列通过两个斜向支路实现分流或汇流。等径款三端接管内径覆盖 1.6–12.7 mm。变径款公共端覆盖 2.4–6.4 mm，两个支路同径，可选 1.6 或 3.2 mm。材质按规格可选 PP 或 PA。",
  },
  "barbed-fittings/straight": {
    name: "软管直通宝塔接头",
    description: "BA 系列用于沿原方向接长软管或过渡管径。等径款接管内径覆盖 1.6–6.4 mm。变径款小端覆盖 1.6–6.4 mm，大端覆盖 2.4–12.7 mm。材质可选 PP 或 PA，部分规格另有 PVDF。",
  },
  "barbed-fittings/plugs": {
    name: "软管末端倒刺堵头",
    description: "BBL 系列从软管末端插入，可封闭预留支路或暂时停用的排液管。可选适配内径 1.6、2.4 或 3.2 mm 软管的 PP 或 PA 款。",
  },
  "barbed-fittings/tee/equal": {
    name: "等径 T 型三通宝塔接头",
    description: "从软管主管垂直引出同内径支路。三端可选 1.6、2.4、3.2、4.0、6.4、9.5、12.7 mm。材质可选 PP 或 PA，12.7 mm 款为 PP。",
  },
  "barbed-fittings/tee/reducing": {
    name: "变径 T 型三通宝塔接头",
    description: "侧支路或其中一个直通端可做变径。直通端接管内径覆盖 1.6–9.5 mm，侧支路覆盖 1.6–6.4 mm，共 11 组尺寸组合，材质可选 PP 或 PA。",
  },
  "barbed-fittings/elbow/equal": {
    name: "等径 90° 宝塔弯头",
    description: "连接两段同内径软管，实现 90° 转向。两端可选 1.6、2.4、3.2、4.0、6.4、9.5、12.7 mm。材质可选 PP 或 PA，12.7 mm 款为 PP。",
  },
  "barbed-fittings/elbow/reducing": {
    name: "变径 90° 宝塔弯头",
    description: "在 90° 转角处连接不同内径的软管。可选 1.6 转 2.4 mm、1.6 转 3.2 mm、2.4 转 3.2 mm，三组均有 PP 和 PA。",
  },
  "barbed-fittings/y/equal": {
    name: "等径 Y 型三通宝塔接头",
    description: "三端连接同内径软管，用于斜向分流或汇流。可选 1.6、2.4、3.2、4.0、4.8、6.4、9.5、12.7 mm。材质可选 PP 或 PA，12.7 mm 款为 PP。",
  },
  "barbed-fittings/y/reducing": {
    name: "变径 Y 型三通宝塔接头",
    description: "一个公共端连接两条同内径支路。可选 2.4 mm 转双 1.6 mm、3.2 mm 转双 1.6 mm、6.4 mm 转双 3.2 mm。材质可选 PP 或 PA。",
  },
  "barbed-fittings/straight/equal": {
    name: "等径直通宝塔接头",
    description: "沿同一直线连接两段同内径软管。两端可选 1.6、2.4、3.2、4.0、6.4 mm，材质可选 PP 或 PA。",
  },
  "barbed-fittings/straight/reducing": {
    name: "变径直通宝塔接头",
    description: "沿同一直线连接不同内径的软管。小端覆盖 1.6–6.4 mm，大端覆盖 2.4–12.7 mm，共 11 组尺寸组合。材质可选 PP 或 PA，1.6 转 2.4 mm 另有 PVDF 款。",
  },
  "thread-to-barbed-fittings/thread-seal": {
    name: "外螺纹转宝塔直通接头",
    description: "SA 系列将设备内螺纹端口直连软管，在螺牙配合处密封。1/4-28 UNF 款适配内径 1.6–4.8 mm 的软管，10-32 UNF 款适配 3.2 mm，3.4 锥螺纹款适配 2.4 或 3.2 mm。材质按规格可选 PP 或 PA。",
  },
  "thread-to-barbed-fittings/bottom-seal": {
    name: "螺纹转倒刺接头（平底密封）",
    description: "SB 和 SBS 系列用于平底螺纹端口直连软管，靠底面压合密封。SB 标准型可选 M5×0.8、M6×1 或 1/4-28 UNF，接管内径覆盖 1.6–4.0 mm，材质按规格可选 PP、PA 或 POM。SBS 短型采用 M6×1，可接 2.4 或 3.2 mm 内径软管，材质可选 PP 或 PA。",
  },
  "thread-to-barbed-fittings/elbow": {
    name: "90° 螺纹转倒刺弯头",
    description: "SAL 系列让软管从螺纹端口以 90° 转向引出，在螺牙配合处密封。外螺纹可选 10-32 UNF 或 1/4-28 UNF，两种都可接 1.6 或 3.2 mm 内径软管，材质可选 PP 或 PA。",
  },
  "thread-to-barbed-fittings/swivel": {
    name: "可旋转螺纹转倒刺接头",
    description: "SBR 系列采用可旋转的直通结构，便于装配时调整软管端的相对位置，螺纹端采用底面密封。外螺纹为 1/4-28 UNF，适配 1.6、2.4 或 3.2 mm 内径软管，接头材质为 PP。",
  },
  "thread-to-barbed-fittings/female-thread": {
    name: "内螺纹转宝塔接头",
    description: "SC 系列用于把带外螺纹的硬管接头转接到软管。1/4-28 UNF 内螺纹款可接 1.6、2.4 或 3.2 mm 内径软管，M6×1 内螺纹款可接 1.6 或 3.2 mm，接头材质为 PP。",
  },
  "luer-fittings/inline-integral": {
    name: fittingGroupIntrosZh["luer-fittings/inline-integral"]!.title,
    description: "LP 一体式公鲁尔与 LS 母鲁尔配合，用于两段软管的直通连接，锁紧时需给其中一端留出转动空间。两端软管内径可分别选 1.6、2.4 或 3.2 mm。LP 公端有本色 PP，以及白、黑、红、绿、蓝、橙、黄等 PA 款。LS 母端可选本色 PP 或白色 PA。",
  },
  "luer-fittings/inline-rotating": {
    name: fittingGroupIntrosZh["luer-fittings/inline-rotating"]!.title,
    description: "LPR 公鲁尔与 LS 母鲁尔配合，锁圈可单独拧紧，便于保持软管原有走向。两端软管内径可分别选 1.6、2.4 或 3.2 mm。LPR 公端有本色、白、黑、红、绿、蓝、橙、黄，按规格可选 PP 或 PA。LS 母端可选本色 PP 或白色 PA。",
  },
  "luer-fittings/panel-rotating": {
    name: fittingGroupIntrosZh["luer-fittings/panel-rotating"]!.title,
    description: "PMLS 母端固定在面板上，与 LPR 公端配合，适合外侧软管不便转动的场合。两端软管内径可分别选 1.6、2.4 或 3.2 mm。母端以 1/4-28 UNF 安装螺纹和螺母固定，配套板厚 ≤3.5 mm。LPR 公端有本色及白、黑、红、绿、蓝、橙、黄，按规格可选 PP 或 PA。PMLS 母端有本色 PP 和白色 PA，3.2 mm 母端为白色 PA。",
  },
  "luer-fittings/panel-fixed": {
    name: fittingGroupIntrosZh["luer-fittings/panel-fixed"]!.title,
    description: "PMLS 母端固定在面板上，与 LPS 公端配合，锁紧时公端本体与锁圈一起转动。两端软管内径可分别选 1.6、2.4 或 3.2 mm。母端以 1/4-28 UNF 安装螺纹和螺母固定，配套板厚 ≤3.5 mm。LPS 公端为 PP，有本色、白、黑、红、绿、蓝、橙、黄。PMLS 母端有本色 PP 和白色 PA，3.2 mm 母端为白色 PA。",
  },
  "luer-fittings/female-port-plug": {
    name: fittingGroupIntrosZh["luer-fittings/female-port-plug"]!.title,
    description: "LPBL 公鲁尔堵头用于封住备用或暂时停用的 LS 母鲁尔接口，尾端带拉环，便于拿取。堵头总长 14.65 mm，凸缘外径 Ø6.35 mm。可选本色 PP 或白色 PA。",
  },
  "quick-connect-fittings/overview": {
    name: quickConnectCategoryDetailCopyZh.overview.title,
    description: "用于试剂瓶、清洗液储罐、废液容器和可拆液路模块。公母端分离后，两侧软管或设备端口仍各自连在接头上。Q20、Q40、Q60 系列的倒刺尾端覆盖 1.6–19.0 mm 软管内径，也有 NPT 外螺纹款。Q20、Q40 可选白色 POM 外壳配 NBR 密封圈，或米黄色 PP 外壳配 EPDM 密封圈。Q60 为灰色 PP 外壳配 EPDM 密封圈。",
  },
  "quick-connect-fittings/hose-barb": {
    name: quickConnectCategoryDetailCopyZh["hose-barb"].title,
    description: "两端倒刺分别接软管，日常拆接在公母快接处完成。可选 1.6、3.2、4.8、6.4、7.9、9.5、12.7、19.0 mm 八种软管内径，按型号提供直通、弯头和穿板款。Q20、Q40 有白色 POM＋NBR 和米黄色 PP＋EPDM，Q60 为灰色 PP＋EPDM。",
  },
  "quick-connect-fittings/npt": {
    name: quickConnectCategoryDetailCopyZh.npt.title,
    description: "用于把带 NPT 内螺纹的设备端口接入可拆液路。尾端外螺纹可选 1/8″-27、1/4″-18、3/8″-18、1/2″-14 NPT。当前 1/2″-14 NPT 款的快接侧为公端。Q20、Q40 有白色 POM＋NBR 和米黄色 PP＋EPDM，Q60 为灰色 PP＋EPDM。",
  },
  "quick-connect-fittings/bulkhead": {
    name: quickConnectCategoryDetailCopyZh.bulkhead.title,
    description: "用挡肩和螺母把快接点固定在面板上，便于从设备外侧拆接。Q20 用 Ø13 mm D 形孔，公端和母端最大板厚分别为 3.3 和 8.5 mm。Q40 用 Ø18 mm D 形孔，分别为 5.5 和 11.5 mm。Q60 穿板母端用 Ø31 mm 圆孔，最大板厚 7.5 mm。Q20、Q40 有白色 POM＋NBR 和米黄色 PP＋EPDM，Q60 为灰色 PP＋EPDM。",
  },
  "quick-connect-fittings/valved": {
    name: quickConnectCategoryDetailCopyZh.valved.title,
    description: "公母端分开时，带阀的一侧自动关闭自身流路。需要两侧都截止时，选同系列可互配的带阀公端和带阀母端。尾端可选 1.6–19.0 mm 软管倒刺或 NPT 外螺纹。Q20、Q40 有白色 POM＋NBR 和米黄色 PP＋EPDM，Q60 为灰色 PP＋EPDM。",
  },
  "quick-connect-fittings/1-4-inch-hose-barb": {
    name: quickConnectCategoryDetailCopyZh["1-4-inch-hose-barb"].title,
    description: "用于内径 1/4″（6.4 mm）的软管。Q20 和 Q40 均有该接管规格，可按安装位置选择直通、弯头或穿板款，并在同一系列内配对公母端。两系列均有白色 POM＋NBR 和米黄色 PP＋EPDM。",
  },
  "female-thread-adapters/straight": {
    name: "双内螺纹直通接头",
    description: "U 系列用于沿直线对接两段液路，内部通径为 2.0 mm。两端螺纹可选同为 M6×1 或同为 1/4-28 UNF。M6×1 款可选本色 PP 或黑色 POM，1/4-28 UNF 款为本色 PP。",
  },
  "female-thread-adapters/square": {
    name: "方形内螺纹直通接头",
    description: "US 系列采用方形本体，用于两段液路的直线连接。两端均为 M6×1 内螺纹，内部通径可选 0.5、1.0 或 1.5 mm。三档通径均可选本色 PP 或黑色 POM。",
  },
  "female-thread-adapters/tee": {
    name: "T 型内螺纹三通接头",
    description: "UT 系列用于从直通主管引出一条侧支路，可用于分流或汇流。三个端口均为 1/4-28 UNF 内螺纹，内部通径可选 1.5 或 2.0 mm。两档通径均可选本色 PP 或黑色 PPS。",
  },
  "female-thread-adapters/y": {
    name: "Y 型内螺纹三通接头",
    description: "UY 系列通过两条斜向支路实现分流或汇流。三个端口均为 1/4-28 UNF 内螺纹，内部通径可选 1.0、1.5 或 2.0 mm。本体为本色 PP。",
  },
  "female-thread-adapters/bulkhead": {
    name: "穿板内螺纹直通接头",
    description: "PMU 系列用配套螺母固定在面板上，连接面板两侧的液路。两端均为 1/4-28 UNF 内螺纹，内部通径为 2.0 mm。面板固定螺纹为 M12×1.5，允许板厚 ≤12.5 mm。接头本体为本色 PP。",
  },
  "bulkhead-barbed-fittings/pmb": {
    name: "软管穿板接头（倒刺直通）",
    description: "PMB 接头将液路引过面板，由中部安装螺纹与螺母固定。按型号核对软管内径、面板开孔尺寸和最大允许板厚。",
  },
  "filters/inline-filter": {
    name: "仪器液路在线过滤器",
    description: "F-PE 过滤器采用 HDPE 滤材和 PP 壳体，适配内径 3.2 mm 的软管。根据需要截留的颗粒尺寸和允许压降，选择 40–60 μm 或 80–100 μm 的规格。",
  },
  "filters/diaphragm-check-valve": {
    name: "膜片式单向阀（软管倒刺）",
    description: "CV-BE 用于防止液路倒流，采用 PP 壳体和 EPDM 膜片，两端倒刺适配内径 3.2 mm 的软管。结合实际工况核对开启压差、正向流量和反向密封性能。",
  },
  "degassing-modules": {
    name: "工业喷墨墨水脱气膜组件",
    description: "EF-AG3-B 在供墨管路中用中空纤维膜在线去除墨水中的溶解气体。两个液路端口和一个真空端口均为 NPT 1/8 内螺纹。",
  },
};

export function localizeFittingCatalogueCardZh<T extends CardCopy & { slug?: string }>(
  type: string,
  card: T,
  group?: string,
): T {
  const subgroupCopy = group && card.slug ? cards[`${type}/${group}/${card.slug}`] : undefined;
  const copy = subgroupCopy ?? cards[card.slug ? `${type}/${card.slug}` : type];
  return copy ? { ...card, ...copy } : card;
}
