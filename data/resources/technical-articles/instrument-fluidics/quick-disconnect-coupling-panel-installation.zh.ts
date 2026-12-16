import { FITTING_PUBLISHED_PRODUCTS } from "@/data/products/selection/fitting-publication.generated";
import { getQuickConnectCollectionHref } from "@/data/products/selection/quick-connect-collections.zh";
import type { DiaphragmPumpEngineeringArticleCopy } from "../diaphragm-pump-engineering-article.types";
import { couplingPanelInstallationSlug } from "../technical-article-availability";

// The two axial dimensions are from M-515-00-05344 and M-515-00-05346, rev 001.
// These are single-part reference dimensions. The rendered hose paths are illustrative.
// Q60 hole and thickness limits: A02, printed p.76. No minimum operating clearance is specified.
export const panelInstallationModels = [
  "Q6008-SMV-SPPE", "Q6008-SMV-LPPE", "Q6008-PNV-SPPE", "Q6008-SNV-SPPE",
] as const;
export const panelInstallationAnchors = [
  "components", "coupling", "straight-vs-elbow", "mounting", "clearance", "comparison",
] as const;
const [straight, elbow, plug, inline] = panelInstallationModels.map(model => {
  const product = FITTING_PUBLISHED_PRODUCTS.find(row => row.foreachModel === model);
  if (!product) throw new Error("Missing Q60 installation example: " + model);
  return { href: product.detailHref + "/", label: model };
});
const figures = "/images/resources/technical-articles/" + couplingPanelInstallationSlug + "/";
const photos = "/images/products/fittings/quick-connect-fittings/photos/";
const articles = "/resources/technical-articles/";
const drawings = "/downloads/products/fittings/quick-connect-fittings/";
const title = "什么是快速接头？结构原理、直通与弯头区别及安装方法";

