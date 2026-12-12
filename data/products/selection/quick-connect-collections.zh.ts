import { isPublishedFittingProduct } from "./fitting-publication.generated";
import { quickConnectFittingSelectionProducts } from "./quick-connect-fitting-selection.generated";
import type { SelectionFilterKey } from "./product-selection.types";

export const quickConnectPath = "/products/fittings/quick-connect-fittings/";

type Row = (typeof quickConnectFittingSelectionProducts)[number];
type Collection = {
  title: string;
  linkLabel: string;
  paragraphs: string[];
  featured: string[];
  includes: (row: Row) => boolean;
  hiddenFilters: SelectionFilterKey[];
  sizeFilterTitle?: string;
};

const isNpt = (row: Row) => /\bNPT\b/i.test(row.tubeOrThread);
const isBarbed = (row: Row) => /^\d+(?:\.\d+)? mm$/.test(row.tubeOrThread);
const publishedRows = quickConnectFittingSelectionProducts.filter(
  row => row.status === "active" && isPublishedFittingProduct(row),
);

export const quickConnectOverviewZh: Collection = {
  title: "仪器液路快拆接头",
  linkLabel: "全部快拆接头",
  paragraphs: [
    "恒永达快拆接头用于诊断及分析仪器的试剂瓶、清洗液储罐、废液容器和可拆液路模块。拆接时，公端与母端在配合处分离，软管或设备接口可以继续连接在各自一侧。",
    "先为两侧分别选择软管倒刺或 NPT 螺纹尾端，再按维护位置确定安装方式、出管方向和断开后的截止要求。通过型号图纸核对公母配对和安装空间，并确认所选组合在目标流量下的压降。",
  ],
  featured: ["Q2002-SNX-SPPE", "Q2004-PNV-LPPE", "Q4004-SMV-SACN", "Q4014N-PNV-SPPE", "Q6012-PNV-SPPE"],
  includes: () => true,
  hiddenFilters: [],
};

export const quickConnectCollectionsZh = {
  elbow: {
    title: "L 型快速连接接头",
    linkLabel: "L 型弯头",
    paragraphs: [
      "L 型快速连接接头以 90° 弯头改变软管引出方向，适合仪器侧向出管和转角布管。可在同一配对系列内，将弯头公端与兼容的直通或弯头母端配合。",
      "按各端实际软管内径、安装位置及截止要求选择型号，并预留接头外廓、软管弯曲和按键拆接空间。确认实际组合在目标流量下的压降与密封。",
    ],
    featured: ["Q2002-PNV-LPPE", "Q2004-SNX-LACN", "Q4004-PNV-LPPE", "Q6006-SMV-LPPE"],
    includes: row => row.shapeCode === "L",
    hiddenFilters: ["filter06"],
    sizeFilterTitle: "软管内径",
  },
  "hose-barb": {
    title: "软管倒刺快拆接头",
    linkLabel: "软管倒刺",
    paragraphs: [
      "恒永达软管倒刺快拆接头用于连接试剂、清洗和废液管路中的柔性软管。可选 1.6 至 19.0 mm 范围内的八种软管内径，提供直通、弯头及适合固定在仪器外壳上的穿板配置。",
      "按两侧各自的软管内径选择倒刺规格，确认管材和装配配合，再选择可互配的公端和母端。用于泵入口或清洗管路时，还应核对组装后的接头在目标液体流量下的压降。",
    ],
    featured: ["Q2001-PNV-SPPE", "Q2002-PNV-LPPE", "Q2003-SNX-SPPE", "Q2004-SMV-SPPE", "Q4005-PNV-SPPE", "Q4006-PNX-LPPE", "Q6008-SMV-SPPE", "Q6012-PNV-SPPE"],
    includes: isBarbed,
    hiddenFilters: ["filter08"],
    sizeFilterTitle: "软管内径",
  },
  npt: {
    title: "NPT 螺纹尾端快拆接头",
    linkLabel: "NPT 螺纹尾端",
    paragraphs: [
      "恒永达 NPT 螺纹尾端快拆接头用于将带 NPT 内螺纹的仪器端口接入可拆液路。设备侧为 NPT 外螺纹，快拆侧按另一半接头的配合要求选择公端或母端。",
      "下单时请确认完整螺纹规格，可选 1/8″-27 NPT、1/4″-18 NPT、3/8″-18 NPT 和 1/2″-14 NPT。装配前核对端口图纸与密封方式，并按型号选择带阀或无阀结构。目前发布的 1/2″-14 NPT 型号在快拆配合侧均为公端。",
    ],
    featured: ["Q2018N-PNV-SACN", "Q2018N-SNX-SPPE", "Q4014N-PNV-SPPE", "Q4014N-SNV-SPPE", "Q6038N-PNV-SPPE", "Q6038N-SNX-SPPE", "Q6012N-PNV-SPPE", "Q6012N-PNX-SPPE"],
    includes: isNpt,
    hiddenFilters: ["filter01", "filter04", "filter06", "filter08"],
    sizeFilterTitle: "NPT 螺纹规格",
  },
  bulkhead: {
    title: "穿板式快拆接头",
    linkLabel: "穿板安装",
    paragraphs: [
      "恒永达穿板快拆接头可在仪器外壳或安装板上形成固定连接点，适合在设备外侧拆接储液瓶、废液管或液路模块。接头本体挡肩和固定螺母夹住面板，实现定位。",
      "按软管内径初选后，再根据具体公端或母端型号的图纸核对开孔和允许板厚。操作侧需要预留解锁和插拔空间，背面需要预留螺母紧固和配管空间，并根据布管方向选择直通或弯头。",
    ],
    featured: ["Q2001-SMV-SPPE", "Q2004-PMX-SPPE", "Q4004-SMV-SACN", "Q6012-SMV-SPPE", "Q6006-SMV-LPPE", "Q6008-SMX-LPPE"],
    includes: row => row.panelCode === "M",
    hiddenFilters: ["filter04", "filter08"],
    sizeFilterTitle: "软管内径",
  },
  valved: {
    title: "带阀快拆接头",
    linkLabel: "带阀截止",
    paragraphs: [
      "恒永达带阀快拆接头在公母端分离时关闭自身一侧的流路。带阀端与兼容的无阀端配对，可实现单侧截止。需要在断开后关闭两侧时，选择可以互配的带阀公端和带阀母端，例如两侧都需要保留液体的可拆储液瓶连接。",
      "先确定截止方式，再比较软管倒刺与 NPT 尾端。选型时核对配对后的流量与压降、允许的断开操作条件，以及分离时释放的残液量，确认该组合符合仪器维护要求。",
    ],
    featured: ["Q2004-PNV-SPPE", "Q2004-SMV-SPPE", "Q4006-PNV-SPPE", "Q4014N-SNV-SPPE", "Q6006-SMV-LPPE"],
    includes: row => row.valvedCode === "V",
    hiddenFilters: ["filter05"],
  },
  "1-4-inch-hose-barb": {
    title: "适配 1/4″（6.4 mm）内径软管的倒刺快拆接头",
    linkLabel: "1/4″ 软管内径",
    paragraphs: [
      "本页恒永达倒刺快拆接头适配 1/4″（6.4 mm）内径的柔性软管。型号覆盖直通、弯头和穿板配置，可用于仪器的试剂、清洗及废液管路。按两侧实际安装位置选择出管方向、安装形式和带阀配置。",
      "有两个配对系列适用这一软管内径。请在同一配对系列内选择兼容的公端和母端。比较两个系列时，按目标流量查看所选配置的流量与压降曲线。",
    ],
    featured: ["Q2004-PNV-SPPE", "Q4004-PNV-LPPE", "Q2004-SMV-SPPE", "Q4004-SMV-SACN", "Q2004-SNX-LACN", "Q4004-SNX-SPPE"],
    includes: row => row.tubeOrThread === "6.4 mm",
    hiddenFilters: ["filter02", "filter08"],
  },
} satisfies Record<string, Collection>;

