import type { SiteBreadcrumbItem } from "@/components/common/SiteBreadcrumb";
import { assemblyRingDrawingRoot, assemblyRingSpecifications } from "@/data/products/configurator/tubing-assembly-ring-specifications";
import ringKits from "@/data/products/configurator/tubing-assembly-ring-kits.json";
import { formatTubeDiameters } from "@/data/products/configurator/hard-tube-accessories";
import { getFittingDrawingHref } from "@/data/products/detail/fitting-drawing-assets";
import ProductSelectionStructuredData from "@/components/products/selection/ProductSelectionStructuredData";
import TubingAssemblyDetailContent from "@/components/products/tubing-assemblies/TubingAssemblyDetailContent";
import CompressionRingKitSelectionContent from "./CompressionRingKitSelectionContent";
import HardTubeFittingRelatedArticles from "./HardTubeFittingRelatedArticles";
import ProductDetailClient from "./ProductDetailClient";

import { getHardTubeRingSeriesHref, getHardTubeRingSeriesSelection, hsf6BodyImage, type HardTubeRingSeries } from "@/data/products/configurator/hard-tube-ring-series";

export { isHardTubeRingSeries } from "@/data/products/configurator/hard-tube-ring-series";
type Locale = "zh" | "en";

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
} as const;

export default function HardTubeRingSeriesDetail({ series, locale, title, heading, image, paragraphs, breadcrumbs }: {
  series: HardTubeRingSeries;
  locale: Locale;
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
  const fittingsAndRingsPhoto = {
    src: `${catalogImages}/retaining-ring-kits/gallery/retaining-ring-fittings-and-components.webp`,
    alt: text.fittingsAndRings,
  };
  const gallery = isFitting ? [
    { src: hsf6BodyImage, alt: text.body },
    { src: `${catalogImages}/selection/hsf6-pps-fitting-dimensions.webp`, alt: text.dimensions },
    { src: `${catalogImages}/retaining-ring-kits/gallery/retaining-ring-tubing-assembly-pair-detail.webp`, alt: text.assemblyPair },
    fittingsAndRingsPhoto,
    { src: "/images/products/fittings/hard-tube-fittings/photos/flat-bottom-fitting-6-40-unf-retaining-ring-seal-components.webp", alt: text.sleeveAndWasher },
  ] : [
    { src: locale === "zh" ? `${catalogImages}/selection/cl-1-ring-kit-components.webp` : `${catalogImages}/detail-locales/en/cl-1-kit-dimensions.webp`, alt: text.components },
    fittingsAndRingsPhoto,
    {
      src: catalogImages + "/retaining-ring-kits/gallery/retaining-ring-support-components-detail.webp",
      alt: locale === "zh" ? "白底实拍的微型卡环接头与不同尺寸的卡环压套和密封垫圈" : "Miniature compression ring fitting with sleeves and sealing washers of different sizes",
    },
    {
      src: "/images/products/fittings/hard-tube-fittings/photos/compact-flat-bottom-fitting-peek-6-40-unf-disassembled-components.webp",
      alt: locale === "zh" ? "HFL6-U40 微型接头与 CL-1X-16 卡环套件分解实拍" : "Disassembled HFL6-U40 miniature fitting and CL-1X-16 compression ring kit",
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
  const prefix = locale === "en" ? "/en" : "";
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
        hardTubeSeries: {
          series: model,
          config: getHardTubeRingSeriesSelection(series),
          specifications: specs,
        },
      }}
      customerCategoryMode="hard-tube-zh"
      customerCategoryUi={locale === "en" ? {
        navigation: "Product information sections", product: "Drawings and documentation", selection: "Selection and use",
        delivery: "Delivery and support", drawing: "Product drawing", drawingUnavailable: "This drawing is available on request.",
      } : undefined}
      customerCategoryContent={{ selection: isFitting
        ? <TubingAssemblyDetailContent family="retaining-ring-kits" section="selection" locale={locale === "en" ? "en" : "zh-CN"} />
        : <CompressionRingKitSelectionContent locale={locale} /> }}
      afterContent={<HardTubeFittingRelatedArticles model={model} locale={locale === "en" ? "en" : "zh-CN"} />}
    />
  </>;
}
