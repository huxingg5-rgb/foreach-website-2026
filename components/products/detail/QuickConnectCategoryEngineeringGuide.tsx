import type { QuickConnectCategoryLocale } from "@/data/products/configurator/quick-connect-category-pairing";
import Image from "next/image";
import type { DiaphragmPumpEngineeringArticleCopy } from "@/data/resources/technical-articles/diaphragm-pump-engineering-article.types";
import { copy as spanishFlowGuide } from "@/data/resources/technical-articles/instrument-fluidics/flow-locales/es";
import { copy as frenchFlowGuide } from "@/data/resources/technical-articles/instrument-fluidics/flow-locales/fr";
import { copy as koreanFlowGuide } from "@/data/resources/technical-articles/instrument-fluidics/flow-locales/ko";
import { copy as russianFlowGuide } from "@/data/resources/technical-articles/instrument-fluidics/flow-locales/ru";
import germanFlowText from "@/data/resources/technical-articles/batch-locales/de/quick-disconnect-coupling-flow-pressure-drop.json";
import italianFlowGuide from "@/data/resources/technical-articles/engineering-locales/it/quick-disconnect-coupling-flow-pressure-drop.json";
import hindiFlowGuide from "@/data/resources/technical-articles/selection-locales/hi/quick-disconnect-coupling-flow-pressure-drop.json";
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
  locale: QuickConnectCategoryLocale;
}) {
  const chinese = locale === "zh-CN";
  const text = (zh: string, en: string, es: string, fr: string, ko: string, ru: string, de: string, it: string, hi: string) => chinese ? zh : locale === "es" ? es : locale === "fr" ? fr : locale === "ko" ? ko : locale === "ru" ? ru : locale === "de" ? de : locale === "it" ? it : locale === "hi" ? hi : en;
  const resources = chinese ? "/resources/" : "/" + locale + "/resources/";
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

  const flowGuide: DiaphragmPumpEngineeringArticleCopy = chinese ? chineseFlowGuide : locale === "es" ? spanishFlowGuide : locale === "fr" ? frenchFlowGuide : locale === "ko" ? koreanFlowGuide : locale === "ru" ? russianFlowGuide : locale === "it" ? italianFlowGuide as DiaphragmPumpEngineeringArticleCopy : locale === "hi" ? hindiFlowGuide.copy as DiaphragmPumpEngineeringArticleCopy : englishFlowGuide;
  const german = locale === "de";
  const curveLocale = german ? "en" : locale;
  const curveSuffix = chinese ? "-catalog-flow-curves.webp" : `-flow-pressure-drop.${curveLocale}.svg`;
  const germanFigureCopy: Readonly<Record<string, string>> = germanFlowText;
  const curves = flowGuide.sections.flatMap(section => section.blocks)
    .filter(block => block.type === "figure")
    .filter(figure => series.some(name => figure.src.endsWith("/" + name + curveSuffix)))
    .map(figure => german ? {
      ...figure,
      src: figure.src.replace(/\.en\.svg$/, ".de.svg"),
      alt: germanFigureCopy[figure.alt] ?? figure.alt,
      caption: figure.caption && (germanFigureCopy[figure.caption] ?? figure.caption),
    } : figure);
  const includesQ60LargeBarb = rows.some(row => row.series === "Q60" && row.tubeOrThread === "19.0 mm");

  return <>
    <GuideBlock number="1.3" locale={locale} section={{
      id: "quick-connect-category-flow",
      title: text("流量与压降", "Flow and pressure drop", "Caudal y pérdida de carga", "Débit et perte de charge", "유량 및 압력 손실", "Расход и перепад давления", "Durchfluss und Druckverlust", "Portata e perdita di carico", "प्रवाह दर और दबाव में गिरावट"),
      intro: text(
        "先明确气体或液体及目标流量，再按配对系列与接管规格查找对应曲线，读取该流量下快插接头的压降。",
        "Identify the fluid and target flow rate, then use the curve for the coupling series and tubing size to estimate the pressure drop across the coupling.", "Identifique el fluido y el caudal previsto. Utilice la curva de la serie de acoplamientos y el tamaño del tubo para estimar la pérdida de carga a través del acoplamiento.", "Identifiez le fluide et le débit visé, puis utilisez la courbe correspondant à la série du raccord et à la dimension du tube pour estimer la perte de charge dans le raccord.", "사용 유체와 목표 유량을 정한 뒤, 커플링 시리즈와 튜브 규격에 해당하는 곡선에서 커플링 전후의 압력 손실을 추정합니다.", "Определите рабочую среду и требуемый расход. По графику для выбранной серии соединения и размера трубки оцените перепад давления на соединении.", "Bestimmen Sie das Medium und den benötigten Volumenstrom. Schätzen Sie den Druckverlust an der Kupplung anhand der Kennlinie für die gewählte Baureihe und Schlauchgröße ab.", "Identificare il fluido e la portata richiesta. Stimare la perdita di carico attraverso l’innesto usando la curva della serie e della dimensione del tubo selezionate.", "प्रवाह माध्यम और आवश्यक प्रवाह दर तय करें। कपलिंग की सीरीज़ और ट्यूब के आकार के लिए दिए गए वक्र से कपलिंग के आर-पार दबाव में गिरावट का अनुमान लगाएँ।",
      ),
      note: text(
        "曲线供初选参考。公母端组合、阀门配置、弯头和两侧管路都会影响压降。没有对应曲线时，应在实际介质、温度和目标流量下测试整组连接。" +
          (includesQ60LargeBarb ? "图中 Q60 曲线覆盖 9.5 mm 和 12.7 mm 接管，19.0 mm 规格需实测。" : ""),
        "Use the curves for preliminary selection. The mating pair, shutoff valves, elbows and tubing on both sides affect pressure drop. If no matching curve is available, test the complete connection with the actual fluid at the intended temperature and flow rate." +
          (includesQ60LargeBarb ? " The Q60 curves cover 9.5 mm and 12.7 mm tubing. Test the 19.0 mm version directly." : ""),
        "Utilice las curvas para la selección inicial. La pareja de acoplamiento, las válvulas de cierre, los codos y los tubos de ambos lados afectan a la pérdida de carga. Si no hay una curva aplicable, pruebe la conexión completa con el fluido real a la temperatura y el caudal previstos." +
          (includesQ60LargeBarb ? " Las curvas de Q60 cubren los tubos de 9,5 y 12,7 mm. Pruebe directamente la versión de 19,0 mm." : ""), "Utilisez les courbes pour la présélection. La paire, les clapets, les coudes et les tubes de chaque côté influent sur la perte de charge. En l’absence de courbe adaptée, testez le raccordement complet avec le fluide réel, à la température et au débit visés." + (includesQ60LargeBarb ? " Les courbes Q60 couvrent les tubes de 9,5 et 12,7 mm. Testez directement la version de 19,0 mm." : ""), "초기 선정에 곡선을 참고하세요. 플러그와 소켓의 조합, 차단 밸브, 엘보 및 양쪽 튜브가 압력 손실에 영향을 줍니다. 해당 곡선이 없으면 실제 유체를 사용해 목표 온도와 유량에서 전체 연결부를 시험하세요." + (includesQ60LargeBarb ? " Q60 곡선은 9.5 mm 및 12.7 mm 튜브에 해당합니다. 19.0 mm 규격은 직접 시험하세요." : ""), "Используйте графики для предварительного подбора. На перепад давления влияют сочетание ниппеля и муфты, запорные клапаны, угловые исполнения и трубки с обеих сторон. Если подходящего графика нет, испытайте соединение в сборе с фактической средой при требуемых температуре и расходе." + (includesQ60LargeBarb ? " Графики Q60 относятся к трубкам с внутренним диаметром 9,5 и 12,7 мм. Исполнение на 19,0 мм испытайте отдельно." : ""), "Nutzen Sie die Kennlinien für die Vorauswahl. Die Kupplungspaarung, Absperrventile, Winkelanschlüsse und die Schläuche auf beiden Seiten beeinflussen den Druckverlust. Gibt es keine passende Kennlinie, prüfen Sie die gesamte Verbindung mit dem tatsächlichen Medium bei der vorgesehenen Temperatur und dem benötigten Volumenstrom." + (includesQ60LargeBarb ? " Die Q60-Kennlinien gelten für Schlauchinnendurchmesser von 9,5 mm und 12,7 mm. Prüfen Sie die 19,0-mm-Ausführung separat." : ""), "Usare le curve per la selezione preliminare. Le due parti accoppiate, le valvole di intercettazione, i raccordi a gomito e i tubi su entrambi i lati influiscono sulla perdita di carico. Se manca una curva adatta, provare l’innesto assemblato con il fluido effettivo alla temperatura e alla portata previste." + (includesQ60LargeBarb ? " Le curve Q60 si riferiscono a tubi con diametro interno di 9,5 mm e 12,7 mm. Provare direttamente la versione da 19,0 mm." : ""), "वक्रों का उपयोग प्रारंभिक चयन के लिए करें। प्लग और सॉकेट की जोड़ी, शट-ऑफ वाल्व, एल्बो और दोनों ओर की ट्यूब दबाव में गिरावट को प्रभावित करते हैं। उपयुक्त वक्र उपलब्ध न हो तो वास्तविक माध्यम से निर्धारित तापमान और प्रवाह दर पर पूरे जुड़े सेट का परीक्षण करें।" + (includesQ60LargeBarb ? " Q60 के वक्र 9.5 mm और 12.7 mm की ट्यूबों पर लागू होते हैं। 19.0 mm वाले संस्करण का सीधे परीक्षण करें।" : ""),
      ),
      links: [
        { href: resources + "technical-articles/quick-disconnect-coupling-flow-pressure-drop/", label: text("曲线读数与压降计算", "Reading flow curves and calculating pressure drop", "Lectura de curvas de caudal y cálculo de la pérdida de carga", "Lecture des courbes de débit et calcul de la perte de charge", "유량 곡선 읽기 및 압력 손실 계산", "Как читать графики расхода и рассчитывать перепад давления", "Durchflusskennlinien lesen und den Druckverlust berechnen", "Come leggere le curve di portata e calcolare la perdita di carico", "प्रवाह वक्र पढ़ना और दबाव में गिरावट की गणना करना") },
        { href: resources + "calculators/fluid-resistance/", label: text("流阻计算器", "Fluid resistance calculator", "Calculadora de resistencia al flujo", "Calculateur de résistance à l’écoulement", "유동 저항 계산기", "Калькулятор гидравлического сопротивления", "Rechner für Strömungswiderstand", "Calcolatore della resistenza al flusso", "प्रवाह प्रतिरोध कैलकुलेटर") },
      ],
    }}>
      <div className={figureStyles.figures + " " + figureStyles.figuresPaired + " " + categoryStyles.figureGrid}>
        {curves.map(curve => (
          <figure key={curve.src} className={figureStyles.figure}>
            <a href={curve.src} target="_blank" rel="noreferrer" aria-label={text("放大查看 ", "Enlarge ", "Ampliar ", "Agrandir ", "확대 보기 ", "Увеличить ", "Vergrößern ", "Ingrandisci ", "बड़ा करके देखें ") + curve.alt}>
              <Image src={curve.src} width={curve.width} height={curve.height} alt={curve.alt} />
            </a>
            <figcaption>{curve.caption}</figcaption>
          </figure>
        ))}
      </div>
    </GuideBlock>
    <GuideBlock number="1.4" locale={locale} columns={[
      text("本体 / 密封圈", "Body / seal", "Cuerpo / junta", "Corps / joint", "본체 / 씰", "Корпус / уплотнение", "Gehäuse / Dichtung", "Corpo / guarnizione", "बॉडी / सील"),
      text("本分类对应系列", "Series in this category", "Series de esta categoría", "Séries de cette catégorie", "해당 시리즈", "Серии в этой категории", "Baureihen dieser Kategorie", "Serie in questa categoria", "इस श्रेणी की सीरीज़"),
    ]} section={{
      id: "quick-connect-category-materials",
      title: text("材质与耐化学性", "Materials and chemical compatibility", "Materiales y compatibilidad química", "Matériaux et compatibilité chimique", "재질 및 내화학성", "Материалы и химическая совместимость", "Werkstoffe und chemische Beständigkeit", "Materiali e compatibilità chimica", "सामग्री और रासायनिक अनुकूलता"),
      intro: text(
        "按工作液和清洗液的成分、浓度、温度、压力及接触时间核对选材。两端材质不同的组合，应以两端及软管均适用的条件为准。",
        "Check the composition, concentration, temperature, pressure and contact time for both process and cleaning fluids. Where the two ends use different materials, use conditions suitable for both ends and the tubing.", "Compruebe la composición, la concentración, la temperatura, la presión y el tiempo de contacto de los fluidos de proceso y de limpieza. Si los extremos utilizan materiales distintos, utilice condiciones compatibles con ambos extremos y con el tubo.", "Vérifiez la composition, la concentration, la température, la pression et la durée de contact des fluides de procédé et de nettoyage. Si les deux embouts sont de matériaux différents, retenez des conditions adaptées aux deux embouts et au tube.", "공정 유체와 세정액의 조성, 농도, 온도, 압력 및 접촉 시간을 확인하세요. 양쪽 부품의 재질이 서로 다르면 플러그, 소켓 및 튜브에 모두 적합한 조건을 적용하세요.", "Проверьте состав, концентрацию, температуру, давление и время контакта для рабочей и промывочной сред. Если ниппель и муфта изготовлены из разных материалов, выбирайте условия, подходящие для обеих частей и трубки.", "Prüfen Sie für Betriebs- und Reinigungsmedien die Zusammensetzung, Konzentration, Temperatur, den Druck und die Kontaktzeit. Bestehen die Kupplungshälften aus unterschiedlichen Werkstoffen, wählen Sie Bedingungen, die für beide Hälften und die Schläuche geeignet sind.", "Verificare composizione, concentrazione, temperatura, pressione e tempo di contatto sia per i fluidi di processo sia per quelli di pulizia. Se le due parti sono di materiali diversi, usare condizioni compatibili con entrambe e con il tubo.", "प्रक्रिया और सफ़ाई में उपयोग होने वाले माध्यमों का संघटन, सांद्रता, तापमान, दबाव और संपर्क अवधि जाँचें। दोनों सिरों की सामग्री अलग हो तो ऐसी स्थितियाँ चुनें जो दोनों सिरों और ट्यूब के लिए उपयुक्त हों।",
      ),
      rows: [...materialSeries.entries()].sort(([left], [right]) => left.localeCompare(right)).map(([pair, matchedSeries]) =>
        [pair, [...matchedSeries].sort().join(chinese ? "、" : ", "), ""] as const),
      note: text(
        "表中为本分类现有材质组合。允许工作压力和温度按具体型号及工况核对，温度上限和压力上限需结合工况一起评估。",
        "The table shows material combinations available in this category. Verify pressure and temperature for the exact models and operating conditions. Evaluate the two limits together at the intended operating point.", "La tabla indica las combinaciones de materiales disponibles en esta categoría. Compruebe la presión y la temperatura para los modelos y las condiciones de trabajo concretos. Evalúe conjuntamente ambos límites en el punto de funcionamiento previsto.", "Le tableau indique les associations de matériaux proposées dans cette catégorie. Vérifiez la pression et la température des modèles exacts dans les conditions prévues. Évaluez ces deux limites ensemble au point de fonctionnement visé.", "표에는 이 분류에서 선택할 수 있는 재질 조합이 나와 있습니다. 정확한 모델과 운전 조건에 맞춰 압력과 온도를 확인하고, 예정된 운전점에서 두 한계를 함께 평가하세요.", "В таблице приведены сочетания материалов для этой категории. Уточните допустимые давление и температуру для конкретных моделей и условий работы. Оцените оба ограничения одновременно в предполагаемой рабочей точке.", "Die Tabelle zeigt die Werkstoffkombinationen dieser Kategorie. Prüfen Sie Druck und Temperatur für die konkreten Ausführungen und Betriebsbedingungen. Bewerten Sie beide Grenzwerte gemeinsam am vorgesehenen Betriebspunkt.", "La tabella riporta le combinazioni di materiali disponibili in questa categoria. Verificare pressione e temperatura per i modelli esatti e per le condizioni di esercizio. Valutare entrambi i limiti insieme nel punto di funzionamento previsto.", "तालिका में इस श्रेणी में उपलब्ध सामग्री के संयोजन हैं। सटीक मॉडल और संचालन की परिस्थितियों के लिए दबाव और तापमान की पुष्टि करें। जिस संचालन बिंदु पर उपयोग करना है, वहाँ दोनों सीमाओं को साथ में जाँचें।",
      ),
      links: [
        { href: resources + "material-compatibility/", label: text("材料兼容性", "Material compatibility", "Compatibilidad de materiales", "Compatibilité des matériaux", "재질 적합성", "Совместимость материалов", "Werkstoffbeständigkeit", "Compatibilità dei materiali", "सामग्री की अनुकूलता") },
        { href: resources + "technical-articles/fitting-material-selection-guide/", label: text("接头材质选型", "Fitting material selection", "Selección del material del racor", "Choix du matériau des raccords", "피팅 재질 선정", "Подбор материала фитингов", "Werkstoffauswahl für Fittings", "Scelta del materiale dei raccordi", "फिटिंग की सामग्री का चयन") },
        {
          href: resources + text(
            "technical-articles/quick-disconnect-coupling-pressure-rating/",
            "technical-articles/what-is-a-quick-disconnect-fitting/#conditions",
            "technical-articles/what-is-a-quick-disconnect-fitting/#conditions", "technical-articles/what-is-a-quick-disconnect-fitting/#conditions", "technical-articles/what-is-a-quick-disconnect-fitting/#conditions", "technical-articles/what-is-a-quick-disconnect-fitting/#conditions", "technical-articles/what-is-a-quick-disconnect-fitting/#conditions", "technical-articles/what-is-a-quick-disconnect-fitting/#conditions", "technical-articles/what-is-a-quick-disconnect-fitting/#conditions",
          ),
          label: text("快插接头承压与温度", "Quick-disconnect pressure and temperature ratings", "Límites de presión y temperatura de los acoplamientos rápidos", "Limites de pression et de température des raccords rapides", "퀵 커넥트 커플링의 허용 압력과 온도", "Допустимые давление и температура для БРС", "Zulässige Drücke und Temperaturen für Schnellverschlusskupplungen", "Limiti di pressione e temperatura degli innesti rapidi", "क्विक-कनेक्ट कपलिंग की दबाव और तापमान सीमाएँ"),
        },
      ],
    }} />
  </>;
}