export const panelInstallationCopy: DiaphragmPumpEngineeringArticleCopy = {
  metadata: {
    title,
    seoTitle: title + "｜恒永达 FOREACH",
    seoDescription: "通过三维拆接动图和局部剖面图，了解快速接头的锁紧、密封和断开截止原理。以 Q60 直通与 90° 弯头穿板母端为例，比较软管走向、面板前后空间和拆装方法。",
    coverImage: figures + "cover.webp",
    coverAlt: "快速接头断开后的剖面对比，上排两端带阀，自动关闭。下排两端无阀，可能滴液。",
  },
  deck: "同样接 12.7 mm 内径软管，为什么总长多了 2 mm 的弯头，有时反而更容易装进机箱？用三维动图看懂公母端如何拆接，再从软管走向、按键操作和工具空间比较两种安装方案。",
  leadBlocks: [
    { type: "paragraph", lead: "快速接头是一种能在公端和母端之间快速接通或断开管路的连接件。", text: "快速接头是一种能在公端和母端之间快速接通或断开管路的连接件。以仪器液路中常用的按键式快速接头为例，更换清洗液桶时，先停流、隔离压力源并卸压，再按下母端的解锁片，拔出公端。桶侧软管随桶移走，机箱内的接头和管路留在原位。" },
    { type: "paragraph", text: "这类接头也常称为快插接头。以恒永达 Q60 系列为例，公端和母端可分别选用带阀或无阀款，断开后带阀的一侧会自动关闭。倒刺款适配内径为 9.5、12.7 或 19.0 mm 的软管，母端可选穿板式或非穿板式。其中，9.5 mm 和 12.7 mm 规格有直通和 90° 弯头可选。Q60 采用 PP 外壳和 EPDM 密封圈，Q20、Q40 系列另有 POM 外壳搭配 NBR 密封圈的型号。" },
  ],
  sections: [
    {
      title: "快速接头由哪些零件组成？",
      tocLabel: "公母端与零件",
      blocks: [
        { type: "figure", src: figures + "pair.webp", width: 1920, height: 1000,
          alt: "Q60 快速接头分解图，展示公端、O 形圈、母端、解锁片和穿板螺母",
          caption: "图 1　Q60 快速接头分解示意。1 公端本体，2 公端 O 形圈，3 解锁按键与锁片，4 母端本体，5 穿板螺母。" },
        { type: "links", items: [
          { ...plug, prefix: "左侧的 ", suffix: " 是公端，前端伸出的圆柱部分插入母端，黑色 O 形圈装在公端环槽内。右侧的 " },
          { ...straight, suffix: " 是穿板母端，插口接收公端，上方的解锁片用来释放锁定。两端外侧的倒刺分别连接软管。" },
        ] },
        { type: "paragraph", text: "在母端上可以看到两处固定结构。靠近插口的锁片将公端留在母端内，靠近管尾的螺母则把母端固定在面板上。日常拆接只操作前者，螺母和尾端软管都留在原位。" },
        { type: "figure", src: photos + "bulkhead-quick-connect-fittings-photo.webp", width: 1500, height: 1500,
          alt: "穿板式快速接头实拍，母端带有面板安装螺纹和固定螺母",
          caption: "穿板式快速接头", captionHref: getQuickConnectCollectionHref("bulkhead"),
          captionDescription: "用螺母固定在面板上，方便从机箱外拆接软管。" },
        { type: "figure", src: photos + "valved-quick-connect-fittings-photo.webp", width: 1500, height: 1500,
          alt: "四只非穿板式快速接头实拍，两端均为软管倒刺，接头上没有穿板螺母",
          caption: "非穿板式软管接头", captionHref: getQuickConnectCollectionHref("hose-barb"),
          captionDescription: "直接连接两段软管，接头可随管路移动。" },
        { type: "figure", src: photos + "90-degree-elbow-quick-connect-fittings-photo.webp", width: 1500, height: 1500,
          alt: "L 型快速接头实拍，弯头使软管出口转向 90°",
          caption: "L 型快速接头", captionHref: getQuickConnectCollectionHref("elbow"),
          captionDescription: "弯头让软管从侧面引出，节省后方布管空间。" },
        { type: "figure", src: photos + "npt-thread-quick-connect-fittings-photo.webp", width: 1500, height: 1500,
          alt: "螺纹接口快速接头实拍，可见尾端的 NPT 外螺纹",
          caption: "NPT 螺纹快速接头", captionHref: getQuickConnectCollectionHref("npt"),
          captionDescription: "换管时只需分开公母端，螺纹端留在设备上。" },
      ],
    },
    {
      title: "快速接头怎样锁紧、密封和断开止液？",
      tocLabel: "插合、锁紧与密封",
      blocks: [
        { type: "paragraph", text: "连接时，将公端沿母端插口的轴线推入。公端到位后，锁片卡入相应的锁槽，限制公端向外退出。拆开前先停流、隔离压力源并释放残压，再握住接头本体，按下解锁片，沿原轴线拔出公端。" },
        { type: "figure", src: figures + "connect.webp", width: 1088, height: 544,
          alt: "按键式快速接头公端沿轴线插入穿板母端，解锁后连同透明 PVC 软管一起拔出",
          caption: "图 2　公母端插合与解除锁定。左侧公端和软管一起移动，右侧穿板母端始终固定在面板上。" },
        { type: "subheading", title: "为什么接头已经锁住，接合处仍可能渗液？" },
        { type: "paragraph", text: "锁片承受使公母端分离的轴向力。公端上的 O 形圈进入母端配合孔后，受径向压缩，在公母端之间形成密封。即使锁片已经到位，O 形圈上的划伤或夹在配合面上的颗粒仍可能留下渗液通道。" },
        { type: "figure", src: figures + "section.webp", width: 1920, height: 1000,
          alt: "沿中心轴剖开的 Q60 快速接头，显示解锁按键、锁片与公端锁槽的配合以及 O 形圈的密封位置",
          caption: "图 3　快速接头沿中心轴剖开。1 为解锁按键，2 为卡入公端锁槽的锁片，3 为公端 O 形圈。图中省略了两侧的阀芯。" },
        { type: "subheading", title: "快速接头带阀和不带阀有什么区别？" },
        { type: "paragraph", text: "两种接头接通后都能通液。断开后，带阀端自动关闭，无阀端保持开放，管内液体可能流出。" },
        { type: "figure", src: figures + "valve-flow.gif", width: 1280, height: 760,
          alt: "上排公母端都带阀，分开后两端各自关闭。下排两端无阀，分开后管口可见滴液。",
          caption: "上排为 Q6008-PNV-SPPE 与 Q6008-SMV-SPPE，阀门动作和液流仅作示意。" },
        { type: "links", items: [{ prefix: "两端带阀时，阀口间仍可能有少量残液。若带阀端持续渗液，可参考", href: articles + "quick-disconnect-coupling-seal-life/", label: "快插接头密封与寿命检查方法", suffix: "。" }] },
      ],
    },
    {
      title: "直通与 90° 弯头快速接头，哪种更省空间？",
      tocLabel: "直通与弯头对比",
      blocks: [
        { type: "paragraph", text: "假设机箱内有一根软管要从后面板向下接到泵入口。固定面板位置和外侧公端，只更换内侧出管方向不同的穿板母端。直通款需要软管伸出后再转弯，弯头款则由接头本身完成这次转向。" },
        { type: "figure", src: figures + "routing.webp", width: 2400, height: 1820,
          alt: "上图 Q6008-SMV-SPPE 的透明软管向下弯曲，下图 Q6008-SMV-LPPE 的弯头直接向下出管",
          caption: "图 4　直通母端（上）靠软管弯曲转向，90° 弯头母端（下）直接向下出管。透明 PVC 软管的弯曲路径仅作示意。" },
        { type: "paragraph", text: "两款 Q60 带阀穿板母端的单件图纸尺寸与出管方向" },
        { type: "table", headers: ["比较项目", "直通母端", "90° 弯头母端"], rows: [
          ["型号", straight.label, elbow.label],
          ["软管内径", "12.7 mm", "12.7 mm"],
          ["轴向总长", "71.3 mm", "73.3 mm"],
          ["出管方向", "沿插拔轴线", "垂直于插拔轴线"],
          ["优先检查", "管尾到后方障碍物的距离", "弯头朝向和侧面走管空间"],
        ] },
        { type: "paragraph", lead: "这款弯头母端沿轴向反而长了 2 mm。", text: "这款弯头母端沿轴向反而长了 2 mm。在图示布置中，弯头让软管直接向下，省去了软管向机箱深处延伸再转弯所需的空间。如果泵入口恰好与面板接口同轴，直通款可以让软管直接接到泵上，反而更合适。" },
        { type: "links", items: [
          { href: drawings + "q6008-smv-sppe.pdf", prefix: "对照", label: "直通母端图纸", suffix: "和" },
          { href: drawings + "q6008-smv-lppe.pdf", label: "弯头母端图纸", suffix: "时，请注意总长包含面板两侧的部分。确定机箱需要的深度，应从面板内表面量到接好软管后的最远点。" },
        ] },
        { type: "links", items: [{ prefix: "布管确定后，还要在目标流量下核对整组连接的", href: articles + "quick-disconnect-coupling-flow-pressure-drop/", label: "流量与压降", suffix: "。相同的接管内径并不能保证两条液路的阻力相同。" }] },
      ],
    },
    {
      title: "穿板式和非穿板式快速接头怎么安装？",
      tocLabel: "穿板与非穿板安装",
      blocks: [
        { type: "paragraph", text: "先确定拆接时希望哪一端留在原位。两段活动软管之间的接点可以跟随管路移动。若每次换桶都在机箱外的同一位置拆接，可把其中一端固定在面板上。" },
        { type: "figure", src: figures + "mount.webp", width: 1800, height: 900,
          alt: "左侧为非穿板母端，右侧母端通过挡肩和螺母固定在面板上。两侧透明 PVC 软管内均可见接头倒刺。",
          caption: "图 5　A 为非穿板母端，B 为穿板母端。两者均为直通带阀结构，区别在于母端如何固定。" },
        { type: "links", items: [{ ...inline, prefix: "A　两根软管对接时，可使用非穿板母端 ", suffix: "。两侧软管各自接好并做好支撑，拆接时一手握住母端，一手握住公端，避免拉扯管子。" }] },
        { type: "links", items: [{ ...straight, prefix: "B　设备外接清洗液桶时，可将穿板母端 ", suffix: " 固定在机箱上。将母端的安装螺纹段穿过面板，从背面装上螺母，让面板夹在挡肩和螺母之间。固定前先确认解锁片朝向便于手指操作。" }] },
        { type: "links", items: [{ prefix: "本例 Q60 穿板母端采用直径 30.5–31.0 mm 的圆孔，最大板厚为 7.5 mm。Q20、Q40 的孔形和允许板厚不同，开孔前可查", href: articles + "what-is-a-quick-disconnect-fitting/#panel-mount", label: "各系列穿板开孔与板厚对照表", suffix: "。" }] },
      ],
    },
    {
      title: "面板快速接头要预留多少插拔和布管空间？",
      tocLabel: "操作空间与孔距",
      blocks: [
        { type: "paragraph", text: "孔开得下，只能说明接头可以穿过面板。要确认装好后能否使用，还要把手指、配对公端、紧固工具和实际软管一起放进装配图中检查。" },
        { type: "figure", src: figures + "space.webp", width: 2400, height: 1510,
          alt: "穿板快速接头两侧接透明 PVC 软管，标出按下解锁片、轴向拔出公端、紧固螺母与软管转弯的位置",
          caption: "图 6　面板正面检查按键与拔出路径，背面检查螺母与软管。箭头表示操作方向。" },
        { type: "list", ordered: true, items: [
          "按下解锁片。装好机盖和相邻接头后，手指仍要能接触按键并将它按到底。",
          "拔出公端。握住公端沿轴线后退，直至前端完全离开母端。外侧软管要有足够余量，不能刚开始拔就被管夹拉紧。",
          "紧固螺母。确认工具可以从背面套入并转动。若附近有支架或线束，检查装完相邻零件后还能否拆下螺母。",
          "接管和转弯。按实际管材、壁厚及供方给出的最小弯曲半径布管。关上机盖后，检查软管有无压扁、折弯或持续侧拉接头。",
        ] },
        { type: "subheading", title: "两个快速接头并排时，孔距怎么估算？" },
        { type: "paragraph", text: "以图 4 的两款母端为例，零件图标注的正视宽度均为 42 mm。假设两只同向安装，沿这个宽度方向排布，孔中心距取 50 mm，两只母端外形之间的名义间隙为 50 − 42 ＝ 8 mm。" },
        { type: "notice", label: "8 mm 是外形间隙", text: "这个算例只说明两只母端的外形相隔多远。确定孔距前，先装好左右两条完整管路，再试着单独拔出其中一条。若必须先拆旁边的管子，便要调整孔距、按键朝向或接口位置。" },
      ],
    },
    {
      title: "快速接头和鲁尔接头怎样区分？",
      tocLabel: "快速接头与鲁尔接头",
      blocks: [
        { type: "paragraph", text: "图 7 中，两组接头的尾端都有倒刺。要区分这两种接头，可以看公母端的锁紧位置。上排的 Q60 快速接头在母端设有解锁按键，下排的锁紧式鲁尔接头在公端配有蓝色旋转锁圈。" },
        { type: "figure", src: figures + "compare.webp", width: 1800, height: 840,
          alt: "上排为 Q60 快速接头，母端带解锁按键。下排为锁紧式鲁尔接头，公端带蓝色旋转锁圈。",
          caption: "图 7　1 为 Q60 按键式快速接头，2 为旋转锁圈公鲁尔与母鲁尔。两组接头的放大比例不同。" },
        { type: "table", headers: ["图中接头", "连接处怎样密封", "拆开时的动作"], rows: [
          ["1　按键式快速接头", "公端 O 形圈与母端配合孔密封", "按下解锁片，拔出公端"],
          ["2　锁紧式鲁尔接头", "公、母锥面贴合密封", "旋松锁圈，再分开公母锥面"],
        ] },
        { type: "links", items: [
          { prefix: "如果设备上已有锥形接口，先对照", href: articles + "what-is-a-luer-fitting/", label: "鲁尔接头的锥面与锁圈结构", suffix: "。若需要在换桶时保留机内管路，可从" },
          { href: "/products/fittings/quick-connect-fittings/", label: "快速接头选型页", suffix: "选择同系列的公母端，分别确定两侧是否带阀、哪一端穿板，以及软管从哪个方向引出。" },
        ] },
      ],
    },
  ],
  faqTitle: "常见问题",
  faqItems: [],
  cta: {
    title: "需要核对快速接头的面板布置？",
    description: "提供面板厚度、开孔和孔距、两侧软管规格及走向，并说明断开后哪一侧需要止液，便于核对公母端组合与操作空间。",
    contactLabel: "咨询安装与选型",
    productsLabel: "查看快速接头",
    productsHref: "/products/fittings/quick-connect-fittings/",
  },
};
