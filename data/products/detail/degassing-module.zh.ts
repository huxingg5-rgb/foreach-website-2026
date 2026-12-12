import { getFittingTypeSelectionHref } from "../selection/fitting-selection-paths";

const imageRoot = "/images/products/fittings/degassing-modules/ef-ag3-b";

export const degassingModuleSelectionZh = {
  ariaLabel: "脱气膜选型与使用",
  phaseTitles: ["选型与配置", "接口与安装"],
  intro: "EF-AG3-B 采用外部灌流结构，液体流经中空纤维膜丝外侧，溶解气体透过膜丝后由真空侧抽走。先确定工作流量、脱气目标和允许压降，再核对液温、介质相容性及可用真空条件。",
  columns: ["选型项目", "配置与确认"],
  inputs: {
    title: "工作流量与脱气目标",
    intro: "按设备实际运行工况确定下列输入，再结合参考曲线核对目标工作点。",
    rows: [
      ["工作流量", "记录设备常用和最大流量", "连续供液与启停工况都要核对。"],
      ["脱气目标", "用处理前后的溶解氧浓度评估脱气效果", "结合喷头出墨或设备运行表现验证。"],
      ["允许压降", "在目标流量下检查组件液侧压降", "同时计入过滤器、管路和接头的压力损失。"],
      ["液温与真空条件", "按实际液温和真空侧绝对压力选择参考曲线", "工作真空条件需结合介质的饱和蒸气压核对。"],
    ],
  },
  materials: {
    title: "接液材料与介质相容性",
    intro: "工作液和清洗液一并核对，记录介质成分、浓度、液温和接触时间。",
    paragraph: "膜丝为 PMP，壳体及端盖采用 PP 和不锈钢，封装采用环氧树脂。按完整接液材料组合确认介质相容性。",
  },
  curves: {
    title: "流量、脱气效果与液侧压降",
    intro: "在目标流量处分别读取相应真空条件下的溶解氧去除率和液侧压降。系列水试显示，流量升高时，溶解氧去除率下降、液侧压降上升。同温同流量下，真空侧绝对压力较低的曲线对应较高的参考去除率。",
    note: "曲线按系列水试参考图读数复绘，实际设备应按介质、液温和目标工作点实测。",
    sources: [`${imageRoot}/selection/dissolved-oxygen-removal-curve.webp`, `${imageRoot}/selection/liquid-pressure-drop-curve.webp`],
    alts: [
      "流量与溶解氧去除率参考曲线。25 °C 水分别对应 2.7、6.7、13.3 kPa 绝压，另列 45 °C 水在 6.7 kPa 绝压下的曲线。",
      "25 °C 水试中，液侧压降随流量上升的系列参考曲线。",
    ],
    captions: [
      "流量与溶解氧去除率。先按液温和真空侧绝对压力选曲线，再按目标流量读去除率。",
      "流量与液侧压降。在相同流量处读压降，再与设备可用压力余量对照。",
    ],
    exampleTitle: "读图示例",
    example: "以 25 °C 水和 1,000 mL/min 为例，6.7 kPa 真空侧绝压曲线的溶解氧去除率约为 58%，同流量的水试液侧压降约为 2.3 kPa。两项均为系列图读近似值。",
  },
  ports: {
    title: "接口识别与装机空间",
    intro: "两个液体口和一个真空口均为 NPT 1/8。侧向接口和一个端面接口通液，另一端面接口接真空。接管前核对端口标记，按总长 159 mm、端盖外径 Ø42 mm 和侧口位置预留接管空间。",
  },
  connections: {
    title: "供墨与真空管路",
    intro: "先确认组件在供墨回路中的位置。液路建议配置过滤器，安装位置按设备设计确定。",
    rows: [
      ["供墨液路示例", "墨水箱 → 供液泵 → 脱气膜组件 → 储液腔 → 打印头", "示例从较低的侧向液体口进液，从上方端面液体口出液。部分设备可将组件装在储液腔与打印头之间，按实际供墨回路确定。"],
      ["真空管路", "真空口 → 捕集器 → 真空泵", "在管路上设置真空表读取绝对压力。捕集器用于截留冷凝液或泄漏液体，便于发现漏液并保护真空泵。水性墨水应用建议使真空口朝下。"],
    ],
  },
  commissioning: {
    title: "首次充液与工作点验证",
    intro: "先核对安装方向和端口，再充液排气，按目标流量复核脱气效果与压降。",
    steps: [
      ["确认接管", "按标记核对进液口、出液口和真空口，检查捕集器与真空表是否接入。"],
      ["从低位液口缓慢注液", "逐步注液以排出组件内的空气，可配合抽真空帮助排气。初次充液体积约 40 mL，为系列参考值。"],
      ["按实际液温设定真空条件", "运行时，真空侧绝对压力应不低于液体在工作温度下的饱和蒸气压，避免过度蒸发影响液体组分或真空泵。"],
      ["在目标流量下验收", "记录介质、液温、流量和真空侧绝对压力。用溶解氧仪测量处理前后浓度，用差压表记录液侧压降，复核脱气目标和液路压力余量。"],
    ],
  },
  storage: {
    title: "日常检查与储存",
    intro: "工况变化后重新记录流量、液温、真空侧绝对压力和液侧压降，并检查捕集器是否有冷凝液或漏液迹象。",
    paragraph: "室内干燥储存，温度低于 45 °C，避免日晒。使用后防止组件内残留水冻结。",
  },
} as const;

