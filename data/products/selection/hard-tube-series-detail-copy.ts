import { getFlangedFittingSeriesIntroduction } from "./flanged-fitting-series-detail-copy";

type HardTubeSeriesIntro = Record<"zh" | "en", readonly string[]>;

const seriesIntroductions: Partial<Record<string, Partial<HardTubeSeriesIntro>>> = {
  HN: {
    zh: [
      "HN 系列是标准型无翻边卡箍接头，采用滚花头部，头部直径为 8.2 mm，本体总长为 18.1 mm。适用于分析仪器和实验室自动化设备中泵、阀及液路模块的硬管连接。配套端口须具备匹配的螺纹和平底密封面。",
      "线上可选 PEEK 或 PVDF 本体，螺纹规格为 M6×1 或 1/4-28 UNF。接头本体按管外径分为两档：一档适配 1.6 mm，另一档适配 2.0、2.5、3.0 或 3.2 mm。可单独选择接头，也可按实际管外径配选 ETFE 或 PP 材质的 CL-0X 卡箍。",
      "将接头与配套卡箍装在平切的硬管管端，即可组成无翻边硬管组件。拧紧接头时，卡箍受压夹持管外壁，并与端口密封面配合形成密封。",
    ],
    en: [
      "The HN Series is a standard flangeless ferrule fitting with a knurled head 8.2 mm in diameter and an overall length of 18.1 mm. It connects rigid tubing to pumps, valves, and fluidic modules in analytical instruments and laboratory automation equipment. The receiving port must have a matching thread and a flat sealing face.",
      "The online selector offers PEEK and PVDF bodies with M6×1 or 1/4-28 UNF threads. One body size fits 1.6 mm OD tubing, while the other fits 2.0, 2.5, 3.0, or 3.2 mm OD tubing. Select the fitting on its own or pair it with an ETFE or PP CL-0X ferrule sized for the actual tubing OD.",
      "The fitting and ferrule assemble onto a square-cut tube end to form a flangeless connection. Tightening the fitting compresses the ferrule so it grips the outside of the tube and seals against the port’s sealing face.",
    ],
  },
  HNF: {
    zh: [
      "HNF 系列是短体标滚卡箍接头，头部直径为 10 mm，本体总长为 16.5 mm。较短的本体适用于仪器内轴向安装空间有限的硬管连接。安装时需核对端口螺纹、端口深度和平底密封面。",
      "接头主体采用 PVDF，提供 M6×1 和 1/4-28 UNF 两种螺纹。两种螺纹均可按实际管外径选择 1.6、2.0、2.5、3.0 或 3.2 mm 对应的接头型号。可单独选择接头，也可在选型器中配选对应管径的 ETFE 或 PP CL-0 卡箍。",
      "短体接头与配套卡箍装在平切管端上，组成无翻边硬管组件。拧紧接头时，卡箍夹持硬管并与接收端口的密封面贴合。",
    ],
    en: [
      "The HNF Series is a short-body flangeless ferrule fitting with a 10 mm knurled head and an overall length of 16.5 mm. It suits rigid tubing connections where axial clearance is limited. Check the receiving port’s thread, depth, and flat sealing face before installation.",
      "The fitting has a PVDF body and is available with M6×1 or 1/4-28 UNF threads. Both thread options have individual fittings for 1.6, 2.0, 2.5, 3.0, and 3.2 mm OD tubing. The online selector lets you choose the fitting on its own or pair it with an ETFE or PP CL-0 ferrule sized for the tube.",
      "The short fitting body and matching ferrule assemble onto a square-cut tube end. Tightening the fitting compresses the ferrule around the tube and seats it against the port’s sealing face.",
    ],
  },
  HN6: {
    zh: [
      "HN6 系列是紧凑型无翻边卡箍接头，头部直径为 6.4 mm，本体总长为 15.5 mm。较小的头部和较短的本体适合端口间距较小的分析仪器和自动化液路模块。",
      "线上可选 PEEK 或 PVDF 本体。M6×1 规格覆盖 1.6、2.0、2.5、3.0 和 3.2 mm 管外径，当前线上列出的 1/4-28 UNF 规格适配 1.6 mm 外径硬管。可单独选择接头，也可按实际管外径配选 ETFE 或 PP CL-0X 卡箍。",
      "接头与卡箍装在平切管端上，适用于紧凑布置的无翻边硬管连接。拧紧接头时，卡箍夹持管外壁并与端口密封面配合。",
    ],
    en: [
      "The HN6 Series is a compact flangeless ferrule fitting with a 6.4 mm head diameter and an overall length of 15.5 mm. Its small head and short body suit closely spaced ports in analytical instruments and automated fluidic modules.",
      "The online selector offers PEEK and PVDF bodies. The M6×1 versions cover 1.6, 2.0, 2.5, 3.0, and 3.2 mm OD tubing. The currently listed 1/4-28 UNF versions fit 1.6 mm OD tubing. Select the fitting on its own or pair it with an ETFE or PP CL-0X ferrule sized for the actual tube OD.",
      "The fitting and ferrule assemble onto a square-cut tube end for a compact flangeless connection. Tightening the fitting compresses the ferrule around the tube and seats it against the port’s sealing face.",
    ],
  },
  HNF6: {
    zh: [
      "HNF6 系列是细头无翻边卡箍接头，头部直径为 6 mm，本体总长为 20 mm。细头结构可为相邻端口和元件留出更多横向空间。选型时应同时核对轴向安装空间和端口深度。",
      "接头采用 PPS 本体。M6×1 规格适配外径为 1.6、2.0、2.5、3.0 或 3.2 mm 的硬管，当前线上列出的 1/4-28 UNF 规格适配 2.5、3.0 或 3.2 mm 外径硬管。可单独选择接头，也可在选型器中按实际管外径配选 ETFE 或 PP CL-0 卡箍。",
      "接头、配套卡箍与平切硬管装配成无翻边组件。拧紧接头时，卡箍受压夹持管外壁，并与端口密封面贴合。",
    ],
    en: [
      "The HNF6 Series is a slim-head flangeless ferrule fitting with a 6 mm head diameter and an overall length of 20 mm. The narrow head leaves more room around adjacent ports and components. Check axial clearance and port depth when selecting the fitting.",
      "The fitting has a PPS body. M6×1 versions fit 1.6, 2.0, 2.5, 3.0, or 3.2 mm OD tubing. The currently listed 1/4-28 UNF versions fit 2.5, 3.0, or 3.2 mm OD tubing. The online selector lets you choose the fitting on its own or pair it with an ETFE or PP CL-0 ferrule sized for the tube.",
      "The fitting and matching ferrule assemble onto a square-cut rigid tube. Tightening the fitting compresses the ferrule so it grips the tube and seals against the port’s sealing face.",
    ],
  },
  HNE: {
    zh: [
      "HNE 系列是长款标滚卡箍接头，采用本色 PP 主体，用于分析仪器和实验室自动化设备中的硬管连接。选型时需结合端口位置，核对本体的轴向安装空间和旋拧余量。",
      "HNE-U28-32-PP-N 采用 1/4-28 UNF 螺纹，适配 3.2 mm 外径硬管，配套卡箍为 ETFE 材质的 CL-0E-32-ET-N。",
      "长款接头与配套卡箍装在平切管端上，组成无翻边硬管组件。拧紧接头时，卡箍夹持管外壁，并与匹配的接收端口配合密封。",
    ],
    en: [
      "The HNE Series is an extended knurled ferrule fitting with a natural PP body. It connects rigid tubing in analytical instruments and laboratory automation equipment. Check axial clearance and access for tightening at the port.",
      "The HNE-U28-32-PP-N has a 1/4-28 UNF thread and fits 3.2 mm OD rigid tubing. Its matching ferrule is the ETFE CL-0E-32-ET-N.",
      "The extended fitting body and ferrule assemble onto a square-cut tube end to form a flangeless connection. As the fitting is tightened, the ferrule grips the outside of the tube and seals against the matching port.",
    ],
  },
  HNE6: {
    zh: [
      "HNE6 系列是紧凑六方卡箍接头，采用黑色 PPS 主体。六方头可用扳手夹持，选型时需核对扳手能否伸入并留有足够的转动空间。",
      "HNE6-U28-32-PS-B 采用 1/4-28 UNF 螺纹，适配 3.2 mm 外径硬管，配套卡箍为 ETFE 材质的 CL-0E-32-ET-N。",
      "将接头和配套卡箍装在平切的硬管管端，再与匹配的端口连接。拧紧六方接头时，卡箍受压夹持硬管并与端口配合，形成无翻边密封连接。",
    ],
    en: [
      "The HNE6 Series is a compact hex-head ferrule fitting with a black PPS body. The hex head provides wrench flats for installation. Check that the wrench can reach the fitting and has enough room to turn.",
      "The HNE6-U28-32-PS-B has a 1/4-28 UNF thread and fits 3.2 mm OD rigid tubing. Its matching ferrule is the ETFE CL-0E-32-ET-N.",
      "Assemble the fitting and ferrule onto a square-cut tube end and install them in the matching port. Tightening the hex-head fitting compresses the ferrule so it grips the tube and forms the seal.",
    ],
  },
  HSF6: {
    zh: [
      "HSF6 用于分析仪器和自动化设备中的硬管连接。选型时，先核对设备端口的螺纹和密封面，再选择 M6×1 或 1/4-28 UNF 接头。",
      "M6×1 接头采用黑色 PPS。1/4-28 UNF 接头可选黑色 PPS 或本色 PEEK。图示 PPS 接头长 20 mm，PEEK 接头长 15.5 mm。",
      "接头与 CL-1S 卡环套件配合使用。套件内的不锈钢压套用于固定管端，PEEK 密封垫圈与端口密封面贴合。套件按硬管的实际外径选配，有 1.6、2.0、2.5、3.0 和 3.2 mm 五种规格。",
    ],
    en: [
      "The HSF6 Series uses a compression ring to connect rigid tubing in analytical instruments and automated fluidic equipment. It is available with M6×1 and 1/4-28 UNF threads. Check the receiving port’s thread and sealing face when selecting a fitting.",
      "M6×1 fittings have a black PPS body. The 1/4-28 UNF versions come in black PPS or natural PEEK. The illustrated PPS and PEEK bodies measure 20 mm and 15.5 mm in length, respectively.",
      "Pair the HSF6 fitting with a CL-1S kit containing a stainless steel compression sleeve and a PEEK sealing washer. Standard assemblies cover tubing ODs of 1.6, 2.0, 2.5, 3.0 and 3.2 mm. Choose the fitting by its thread and tubing size range, then match the kit to the actual tubing OD.",
    ],
  },
  "HFL6-U40": {
    zh: [
      "HFL6-U40 是用于仪器液路的微型卡环接头，采用本色 PEEK，带 6-40 UNF 螺纹，适配外径 1.6 mm 的硬管。接头长 9 mm，头部直径为 4.2 mm。",
      "用于卡环连接时，搭配 CL-1X-16 卡环套件。装配前核对设备端口的螺纹和密封面，并确认接头与管路周围留有足够的操作空间。",
    ],
  },
  "CL-1": {
    zh: [
      "CL-1 系列卡环套件用于仪器液路的硬管连接。每套包含一只不锈钢压套和一只 PEEK 密封垫圈。压套固定管端，垫圈贴合端口密封面。",
      "HSF6 接头配用 CL-1S，适配外径 1.6、2.0、2.5、3.0 或 3.2 mm 的硬管。带 6-40 UNF 螺纹的 HFL6-U40 微型接头配用 CL-1X-16，适配外径 1.6 mm 的硬管。",
      "先确认接头系列，再按硬管的实际外径选择套件。压装前将管端与密封垫圈的前端面调至齐平，压装后复查管端位置。",
    ],
    en: [
      "The CL-1 Series provides compression ring kits for rigid tubing in instrument fluidics. Each kit includes a stainless steel compression sleeve that secures the tube end and a PEEK sealing washer that seats against the mating port.",
      "CL-1S kits pair with HSF6 fittings and come in sizes for 1.6, 2.0, 2.5, 3.0 and 3.2 mm OD tubing. The miniature CL-1X-16 pairs with an HFL6-U40 fitting with a 6-40 UNF thread and 1.6 mm OD tubing.",
      "Confirm the fitting series first, then match the sleeve and washer to the actual tubing OD. Follow the assembly procedure for the selected kit and position the tube end flush with the face of the sealing washer.",
    ],
  },
};

export function getHardTubeSeriesIntroduction(series: string, locale: keyof HardTubeSeriesIntro) {
  return seriesIntroductions[series.toUpperCase()]?.[locale] ?? getFlangedFittingSeriesIntroduction(series, locale);
}
