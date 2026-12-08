import type { SiteBreadcrumbItem } from "@/components/common/SiteBreadcrumb";
import { assemblyRingDrawingRoot, assemblyRingSpecifications } from "@/data/products/configurator/tubing-assembly-ring-specifications";
import ringKits from "@/data/products/configurator/tubing-assembly-ring-kits.json";
import { formatTubeDiameters } from "@/data/products/configurator/hard-tube-accessories";
import type { HardTubeSeriesLocale } from "@/data/products/configurator/hard-tube-series-configuration";
import { getFittingDrawingHref } from "@/data/products/detail/fitting-drawing-assets";
import ProductSelectionStructuredData from "@/components/products/selection/ProductSelectionStructuredData";
import TubingAssemblyDetailContent, { getAssemblyGuideImage } from "@/components/products/tubing-assemblies/TubingAssemblyDetailContent";
import { getAssemblyDetailMedia } from "@/data/products/tubing-assemblies/detail-media";
import CompressionRingKitSelectionContent from "./CompressionRingKitSelectionContent";
import HardTubeFittingRelatedArticles from "./HardTubeFittingRelatedArticles";
import ProductDetailClient from "./ProductDetailClient";

import { getHardTubeRingSeriesHref, getHardTubeRingSeriesSelection, hsf6BodyImage, type HardTubeRingSeries } from "@/data/products/configurator/hard-tube-ring-series";

export { isHardTubeRingSeries } from "@/data/products/configurator/hard-tube-ring-series";

const catalogImages = "/images/products/tubing-assemblies";

