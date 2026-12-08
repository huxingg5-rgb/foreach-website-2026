import Link from "next/link";
import ringKits from "@/data/products/configurator/tubing-assembly-ring-kits.json";
import { formatTubeDiameters } from "@/data/products/configurator/hard-tube-accessories";
import { getHardTubeRingSeriesHref } from "@/data/products/configurator/hard-tube-ring-series";
import { getFittingSubgroupHref } from "@/data/products/selection/fitting-selection-paths";
import { spanishCompressionRingKitGuide } from "@/data/products/detail/compression-ring-kit-selection.es";
import { frenchCompressionRingKitGuide } from "@/data/products/detail/compression-ring-kit-selection.fr";
import { koreanCompressionRingKitGuide } from "@/data/products/detail/compression-ring-kit-selection.ko";
import { russianCompressionRingKitGuide } from "@/data/products/detail/compression-ring-kit-selection.ru";
import { germanCompressionRingKitGuide } from "@/data/products/detail/compression-ring-kit-selection.de";
import { italianCompressionRingKitGuide } from "@/data/products/detail/compression-ring-kit-selection.it";
import { hindiCompressionRingKitGuide } from "@/data/products/detail/compression-ring-kit-selection.hi";
import { AssemblyGuideFigure } from "@/components/products/tubing-assemblies/TubingAssemblyDetailContent";
import { HardTubeDetailSection as Section, HardTubeDetailTable as Table, HardTubeModelCode } from "./HardTubeSeriesZhContent";
import styles from "./QuickConnectDetailContent.module.css";