export const degassingModuleZh = {
  typeId: "degassing-modules",
  name: "脱气膜组件",
  model: "EF-AG3-B",
  slug: "ef-ag3-b",
  heading: "工业喷墨用中空纤维脱气膜组件",
  modelListHref: "/products/fittings/?productType=degassing-modules",
  selectionListHref: getFittingTypeSelectionHref("degassing-modules"),
  title: "EF-AG3-B 工业喷墨用中空纤维脱气膜组件",
  href: "/products/fittings/degassing-modules/ef-ag3-b/",
  drawing2dUrl: "/resources/drawings/fittings/degassing-modules/ef-ag3-b-2d-drawing.pdf",
  description: "EF-AG3-B 用于工业喷墨供墨管路的在线真空脱气。墨水流经中空纤维外侧，溶解气体透过膜后由真空侧抽走，减少供墨过程中液体析气形成的气泡。",
  introduction: "EF-AG3-B 用于工业喷墨供墨管路的在线真空脱气。墨水流经中空纤维外侧，溶解气体透过膜后由真空侧抽走，减少供墨过程中液体析气形成的气泡。两个液体口和一个真空口均为 NPT 1/8 内螺纹。按墨水与清洗剂相容性、供墨流量、液温和真空侧绝对压力验证脱气效果与液侧压降。",
  typeDescription: "用于喷墨供液回路的在线脱气。选型时核对墨水与清洗剂的相容性、工作流量、真空侧压力和接口规格。",
  cardImage: { src: `${imageRoot}/ef-ag3-b-card.webp`, alt: "EF-AG3-B 脱气膜组件及其螺纹接口" },
  gallery: [
    { src: `${imageRoot}/ef-ag3-b-main.webp`, alt: "EF-AG3-B 脱气膜组件正面，显示筒体和侧向液体接口" },
    { src: `${imageRoot}/ef-ag3-b-vertical-view.webp`, alt: "EF-AG3-B 脱气膜组件竖放外观" },
    { src: `${imageRoot}/ef-ag3-b-reverse-angle.webp`, alt: "EF-AG3-B 脱气膜组件另一侧斜视图" },
    { src: `${imageRoot}/ef-ag3-b-port-view.webp`, alt: "EF-AG3-B 脱气膜组件端部与侧向螺纹接口" },
  ],
  specificationGroups: [
    {
      title: "结构与接口",
      rows: [
        ["外形尺寸", "159 mm × Ø42 mm"],
        ["重量", "约 100 g"],
        ["膜面积", "约 0.2 m²"],
        ["初次充液体积", "约 40 mL（EF-AG3 系列参考值）"],
        ["中空纤维膜", "聚（4-甲基-1-戊烯）（PMP）"],
        ["壳体与端盖", "聚丙烯（PP）、不锈钢（SUS）"],
        ["封装树脂", "环氧树脂"],
        ["接口", "两个液体口、一个真空口，均为 NPT 1/8"],
      ],
    },
    {
      title: "使用条件",
      rows: [
        ["液体与工作环境温度", "5–45 °C"],
        ["液体侧最高压力（表压）", "200 kPa"],
        ["水性液体真空侧压力（绝对压力）", "液体在工作温度下的饱和蒸气压至 100 kPa"],
        ["非水性液体真空侧压力（绝对压力）", "1–100 kPa"],
      ],
    },
    {
      title: "水介质测试结果",
      rows: [
        ["水介质测试：处理后溶解氧浓度", "< 1.9 mg/L"],
        ["水介质测试：组件压降", "< 0.1 kPa"],
      ],
    },
  ],
  delivery: {
    introduction: "EF-AG3-B 脱气膜组件按确认的订单安排交付。",
    imageRoot: `${imageRoot}/delivery`,
    groups: [
      {
        title: "内包装",
        paragraphs: [
          "组件防护：使用气泡袋包裹组件，减少搬运时与包装盒的直接接触。",
          "破损反馈：如开箱发现组件破损，请保留内外包装并拍照反馈。",
        ],
        photos: [
          { file: "bubble-wrap.webp", alt: "印有恒永达标识的脱气膜组件气泡袋", caption: "组件气泡袋防护" },
          { file: "inner-packaging.webp", alt: "工作人员从纸盒取出气泡袋包裹的脱气膜组件", caption: "脱气膜组件取出展示" },
        ],
      },
      {
        title: "外包装",
        paragraphs: [
          "缓冲装箱：使用纸盒和缓冲材料保护组件。",
          "箱外标识：收货时可按箱外物料标识核对订单。",
          "随货资料：按订单约定提供。",
        ],
        photos: [
          { file: "open-carton.webp", alt: "打开的脱气膜纸盒及其中的气泡袋、缓冲衬垫", caption: "脱气膜开箱实拍" },
          { file: "carton-label.webp", alt: "脱气膜纸盒外侧的恒永达物料标识卡", caption: "脱气膜外箱物料标识" },
        ],
      },
      {
        title: "发货快递",
        paragraphs: [
          "快递方式：国内订单默认顺丰包邮。",
          "发货前：确认收货信息、交付安排及特殊运输需求。",
          "发货后：提供物流信息。如有物流异常，可凭订单号和运单号联系恒永达查询。",
        ],
        photos: [
          { file: "packing-process.webp", alt: "恒永达工作人员在包装台处理气泵纸箱", caption: "打包流程示例（气泵）" },
          { file: "outbound-process.webp", alt: "恒永达工作人员在包装区整理柱塞泵出库纸箱", caption: "出库流程示例（柱塞泵）" },
        ],
      },
    ],
    warranty: "根据介质相容性试验结果书面约定。",
    support: "售后对接：可通过电话、邮箱或下方表单联系我们，提供型号、订单号或批次、使用介质和异常现象。如需寄回，请先与售后确认。",
  },
} as const;
