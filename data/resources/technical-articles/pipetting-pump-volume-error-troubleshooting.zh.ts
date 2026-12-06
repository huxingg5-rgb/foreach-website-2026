import { getPipettingModelPath } from "@/data/products/selection/pipetting-pump-routes";
import type { DiaphragmPumpEngineeringArticleCopy } from "./diaphragm-pump-engineering-article.types";
import { pipettingPumpVolumeErrorSlug } from "./technical-article-availability";

export const pipettingPumpVolumeErrorModels = ["smtp2-510", "smtp4-100ul"] as const;

const imageRoot = `/images/resources/technical-articles/${pipettingPumpVolumeErrorSlug}`;
const [smtp2Href, smtp4Href] = pipettingPumpVolumeErrorModels.map(model => getPipettingModelPath("zh-CN", model)!);
const smtp2ShortAdapterHref = getPipettingModelPath("zh-CN", "smtp2-500")!;
const pipettingCategoryHref = "/products/pumps/pipetting-pumps/";

export const pipettingPumpVolumeErrorCopy: DiaphragmPumpEngineeringArticleCopy = {
  metadata: {
    title: "移液泵计量误差排查：吸头、浸润与气压",
    seoTitle: "移液泵计量误差排查：吸头、浸润与气压 | 恒永达",
    seoDescription: "气体置换式移液泵步数正确而交付体积偏差时，如何区分吸头漏气、预润洗不足和气压变化？结合气垫公式、示意图和故障对照表，逐项验证吸液到排液的误差。",
    coverImage: `${imageRoot}/cover.webp`,
    coverAlt: "对比吸头垂直和倾斜吸液时，液柱高度对静压平衡的影响",
  },
  deck: "气体置换式移液泵按设定步数运行，反应杯里的液量仍可能偏离目标。先核对吸头有没有密封，再比较首针与连续移液，最后复核当地气压、浸入深度和吸液姿态。每次只改一个变量，用实测体积判断误差是否减小。",
  leadBlocks: [
    {
      type: "paragraph",
      text: "故障出现的时机可以缩小排查范围。更换吸头后突然出现气泡或吸空，优先检查装头和密封。只有第一针异常、后续逐渐稳定，先验证预润洗和等待时间。整机迁移后多个液量一起偏移，则要记录当地绝对气压，在实际安装环境下复测。",
    },
  ],
  sections: [
    {
      title: "气体置换式移液泵的活塞行程为什么会与交付体积不同？",
      tocLabel: "活塞行程与交付体积",
      blocks: [
        { type: "paragraph", text: "气体置换靠气垫传力。活塞后退，气腔体积增大、压力下降，液体被外界气压推入吸头。这里要区分三个量：活塞行程对应的体积、实际进入吸头的体积、最终进入反应杯的体积。吸液时气垫膨胀会占用一部分行程，排液时挂滴和壁面残留还可能减少最终交付量。" },
        { type: "paragraph", text: "忽略漏气、气体溶解、蒸发与温度变化，并假定吸液前气腔压力等于环境绝对气压，可用等温理想气体模型估算吸液阶段的差值。" },
        { type: "formula", expression: "pₐ × V_air = (pₐ − Δp) × (V_air + ΔVₚ − Vₗ)" },
        { type: "formula", expression: "Vₗ = ΔVₚ − V_air × Δp / (pₐ − Δp)" },
        {
          type: "list",
          items: [
            "V_air 是吸液前的气腔体积，受泵腔、适配器和吸头内部几何以及初始活塞位置影响。接口漏气会使模型的密封假设失效。",
            "pₐ 是环境绝对气压。Δp 是吸液时外界气压与气腔压力的差值，受液柱静压、流阻和吸液状态影响。",
            "ΔVₚ 是活塞后退增加的腔体体积。Vₗ 是所取吸液状态下进入吸头的液体体积。",
          ],
        },
        { type: "notice", label: "量级算例", text: "若 V_air 为 100 μL、pₐ 为 101 kPa、Δp 为 1 kPa，气垫项为 1 μL。同样的 1 μL 差值相当于 100 μL 目标量的 1%，也相当于 10 μL 目标量的 10%。实际工况下气腔和压差会随配置与动作改变，补偿量应由试验确定。" },
        {
          type: "figure",
          src: `${imageRoot}/air-displacement-errors.webp`,
          alt: "气体置换移液截面，标出活塞、气腔、吸头接口、液柱与环境气压",
          width: 1400,
          height: 1740,
          caption: "吸头密封、吸头内壁的浸润状态和气压分别影响气垫传力与交付液量。图示用于解释机理，尺寸和比例为示意。",
          link: { label: "查看气体置换示意大图", href: `${imageRoot}/air-displacement-errors.webp` },
        },
        { type: "links", items: [{ label: "可编程气体置换式移液泵的工作原理和监测功能", href: "/resources/technical-articles/what-is-a-programmable-pipetting-pump/" }] },
      ],
    },
    {
      title: "移液泵换吸头后吸空或起泡，怎么检查密封与几何？",
      tocLabel: "吸头密封与几何",
      blocks: [
        { type: "paragraph", text: "先核对吸头料号、适配锥面、装头深度和同轴度。装得过浅，锥面可能贴合不足，吸液时会漏气或逐针不稳。装得过深，吸头可能变形，脱头阻力增大，重复换头后密封也可能变化。同为一个标称容量的吸头，锥度、内径、材料和批次仍可能不同，换用前要实测密封与交付液量。" },
        { type: "paragraph", text: "密封稳定后再看气垫和流阻。在目标液量处于建议使用范围、接口匹配且吸液顺畅的前提下，可比较较小规格吸头是否减小有效气垫。同样的吸液程序，改变吸头内径也可能改变流阻，因此换头后应重新验证速度和吸液后等待时间。" },
        {
          type: "links",
          items: [
            { label: "SMTP2-510（LTE045，45 mm）", href: smtp2Href, suffix: " 的图示适配直径为 Ø5.43 mm，该尺寸对应图示接口。" },
          ],
        },
        {
          type: "links",
          items: [
            { label: "SMTP2-500（LTE008，8 mm）", href: smtp2ShortAdapterHref, suffix: " 使用短适配器。适配器伸出长度影响安装位置，两种配置的标称容量同为 1000 μL。实际可达液深要结合吸头长度、容器形状和设备 Z 轴行程核对。" },
          ],
        },
        {
          type: "figure",
          src: `${imageRoot}/lte045-tip-interface.webp`,
          alt: "LTE045 适配器装配图，标注 45 mm、Ø5.43 mm 适配直径、吸头长度和总长",
          width: 542,
          height: 233,
          caption: "恒永达 LTE045 吸头适配示意。配套尺寸按所选型号图纸及吸头料号核对。",
          link: { label: "查看 LTE045 适配图", href: `${imageRoot}/lte045-tip-interface.webp` },
        },
        { type: "paragraph", text: "可先用同一料号的同一批吸头，在固定目标液量下做 10 次交付体积测量，再换批次或料号做同样的测量。保持液体、吸排速度、浸入深度和等待时间一致。若均值或波动随换头明显变化，先排除漏气、变形和装配差异，再调泵参数。" },
      ],
    },
    {
      title: "移液泵首针偏差或挂滴，怎样验证吸头预润洗？",
      tocLabel: "预润洗与首针偏差",
      blocks: [
        { type: "paragraph", text: "干吸头首次吸液时，液体蒸发会改变气腔中的蒸气分压，气垫膨胀可能影响吸液量，也可能在移液途中推液、造成滴漏。内壁同时开始形成液膜，排液后还可能留有液体。首针偏差的方向取决于液体挥发性、表面张力、吸头材料和动作时序，先分别观察杯外滴漏和杯内实收量。" },
        { type: "paragraph", text: "在正式移液之前，用同种液体对吸头预润洗。固定液体、温度、目标液量和节拍，比较干吸头的首针、不同预润洗次数下的首针和后续各针，按实测确定次数。对易挂壁的液体，可对照评价低吸附吸头。挥发导致的滴漏仍难控制时，可评估正位移方案。" },
      ],
    },
    {
      title: "环境气压、吸头浸入深度和姿态怎样影响移液量？",
      tocLabel: "气压、浸入深度与姿态",
      blocks: [
        { type: "paragraph", text: "当 Δp 远小于 pₐ 时，可用下式估算气垫造成的吸液体积差占实际吸液量的比例。同一吸头和动作条件下，环境绝对气压越低，气垫效应通常越明显。目标液量越小，也越需要关注相同体积差的相对占比。" },
        { type: "formula", expression: "ΔV / Vₗ ≈ (V_air / Vₗ) × (Δp / pₐ)", note: "ΔV 为活塞行程对应体积与实际吸液体积之差。该近似只用于解释趋势。" },
        { type: "paragraph", text: "隔离环境气压的影响时，尽量保持吸头料号、液体温度、工作液量、装头行程和吸排时序一致，记录调校地和使用地的绝对气压。先对比最小和常用液量的交付偏差，判断是否需要在使用地重做校准。" },
        { type: "paragraph", text: "同一台设备上，吸头开口浸得更深，开口处静压也会变化。吸头倾斜时，管内液柱的竖直高度随之改变。自动化工位应保持吸头垂直，按液面变化控制浸入深度，并在容器的高、低液位验证吸液表现。" },
        {
          type: "figure",
          src: `${imageRoot}/tip-immersion-angle.webp`,
          alt: "吸头的垂直和倾斜姿态对比图，展示浸入深度与吸头内液柱的竖直分量",
          width: 1600,
          height: 874,
          caption: "在浸入深度相同的简化静压模型中，倾斜改变吸头内液柱的竖直分量。实际吸液还受液体性质、吸头几何和动作时序影响。",
          link: { label: "查看吸头姿态对比大图", href: `${imageRoot}/tip-immersion-angle.webp` },
        },
        { type: "paragraph", text: "设备跨海拔部署后，在使用地记录绝对气压和温度，按实际液量和误差限重新验证。若超出要求，再按设备方案校准或补偿。同一地点的气象变化也可随测试记录，用来识别气压是否与误差漂移相关。" },
      ],
    },
    {
      title: "移液泵计量误差怎么按故障现象逐项排查？",
      tocLabel: "故障与排查顺序",
      blocks: [
        { type: "paragraph", text: "气体置换移液的常见故障与验证动作" },
        {
          type: "table",
          headers: ["观察到的现象", "优先排查", "验证动作"],
          rows: [
            ["首针偏差，随后趋稳", "预润洗、等待时间和挥发", "固定液体和节拍，对比干吸头首针、预润洗后首针和稳态各针"],
            ["各针方向一致，偏差比例随液量变化", "吸头密封、几何及气垫体积", "用同料号新吸头核对装头深度、同轴度和锥面，再在不同目标量对照测量"],
            ["吸液时可见气泡或吸空", "接口漏气、吸头破损或浸入不足", "换同料号完好吸头，复核装头行程和实际液面位置"],
            ["移液途中滴漏，排液后挂滴或杯外有尾液", "挥发、壁面残留和排液时序", "分开观察途中滴漏和排液后残留，对照预润洗、排液速度或排液后等待"],
            ["跨海拔后多档液量系统性偏低", "当地绝对气压，兼查温度与换头差异", "记录气压，固定吸头和液体，在使用地复测并按结果确定校准或补偿"],
            ["偏差随容器液位或吸头姿态变化", "液柱静压与浸入深度", "保持垂直，在高、低液位重复测量，比较恒定浸入深度时的表现"],
          ],
        },
        { type: "paragraph", text: "用实际吸头、项目液体和目标节拍验证。采用称量法时，按液体温度对应的密度将质量换算为体积，控制称量等待和蒸发。分别记录实际交付体积的平均偏差与重复性，并覆盖最小、常用和最大工作液量。若一个吸液周期要分多次排液，还要分开核对首份、中间份和末份。" },
      ],
    },
    {
      title: "SMTP2 与 SMTP4 移液泵怎样配合整机排查计量误差？",
      tocLabel: "SMTP2 和 SMTP4 对照",
      blocks: [
        { type: "paragraph", text: "SMTP2 和 SMTP4 的配置差异与核对项" },
        {
          type: "table",
          headers: ["系列", "已知配置能力", "整机核对项"],
          rows: [
            ["SMTP2（标称 1000 μL）", "集成驱动与控制，支持液面检测（pLLD / cLLD / hLLD）、尖端堵塞检测（TPBD）、吸头有无检测（TPON / TPOFF）和自动脱吸头（ADTP）", "核对实际吸头料号、检测方式与触发逻辑，用交付体积测量验证首针偏差及复测后的表现"],
            ["SMTP4", "驱动电路与流程由设备方配套，可与整机运动配合自动脱吸头", "核对装头与脱头行程，按项目设置液面和异常检测，验证速度、节拍与交付体积"],
          ],
        },
        {
          type: "links",
          items: [
            { label: "查看 SMTP2-510 规格和吸头适配图", href: smtp2Href },
            { prefix: "　", label: "查看 SMTP4-100 μL 安装和驱动配置", href: smtp4Href },
          ],
        },
        { type: "paragraph", text: "按所选型号确认容量、分辨率及检测功能，再用实测验证整机移液准确性。排查时优先确认吸头装配可靠、预润洗适合目标液体，并在使用地按实际姿态和液位复测。上述条件固定后，再调整行程或补偿参数。" },
      ],
    },
  ],
  faqTitle: "",
  faqItems: [],
  cta: {
    title: "核对移液泵与吸头配置",
    description: "提供吸头料号、目标液量、液体性质和误差现象，可按具体工位核对适配与验证条件。",
    contactLabel: "联系工程师",
    productsLabel: "查看移液泵型号",
    productsHref: pipettingCategoryHref,
  },
};
