import type { Dpl60GuideBody } from "./dpl60-liquid-diaphragm-pump.types";
import { datasheetZhItems } from "../datasheets.zh";

const product = "/products/pumps/miniature-diaphragm-pumps";
const guides = "/resources/technical-articles";
const datasheet = datasheetZhItems.find((item) => item.id === "dpl60-diaphragm-pump")?.downloadHref;
// The dev server's PDF rewrite cannot handle this Chinese filename in the request path.
const curveHref = !datasheet
  ? "/resources/datasheets/"
  : process.env.NODE_ENV === "development"
    ? `/api/pdf-preview/?path=${encodeURIComponent(datasheet)}&format=inline#page=5`
    : `${encodeURI(datasheet)}#page=5`;

const title = "微型液体隔膜泵怎么选？DPL60 的 600 mL/min 不等于装机流量";

export const dpl60ArticleZhCopy = {
  metadata: {
    title,
    seoTitle: title,
    seoDescription:
      "DPL60 的空载流量为 600 mL/min，额定压力为 100 kPa。以清洗液路为例，读懂 40 kPa 下的流量，核算余量，再按自吸高度、接液材料、电机和型号编码选泵。",
  },
  introduction:
    "清洗工位要在 10 秒内冲完 100 mL 清洗液，平均流量就得达到 600 mL/min。翻开 DPL60 规格书，空载流量正好是 600 mL/min。接上过滤器、软管和喷嘴，10 秒内还能冲完吗？",
  summary:
    "DPL60 的 600 mL/min 是空载流量。要判断装机后能否达到清洗节拍，先查目标压力下的流量，再用实际管路测量每个周期的出液量。额定压力 100 kPa 和空载流量描述的是两个不同的工况。",
  sections: [
    {
      anchor: "section-1",
      title: "哪些任务适合用 600 mL/min 级微型液体隔膜泵？",
      tocLabel: "DPL60 的适用场景",
      blocks: [
        {
          type: "paragraph",
          text: "恒永达（FOREACH）DPL60 适合评估清洗、管路冲洗、循环、较大体积液体转移和废液排放等任务。这些场景首先关心的是在规定时间内能换掉多少液体。若设备还要求每次加液的体积都很准确，就要单独验证单次出液量和重复性。",
        },
        {
          type: "paragraph",
          text: "DPL60 的规定工作介质为纯化水，介质温度范围为 +5 ℃ 至 +80 ℃。供电可选 DC 12 V 或 24 V，电机可选有刷或无刷，接液材料有 EP/PS 和 FF/PS 两种标准组合。",
        },
        {
          type: "links",
          items: [{
            prefix: "若液路只需要 300 mL/min 级的输送能力，可先对照",
            label: "DPL30 液体隔膜泵选型指南",
            href: `${guides}/dpl30-liquid-diaphragm-pump-selection-guide/`,
            suffix: "，比较两款泵在相同工作条件下的流量。",
          }],
        },
      ],
    },
    {
      anchor: "section-2",
      previousAnchor: "section-4",
      title: "DPL60 的空载流量、额定压力和自吸高度各说明什么？",
      tocLabel: "三项规格怎么用",
      blocks: [
        {
          type: "table",
          headers: ["DPL60 参数", "定义", "能判断什么", "还要核对什么"],
          rows: [
            ["空载流量 600 mL/min", "进出口压差接近零时的流量", "低阻力下的输送能力", "接入管路后，目标压力下还有多少流量"],
            ["额定压力 100 kPa", "规格书标明的额定工作压力", "泵的压力等级", "该压力下的流量要另查曲线"],
            ["自吸高度 3 mH₂O", "规定条件下可建立的垂直吸入高度", "泵启动时把液体吸上来的能力", "最低液位、实际管径和管长下能否重新吸液"],
          ],
        },
        {
          type: "paragraph",
          text: "这三项参数要分开用。即使泵能从低处吸上液体，也还要检查液体流经整条管路后，末端能否按时收到足够的清洗液。",
        },
      ],
    },
    {
      anchor: "section-3",
      title: "为什么 DPL60 装机后流量会低于 600 mL/min？",
      tocLabel: "装机流量与工作点",
      blocks: [
        {
          type: "paragraph",
          text: "液体流过软管、阀、接头、过滤器和喷嘴都要克服阻力。流量越大，这些部件通常需要越高的压差。与此同时，DPL60 在出口正压升高或入口负压增大时，流量会下降。泵能提供的流量和液路在该压力下能通过的流量相等时，就找到了工作点。",
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/dpl60-liquid-diaphragm-pump/dpl60-operating-point-zh.svg",
          width: 840,
          height: 554,
          alt: "DPL60 流量与压力曲线。零压差附近为 600 mL/min，正压 40 kPa 处与示例系统阻力曲线相交，约为 480 mL/min。",
          caption: "实线为 DPL60 的流量压力曲线，虚线为假设的清洗回路阻力曲线。两线交点为示例工作点，实际工作点随介质、管路和液位变化。",
        },
        {
          type: "paragraph",
          text: "以一条装有过滤器、1.2 m 长的内径 3.2 mm 软管和喷嘴的清洗回路为例。假设泵入口接近大气压，泵出口稳定表压为 40 kPa，按规格曲线估读，流量约为 480 mL/min，比空载时低约两成。",
        },
        {
          type: "notice",
          label: "10 秒能冲出多少水？",
          text: "按 480 mL/min 稳定出液计算，10 秒约能送出 80 mL，送完 100 mL 约需 12.5 秒。这还没计入启动和排气时间。若必须在 10 秒内完成，就要检查哪些阻力可以降低，或改选在目标压力下流量更大的泵。",
        },
        {
          type: "links",
          items: [{
            prefix: "可对照",
            label: "DPL60 中文规格书第 5 页的流量压力曲线",
            href: curveHref,
            suffix: "核对读数。曲线上的数值为估读值，装机验收以实测为准。",
          }],
        },
      ],
    },
    {
      anchor: "section-5",
      title: "怎样读 DPL60 流量压力曲线并预留流量余量？",
      tocLabel: "读曲线与留余量",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "先把一次要输送的体积和允许时间换算成目标流量。在这个流量下，逐项核算过滤器、软管、接头、阀和喷嘴的压降，计入液位差和末端所需压力。有样机时，在泵进出口分别测压。",
            "看清横轴。左侧表示入口负压，右侧表示出口正压，纵轴是流量。入口接近大气压时，从出口正压向上找到泵曲线，再向左读流量。若吸入端也有明显负压，仅凭喷嘴处的压力无法确定泵的工作点。",
            "比较读图流量和目标流量。若目标为 470 mL/min，而 40 kPa 处估读约 480 mL/min，两者只差约 10 mL/min。滤芯使用一段时间后，流量还能否达标，需要复测。",
          ],
        },
        { type: "subheading", title: "哪些工况容易耗尽流量余量？" },
        {
          type: "list",
          items: [
            "滤芯逐渐堵塞，过滤器两端的压降增加。",
            "介质比水黏，或含有颗粒、容易析出沉积物。",
            "储液瓶液位下降，泵需要从更低的位置吸液。",
            "多个喷嘴或支路并联，支路开关或阻力变化影响流量分配。",
            "软管细长、弯折多，液路中还有多个接头和阀件。",
          ],
        },
        {
          type: "paragraph",
          text: "余量取决于设备工况和设计要求。举例说，若项目规定按目标流量的 20% 至 30% 预留余量，目标为 470 mL/min 时，就要在目标压力下核对 564 至 611 mL/min 的供液能力。这个比例仅用于演算。实际选型应按最低液位、滤芯允许的最大压降等不利条件重新核算，并做装机测试。",
        },
      ],
    },
    {
      anchor: "self-priming",
      title: "DPL60 自吸高度 3 mH₂O 在实际管路中怎么验证？",
      tocLabel: "自吸高度与重启",
      blocks: [
        {
          type: "paragraph",
          text: "自吸高度描述泵在规定条件下能把液体从多低的位置吸上来。3 mH₂O 表示水柱高度。实际吸程要量最低液面到泵入口的垂直高度，吸入管的总长度还要另计。",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "让储液瓶内的液面降至允许的最低位置，记录液面与泵入口的高度差。",
            "量吸入管的长度与内径。管路越长、内径越小，吸入阻力通常越大。",
            "检查接头和倒刺端口与软管的配合。微小漏气也可能使泵难以建立足够的负压。",
            "按实际使用方式区分首次干态吸液、已灌液启动和长时间停机后管路回空再启动，分别记录从启动到稳定出液的时间。",
            "用实际介质复测。含气、易挥发或容易形成气泡的液体，吸入表现可能与纯化水不同。",
          ],
        },
        {
          type: "links",
          items: [{
            prefix: "如果灌液后能运行，停机后却吸不上液，可按",
            label: "微型液体隔膜泵自吸选型与验证方法",
            href: `${guides}/self-priming-miniature-liquid-diaphragm-pump-selection/`,
            suffix: "逐项检查吸入侧。",
          }],
        },
      ],
    },
    {
      anchor: "section-6",
      title: "DPL60 接液材料怎么选？EPDM、PTFE 和 FFKM 的组合",
      tocLabel: "接液材料怎么选",
      blocks: [
        {
          type: "paragraph",
          text: "DPL60 的泵头、膜片和阀片都会接触液体。两种标准配置都用 PPS 泵头，膜片与阀片的材料则随型号变化。下表按规格书第 6 页的型号选型表列出。",
        },
        {
          type: "table",
          headers: ["材料代码", "膜片、阀片与泵头", "适用判断"],
          rows: [
            ["EP/PS", "EPDM 膜片、EPDM 阀片、PPS 泵头", "使用纯化水时可先评估这一组合。其他常规液体也要核对兼容性。"],
            ["FF/PS", "PTFE 膜片、FFKM 阀片、PPS 泵头", "对耐介质性能有更高要求时可评估这一组合，仍需逐一核对所有接液部件。"],
          ],
        },
        { type: "subheading", title: "评估试剂或清洗液前要提供哪些信息？" },
        {
          type: "links",
          items: [{
            prefix: "先列出液体名称、组成、浓度、使用温度、黏度、颗粒情况和连续接触时间，再补充清洗剂、清洗温度和清洗周期。可通过",
            label: "材料兼容性查询",
            href: "/resources/material-compatibility/",
            suffix: "做初筛。长期浸泡、升温和浓度变化都可能改变材料表现，最终要用实际介质验证包括软管、接头和密封件在内的整条液路。",
          }],
        },
      ],
    },
    {
      anchor: "section-7",
      title: "DPL60 有刷和无刷电机怎么选？",
      tocLabel: "有刷与无刷电机",
      blocks: [
        {
          type: "paragraph",
          text: "先看每天的运行时长和启停频率，再确认控制板是否需要调速或转速反馈。两种电机的寿命数据要在相同条件下比较。",
        },
        {
          type: "table",
          headers: ["比较项目", "有刷版本", "无刷版本"],
          rows: [
            ["规格寿命", "3,000 h", "10,000 h"],
            ["寿命条件", "额定电压下连续运行", "额定电压下连续运行"],
            ["适合优先评估的场景", "运行时间有限、仅需启停、对成本敏感的设备", "长时间运行、使用寿命要求较高或需要控制反馈的仪器"],
            ["控制与反馈", "基础供电和启停", "按配置可选 PWM 调速、DIR 方向控制、FG 转速反馈"],
            ["重量", "约 170 g", "约 195 g"],
          ],
        },
        {
          type: "links",
          items: [{
            prefix: "需要调速或反馈时，按实际出线版本核对信号定义，详见",
            label: "无刷隔膜泵 2 线与 5 线的区别",
            href: `${guides}/brushless-diaphragm-pump-2-wire-vs-5-wire/`,
            suffix: "。",
          }],
        },
        {
          type: "paragraph",
          text: "系统背压、供电波动、环境温度、启停频率、散热和介质状态都会影响实际寿命。高频启停或高温设备应按真实运行周期做寿命试验，避免直接把连续运行小时数换算成整机使用年限。",
        },
      ],
    },
    {
      anchor: "section-8",
      title: "DPL60 型号编码怎么读？以 DPL60-24DB-EP/PS 为例",
      tocLabel: "型号编码与标准型号",
      blocks: [
        {
          type: "paragraph",
          text: "按字段展开，DPL60-24DB-EP/PS 对应 DPL60-24-D-2-B-C-EP/PS。这个型号使用 DC 24 V 直流有刷电机，2 线出线，倒刺端口向上，配 EPDM 膜片、EPDM 阀片和 PPS 泵头。默认的 2 和 C 在标准型号中省略。",
        },
        {
          type: "notice",
          label: "完整编码格式",
          text: "DPL60-24-D-2-B-C-EP/PS-X",
        },
        {
          type: "table",
          headers: ["字段", "代码", "含义"],
          rows: [
            ["产品系列", "DPL60", "600 mL/min 级液体隔膜泵"],
            ["工作电压", "24 / 12", "DC 24 V 或 DC 12 V"],
            ["电机类型", "D / B / C / BP", "D 为直流有刷，B 为直流无刷，C 为空心杯，BP 为外接 PWM 的直流无刷"],
            ["出线方式", "2 / 3 / 5", "2 线、3 线或 5 线，默认 2 线时省略"],
            ["连接方式", "B / S", "B 为倒刺端口，S 为螺纹端口"],
            ["接口方向", "3 / 6 / 9 / C", "3 向右，6 向下，9 向左，C 向上，默认向上时省略"],
            ["接液材料", "EP/PS 或 FF/PS", "依次表示膜片、阀片和泵头材料，具体组合见上文接液材料表"],
            ["特殊定制", "X", "自定义代号，无特殊定制时省略"],
          ],
        },
        {
          type: "links",
          items: [
            {
              prefix: "在",
              label: "DPL60-DB 有刷液体隔膜泵",
              href: `${product}/dpl60-db/`,
              suffix: "的型号中，D 表示有刷电机，B 表示倒刺端口。",
            },
            {
              prefix: "在",
              label: "DPL60-BB 无刷液体隔膜泵",
              href: `${product}/dpl60-bb/`,
              suffix: "的型号中，第一个 B 表示无刷电机，第二个 B 仍表示倒刺端口。编码表列出了可用字段，具体标准组合以选型表为准。",
            },
          ],
        },
      ],
    },
    {
      anchor: "section-9",
      title: "如何为 600 mL/min 的清洗回路确定泵型号？",
      tocLabel: "从清洗需求到型号",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "写明每次要冲洗的体积和允许时间。开头的工位要求 10 秒送出 100 mL，对应装机平均流量 600 mL/min。",
            "在目标流量下核算过滤器、软管、接头、阀、节流结构和喷嘴的压降，再计入液位差与末端压力。",
            "在正式曲线上核对流量和余量。如果回路在 40 kPa 下只能达到约 480 mL/min，这个方案无法满足原节拍，应调整液路或重新选泵。",
            "核对液体名称、组成、浓度、温度、黏度、颗粒和连续接触时间，连同清洗条件一起评估材料。",
            "记录最低液位、吸入管长度与内径、接头气密性和首次启动状态，确认停机回空后仍能重新吸液。",
            "工作点符合要求后，再选电压、电机和接液材料。若设备使用 24 V 供电，仅需有刷启停，且 EP/PS 已通过介质验证，可将 DPL60-24DB-EP/PS 列为候选，并核对尺寸图、接口朝向、线束和维护空间。",
            "把样泵装进真实液路，测每个周期的出液量、自吸时间、噪声和温升，检查连续运行与反复启停时的稳定性。",
          ],
        },
      ],
    },
    {
      anchor: "section-10",
      title: "装机后怎样确认清洗流量达标？",
      tocLabel: "装机验证",
      blocks: [
        {
          type: "paragraph",
          text: "让设备按实际程序运行，从启动指令发出时开始计时，在末端收集一个完整清洗周期的出液。连续测几个周期，再在最低液位、滤芯接近更换条件和长时间停机后分别复测。多路清洗针还要分支收集，防止总量够了却有个别支路冲洗不足。",
        },
        {
          type: "paragraph",
          text: "对于 10 秒冲洗 100 mL 的工位，应直接核对这 10 秒内收集到的液量。如果稳定出液后流量足够，但首个周期仍然少了水，应把启动、自吸和排气耗时分开记录。",
        },
      ],
    },
    {
      anchor: "section-11",
      title: "在哪里查 DPL60 的尺寸图和选型资料？",
      tocLabel: "尺寸图与选型资料",
      blocks: [
        {
          type: "links",
          items: [
            {
              prefix: "可在",
              label: "DPL60 液体隔膜泵产品页",
              href: `${product}/dpl60-liquid-diaphragm-pump/`,
              suffix: "查看完整参数、外形尺寸图和下载资料。安装时按所选电机版本核对泵体长度、孔位与软管走向。",
            },
            {
              prefix: "需要比较不同流量和压力等级时，可从",
              label: "微型隔膜泵产品分类",
              href: `${product}/`,
              suffix: "选择其他候选型号。",
            },
          ],
        },
      ],
    },
  ],
} as const satisfies Dpl60GuideBody;
