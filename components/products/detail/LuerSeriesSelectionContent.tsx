import type { LuerPairPreset } from "@/data/products/configurator/luer-combination";
import { getLuerSeriesPairConfig } from "@/data/products/configurator/luer-pairing";
import { fittingDetailText } from "@/data/products/detail/fitting-detail-copy.intl";
import { getRemainingFittingContent, type DetailFigure, type DetailSection } from "@/data/products/detail/remaining-fitting-detail.zh";
import { GuideBlock } from "./InstrumentGuideBlock";
import selectionBase from "./EaPumpDetailContent.module.css";
import selectionStyles from "./PipettingSelectionContent.module.css";
import figureStyles from "./InstrumentProductSections.module.css";

const copyByPreset = {
  "inline-integral": {
    zh: {
      advantage: "按公端、母端分别采用相同软管内径的三维组合对比，LP + LS 在四种通液组合中轴向占用最短，适合仪器内部的紧凑直通布管。LP 将本体和锁紧部分做成一件，可直接与 LS 母端旋合。",
      assembly: "对正公母锥面，为一端留出转动空间。旋合后再固定软管走向。",
    },
    en: {
      advantage: "With the same male- and female-side tubing IDs across the four flow-through assemblies, the LP + LS has the shortest axial footprint in the CAD comparison. The LP combines the body and locking feature in one piece, making it suitable for compact in-line connections inside an instrument.",
      assembly: "Align the mating tapers and leave room for one side to turn. Secure the tubing after tightening.",
    },
  },
  "inline-rotating": {
    zh: {
      advantage: "LPR 锁圈可相对芯子独立转动。直通连接时可稳住芯子和软管，只转动锁圈，适合走向已经固定或转动余量较小的短管。",
      assembly: "对正公母锥面，保持芯子和软管方向，再单独拧紧旋转锁圈。",
    },
    en: {
      advantage: "The LPR collar turns independently of the stem. Hold the stem and tubing in position while tightening the in-line connection, especially on short or already secured tubing runs.",
      assembly: "Align the mating tapers. Hold the stem and tubing steady while tightening the collar.",
    },
  },
  "panel-rotating": {
    zh: {
      advantage: "PMLS 将母端固定在面板上，便于从设备外侧拆接管路。LPR 可单独旋紧锁圈，外侧软管已定位时也能保持原有走向。",
      assembly: "先按图固定穿板母端，再对正公母锥面。稳住外侧软管，单独拧紧公端锁圈。",
    },
    en: {
      advantage: "The PMLS anchors the female fitting to the panel for access from outside the instrument. The LPR collar tightens independently, keeping the external tubing in position.",
      assembly: "Mount the female fitting to the panel first, then align the mating tapers. Hold the external tubing in position while tightening the male collar.",
    },
  },
  "panel-fixed": {
    zh: {
      advantage: "PMLS 提供固定位点，LPS 的芯子与锁圈通过定位点结合，锁合时一起转动。外侧软管可随公端旋转时，可握住公端整体旋合，适合面板外侧留有转动余量的布管。",
      assembly: "先固定穿板母端，再对正公母锥面。公端本体与锁圈一起转动，锁合后再固定外侧软管。",
    },
    en: {
      advantage: "The PMLS provides a fixed connection point on the panel. Locating points keep the LPS collar and stem together during tightening, so the male end can be turned as a unit when there is room for the external tubing to turn with it.",
      assembly: "Secure the panel-mount female end first, then align the mating tapers. Turn the male fitting and collar together. Secure the external tubing after tightening.",
    },
  },
  "female-port-plug": {
    zh: {
      advantage: "LPBL 直接锁合在闲置的 LS 母鲁尔口上，保留原有母接头供后续接回管路。拉环便于拿取和对准，软管只接在 LS 一侧。",
      assembly: "将堵头与母鲁尔锥面对正并锁紧。恢复通液前，拆下堵头并重新接好公母端。",
    },
    en: {
      advantage: "The LPBL locks into an unused LS female Luer port, leaving the existing female fitting in place for future reconnection. The pull ring makes the plug easier to handle and align. Tubing connects on the LS side.",
      assembly: "Align the plug taper with the female port and lock it in place. Before restoring flow, remove the plug and reconnect the male and female ends.",
    },
  },
} satisfies Record<LuerPairPreset, Record<"zh" | "en", { advantage: string; assembly: string }>>;

