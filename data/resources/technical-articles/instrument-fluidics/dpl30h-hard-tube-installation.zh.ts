import type { DiaphragmPumpEngineeringArticleCopy, EngineeringArticleBlock } from "../diaphragm-pump-engineering-article.types";
import primaryPhotos from "@/data/products/detail/diaphragm-pump-primary-photos.json";
import { getDiaphragmPumpPath } from "@/data/products/detail/diaphragm-pump-routes";
import { artRoot, diagrams } from "./dpl30h-installation-media.zh";

export const anchors = ["sec1", "sec2", "sec3", "sec4", "sec5", "sec6"] as const;
const title = "微型高压隔膜泵怎么接硬管？DPL30H 安装图解";
const pump = getDiaphragmPumpPath("zh", "dpl30h-bs");
const spec = "https://www.foreachtek.com/downloads/resources/datasheets/zh-CN/Pumps/PS-150B-2504-00001_A00_cn_DPL30H%E8%A7%84%E6%A0%BC%E4%B9%A6.pdf#page=5";
export const products = [
  {
    id: "dpl30h-bs" as const, title: "DPL30H-BS 无刷高压液体隔膜泵", href: pump,
    imageSrc: primaryPhotos["dpl30h-brushless"].main, imageAlt: "DPL30H-BS 无刷高压液体隔膜泵实拍", imageAspectRatio: 1,
  },
  {
    id: "dpl30h-ds" as const, title: "DPL30H-DS 有刷高压液体隔膜泵", href: getDiaphragmPumpPath("zh", "dpl30h-ds"),
    imageSrc: primaryPhotos["dpl30h-brushed"].main, imageAlt: "DPL30H-DS 有刷高压液体隔膜泵实拍", imageAspectRatio: 1,
  },
];

const paragraph = (text: string, lead?: string): EngineeringArticleBlock => ({ type: "paragraph", text, lead });
const heading = (title: string): EngineeringArticleBlock => ({ type: "subheading", title });
const review = (prefix: string, step: number, label: string): EngineeringArticleBlock => ({
  type: "links", items: [{ prefix, label, href: `#dh-step-${step}` }],
});
const notice = (label: string, text: string): EngineeringArticleBlock => ({ type: "notice", label, text });