const copy = {
  zh: {
    series: "产品系列",
    thread: "螺纹规格",
    material: "材料",
    tube: "适配管外径",
    fitting: "配套接头",
    kit: "配套卡环套件",
    fittingDrawing: "接头尺寸图",
    kitDrawing: "套件尺寸图",
    kitMaterials: "不锈钢压套和 PEEK 密封垫圈",
    body: "HSF6 黑色 PPS 接头本体",
    dimensions: "HSF6 PPS 接头尺寸示意",
    components: "卡环压套和密封垫圈结构",
    assemblyPair: "黑色 HSF6 接头和本色 PEEK 微型接头装在管端的实拍",
    fittingsAndRings: "灰底实拍的微型与常规卡环接头、金属压套和 PEEK 密封垫圈",
    sleeveAndWasher: "卡环套件的不锈钢压套与 PEEK 密封垫圈实拍",
  },
  en: {
    series: "Product Series",
    thread: "Thread Options",
    material: "Materials",
    tube: "Tube ODs for Standard Assemblies",
    fitting: "Compatible Fittings",
    kit: "Matching Compression Ring Kit",
    fittingDrawing: "Fitting drawing",
    kitDrawing: "Kit drawing",
    kitMaterials: "Stainless steel sleeve and PEEK sealing washer",
    body: "Black PPS HSF6 fitting body",
    dimensions: "Dimension diagram for HSF6 PPS fittings",
    components: "Compression sleeve and sealing washer diagram",
    assemblyPair: "Black HSF6 fitting and natural PEEK miniature fitting installed on tube ends",
    fittingsAndRings: "Miniature and standard compression ring fittings, metal sleeves and PEEK sealing washers on a gray background",
    sleeveAndWasher: "Stainless steel compression sleeve and PEEK sealing washer",
  },
  es: {
    series: "Serie de producto",
    thread: "Opciones de rosca",
    material: "Materiales",
    tube: "Diámetros exteriores de tubo para conjuntos estándar",
    fitting: "Racores compatibles",
    kit: "Kit de anillo de compresión compatible",
    fittingDrawing: "Plano del racor",
    kitDrawing: "Plano del kit",
    kitMaterials: "Casquillo de acero inoxidable y arandela de sellado de PEEK",
    body: "Cuerpo negro de PPS del racor HSF6",
    dimensions: "Plano dimensional del racor HSF6 de PPS",
    components: "Esquema del casquillo de compresión y la arandela de sellado",
    assemblyPair: "Racor HSF6 negro y racor miniatura de PEEK natural montados en los extremos de los tubos",
    fittingsAndRings: "Racores miniatura y estándar de anillo de compresión, casquillos metálicos y arandelas de PEEK sobre fondo gris",
    sleeveAndWasher: "Casquillo de compresión de acero inoxidable y arandela de sellado de PEEK",
  },
  fr: {
    series: "Série de produit",
    thread: "Filetages disponibles",
    material: "Matériaux",
    tube: "Diamètres extérieurs de tube pour les assemblages standard",
    fitting: "Raccords compatibles",
    kit: "Kit de bague de compression compatible",
    fittingDrawing: "Plan du raccord",
    kitDrawing: "Plan du kit",
    kitMaterials: "Douille en acier inoxydable et rondelle d’étanchéité en PEEK",
    body: "Corps noir en PPS du raccord HSF6",
    dimensions: "Plan coté du raccord HSF6 en PPS",
    components: "Schéma de la douille de compression et de la rondelle d’étanchéité",
    assemblyPair: "Raccord HSF6 noir et raccord miniature en PEEK naturel montés aux extrémités des tubes",
    fittingsAndRings: "Raccords miniatures et standard à bague de compression, douilles métalliques et rondelles d’étanchéité en PEEK sur fond gris",
    sleeveAndWasher: "Douille de compression en acier inoxydable et rondelle d’étanchéité en PEEK",
  },
  ko: {
    series: "제품 시리즈",
    thread: "나사 규격",
    material: "재질",
    tube: "표준 어셈블리의 튜브 외경",
    fitting: "호환 피팅",
    kit: "호환 압축 링 키트",
    fittingDrawing: "피팅 도면",
    kitDrawing: "키트 도면",
    kitMaterials: "스테인리스강 슬리브 및 PEEK 밀봉 와셔",
    body: "HSF6 검정 PPS 피팅 본체",
    dimensions: "HSF6 PPS 피팅 치수 도면",
    components: "압축 슬리브 및 밀봉 와셔 구성도",
    assemblyPair: "튜브 끝에 설치된 검정 HSF6 피팅과 PEEK 원색 소형 피팅",
    fittingsAndRings: "회색 배경의 소형 및 표준 압축 링 피팅, 금속 슬리브와 PEEK 밀봉 와셔",
    sleeveAndWasher: "스테인리스강 압축 슬리브와 PEEK 밀봉 와셔",
  },
  ru: {
    series: "Серия изделия",
    thread: "Варианты резьбы",
    material: "Материалы",
    tube: "Наружные диаметры трубок для стандартных сборок",
    fitting: "Подходящие фитинги",
    kit: "Подходящий комплект обжимного кольца",
    fittingDrawing: "Чертёж фитинга",
    kitDrawing: "Чертёж комплекта",
    kitMaterials: "Втулка из нержавеющей стали и уплотнительная шайба из PEEK",
    body: "Чёрный корпус фитинга HSF6 из PPS",
    dimensions: "Габаритный чертёж фитинга HSF6 из PPS",
    components: "Схема обжимной втулки и уплотнительной шайбы",
    assemblyPair: "Чёрный фитинг HSF6 и миниатюрный фитинг из PEEK естественного цвета на концах трубок",
    fittingsAndRings: "Миниатюрные и стандартные фитинги с обжимным кольцом, металлические втулки и уплотнительные шайбы из PEEK на сером фоне",
    sleeveAndWasher: "Обжимная втулка из нержавеющей стали и уплотнительная шайба из PEEK",
  },
  de: {
    series: "Baureihe",
    thread: "Verfügbare Gewinde",
    material: "Werkstoffe",
    tube: "Rohraußendurchmesser für Standardsätze",
    fitting: "Passende Verschraubungen",
    kit: "Passender Klemmringsatz",
    fittingDrawing: "Zeichnung der Verschraubung",
    kitDrawing: "Zeichnung des Satzes",
    kitMaterials: "Edelstahl-Klemmhülse und PEEK-Dichtscheibe",
    body: "Schwarzer Grundkörper der HSF6-Verschraubung aus PPS",
    dimensions: "Maßzeichnung der HSF6-Verschraubung aus PPS",
    components: "Aufbau von Klemmhülse und Dichtscheibe",
    assemblyPair: "Schwarze HSF6-Verschraubung und Miniaturverschraubung aus naturfarbenem PEEK an den Rohrenden",
    fittingsAndRings: "Miniatur- und Standard-Klemmringverschraubungen, Metallhülsen und PEEK-Dichtscheiben vor grauem Hintergrund",
    sleeveAndWasher: "Klemmhülse aus Edelstahl und Dichtscheibe aus PEEK",
  },
  it: {
    series: "Serie del prodotto",
    thread: "Filettature disponibili",
    material: "Materiali",
    tube: "Diametri esterni del tubo per assiemi standard",
    fitting: "Raccordi compatibili",
    kit: "Kit dell’anello di compressione compatibile",
    fittingDrawing: "Disegno del raccordo",
    kitDrawing: "Disegno del kit",
    kitMaterials: "Boccola in acciaio inox e rondella di tenuta in PEEK",
    body: "Corpo nero in PPS del raccordo HSF6",
    dimensions: "Disegno quotato del raccordo HSF6 in PPS",
    components: "Schema della boccola di compressione e della rondella di tenuta",
    assemblyPair: "Raccordo HSF6 nero e raccordo miniaturizzato in PEEK naturale montati alle estremità dei tubi",
    fittingsAndRings: "Raccordi miniaturizzati e standard ad anello di compressione, boccole metalliche e rondelle di tenuta in PEEK su sfondo grigio",
    sleeveAndWasher: "Boccola di compressione in acciaio inox e rondella di tenuta in PEEK",
  },
  hi: {
    series: "उत्पाद की सीरीज़",
    thread: "उपलब्ध थ्रेड",
    material: "सामग्री",
    tube: "स्टैंडर्ड असेंबली के लिए ट्यूब के बाहरी व्यास",
    fitting: "संगत फिटिंग",
    kit: "संगत कम्प्रेशन रिंग किट",
    fittingDrawing: "फिटिंग की ड्रॉइंग",
    kitDrawing: "किट की ड्रॉइंग",
    kitMaterials: "स्टेनलेस स्टील की स्लीव और PEEK का सीलिंग वॉशर",
    body: "HSF6 फिटिंग की काली PPS बॉडी",
    dimensions: "PPS वाली HSF6 फिटिंग की माप सहित ड्रॉइंग",
    components: "कम्प्रेशन स्लीव और सीलिंग वॉशर का चित्र",
    assemblyPair: "ट्यूब के सिरों पर लगी काली HSF6 फिटिंग और प्राकृतिक रंग के PEEK की मिनिएचर फिटिंग",
    fittingsAndRings: "स्लेटी पृष्ठभूमि पर मिनिएचर और स्टैंडर्ड कम्प्रेशन रिंग फिटिंग, धातु की स्लीव और PEEK के सीलिंग वॉशर",
    sleeveAndWasher: "स्टेनलेस स्टील की कम्प्रेशन स्लीव और PEEK का सीलिंग वॉशर",
  },
} as const;