const guide = {
  zh: {
    featuresTitle: "特性与优势",
    features: [
      ["硬管无需翻边", "将管端切平，依次套上接头、不锈钢压套和 PEEK 密封垫圈即可预装。"],
      ["固定管端并密封", "不锈钢压套固定管端。拧紧接头后，PEEK 密封垫圈贴紧端口密封面。"],
      ["常规和微型两种规格", "CL-1S 配用带 M6×1 或 1/4-28 UNF 螺纹的 HSF6 接头。CL-1X-16 配用带 6-40 UNF 螺纹的 HFL6-U40 微型接头。"],
      ["按硬管外径选套件", "CL-1S 提供五种规格。即使同一 HSF6 接头适配多种外径，压套和垫圈也需要按实际外径选配。"],
      ["接入设备前可先压装", "可提前压装单端或双端管组件，并在连接设备前检查管端位置。"],
      ["锁紧时保持管路朝向", "将预装好的管端对准端口，保持硬管的引出方向，再拧紧接头，以减少管路扭转。"],
    ],
    codeTitle: "型号说明",
    codeIntro: "以 CL-1S-25 为例，型号末段的 25 表示适配外径 2.5 mm 的硬管。一个商品编码对应一整套压套和密封垫圈。",
    codeLabel: "CL-1S-25 型号编码拆解",
    codeLabels: ["套件类别", "配套结构", "管外径代码"],
    codeHeaders: ["代码段", "代码"],
    codes: [
      ["套件类别", "CL 表示卡环套件。每套包含一只不锈钢压套和一只 PEEK 密封垫圈。"],
      ["配套结构", "1S 配 HSF6，1X 对应 HFL6-U40 微型卡环连接。"],
      ["管外径代码", "16、20、25、30、32 分别表示 1.6、2.0、2.5、3.0、3.2 mm。CL-1X-16 适配外径 1.6 mm 的硬管。"],
    ],
    combinationTitle: "接头与卡环套件组合",
    combinationIntro: "先根据设备端口选择接头，再按硬管的实际外径查表选套件。压套和密封垫圈随套件成对选配。",
    kitHeaders: ["套件型号", "适配管外径", "配套接头及螺纹", "商品编码"],
    standard: "HSF6 · M6×1 / 1/4-28 UNF",
    miniature: "HFL6-U40 · 6-40 UNF",
    matchingExample: "例如，用 HSF6-M6-32-PS-B 接头连接外径 2.5 mm 的硬管时，套件选 CL-1S-25。若管外径同为 1.6 mm，按接头系列分别选 CL-1S-16 或 CL-1X-16。",
    sealingTitle: "压套、密封垫圈与接头的作用",
    sealingRoles: [
      "A · PEEK 密封垫圈。管端与垫圈端面平齐，垫圈前端贴合端口密封面。",
      "B · 不锈钢卡环压套。预装后与垫圈配合，将管端保持在规定位置。",
      "C · 螺纹接头。管端组件就位后，接头向垫圈施加轴向锁紧力。",
    ],
    sealingCaption: "卡环连接的零件顺序及密封位置示意",
    materialsTitle: "材质与耐化学性",
    materialsIntro: "选型时根据工作液、清洗液、浓度、温度和接触时间，逐项确认实际接液零件。",
    materialsHeaders: ["部件与材料", "材料特点与选择"],
    materials: [
      ["卡环压套 · 不锈钢", "用于固定管端。核对压套的规格、装配方向和压装状态，并按实际接触条件评估材料。"],
      ["密封垫圈 · PEEK", "垫圈与管外壁和端口配合。选择与实际管外径对应的垫圈，安装前检查密封端面有无压伤或变形。"],
      ["接头与管材", "HSF6 按规格选 PPS 或 PEEK 本体，HFL6-U40 使用本色 PEEK 本体。管材另按介质、外径公差和壁厚选择。"],
    ],
    materialsNote: "使用压力与温度按接头、卡环套件、管材和端口的完整组合确认。选型时同时考虑持续压力、启停峰值及吸液侧负压。",
    selectionTitle: "选型与安装条件",
    selectionHeaders: ["选择项目", "配置与确认"],
    selection: [
      ["设备螺纹", "HSF6 分 M6×1 和 1/4-28 UNF，HFL6-U40 为 6-40 UNF。核对实际设备端口图纸后选择对应接头。"],
      ["端口密封形式", "HSF6 用于匹配的平底端口。核对孔深、密封面，以及端口内是否留有套件的安装空间。HFL6-U40 按微型卡环连接图核对。"],
      ["硬管外径与套件", "先核对硬管外径及公差，再选同一型号的压套和垫圈。用于更换零件时，同时确认原接头型号和现有管端的状态。"],
      ["安装空间", "按所选接头图纸核对头部外径、旋入深度与外露长度。为相邻端口、扭力批批头和出管弯曲预留空间。"],
    ],
    hsf6Link: "查看 HSF6 卡环接头",
    microLink: "查看 HFL6-U40 微型卡环接头",
    torqueTitle: "安装扭矩与扭力批",
    torqueIntro: "预装时用安装钳定位压套和垫圈，接入设备端口后用扭力批锁紧接头。锁紧值应按接头本体、套件和端口的具体组合确认。",
    torqueHeaders: ["工序或组合", "扭矩与工具要求"],
    torque: [
      ["卡环套件预装", "T-SF-4-SS 专用安装钳，商品编码 959016。使用前核对钳口、套件和管径，按装配要求压到位。"],
      ["HSF6 ＋ CL-1S", "M6×1 或 1/4-28 UNF 塑料本体接头的推荐端口锁紧扭矩为 0.25～0.30 N·m。按本体外形选对应批头。"],
      ["HFL6-U40 ＋ CL-1X-16", "6-40 UNF 塑料本体卡环连接的推荐端口锁紧扭矩为 0.08～0.15 N·m，HFL6-U40 使用 959027 批头。"],
      ["扭力批", "T-ST，商品编码 956002，量程 0.05～0.60 N·m。按已确认的端口锁紧值设置工具。"],
    ],
    toolCaption: "T-SF-4-SS 卡环套件安装钳",
    installTitle: "安装与使用注意事项",
    installLead: "先完成管端预装，再接入设备端口。",
    installNote: "拆卸前停机并泄压，按介质要求处理残液。",
    install: [
      ["装配前", "平切硬管，清除毛刺与切屑，检查管端是否压扁、开裂。依次套入接头、压套和垫圈，并按图核对两个环件的朝向。"],
      ["预装与连接", "将管端调整到与垫圈前端面平齐，压装后复查有无回缩或突出。清洁端口密封面，保持出管方向，对正螺纹旋入并按要求锁紧。"],
      ["通液检查", "在确认的介质、温度和压力下检查渗漏、管端位移及出管处受力。吸液侧同时观察进气和气泡，验证时覆盖设备启停。"],
      ["维护拆接", "重新接驳前检查压套、垫圈、管端与端口密封面。组件出现松脱、压伤或变形时更换受损件，按对应工艺重新预装。发现渗漏时先泄压排查配合和损伤。"],
    ],
  },
  en: {
    featuresTitle: "Features and benefits",
    features: [
      ["Preassembly on square-cut rigid tubing", "Slide the fitting, compression sleeve and sealing washer onto a square-cut tube end. The tube requires no flanging."],
      ["Tube retention and face sealing", "The stainless steel sleeve and PEEK washer hold the tube end in place. Tightening the fitting seats the washer against the matching port face."],
      ["Standard and miniature connections", "CL-1S mates with M6×1 and 1/4-28 UNF HSF6 fittings. CL-1X-16 mates with the miniature 6-40 UNF HFL6-U40 fitting."],
      ["Kits sized by actual tube OD", "CL-1S comes in five sizes. Where an HSF6 fitting accepts several tube ODs, choose the sleeve and washer for the specific tube OD."],
      ["Preassembled tube ends", "Press the kit into place and inspect the tube-end position before connecting it to the equipment. This supports preparation of single- or double-ended assemblies."],
      ["The fitting turns independently of the tubing", "Align the preassembled end with the port and hold the tubing in its routing position while tightening the fitting to reduce twisting."],
    ],
    codeTitle: "Model code",
    codeIntro: "Using CL-1S-25 as an example, identify the kit family and mating design, then use the last segment to check the tube OD. The product code identifies the complete sleeve-and-washer kit.",
    codeLabel: "CL-1S-25 model code breakdown",
    codeLabels: ["Kit family", "Mating design", "Tube OD code"],
    codeHeaders: ["Code segment", "Meaning"],
    codes: [
      ["Kit family", "CL identifies a compression ring kit. Each kit contains a stainless steel sleeve and a PEEK sealing washer."],
      ["Mating design", "1S mates with HSF6. 1X is for the miniature HFL6-U40 compression ring connection."],
      ["Tube OD code", "16, 20, 25, 30 and 32 represent tube ODs of 1.6, 2.0, 2.5, 3.0 and 3.2 mm, respectively. CL-1X is listed in size 16."],
    ],
    combinationTitle: "Fitting and compression ring kit combinations",
    combinationIntro: "Select the fitting for the receiving port, then use the actual tube OD to select the corresponding kit below. Specify the compression sleeve and sealing washer as a matched kit.",
    kitHeaders: ["Kit model", "Tube OD", "Mating fitting and thread", "Product code"],
    standard: "HSF6 · M6×1 / 1/4-28 UNF",
    miniature: "HFL6-U40 · 6-40 UNF",
    matchingExample: "For example, use CL-1S-25 with an HSF6-M6-32-PS-B fitting and 2.5 mm OD tubing. For 1.6 mm OD tubing, choose CL-1S-16 for HSF6 or CL-1X-16 for HFL6-U40.",
    sealingTitle: "How the sleeve, washer and fitting work together",
    sealingRoles: [
      "A · PEEK sealing washer. Set the tube end flush with the washer face. The front of the washer seats against the port.",
      "B · Stainless steel compression sleeve. Once pressed into place, the sleeve works with the washer to hold the tube end in position.",
      "C · Threaded fitting. When the tube end is seated, the fitting applies axial load to the washer.",
    ],
    sealingCaption: "Part order and sealing position in a compression ring connection",
    materialsTitle: "Materials and chemical compatibility",
    materialsIntro: "Check each wetted part against the working and cleaning fluids, concentrations, temperatures and exposure times.",
    materialsHeaders: ["Part and material", "Selection considerations"],
    materials: [
      ["Compression sleeve · Stainless steel", "The sleeve retains the tube end. Check size, orientation and seating during preassembly and assess compatibility for the actual exposure."],
      ["Sealing washer · PEEK", "The washer interfaces with the tubing and port. Match it to the actual tube OD and inspect its sealing face for marks or distortion before installing it."],
      ["Fitting and tubing", "HSF6 body materials depend on the variant and include PPS and PEEK. HFL6-U40 has a natural PEEK body. Select tubing separately by fluid compatibility, OD tolerance and wall thickness."],
    ],
    materialsNote: "Confirm working pressure and temperature for the complete fitting, kit, tubing and port combination. Account for sustained pressure, startup and shutdown peaks, and vacuum on the suction side.",
    selectionTitle: "Selecting thread, tubing size and installation clearance",
    selectionHeaders: ["Selection item", "What to verify"],
    selection: [
      ["Equipment thread", "HSF6 is available with M6×1 or 1/4-28 UNF threads. HFL6-U40 uses 6-40 UNF. Select the fitting against the actual receiving port drawing."],
      ["Port sealing geometry", "Use HSF6 with the matching flat-bottom port and verify the port depth, sealing face and kit clearance. For HFL6-U40, check the miniature compression ring connection drawing."],
      ["Tube OD and kit", "Check the tube OD and tolerance, then select the matching sleeve-and-washer kit. When replacing parts, confirm the existing fitting model and inspect the tube end."],
      ["Installation clearance", "Check fitting head diameter, engagement depth and installed projection on the fitting drawing. Allow room for adjacent ports, the torque driver bit and the tubing bend."],
    ],
    hsf6Link: "View HSF6 compression ring fittings",
    microLink: "View the HFL6-U40 miniature compression ring connection",
    torqueTitle: "Installation torque and driver",
    torqueIntro: "Use the installation pliers to position and preassemble the sleeve and washer. Use the torque driver to tighten the fitting into the port. Confirm the torque setting for the specific fitting body, kit and port combination.",
    torqueHeaders: ["Operation or combination", "Torque and tooling"],
    torque: [
      ["Compression ring kit preassembly", "T-SF-4-SS installation pliers, product code 959016. Match the jaws to the kit and tubing size, then press the parts into position as specified."],
      ["HSF6 with CL-1S", "The recommended port tightening torque for M6×1 or 1/4-28 UNF plastic-body fittings is 0.25–0.30 N·m. Select the driver bit to match the fitting body."],
      ["HFL6-U40 with CL-1X-16", "The recommended port tightening torque for the 6-40 UNF plastic-body compression ring connection is 0.08–0.15 N·m. HFL6-U40 uses driver bit 959027."],
      ["Torque driver", "T-ST, product code 956002, range 0.05–0.60 N·m. Set it to the confirmed port tightening torque."],
    ],
    toolCaption: "T-SF-4-SS compression ring kit installation pliers",
    installTitle: "Installation and use notes",
    installLead: "Preassemble the tube end before connecting it to the equipment.",
    installNote: " Shut down and depressurize the system before disconnecting. Handle residual fluid according to its requirements.",
    install: [
      ["Before assembly", "Cut the tubing square, remove burrs and chips, and inspect the end for flattening or cracks. Slide on the fitting, sleeve and washer in order. Check the orientation of both kit parts against the drawing."],
      ["Preassembly and port connection", "Set the tube end flush with the washer face. Check for recession or protrusion after pressing. Clean the port face, keep the tubing aligned, start the thread squarely and tighten to the specified setting."],
      ["Flow checks", "With the specified fluid, temperature and pressure, check for leakage, tube movement and strain at the outlet. Check for air ingress and bubbles on the suction side. Include startup and shutdown in the checks."],
      ["Disconnection and service", "Before reconnecting, inspect the sleeve, washer, tube end and port face. Replace loose, damaged or deformed parts and repeat the appropriate preassembly steps. If leakage occurs, depressurize and inspect the fit and condition of the parts."],
    ],
  },
};