export const copy: DiaphragmPumpEngineeringArticleCopy = {
  metadata: {
    title, seoTitle: "微型高压隔膜泵硬管安装图解（DPL30H）｜恒永达",
    seoDescription: "DPL30H-BS 的 6 × 4 mm 硬管先穿螺帽，再穿卡套。对照动图、剖面图和实拍，核对卡套朝向、插管深度与螺帽锁紧方法，检查两侧接头是否渗液或滑移。",
    coverImage: `${artRoot}/stage-0.webp`,
    coverAlt: "DPL30H 无刷款泵头、黑色卡套、螺帽和硬管的分解示意图",
  },
  deck: "DPL30H-BS 接 6 × 4 mm 硬管时，先穿螺帽，再穿卡套。通过剖面图判断硬管是否插到位，再对照实拍锁紧螺帽。",
  leadBlocks: [
    paragraph("DPL30H 高压隔膜泵的额定压力为 600 kPa（0.6\u00a0MPa），对硬管安装要求较高。如果硬管没插到位或卡套装反，管路加压后容易漏液，甚至脱管。"),
    { type: "links", items: [
      { prefix: "下面以 ", label: "DPL30H-BS", href: pump, suffix: " 的分体式卡套接头为例，介绍 6 × 4 mm 硬管的安装步骤和检漏方法。" },
    ] },
  ],
  sections: [
    {
      title: "微型隔膜泵进出口怎么区分？", tocLabel: "进出口识别",
      blocks: [
        notice("拆装前先停泵、断电、隔离压力源", "防止设备意外启动。按规程从指定通道泄压，确认进、出口均无压。严禁松螺帽泄压。介质不明或无法确认无压时，停止拆装。按介质要求佩戴护目镜和防护手套，收集残液。"),
        paragraph("三角标记指向出液口。电机朝上、四颗螺钉朝向自己时，右进左出。", "三角标记指向出液口。"),
        diagrams[0],
        heading("6 × 4 mm 硬管的外径和内径分别是多少？"),
        paragraph("硬管外径 6 mm，内径 4 mm。核对管材在工作温度下的允许压力。预留弯曲和固定空间，用切管器垂直切出两根管并清除碎屑。管口歪斜、开裂或压扁时，切掉受损段。", "硬管外径 6 mm，内径 4 mm。"),
        diagrams[1],
        { type: "links", items: [
          { label: "DPL30H 规格书", href: spec, suffix: "列出的工作介质为纯化水，介质温度为 5～40 ℃。换用其他液体前，先评估接液材料的相容性。" },
        ] },
      ],
    },
    {
      title: "分体式卡套接头怎么拆？", tocLabel: "卡套接头拆卸",
      blocks: [
        heading("第 1 步　取下右侧螺帽"),
        paragraph("扶稳泵头，从管端朝泵头看，逆时针拧下带凸棱的螺帽，用零件盘接住卡套。左侧接头留作对照。有防尘塞时按随泵说明取下。"),
        diagrams[2],
        paragraph("检查螺帽内侧和接头口。若卡套固定在螺帽内，先核对随泵说明，不要撬出或另加卡套。"),
        heading("第 2 步　认清两个零件的朝向"),
        paragraph("螺帽的大口有内螺纹，用来拧到泵头上。卡套呈锥形，宽边与螺帽的大口相对。"),
        diagrams[3],
        paragraph("卡套开裂、变形或螺纹破损时，换用同规格新品。"),
      ],
    },
    {
      title: "高压隔膜泵卡套怎么安装？", tocLabel: "卡套安装",
      blocks: [
        heading("第 3 步　先穿螺帽"),
        paragraph("管端从小孔穿入，从螺纹大口穿出。将螺帽向后滑，给卡套留出位置。"),
        diagrams[4],
        heading("第 4 步　再穿卡套"),
        paragraph("同一管端从宽边穿入，从窄端穿出。留出一截直管，方便套上接管柱。"),
        diagrams[5],
      ],
    },
    {
      title: "隔膜泵硬管要插多深？", tocLabel: "硬管插入深度",
      blocks: [
        heading("第 5 步　对准接管柱，直推硬管"),
        paragraph("管孔对准接头中央的小柱，沿轴线轻推至自然停住。遇到明显阻力就退回，检查管径、切口和对中情况，切勿靠拧螺帽把管子拉入。"),
        diagrams[6],
        paragraph("管端应贴合接头内的台阶。图 8 仅示意相对位置，插入深度以随泵说明为准。", "管端应贴合接头内的台阶。"),
        diagrams[7],
        heading("第 6 步　推入卡套，旋紧螺帽"),
        paragraph("只转螺帽，硬管不动。扶稳管子，将卡套窄端推入接头，对正螺纹。从管端朝泵头看，顺时针用手旋紧螺帽。", "只转螺帽，硬管不动。"),
        diagrams[8],
        paragraph("一开始就发涩或拧歪时，退下重新对正。按随附说明紧固，要求不明时先咨询技术人员。勿用钳子强拧或按外露螺纹圈数判断松紧。"),
      ],
    },
    {
      title: "高压隔膜泵接管后如何检漏？", tocLabel: "管路检漏",
      blocks: [
        heading("第 7 步　接好左侧出液管"),
        paragraph("左侧的穿件顺序不变。泵头在管端右边，螺帽大口和卡套窄端都朝右。"),
        diagrams[9],
        heading("第 8 步　核对流向，检查两侧接头"),
        diagrams[10],
        { type: "list", items: [
          "液源和用液设备接对，流向与泵头标记一致。",
          "两侧卡套方向正确，螺帽已按要求紧固，硬管未退出。",
          "硬管无急弯、挤压或扭曲，长管有支承，接头不受拉。",
          "出口畅通，排液去向明确，压力保护和泄压措施已就绪。",
        ] },
        paragraph("不要直接按泵的额定压力（600 kPa）试压。核对液路中承压能力最低的部件，按设备验证规程确定试验压力和保压时间。", "不要直接按泵的额定压力（600 kPa）试压。"),
        paragraph("由技术人员按规程用相容介质试运行。两侧都要检查硬管穿出螺帽处和螺帽与泵头接合处。严禁堵住出口试压或用手摸带压接头找漏点。"),
        notice("渗液、硬管外移、压力异常升高或持续不出液时，立即停机", "断电、隔离压力源并确认泄压后再检查。严禁带压补拧。"),
        paragraph("在规定工况和时长内确认流向正确、输送稳定、无渗漏或滑移。按设备规程验收，记录介质、压力、时长和结果。"),
      ],
    },
    {
      title: "隔膜泵为什么漏液或吸不上液？", tocLabel: "漏液与吸液故障",
      blocks: [
        paragraph("拆检前先停泵、断电、隔离压力源，泄压并确认无压，安全收集残液。"),
        heading("硬管插不进卡套接头怎么办？"),
        review("小柱进不了管孔，查内径和管口是否压扁。管壁卡在外圈，查外径、毛刺和斜口。不要削薄管壁或强压。", 5, "对照插管剖面图"),
        heading("卡套接头螺帽拧不正、硬管跟转怎么办？"),
        review("检查螺帽和卡套朝向，理顺管路，消除侧向拉力后重新对正。仍然卡涩时检查螺纹。", 6, "复查紧固顺序"),
        heading("卡套接头漏液、硬管滑脱是什么原因？"),
        review("检查管端有无斜口、划伤或变形，卡套有无缺失、开裂或反装。切除受损段后复核管长，更换损坏零件，重装后两侧都要检漏。", 4, "复查卡套方向"),
        heading("微型隔膜泵正常运转却吸不上液怎么办？"),
        review("确认进液管口浸在液面下，核对流向、阀位和管路有无折扁。持续有气泡时，即使接头不滴液，也要按规程检查吸入侧是否漏气。", 7, "复查进出液管"),
      ],
    },
  ],
  faqTitle: "", faqItems: [],
  cta: {
    title: "核对 DPL30H 接管要求", description: "请提供泵的完整型号、接头近照、管子内外径、介质、温度及工作压力，便于核对接头与硬管是否匹配。",
    contactLabel: "获取技术支持", productsLabel: "查看 DPL30H-BS", productsHref: pump,
  },
};