export default function HardTubeRingSeriesDetail({ series, locale, title, heading, image, paragraphs, breadcrumbs }: {
  series: HardTubeRingSeries;
  locale: HardTubeSeriesLocale;
  title: string;
  heading?: string;
  image: { src: string; alt: string };
  paragraphs: readonly string[];
  breadcrumbs: SiteBreadcrumbItem[];
}) {
  const text = copy[locale];
  const isFitting = series === "hsf6";
  const model = series.toUpperCase();
  const seriesBreadcrumbs = isFitting ? [...breadcrumbs.slice(0, -1), { label: model }] : breadcrumbs;
  const configurations = ringKits.filter(kit => kit.model.startsWith("CL-1S-"));
  const tubeSizes = formatTubeDiameters(configurations.flatMap(kit => kit.tubeOuterDiameters));
  const contentLocale = locale === "zh" ? "zh-CN" : locale;
  const guideImageName = isFitting ? "ringPpsDimensions" : "ringComponents";
  const guideImage = getAssemblyDetailMedia(contentLocale, guideImageName, getAssemblyGuideImage(guideImageName));
  const fittingsAndRingsPhoto = {
    src: `${catalogImages}/retaining-ring-kits/gallery/retaining-ring-fittings-and-components.webp`,
    alt: text.fittingsAndRings,
  };
  const gallery = isFitting ? [
    { src: hsf6BodyImage, alt: text.body },
    { src: locale === "en" ? `${catalogImages}/selection/hsf6-pps-fitting-dimensions.webp` : guideImage.src, alt: text.dimensions },
    { src: `${catalogImages}/retaining-ring-kits/gallery/retaining-ring-tubing-assembly-pair-detail.webp`, alt: text.assemblyPair },
    fittingsAndRingsPhoto,
    { src: "/images/products/fittings/hard-tube-fittings/photos/flat-bottom-fitting-6-40-unf-retaining-ring-seal-components.webp", alt: text.sleeveAndWasher },
  ] : [
    { src: locale === "zh" ? `${catalogImages}/selection/cl-1-ring-kit-components.webp` : guideImage.src, alt: text.components },
    fittingsAndRingsPhoto,
    {
      src: catalogImages + "/retaining-ring-kits/gallery/retaining-ring-support-components-detail.webp",
      alt: locale === "zh" ? "白底实拍的微型卡环接头与不同尺寸的卡环压套和密封垫圈" : locale === "hi" ? "मिनिएचर कम्प्रेशन रिंग फिटिंग और अलग-अलग आकार की स्लीव व सीलिंग वॉशर" : locale === "it" ? "Raccordo miniaturizzato ad anello di compressione con boccole e rondelle di tenuta di diverse misure" : locale === "de" ? "Miniatur-Klemmringverschraubung mit Hülsen und Dichtscheiben in unterschiedlichen Größen" : locale === "ru" ? "Миниатюрный фитинг с обжимным кольцом, втулки и уплотнительные шайбы разных размеров" : locale === "ko" ? "소형 압축 링 피팅과 여러 규격의 슬리브 및 밀봉 와셔" : locale === "fr" ? "Raccord miniature à bague de compression avec douilles et rondelles d’étanchéité de différentes tailles" : locale === "es" ? "Racor miniatura con casquillos y arandelas de sellado de distintos tamaños" : "Miniature compression ring fitting with sleeves and sealing washers of different sizes",
    },
    {
      src: "/images/products/fittings/hard-tube-fittings/photos/compact-flat-bottom-fitting-peek-6-40-unf-disassembled-components.webp",
      alt: locale === "zh" ? "HFL6-U40 微型接头与 CL-1X-16 卡环套件分解实拍" : locale === "hi" ? "अलग-अलग पुर्जों में दिखाई गई HFL6-U40 मिनिएचर फिटिंग और CL-1X-16 कम्प्रेशन रिंग किट" : locale === "it" ? "Raccordo miniaturizzato HFL6-U40 e kit dell’anello di compressione CL-1X-16 smontati" : locale === "de" ? "Miniaturverschraubung HFL6-U40 und Klemmringsatz CL-1X-16 in Einzelteilen" : locale === "ru" ? "Миниатюрный фитинг HFL6-U40 и комплект обжимного кольца CL-1X-16 в разобранном виде" : locale === "ko" ? "HFL6-U40 소형 피팅과 CL-1X-16 압축 링 키트의 분해 사진" : locale === "fr" ? "Raccord miniature HFL6-U40 et kit de bague de compression CL-1X-16 démontés" : locale === "es" ? "Racor miniatura HFL6-U40 y kit de anillo de compresión CL-1X-16 desmontados" : "Disassembled HFL6-U40 miniature fitting and CL-1X-16 compression ring kit",
    },
  ];
  const referenceDrawings = isFitting
    ? assemblyRingSpecifications.map(part => ({ role: part.model, model: part.model, label: text.fittingDrawing, url: assemblyRingDrawingRoot + part.drawingFile }))
    : ringKits.map(kit => ({ role: kit.model, model: kit.model, label: text.kitDrawing, url: getFittingDrawingHref("hard-tube-fittings", kit.model) }));
  const specs = [
    { label: text.series, value: model },
    { label: text.tube, value: tubeSizes },
    { label: text.material, value: isFitting ? "PPS / PEEK" : text.kitMaterials },
    ...(isFitting ? [{ label: text.thread, value: "M6×1 / 1/4-28 UNF" }, { label: text.kit, value: "CL-1S" }]
      : [{ label: text.fitting, value: locale === "zh"
        ? "CL-1S 配 HSF6，CL-1X-16 配 HFL6-U40"
        : "HSF6 (CL-1S) / HFL6-U40 (CL-1X-16)" }]),
  ];
  const detailHref = getHardTubeRingSeriesHref(series);
  const prefix = locale === "zh" ? "" : `/${locale}`;
  return <>
    <ProductSelectionStructuredData locale={locale} name={title} breadcrumbs={seriesBreadcrumbs} />
    <ProductDetailClient
      data={{
        category: "fittings", productTypeId: "hard-tube-fittings", slug: series, model, name: title, seriesName: model,
        detailHref: prefix + detailHref, specSeriesKey: model, specs, mainImage: image.src, mainImageAlt: image.alt,
        additionalImages: gallery.map(item => item.src), additionalImageAlts: gallery.map(item => item.alt),
        advantages: [], commonApplications: [], showConfigurator: false, showDatasheetRequest: true,
        showDrawingRequest: false, show3DRequest: false,
      }}
      fittingSelection={{
        title, heading, description: paragraphs[0], introductionParagraphs: paragraphs, breadcrumbs: seriesBreadcrumbs, referenceDrawings,
        localizedIntroduction: locale === "zh" || locale === "en" ? undefined : { locale, paragraphs },
        hardTubeSeries: {
          series: model,
          config: getHardTubeRingSeriesSelection(series),
          specifications: specs,
        },
      }}
      customerCategoryMode="hard-tube-zh"
      customerCategoryUi={locale === "fr" ? {
        navigation: "Rubriques d’information sur le produit", product: "Plans et documentation", selection: "Sélection et utilisation",
        delivery: "Livraison et assistance", drawing: "Plan du produit", drawingUnavailable: "Ce plan est disponible sur demande.",
      } : locale === "ko" ? {
        navigation: "제품 정보 메뉴", product: "도면 및 자료", selection: "선정 및 사용",
        delivery: "배송 및 사후 지원", drawing: "제품 도면", drawingUnavailable: "요청하시면 도면을 제공해 드립니다.",
      } : locale === "ru" ? {
        navigation: "Разделы информации об изделии", product: "Чертежи и документация", selection: "Подбор и применение",
        delivery: "Поставка и поддержка", drawing: "Чертёж изделия", drawingUnavailable: "Чертёж предоставляется по запросу.",
      } : locale === "de" ? {
        navigation: "Produktinformationen", product: "Zeichnungen und Unterlagen", selection: "Auswahl und Einsatz",
        delivery: "Lieferung und Service", drawing: "Produktzeichnung", drawingUnavailable: "Diese Zeichnung ist auf Anfrage verfügbar.",
      } : locale === "it" ? {
        navigation: "Informazioni sul prodotto", product: "Disegni e documentazione", selection: "Scelta e utilizzo",
        delivery: "Consegna e assistenza", drawing: "Disegno del prodotto", drawingUnavailable: "Questo disegno è disponibile su richiesta.",
      } : locale === "hi" ? {
        navigation: "उत्पाद की जानकारी", product: "ड्रॉइंग और दस्तावेज़", selection: "चयन और उपयोग",
        delivery: "डिलीवरी और सहायता", drawing: "उत्पाद की ड्रॉइंग", drawingUnavailable: "यह ड्रॉइंग अनुरोध पर उपलब्ध है।",
      } : locale === "es" ? {
        navigation: "Secciones de información del producto", product: "Planos y documentación", selection: "Selección y uso",
        delivery: "Entrega y asistencia", drawing: "Plano del producto", drawingUnavailable: "El plano está disponible previa solicitud.",
      } : locale === "en" ? {
        navigation: "Product information sections", product: "Drawings and documentation", selection: "Selection and use",
        delivery: "Delivery and support", drawing: "Product drawing", drawingUnavailable: "This drawing is available on request.",
      } : undefined}
      customerCategoryContent={{ selection: isFitting
        ? <TubingAssemblyDetailContent family="retaining-ring-kits" section="selection" locale={contentLocale} />
        : <CompressionRingKitSelectionContent locale={locale} /> }}
      afterContent={<HardTubeFittingRelatedArticles model={model} locale={contentLocale === "de" || contentLocale === "it" || contentLocale === "hi" ? "en" : contentLocale} germanDraft={locale === "de"} contentLocale={locale === "it" || locale === "hi" ? locale : undefined} />}
    />
  </>;
}
