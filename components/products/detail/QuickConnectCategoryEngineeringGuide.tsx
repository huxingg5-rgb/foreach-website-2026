import Image from "next/image";
import type { DiaphragmPumpEngineeringArticleCopy } from "@/data/resources/technical-articles/diaphragm-pump-engineering-article.types";
import { copy as englishFlowGuide } from "@/data/resources/technical-articles/instrument-fluidics/flow-locales/en";
import { copy as chineseFlowGuide } from "@/data/resources/technical-articles/instrument-fluidics/quick-disconnect-coupling-flow-pressure-drop.zh";
import {
  getQuickConnectCollection,
  getQuickConnectCollectionRows,
  type QuickConnectCategory,
} from "@/data/products/selection/quick-connect-collections.zh";
import { GuideBlock } from "./InstrumentGuideBlock";
import figureStyles from "./InstrumentProductSections.module.css";
import categoryStyles from "./QuickConnectCategoryProductView.module.css";

export default function QuickConnectCategoryEngineeringGuide({
  category,
  locale,
}: {
  category: QuickConnectCategory;
  locale: "zh-CN" | "en";
}) {
  const chinese = locale === "zh-CN";
  const text = (zh: string, en: string) => chinese ? zh : en;
  const resources = chinese ? "/resources/" : "/en/resources/";
  const rows = getQuickConnectCollectionRows(getQuickConnectCollection(category));
  const series = [...new Set(rows.flatMap(row => row.series ? [row.series.toLowerCase()] : []))];
  const materialSeries = new Map<string, Set<string>>();
  for (const row of rows) {
    if (!row.series || !row.housingMaterial || !row.sealingRingMaterial) continue;
    const pair = row.housingMaterial + " / " + row.sealingRingMaterial;
    const matchedSeries = materialSeries.get(pair) ?? new Set<string>();
    matchedSeries.add(row.series);
    materialSeries.set(pair, matchedSeries);
  }

  const flowGuide: DiaphragmPumpEngineeringArticleCopy = chinese ? chineseFlowGuide : englishFlowGuide;
  const curveSuffix = chinese ? "-catalog-flow-curves.webp" : "-flow-pressure-drop.en.svg";
  const curves = flowGuide.sections.flatMap(section => section.blocks)
    .filter(block => block.type === "figure")
    .filter(figure => series.some(name => figure.src.endsWith("/" + name + curveSuffix)));
  const includesQ60LargeBarb = rows.some(row => row.series === "Q60" && row.tubeOrThread === "19.0 mm");

  return <>
    <GuideBlock number="1.3" locale={locale} section={{
      id: "quick-connect-category-flow",
      title: text("流量与压降", "Flow and pressure drop"),
      intro: text(
        "先明确气体或液体及目标流量，再按配对系列与接管规格查找对应曲线，读取该流量下快插接头的压降。",
        "Identify the fluid and target flow rate, then use the curve for the coupling series and tubing size to estimate the pressure drop across the coupling.",
      ),
      note: text(
        "曲线供初选参考。公母端组合、阀门配置、弯头和两侧管路都会影响压降。没有对应曲线时，应在实际介质、温度和目标流量下测试整组连接。" +
          (includesQ60LargeBarb ? "图中 Q60 曲线覆盖 9.5 mm 和 12.7 mm 接管，19.0 mm 规格需实测。" : ""),
        "Use the curves for preliminary selection. The mating pair, shutoff valves, elbows and tubing on both sides affect pressure drop. If no matching curve is available, test the complete connection with the actual fluid at the intended temperature and flow rate." +
          (includesQ60LargeBarb ? " The Q60 curves cover 9.5 mm and 12.7 mm tubing. Test the 19.0 mm version directly." : ""),
      ),
      links: [
        { href: resources + "technical-articles/quick-disconnect-coupling-flow-pressure-drop/", label: text("曲线读数与压降计算", "Reading flow curves and calculating pressure drop") },
        { href: resources + "calculators/fluid-resistance/", label: text("流阻计算器", "Fluid resistance calculator") },
      ],
    }}>
      <div className={figureStyles.figures + " " + figureStyles.figuresPaired + " " + categoryStyles.figureGrid}>
        {curves.map(curve => (
          <figure key={curve.src} className={figureStyles.figure}>
            <a href={curve.src} target="_blank" rel="noreferrer" aria-label={text("放大查看 ", "Enlarge ") + curve.alt}>
              <Image src={curve.src} width={curve.width} height={curve.height} alt={curve.alt} />
            </a>
            <figcaption>{curve.caption}</figcaption>
          </figure>
        ))}
      </div>
    </GuideBlock>
    <GuideBlock number="1.4" locale={locale} columns={[
      text("本体 / 密封圈", "Body / seal"),
      text("本分类对应系列", "Series in this category"),
    ]} section={{
      id: "quick-connect-category-materials",
      title: text("材质与耐化学性", "Materials and chemical compatibility"),
      intro: text(
        "按工作液和清洗液的成分、浓度、温度、压力及接触时间核对选材。两端材质不同的组合，应以两端及软管均适用的条件为准。",
        "Check the composition, concentration, temperature, pressure and contact time for both process and cleaning fluids. Where the two ends use different materials, use conditions suitable for both ends and the tubing.",
      ),
      rows: [...materialSeries.entries()].sort(([left], [right]) => left.localeCompare(right)).map(([pair, matchedSeries]) =>
        [pair, [...matchedSeries].sort().join(text("、", ", ")), ""] as const),
      note: text(
        "表中为本分类现有材质组合。允许工作压力和温度按具体型号及工况核对，温度上限和压力上限需结合工况一起评估。",
        "The table shows material combinations available in this category. Verify pressure and temperature for the exact models and operating conditions. Evaluate the two limits together at the intended operating point.",
      ),
      links: [
        { href: resources + "material-compatibility/", label: text("材料兼容性", "Material compatibility") },
        { href: resources + "technical-articles/fitting-material-selection-guide/", label: text("接头材质选型", "Fitting material selection") },
        {
          href: resources + text(
            "technical-articles/quick-disconnect-coupling-pressure-rating/",
            "technical-articles/what-is-a-quick-disconnect-fitting/#conditions",
          ),
          label: text("快插接头承压与温度", "Quick-disconnect pressure and temperature ratings"),
        },
      ],
    }} />
  </>;
}
