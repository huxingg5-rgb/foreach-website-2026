import { FITTING_PUBLISHED_PRODUCTS } from "./fitting-publication.generated";
import { getFittingSubgroupHref } from "./fitting-selection-paths";
import { hardTubePlugSeriesPhotos } from "../detail/hard-tube-plugs";

const retainingRingModel = "HFL6-U40-16-PK-N";
type PublishedProduct = (typeof FITTING_PUBLISHED_PRODUCTS)[number];

type Series = {
  code: string;
  name: string;
  cardTitle?: string;
  description: string;
  image?: { src: string; alt: string; alignLeft?: boolean };
  imageAltEn?: string;
  compactImage?: boolean;
  hasSeriesOverview?: boolean;
  hideFromCatalogue?: boolean;
};

const seriesByGroup: Readonly<Record<string, readonly Series[]>> = {
  "flat-bottom": [
    { code: "HF", compactImage: true, name: "标滚平底接头", description: "头部 Ø8.2 mm，本体长 20.5 mm。支持 M6×1 和 1/4-28 UNF，适配 1.6–3.2 mm 外径硬管。" },
    { code: "HFL", compactImage: true, name: "标滚平底接头", description: "头部 Ø10 mm，本体长 16.5 mm。支持 M6×1 和 1/4-28 UNF，按 1.6–3.2 mm 范围内的实际管外径选型号。" },
    { code: "HF6", compactImage: true, name: "紧凑平底接头", description: "头部 Ø6.4 mm，本体长 17.6 mm。支持 M6×1 和 1/4-28 UNF，适配 1.6–3.2 mm 外径硬管。" },
    { code: "HFL6", compactImage: true, name: "紧凑平底接头", description: "M6×1 和 1/4-28 UNF 本体为 Ø6 × 20 mm，适配 1.6–3.2 mm 外径硬管。6-40 UNF 本体为 Ø4.2 × 9 mm，适配 1.6 mm 外径硬管。" },
  ],
  ferrule: [
    { code: "HN", name: "标滚卡箍接头", description: "头部直径 Ø8.2 mm，本体总长 18.1 mm，配套 CL-0X 卡箍。" },
    { code: "HNF", name: "标滚卡箍接头", description: "头部直径 Ø10 mm，本体总长 16.5 mm，配套 CL-0 卡箍。" },
    { code: "HN6", name: "紧凑卡箍接头", description: "头部直径 Ø6.4 mm，本体总长 15.5 mm，配套 CL-0X 卡箍。" },
    { code: "HNF6", name: "紧凑卡箍接头", description: "头部直径 Ø6 mm，本体总长 20 mm，配套 CL-0 卡箍。" },
    {
      code: "HNE", hasSeriesOverview: true, hideFromCatalogue: true, name: "长款标滚卡箍接头", description: "适配 3.2 mm 外径硬管，配套 CL-0E-32 卡箍。选型时核对操作空间。",
      image: {
        src: "/images/products/fittings/hard-tube-fittings/selection/hne-ferrule-fitting-3d-card.webp",
        alt: "HNE 长款标滚卡箍接头与 CL-0E-32 卡箍的侧视和斜视渲染",
      },
    },
    {
      code: "HNE6", hasSeriesOverview: true, hideFromCatalogue: true, name: "紧凑六方卡箍接头", description: "适配 3.2 mm 外径硬管，配套 CL-0E-32 卡箍。选型时核对六方操作空间。",
      image: {
        src: "/images/products/fittings/hard-tube-fittings/selection/hne6-ferrule-fitting-3d-card.webp",
        alt: "HNE6 紧凑六方卡箍接头与 CL-0E-32 卡箍的侧视和斜视渲染",
      },
    },
  ],
  "retaining-ring": [
    {
      code: "HSF6", compactImage: true, hasSeriesOverview: true, name: "紧凑型卡环接头", description: "用于仪器硬管连接，可选 M6×1 或 1/4-28 UNF 螺纹。选好接头后，按硬管外径搭配 CL-1S 卡环套件。",
      image: {
        src: "/images/products/fittings/hard-tube-fittings/selection/hsf6-tubing-assembly-card.webp",
        alignLeft: true,
        alt: "HSF6 黑色接头与卡环套件的硬管装配图",
      },
      imageAltEn: "Black HSF6 fitting with a compression ring kit on rigid tubing",
    },
    {
      code: "HFL6-U40", compactImage: true, name: "微型卡环接头", description: "采用 6-40 UNF 螺纹，适配外径 1.6 mm 的硬管，配用 CL-1X-16 卡环套件。",
      image: {
        src: "/images/products/fittings/hard-tube-fittings/selection/hfl6-u40-tubing-assembly-card.webp",
        alignLeft: true,
        alt: "HFL6-U40 接头与 CL-1X-16 卡环套件安装在硬管上的实拍",
      },
      imageAltEn: "HFL6-U40 fitting with a CL-1X-16 compression ring kit on rigid tubing",
    },
    {
      code: "CL-1", hasSeriesOverview: true, name: "卡环套件", description: "每套含不锈钢压套和 PEEK 密封垫圈。根据接头系列和硬管外径，选择 CL-1S 或 CL-1X-16。",
      image: {
        src: "/images/products/fittings/hard-tube-fittings/selection/cl-1-retaining-ring-kit-photo-card.webp",
        alt: "CL-1 卡环套件的金属卡环压套和密封垫圈实拍",
      },
      imageAltEn: "CL-1 compression ring kit with a stainless steel sleeve and a PEEK sealing washer",
    },
  ],
  "high-pressure": [
    { code: "PNC", compactImage: true, name: "标准型高压接头", cardTitle: "PNC 液相色谱用 PEEK 一体式高压接头（10-32 UNF）", description: "PEEK 一体式接头，连接 1.6 mm 外径硬管，使用 10-32 UNF 螺纹。" },
    { code: "PNC6", compactImage: true, name: "紧凑型高压接头", cardTitle: "PNC6 液相色谱用 PEEK 窄头高压接头（10-32 UNF）", description: "头部比 PNC 更细，本体更长。按端口间距、轴向余量及六方操作空间选型。" },
    { code: "PNF", name: "卡箍型高压接头套件", cardTitle: "PNF 液相色谱用不锈钢高压卡箍接头套件（10-32 UNF）", description: "由不锈钢接头与配套卡箍组成，连接 1.6 mm 外径硬管。" },
    { code: "PU", compactImage: true, name: "高压内螺纹二通", cardTitle: "PU 分析仪器液路用高压内螺纹二通（通径 0.8 mm）", description: "用于高压管路直通或螺纹转换，逐端核对螺纹并确认通径。" },
    { code: "PUT", compactImage: true, name: "高压内螺纹 T 型三通", cardTitle: "PUT 分析仪器液路用高压三通（三端 10-32 UNF，通径 0.5 mm）", description: "用于高压管路分流或汇流，按三端螺纹和通径选型。" },
  ],
  plugs: [
    {
      code: "HBL", name: "标滚螺纹堵头", cardTitle: "HBL PVDF 标滚螺纹堵头（M6×1 / 1/4-28 UNF）",
      description: "PVDF 标滚螺纹堵头，滚花头直径 9.4 mm，用于封堵仪器液路中的闲置端口。M6×1 规格总长 16.8 mm，1/4-28 UNF 规格总长 16.5 mm。选型时核对接收端口的螺纹与密封面。",
      image: { src: hardTubePlugSeriesPhotos.HBL.src, alt: "HBL 本色 PVDF 滚花螺纹堵头实拍" },
      imageAltEn: "Photograph of the HBL natural PVDF knurled threaded plug",
    },
    {
      code: "HBL6", name: "紧凑螺纹堵头", cardTitle: "HBL6 PPS 窄头螺纹堵头（M6×1 / 1/4-28 UNF）",
      description: "PPS 紧凑螺纹堵头，外径 6.3 mm，总长 21.5 mm，提供 M6×1 和 1/4-28 UNF 两种螺纹。较窄的握持段适合端口周围空间有限的布置。选型时核对孔深和工具操作空间。",
      image: { src: hardTubePlugSeriesPhotos.HBL6.src, alt: "HBL6 黑色 PPS 窄头螺纹堵头实拍" },
      imageAltEn: "Photograph of the HBL6 black PPS slim-head threaded plug",
    },
    {
      code: "HBL6X", name: "顶丝堵头", cardTitle: "HBL6X PVDF 一字槽顶丝堵头（M6×1 / 1/4-28 UNF）",
      description: "一字槽顶丝式 PVDF 堵头，总长 6.5 mm，提供 M6×1 和 1/4-28 UNF 两种螺纹。短本体适合轴向空间有限的安装位置。选型时核对端口的有效螺纹深度，并确认一字工具可以伸入操作。",
      image: { src: hardTubePlugSeriesPhotos.HBL6X.src, alt: "HBL6X 本色 PVDF 一字槽顶丝堵头实拍" },
      imageAltEn: "Photograph of the HBL6X natural PVDF slotted threaded plug",
    },
  ],
};

export function getHardTubeSeries(group: string, products: readonly PublishedProduct[]) {
  return (seriesByGroup[group] ?? []).map(series => {
    const matches = series.code === "HFL6-U40"
      ? FITTING_PUBLISHED_PRODUCTS.filter(product => product.productTypeId === "hard-tube-fittings" && product.foreachModel === retainingRingModel)
      : products.filter(product => product.foreachModel.split("-")[0] === series.code);
    const representative = matches[0];
    const slug = series.code.toLowerCase();
    return {
      slug,
      name: `${series.code} ${series.name}`,
      cardTitle: series.cardTitle,
      description: series.description,
      href: representative || series.hasSeriesOverview ? getFittingSubgroupHref("hard-tube-fittings", group, slug) : undefined,
      image: series.image ?? (representative && { src: representative.imageCard, alt: representative.foreachModel }),
      imageAltEn: series.imageAltEn,
      compactImage: series.compactImage,
      hideFromCatalogue: series.hideFromCatalogue,
      models: matches.map(product => ({
        name: product.foreachModel,
        href: product.detailHref.replace(/\/?$/, "/"),
        productCode: product.productCode,
      })),
    };
  });
}