function LuerFigures({ figures, locale }: { figures: DetailFigure[]; locale: "zh-CN" | "en" }) {
  const t = (value: string) => fittingDetailText(value, locale);
  const paired = figures.length > 1 ? " " + figureStyles.figuresPaired : "";
  return <div className={figureStyles.figures + paired}>
    {figures.map(figure => <figure className={figureStyles.figure} key={figure.src}>
      <a href={figure.src} target="_blank" rel="noreferrer" aria-label={t("查看大图：" + figure.alt)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={figure.src} alt={t(figure.alt)} width={1500} height={1500} loading="lazy" />
      </a>
      <figcaption>{t(figure.caption)}</figcaption>
    </figure>)}
  </div>;
}

export default function LuerSeriesSelectionContent({ preset, locale }: { preset: LuerPairPreset; locale: "zh-CN" | "en" }) {
  const productTypeId = "luer-fittings";
  const pair = getLuerSeriesPairConfig({ productTypeId }, locale, preset);
  if (!pair || !pair.defaultPairChoice.femaleModel) return null;
  const male = getRemainingFittingContent({ productTypeId, model: pair.base.model });
  const female = getRemainingFittingContent({ productTypeId, model: pair.defaultPairChoice.femaleModel });
  if (!male || !female) return null;

  const zh = locale === "zh-CN";
  const isPlug = male.family === "LPBL";
  const isPanel = female.family === "PMLS";
  const localized = copyByPreset[preset][zh ? "zh" : "en"];
  const t = (value: string) => fittingDetailText(value, locale);
  const columns = zh ? ["选型项目", "配置与确认"] as const : ["Selection item", "Configuration and checks"] as const;
  const rows = (entries: readonly (readonly string[])[]) => entries.map(([label, value]) => [t(label), t(value), ""] as const);
  const maleSections = new Map(male.sections.map(section => [section.id, section]));
  const femaleSections = new Map(female.sections.map(section => [section.id, section]));
  const material = maleSections.get("materials");
  const materials = new Map([...(material?.rows ?? []), ...(femaleSections.get("materials")?.rows ?? [])].map(row => [row[0], row]));
  const combinations = maleSections.get("combinations");
  const structure = maleSections.get("luer-structure-selection");
  const panel = femaleSections.get("luer-panel-installation");
  const barb = (isPlug ? femaleSections : maleSections).get("expansion");
  const tools = maleSections.get("tools");
  const installation = maleSections.get("installation")?.bullets ?? [];
  const fittings = [male, female].flatMap(end => end.modelRows.map(([label, value]) => [
    end.family + " · " + t(label), t(value),
  ]));

  const inputs = [
    [zh ? "公母端配对" : "Mating pair", male.family + " + " + female.family],
    [zh ? "接管规格与颜色" : "Tubing size and color",
      isPlug
        ? (zh ? "堵头选材质与颜色，LS 母端按软管内径选择倒刺规格。" : "Choose the plug material and color, then match the LS barb to the tubing ID.")
        : (zh ? "公端和母端分别按 1.6、2.4 或 3.2 mm 软管内径选配，再核对各端的材质和颜色。" : "Choose a tubing ID of 1.6, 2.4, or 3.2 mm for each end independently, then confirm the material and color for each side.")],
    [zh ? "保存配置" : "Save configuration",
      isPanel
        ? (zh ? "核对面板开孔、板厚和固定螺母。选配 LCR 色环时核对对应孔形，再确认各零件型号。" : "Check the cutout, panel thickness, and mounting nut. Check the specified cutout when fitting an LCR identification ring, then verify each part number.")
        : (zh ? "核对两件的型号与装配余量，保存成一组配置。" : "Verify both part numbers and the assembly clearance before saving the configuration.")],
  ];

  const connectionSections = [
    combinations,
    isPanel ? panel : undefined,
    barb && {
      ...barb,
      intro: zh
        ? (isPlug ? "按 LS 母端所接软管的内径选倒刺。" : "按两侧软管各自的内径选择倒刺。") + "壁厚、硬度和回弹会影响插入力、密封和抗拔。"
        : (isPlug ? "Match the LS female barb to its tubing ID." : "Match each barb to the tubing ID on its side.") + " Wall thickness, hardness, and elastic recovery affect insertion force, sealing, and pull-off resistance.",
      rows: barb.rows?.filter(([label]) => label !== "本型号名义尺寸算例"),
    },
    tools,
  ].filter((section): section is DetailSection => Boolean(section));

  return (
    <section id="fx-detail-selection" data-section="selection" data-luer-selection-guide={preset} lang={locale}
      className={selectionBase.content + " " + selectionStyles.guide + " " + selectionStyles.engineeringGuide}
      aria-label={zh ? "鲁尔接头选型与使用" : "Luer fitting selection and use"}>
      <section className={selectionStyles.phase}>
        <h2>{zh ? "1 选型与配置" : "1 Selection and configuration"}</h2>
        <GuideBlock number="1.1" locale={locale} section={{
          id: "luer-structure-advantages", title: zh ? "结构与优势" : "Design and benefits", intro: localized.advantage,
          note: preset === "inline-integral" ? (zh
            ? "轴向占用按三维组合外廓比较，设备安装尺寸以选定组合的图纸为准。"
            : "Axial footprint is based on the CAD assembly envelope. Use the selected assembly drawing for installation dimensions.") : undefined,
        }} />
        <GuideBlock number="1.2" columns={columns} locale={locale} section={{
          id: "luer-series-selection", title: zh ? "配对与选型" : "Mating and selection", intro: "", rows: rows(inputs),
        }} />
        <GuideBlock number="1.3" columns={zh ? ["代码段", "含义"] : ["Code segment", "Meaning"]} locale={locale} section={{
          id: "luer-model-codes", title: zh ? "型号代码" : "Part number codes",
          intro: zh ? "按两端的系列代码核对接口、管径、材质和颜色。" : "Check the interface, tubing size, material, and color against the family code for each end.",
          rows: rows(fittings),
        }} />
        {material && <GuideBlock number="1.4" locale={locale} columns={zh ? ["材料", "选材要求"] : ["Material", "Selection considerations"]} section={{
          id: "luer-materials", title: t(material.title),
          intro: zh ? "分别核对各端材料与工作液及清洗液的相容性，同时考虑浓度、温度和接触时间。"
            : "Confirm compatibility with the process and cleaning fluids for each end. Consider concentration, temperature, and contact time.",
          rows: rows([...materials.values()]), note: material.note && t(material.note),
        }} />}
      </section>
      <section className={selectionStyles.phase}>
        <h2>{zh ? "2 接口与安装" : "2 Connections and installation"}</h2>
        {structure?.visualItems && <GuideBlock number="2.1" locale={locale} section={{
          id: structure.id, title: t(structure.title), intro: t(structure.intro ?? ""),
          note: structure.bullets?.map(t).join(" "),
        }}>
          <LuerFigures figures={structure.visualItems.map(({ figure }) => figure)} locale={locale} />
        </GuideBlock>}
        {connectionSections.map((section, index) => {
          const visuals = section.visualItems?.map(item => item.figure);
          const figures = section.figures ?? visuals ?? (section.figure ? [section.figure] : []);
          const isCombination = section.id === "combinations";
          const headers = section.headers?.map(t);
          return <GuideBlock key={section.id} number={"2." + (index + (structure ? 2 : 1))} locale={locale}
            columns={headers ? [headers[0], headers[1]] : columns} section={{
              id: section.id, title: t(section.title),
              intro: isCombination ? (zh ? "对照各图确认公母接口与配套件的位置，当前页配对见 1.2。" : "Use the diagrams to identify the mating ends and accessories. See 1.2 for the pairing on this page.") : t(section.intro ?? ""),
              rows: section.rows && rows(section.rows),
              note: section.note && t(section.note),
              links: section.links?.map(link => ({ href: (zh ? "" : "/en") + link.href, label: t(link.label) })),
            }}>
            {figures.length > 0 && <LuerFigures figures={figures} locale={locale} />}
            {section.bullets && <ul>{section.bullets.map(bullet => <li key={bullet}>{t(bullet)}</li>)}</ul>}
          </GuideBlock>;
        })}
      </section>
      <GuideBlock number="3" heading="h2" locale={locale} section={{
        id: "luer-assembly-and-verification", title: zh ? "装配与密封检查" : "Assembly and seal checks", intro: "",
        steps: [
          [zh ? "装配前" : "Before assembly", t(installation[0] ?? "")],
          [zh ? "对接与锁合" : "Mating and locking", localized.assembly],
          [zh ? "密封检查" : "Seal check",
            isPlug ? (zh ? "检查封堵处是否泄漏并确认堵头锁紧。恢复通液时检查重新装配的公母连接处。"
              : "Check the plugged port for leaks and make sure the plug is secure. After reconnecting, check the Luer joint when flow resumes.")
              : (zh ? "确认软管插接到位，再按实际工作液和工况检查通流、泄漏和锁紧状态。"
                : "Confirm that the tubing is fully seated. Check flow, leakage, and locking under the intended operating conditions.")],
        ],
      }} />
      <GuideBlock number="4" heading="h2" locale={locale} section={{
        id: "luer-maintenance", title: zh ? "日常检查与维护" : "Routine inspection and maintenance",
        intro: zh ? "停流并泄压后再拆卸。重复拆装后检查锥面、螺纹和锁圈，及时更换磨损件。重新装配后检查密封及软管是否受扭。"
          : "Stop flow and relieve pressure before disconnecting. After repeated use, inspect the tapers, threads, and collar, and replace worn parts. After reassembly, check the seal and look for tubing twist.",
      }} />
    </section>
  );
}