const compressionRingKitGuides = { ...guide, es: spanishCompressionRingKitGuide, fr: frenchCompressionRingKitGuide, ko: koreanCompressionRingKitGuide, ru: russianCompressionRingKitGuide, de: germanCompressionRingKitGuide, it: italianCompressionRingKitGuide, hi: hindiCompressionRingKitGuide };

export default function CompressionRingKitSelectionContent({ locale }: { locale: keyof typeof compressionRingKitGuides }) {
  const text = compressionRingKitGuides[locale];
  const prefix = locale === "zh" ? "" : `/${locale}`;
  const figureLocale = locale === "zh" ? "zh-CN" : locale;
  const kitRows = ringKits.map(kit => [
    kit.model,
    formatTubeDiameters(kit.tubeOuterDiameters),
    kit.model === "CL-1X-16" ? text.miniature : text.standard,
    kit.productCode,
  ]);

  return <section className={styles.detail} id="ht-detail-selection" data-section="selection" data-content-model="CL-1">
    <Section id="ht-features" title={text.featuresTitle}>
      <div className="fx-grid">{text.features.map(([title, body]) => <div className="fx-card" key={title}>
        <h3>{title}</h3><p>{body}</p>
      </div>)}</div>
    </Section>
    <Section id="ht-model-code" title={text.codeTitle}>
      <p>{text.codeIntro}</p>
      <HardTubeModelCode model="CL-1S-25" labels={text.codeLabels} label={text.codeLabel} />
      <Table headers={text.codeHeaders} rows={text.codes} code />
    </Section>
    <Section id="ht-combinations" title={text.combinationTitle}>
      <p>{text.combinationIntro}</p>
      <Table headers={text.kitHeaders} rows={kitRows} />
      <p>{text.matchingExample}</p>
      <div className="fx-row">
        <div><h3>{text.sealingTitle}</h3><ul>{text.sealingRoles.map(role => <li key={role}>{role}</li>)}</ul></div>
        <AssemblyGuideFigure name="ringSealing" locale={figureLocale} caption={text.sealingCaption} maxWidth={580} />
      </div>
    </Section>
    <Section id="ht-materials" title={text.materialsTitle}>
      <p>{text.materialsIntro}</p>
      <Table headers={text.materialsHeaders} rows={text.materials} />
      <p className="fx-muted">{text.materialsNote}</p>
    </Section>
    <Section id="ht-selection" title={text.selectionTitle}>
      <Table headers={text.selectionHeaders} rows={text.selection} />
      <ul className="fx-links">
        <li><Link href={prefix + getHardTubeRingSeriesHref("hsf6")}>{text.hsf6Link}</Link></li>
        <li><Link href={prefix + getFittingSubgroupHref("hard-tube-fittings", "retaining-ring", "hfl6-u40")}>{text.microLink}</Link></li>
      </ul>
    </Section>
    <Section id="ht-torque" title={text.torqueTitle}>
      <p>{text.torqueIntro}</p>
      <Table headers={text.torqueHeaders} rows={text.torque} />
      <AssemblyGuideFigure name="ringPliers" locale={figureLocale} caption={text.toolCaption} maxWidth={360} />
    </Section>
    <Section id="ht-installation" title={text.installTitle}>
      <div className="fx-callout"><p><strong>{text.installLead}</strong>{text.installNote}</p></div>
      <ul>{text.install.map(([label, body]) => <li key={label}><strong>{label}</strong>{" · "}{body}</li>)}</ul>
    </Section>
  </section>;
}