export type QuickConnectCollectionSlug = keyof typeof quickConnectCollectionsZh;
export type QuickConnectCategory = QuickConnectCollectionSlug | "overview";
export type QuickConnectCategoryChoice = { maleModel: string; femaleModel: string };

export const QUICK_CONNECT_CATEGORY_DEFAULT_CHOICES: Record<QuickConnectCategory, QuickConnectCategoryChoice> = {
  overview: { maleModel: "Q2001-PNV-SPPE", femaleModel: "Q2001-SNV-SPPE" },
  elbow: { maleModel: "Q4004-PNV-LPPE", femaleModel: "Q4004-SNX-SPPE" },
  "hose-barb": { maleModel: "Q6012-PNX-SPPE", femaleModel: "Q6012-SNX-SPPE" },
  npt: { maleModel: "Q4014N-PNV-SPPE", femaleModel: "Q4014N-SNV-SPPE" },
  bulkhead: { maleModel: "Q2001-PNV-SPPE", femaleModel: "Q2001-SMV-SPPE" },
  valved: { maleModel: "Q4006-PNV-SPPE", femaleModel: "Q4006-SNV-SPPE" },
  "1-4-inch-hose-barb": { maleModel: "Q4004-PNV-LPPE", femaleModel: "Q4004-SNX-SPPE" },
};

export function getQuickConnectCollection(slug?: QuickConnectCategory): Collection {
  return slug && slug !== "overview" ? quickConnectCollectionsZh[slug] : quickConnectOverviewZh;
}

export function getQuickConnectCollectionHref(slug?: string) {
  return slug ? `${quickConnectPath}options/${slug}/` : quickConnectPath;
}

export function getQuickConnectCollectionRows(collection: Collection) {
  return publishedRows.filter(collection.includes);
}

export function getQuickConnectTermination(row: Row) {
  if (isNpt(row)) return "NPT 螺纹";
  if (isBarbed(row)) return "软管倒刺";
  return undefined;
}
