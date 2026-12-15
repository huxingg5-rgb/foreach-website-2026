import type { DiaphragmPumpEngineeringArticleCopy } from "./diaphragm-pump-engineering-article.types";

// Five independent examples from the published fitting catalogue. The 3.2 mm
// dimension is the tubing ID throughout, never the barb crest or flow bore.
// See thread-to-barbed-product.zh (SA/SBR), luer-detail-presentation (LPR/LS),
// quick-connect-model-guidance (valves) and remaining-fitting-detail.zh (PMB).
const productImages = "/images/products/fittings";
const articleImages = "/images/resources/technical-articles";
const title = "常见的宝塔接头有哪些？5种连接方式及应用场景";

export const commonHoseBarbNavigation = [
  { id: "tube-to-tube", label: "普通宝塔接头 · 软管互接" },
  { id: "threaded-port", label: "螺纹转宝塔 · 连接泵阀" },
  { id: "luer-port", label: "鲁尔转宝塔 · 连接注射器" },
  { id: "bottle-change", label: "快插式宝塔 · 更换储液瓶" },
  { id: "panel-mount", label: "穿板式宝塔 · 机箱固定" },
  { id: "comparison", label: "五种连接方式对照表" },
];

export const commonHoseBarbCopy: DiaphragmPumpEngineeringArticleCopy = {
  metadata: {
    title,
    seoTitle: "5种常见宝塔接头及其应用场景｜恒永达 FOREACH",
    seoDescription: "介绍软管互接、螺纹转接、鲁尔连接、快速拆装和穿板固定五种宝塔接头用法。以内径 3.2 mm 的软管为例，说明如何计算倒刺端的膨胀比，结合管材、硬度和壁厚试配。",
    coverImage: articleImages + "/common-hose-barb-fittings/hose-barb-fittings-blue-square.webp",
    coverAlt: "蓝色背景上不同规格的直通、弯头、T 型和 Y 型宝塔接头实拍",
  },
  deck: "软管互接、螺纹转接、鲁尔连接、快速拆装和穿板固定分别用什么宝塔接头？以 3.2 mm 内径软管为例，看懂倒刺端的膨胀比，了解同规格软管为什么装起来有松有紧。",
  leadBlocks: [
    {
      type: "paragraph",
      lead: "“宝塔”指接头上供软管套接的部分，也叫倒刺端。",
      text: "“宝塔”指接头上供软管套接的部分，也叫倒刺端。装配时，软管要能撑开，越过倒刺最宽的地方，再靠管壁回弹贴紧后面的接管段。倒刺上的凸缘有助于防止软管滑脱。",
    },
    {
      type: "paragraph",
      lead: "选配软管时，除了内径，还要看膨胀比。",
      text: "选配软管时，除了内径，还要看膨胀比。例如，内径 3.2 mm 的软管套过外径 4.0 mm 的倒刺峰部时，膨胀比为 1.25，也就是管口内径需要扩张 25%。即使膨胀比相同，软管的材质、硬度和壁厚也会影响装配松紧。",
    },
    {
      type: "paragraph",
      text: "软管互接、螺纹转接、鲁尔连接、快速拆装和穿板固定，是宝塔接头的五种常见用法。这些功能可以组合。例如，穿板式宝塔快插接头既能固定在机箱面板上，又能从面板外侧快速断开管路。",
    },
  ],
  sections: [
    {
      title: "普通宝塔接头怎么选直通、弯头和三通？",
      blocks: [
        { type: "paragraph", text: "仪器内部两段软管沿同一方向对接，长期固定使用可选直通接头。若经常要把两段管路分开，可选带宝塔端的快插接头，拆开时两根软管仍留在各自的倒刺上。遇到机箱转角，如果软管直接弯过去容易折扁，可以用 90° 弯头改变出管方向。" },
        {
          type: "figure", src: articleImages + "/what-is-a-barbed-fitting/barbed-fittings-group-blue.webp",
          width: 2375, height: 1237, alt: "不同尺寸的直通、L 型弯头、T 型和 Y 型软管宝塔接头",
          caption: "直通和弯头连接两根软管。T 型保留一条直通路径，Y 型的两个分支向两侧斜出。",
          link: { href: "/products/fittings/barbed-fittings/", label: "按形状和软管内径选倒刺接头" },
        },
        { type: "links", items: [
          { prefix: "两根软管内径都是 3.2 mm，可用 ", label: "BA-32F-PP-N 等径直通", href: "/products/fittings/barbed-fittings/ba-32f-pp-n/", suffix: "。如果其中一根改成 2.4 mm，换用 " },
          { label: "BA-24F-32F-PP-N 变径直通", href: "/products/fittings/barbed-fittings/ba-24f-32f-pp-n/", suffix: "，小端接细管，大端接粗管。" },
        ] },
        { type: "paragraph", text: "例如，一根清洗主管经过两个工位，在第一个工位旁引出一路，适合用 T 型三通。如果软管到达分支点后分别通往左右两个清洗头，可选 Y 型三通。即使两个出口一样粗，两路流量仍会受管长、弯曲和喷嘴阻力影响。对清洗量有要求时，要分别测量两路的实际出液量。" },
        { type: "subheading", title: "软管要撑开多少才能套过倒刺？" },
        { type: "paragraph", text: "这五种连接方式都需要核对倒刺端与软管的配合。先测量软管装配前的内径，再从接头图纸上查出倒刺峰部的最大外径。变径接头的两端要分别计算。" },
        {
          type: "formula", expression: "膨胀比 = 倒刺峰部最大外径 ÷ 软管装配前的内径",
          note: "以 BA-32F-PP-N 为例，按标称尺寸计算，膨胀比为 4.0 ÷ 3.2 = 1.25，对应的膨胀率为（1.25 − 1）× 100% = 25%。",
        },
        {
          type: "figure", src: articleImages + "/barbed-fitting-expansion-ratio/barb-profiles-c-f-d-v-x.webp",
          width: 1050, height: 620, barbExpansionDiagram: "assembly",
          alt: "软管从初始内径 d 撑开到倒刺峰部外径 Db，越过峰部后回弹贴紧接管段",
          caption: "用图中的倒刺峰部外径 Db 除以软管初始内径 d，即可算出膨胀比。软管越过峰部后，还要能回弹贴紧接管段。",
          link: { href: "/resources/technical-articles/barbed-fitting-expansion-ratio/#tubing-selection", label: "查看不同管材的膨胀率试配建议" },
        },
        { type: "paragraph", lead: "膨胀比越大，管口需要撑得越开。", text: "膨胀比越大，管口需要撑得越开。管子偏硬时，可先试膨胀比较低的接头。管子柔软、回弹好时，可以比较几种不同的倒刺峰径。若软管很难套到位，或管口出现发白、开裂，应停止装配，重新核对尺寸和管材。" },
        { type: "paragraph", text: "软管套上后如果回弹不足，接管处可能渗漏或松脱。膨胀比大也不一定更牢，试装后还要在实际工作条件下检查密封性和抗拔脱能力。" },
        { type: "links", items: [
          { prefix: "比较同一配管规格下的不同接头时，还可对照", label: "倒刺轮廓与软管的匹配方法", href: "/resources/technical-articles/what-is-a-barbed-fitting/#profiles", suffix: "。" },
        ] },
      ],
    },
    {
      title: "螺纹转宝塔接头连接泵阀，为什么还要看密封面？",
      blocks: [
        { type: "links", items: [
          { prefix: "先看泵头上已有的接口。例如，恒永达 ", label: "DPL60-DB 微型液体隔膜泵", href: "/products/pumps/miniature-diaphragm-pumps/dpl60-db/", suffix: " 自带倒刺口，可直接套接内径 3.2 mm 的软管，无需另装螺纹转宝塔接头。" },
        ] },
        { type: "paragraph", text: "如果泵、阀或歧管提供的是内螺纹端口，可以用匹配的外螺纹转宝塔接头。采购时如果只写“1/4-28 UNF 转 3.2 mm 软管”，仍有可能选到两种密封位置不同的接头。" },
        {
          type: "figure", src: productImages + "/thread-to-barbed-fittings/photos/sa-male-thread-to-hose-barb-straight-fittings-photo.webp",
          width: 1500, height: 1500, alt: "SA 直通外螺纹转宝塔接头实物，螺纹和倒刺位于两端", caption: "SA 直通，螺牙处密封",
        },
        {
          type: "figure", src: productImages + "/thread-to-barbed-fittings/photos/sal-90-degree-thread-to-hose-barb-elbow-fittings-photo.webp",
          width: 1500, height: 1500, alt: "SAL 弯头的外螺纹端与倒刺端相互垂直", caption: "SAL 弯头，侧向出管",
        },
        {
          type: "figure", src: productImages + "/thread-to-barbed-fittings/photos/sbr-u28-pp-swivel-male-thread-to-barb-three-piece-group.webp",
          width: 1500, height: 1500, alt: "SBR 系列可旋转外螺纹转宝塔接头实物", caption: "SBR 直通，底面密封",
        },
        { type: "links", items: [
          { label: "SA-U28-32D-PP-N", href: "/products/fittings/thread-to-barbed-fittings/sa-u28-32d-pp-n/", suffix: " 在螺牙配合处密封，装配时按要求使用 PTFE 生料带或与介质相容的螺纹密封胶。" },
        ] },
        { type: "links", items: [
          { label: "SBR-U28-32-PP-N", href: "/products/fittings/thread-to-barbed-fittings/sbr-u28-32-pp-n/", suffix: " 靠底部台阶平面与设备端口的密封面压合，装配时不用生料带或密封胶。如果端口过深，螺纹已经拧紧，两个平面仍可能接触不到。" },
        ] },
        { type: "links", items: [
          { prefix: "同一根内径 3.2 mm 的软管，套过 SA-U28-32D 的 4.5 mm 峰部时，内径需扩张约 40.6%。换成 SBR-U28-32 的 4.2 mm 峰部，内径需扩张约 31.3%。更换接头时，先按", label: "螺纹与密封结构对照表", href: "/resources/technical-articles/threaded-hose-barb-fittings-selection-guide/#threads", suffix: "核对泵阀端口，再用实际软管试装。" },
        ] },
      ],
    },
    {
      title: "鲁尔转宝塔接头怎样把注射器接到软管上？",
      blocks: [
        { type: "paragraph", text: "实验室用注射器给仪器管路注液或排气时，先看注射器前端。如果是公鲁尔锥头，软管这一侧就选与它匹配的母鲁尔转宝塔接头。软管套在倒刺上，更换注射器时只需拆开鲁尔接口。" },
        { type: "links", items: [
          { prefix: "内径 3.2 mm 的软管可接 ", label: "LS-32D-PP-N 母鲁尔接头", href: "/products/fittings/luer-fittings/ls-32d-pp-n/", suffix: "。如果要把两段同规格软管做成可拆连接，另一段可配 " },
          { label: "LPR-32-PP-N 旋转锁圈公鲁尔接头", href: "/products/fittings/luer-fittings/lpr-32-pp-n/", suffix: "。公母锥面贴合形成密封，外圈负责锁紧。" },
        ] },
        {
          type: "figure", src: productImages + "/luer-fittings/photos/female-luer-fitting-size-and-material-options.webp",
          width: 1500, height: 1500, alt: "多款母鲁尔转宝塔接头实拍，倒刺端有不同的接管尺寸",
          caption: "母鲁尔转宝塔接头",
        },
        {
          type: "figure", src: productImages + "/luer-fittings/photos/male-luer-lock-fitting-colored-collar-assembly-example.webp",
          width: 1500, height: 1500, alt: "多款公鲁尔转宝塔接头实拍，可见彩色锁圈和接软管的倒刺端",
          caption: "带锁圈的公鲁尔转宝塔接头",
        },
        {
          type: "figure", src: productImages + "/luer-fittings/photos/one-piece-male-luer-fitting-mated-assembly-side-view.webp",
          width: 1500, height: 1500, alt: "一体式公鲁尔与母鲁尔接头配对实拍，接合后的两端均为倒刺口",
          caption: "一体式公鲁尔与母鲁尔对接",
        },
        { type: "links", items: [
          { prefix: "如果软管已经卡进线槽，或者另一端固定在阀上，转动整根管子容易把弯曲处拧扁。选用", label: "旋转锁圈公鲁尔接头", href: "/resources/technical-articles/what-is-a-luer-fitting/#locking", suffix: "时，可以保持公头和软管的朝向，只转动外圈完成锁合。" },
        ] },
      ],
    },
    {
      title: "快插式宝塔接头用来换瓶，断开后哪一侧会关阀？",
      blocks: [
        { type: "paragraph", text: "更换试剂瓶或清洗液桶时，可以把快插公端留在瓶盖引出的软管上，把母端留在仪器进液管上。换瓶前按设备要求停泵、隔离液路并卸压，再解锁分开公母端。两段软管都留在各自的宝塔端上，省去了反复拔管和重新套管的动作。" },
        {
          type: "figure", src: productImages + "/quick-connect-fittings/photos/straight-hose-barb-quick-connect-fittings-photo.webp",
          width: 1500, height: 1500, alt: "不同规格的直通式宝塔快插接头实拍，两端倒刺在同一轴线上",
          caption: "直通式宝塔快插接头",
        },
        {
          type: "figure", src: productImages + "/quick-connect-fittings/photos/90-degree-elbow-quick-connect-fittings-photo.webp",
          width: 1500, height: 1500, alt: "多款白色、米黄色和灰色宝塔快插接头实拍，弯头一侧的软管出口转向 90°",
          caption: "90° 弯头式宝塔快插接头",
        },
        {
          type: "figure", src: productImages + "/quick-connect-fittings/photos/white-bulkhead-elbow-quick-connect-disconnected.webp",
          width: 1500, height: 1500, alt: "白色穿板式宝塔快插接头分离实拍，上方为带固定螺母的母端，下方为带密封圈的弯头公端",
          caption: "穿板式母端与弯头公端分离",
        },
        { type: "links", items: [
          { prefix: "直通、弯头和穿板结构决定软管走向和固定位置。断开后哪一侧会关闭，取决于公母端", label: "是否带阀", href: "/resources/technical-articles/what-is-a-quick-disconnect-fitting/#valves", suffix: "。只给瓶侧装阀，断开时瓶侧关闭，仪器侧仍然敞开。如果仪器侧也要保留管内液体，可以选用两端都带阀的组合。" },
        ] },
        { type: "links", items: [
          { prefix: "以两段内径 3.2 mm 的软管为例，Q20 系列的 ", label: "Q2002-PNV-SACN 公端", href: "/products/fittings/quick-connect-fittings/q2002-pnv-sacn/", suffix: "和 " },
          { label: "Q2002-SNV-SACN 母端", href: "/products/fittings/quick-connect-fittings/q2002-snv-sacn/", suffix: "都带阀。断开后两侧各自关闭，但两阀之间仍可能有残液。换瓶时还要检查接口滴液量，以及重新接通后管内是否出现气泡。" },
        ] },
      ],
    },
    {
      title: "穿板式宝塔接头怎样固定机箱内外的软管？",
      blocks: [
        { type: "paragraph", text: "把机箱外的清洗液管接到箱内时，如果整根软管直接穿过钣金孔，移动外部管路可能牵动箱内接头。穿板式宝塔接头把连接点固定在机箱上，两侧软管分别套在各自的倒刺端，长度和走向可以分开安排。" },
        {
          type: "figure", src: productImages + "/bulkhead-barbed-fittings/details-zh/pmb-panel-assembly.webp",
          width: 1500, height: 1500, alt: "PMB 穿板倒刺接头、面板、PMBSN 固定螺母与两侧软管的装配位置",
          caption: "PMB 接头的挡肩和螺母夹住面板。中间的螺纹用来固定接头，两端倒刺分别连接软管。",
          link: { label: "核对 PMB 穿板接头的开孔、板厚与安装要求", href: "/resources/technical-articles/what-is-a-bulkhead-barbed-fitting/#panel-mount" },
        },
        { type: "links", items: [
          { prefix: "两侧软管内径均为 3.2 mm 时，可选 ", label: "PMB-U28-32D-PP-N 穿板接头", href: "/products/fittings/bulkhead-barbed-fittings/pmb-u28-32d-pp-n/", suffix: "，另配 PMBSN-U28-PP-N 螺母。这组配置适用的面板厚度不超过 3.5 mm。开孔前还要给螺母、工具和两侧软管留出空间。" },
        ] },
        { type: "paragraph", text: "如果软管端渗液，先检查管口损伤、插入深度和软管内径。继续拧紧面板螺母只会增加对面板的夹紧力。若接头要穿过储液罐壁并承受罐内液压，还需单独设计和验证罐壁处的密封。" },
      ],
    },
    {
      title: "五种宝塔接头怎么选？按连接对象和拆装位置对照",
      blocks: [
        { type: "table", headers: ["连接任务", "接头类型", "选型要点"], rows: [
          ["软管互接", "普通宝塔", "各端软管内径和出管方向"],
          ["接内螺纹口", "外螺纹转宝塔", "螺纹规格、端口深度和密封位置"],
          ["接鲁尔口", "鲁尔转宝塔", "公母锥面配对和锁圈转动空间"],
          ["管路快拆", "快插式宝塔", "公母端配对，断开后哪一侧需要关阀"],
          ["机箱穿板", "穿板式宝塔", "面板厚度、开孔和螺母安装空间"],
        ] },
        { type: "paragraph", lead: "同一个连接点也可以同时满足两种需求。", text: "同一个连接点也可以同时满足两种需求。例如，储液瓶放在机箱外，每天换瓶，箱内的进液管又不能跟着移动。此时可以把穿板快插母端固定在机箱上，瓶侧软管装配套公端。操作人员在机箱外就能换瓶，箱内管路保持原位。" },
        { type: "paragraph", text: "样机装好后，用实际软管和工作介质走一遍供液、停机、换瓶和重新启动的过程。观察吸液时有无气泡，出液时接头是否渗漏，拆装后软管有没有移位或扭折。记录这些现象时，也记下软管内外径、材质、硬度和两端接头型号，方便下一次配管复现。" },
      ],
    },
  ],
  faqTitle: "",
  faqItems: [],
  cta: {
    title: "为仪器软管匹配两端接头",
    description: "提供软管内外径、材质、硬度和设备端口图或照片，并标明需要拆装的位置、介质和工作压力，便于核对倒刺端的膨胀比与接头型号。",
    contactLabel: "咨询接头选型", productsLabel: "按连接方式查找接头", productsHref: "/products/fittings/selection/",
  },
};
