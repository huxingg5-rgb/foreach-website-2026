import { FLAT_BOTTOM_FITTING_SERIES, type StandaloneFittingFamily } from "@/data/products/configurator/standalone-fitting-selection";
import { HARD_TUBE_ACCESSORY_CONFIGS } from "@/data/products/configurator/hard-tube-accessories";
import { LUER_PAIR_PRESETS, type LuerPairPreset } from "@/data/products/configurator/luer-combination";
import type { CataloguePhotoPresentation, FittingCatalogueType } from "@/components/products/selection/FittingCatalogueZh";
import type { CataloguePhotoMatte } from "@/components/products/selection/CatalogueMatteImage";
import { fittingIntrosZh } from "./fitting-headings.zh";
import { fittingGroupIntrosZh } from "./fitting-group-intros.zh";
import { localizeFittingCatalogueCardZh } from "./fitting-catalogue-card-copy.zh";
import { FITTING_PUBLISHED_PRODUCTS } from "./fitting-publication.generated";
import { getFittingGroupHref } from "./fitting-selection-paths";
import { femaleThreadStructuresZh } from "./female-thread-selection.zh";
import { isVisibleFittingSubgroup, toFittingSubgroupCard } from "./fitting-subgroups.zh";
import { getHardTubeSeries } from "./hard-tube-series.zh";
import { getThreadToBarbedCataloguePhoto } from "./thread-to-barbed-catalogue-photos";
import { getQuickConnectCataloguePhoto } from "./quick-connect-catalogue-photos";
import {
  getQuickConnectCollection,
  getQuickConnectCollectionHref,
  QUICK_CONNECT_CATEGORY_DEFAULT_CHOICES,
  type QuickConnectCollectionSlug,
} from "./quick-connect-collections.zh";

export { FITTINGS_PATH, FITTING_SELECTION_PATH, FITTING_TYPE_SELECTION_IDS, getFittingTypeSelectionHref, getFittingGroupHref, getFittingSubgroupHref } from "./fitting-selection-paths";

type SelectionGroup = {
  slug: string;
  name: string;
  description: string;
  series?: readonly string[];
  selector?: StandaloneFittingFamily;
  luerPair?: LuerPairPreset;
  hideFromCatalogue?: boolean;
  compactImage?: boolean;
  blackPhotoBackground?: boolean;
  image?: { src: string; alt: string; width: number; height: number };
  guide?: { href: string; label: string };
};

type SelectionType = {
  id: string;
  name: string;
  groups: readonly SelectionGroup[];
};

function luerPairGroup(preset: LuerPairPreset, name: string, description: string, alt: string): SelectionGroup {
  return {
    slug: preset,
    name,
    description,
    series: [LUER_PAIR_PRESETS[preset].male.toLowerCase()],
    luerPair: preset,
    image: {
      src: `/images/products/fittings/luer-fittings/selection/${preset}.webp`,
      alt,
      width: 2000,
      height: 1500,
    },
  };
}

export const fittingSelectionTypes: readonly SelectionType[] = [
  {
    id: "hard-tube-fittings",
    name: "硬管接头",
    groups: [
      { slug: "flat-bottom", name: "平底接头", description: "用于硬管端面连接。确认端口螺纹、硬管外径及平底密封结构，再核对翻边或垫片配套。", series: FLAT_BOTTOM_FITTING_SERIES },
      {
        slug: "washers", hideFromCatalogue: true, name: "垫片", description: "先核对平底接头的螺纹与管外径，再在对应型号里选择匹配的密封垫片。",
        image: { src: "/images/products/fittings/hard-tube-fittings/photos/flat-bottom-fitting-sealing-washer-assortment.webp", alt: "不同规格的硬管平底接头密封垫片", width: 1500, height: 1500 },
      },
      { slug: "ferrule", name: "卡箍接头", description: "通过卡箍固定硬管管端。按螺纹规格、管外径和卡箍配套要求选择型号。", series: ["standard-ferrule-fitting", "compact-ferrule-fitting"] },
      {
        slug: "retaining-ring", name: "卡环接头", description: "卡环式结构按管端固定方式与密封面选型。可在选型说明里查看卡环结构和配套方式。",
        series: ["retaining-ring-fitting"],
        image: { src: "/images/resources/technical-articles/hard-tube-fittings-selection-guide/snap-ring-fittings.webp", alt: "卡环式硬管接头与配套卡环", width: 453, height: 313 },
        guide: { href: "/resources/technical-articles/hard-tube-fittings-selection-guide/", label: "查看卡环选型说明" },
      },
      { slug: "high-pressure", name: "高压接头", description: "用于需要采用高压连接结构的硬管液路。请按实际型号核对接管尺寸、安装螺纹和额定使用条件。", series: ["high-pressure-fitting"] },
      { slug: "plugs", name: "堵头", description: "用于封堵液路端口。按标准或紧凑螺纹结构、密封位置与安装空间选择。", series: ["standard-threaded-plug", "compact-threaded-plug", "slotted-fitting-plug"], selector: "hard-tube-plugs" },
    ],
  },
  {
    id: "barbed-fittings",
    name: "倒刺接头",
    groups: [
      { slug: "tee", name: "T 型倒刺接头", description: "用于软管主路与侧支路的三通连接。按各端接管内径选择等径或异径结构，再确认材质。", series: ["bt"], selector: "barbed-fittings" },
      { slug: "elbow", name: "L 型倒刺接头", description: "用于软管转角布置。核对两端软管内径，并为接头本体和软管弯曲留出空间。", series: ["bl"], selector: "barbed-fittings" },
      { slug: "y", name: "Y 型倒刺接头", description: "用于 Y 形软管分支布置。根据管路走向核对三端接管内径和等径、异径结构。", series: ["by"], selector: "barbed-fittings" },
      { slug: "straight", name: "I 型直通倒刺接头", description: "用于两段软管沿直线连接。等径直通用于相同内径的软管，异径直通用于不同内径间的过渡。", series: ["ba"], selector: "barbed-fittings" },
      { slug: "plugs", name: "倒刺堵头", description: "用于关闭软管端部。按软管内径和材质要求选择对应堵头。", series: ["bbl"], selector: "barbed-fittings" },
    ],
  },
  {
    id: "thread-to-barbed-fittings",
    name: "螺纹转倒刺接头",
    groups: [
      { slug: "thread-seal", name: "直通螺纹密封接头", description: "将螺纹端口与软管直线连接。按端口螺纹、螺纹密封要求和软管内径选型。", series: ["sa"], selector: "thread-to-barbed-fittings" },
      { slug: "bottom-seal", name: "直通底面密封接头", description: "适用于采用底面密封的直通转接。核对密封面、螺纹和接管内径。", series: ["sb", "sbs"], selector: "thread-to-barbed-fittings" },
      { slug: "elbow", name: "L 型螺纹转倒刺接头", description: "适用于端口出管方向需要转折的位置。按螺纹规格、接管内径及安装空间选型。", series: ["sal"], selector: "thread-to-barbed-fittings" },
      { slug: "swivel", name: "可旋转式转倒刺接头", description: "用于需要调整出管方向的螺纹转软管连接。按配合端口和软管尺寸核对型号。", series: ["sbr"], selector: "thread-to-barbed-fittings" },
      { slug: "female-thread", name: "内螺纹转倒刺接头", description: "连接外螺纹接口与软管。按配合螺纹、接管内径和密封方式选型。", series: ["sc"], selector: "thread-to-barbed-fittings" },
    ],
  },
  {
    id: "luer-fittings",
    name: "鲁尔接头",
    groups: [
      luerPairGroup("inline-integral", "一体式鲁尔组合",
        "LP 一体式公鲁尔配 LS 普通母鲁尔，用于两段软管对接，适合锁紧时一端可以随接头转动的管路。",
        "LP 一体式公鲁尔与 LS 普通母鲁尔的对接示意"),
      luerPairGroup("inline-rotating", "旋转锁圈鲁尔组合",
        "LPR 旋转锁圈公鲁尔配 LS 普通母鲁尔。装配时单独拧锁圈，便于保持软管原来的走向。",
        "LPR 旋转锁圈公鲁尔与 LS 普通母鲁尔的对接示意"),
      luerPairGroup("panel-rotating", "穿板旋转锁圈鲁尔组合",
        "PMLS 母鲁尔固定在面板上，外侧配 LPR 旋转锁圈公鲁尔，适合外部软管不便转动的场合。",
        "LPR 旋转锁圈与 PMLS 穿板母鲁尔的组合及面板安装示意"),
      luerPairGroup("panel-fixed", "穿板固定锁圈鲁尔组合",
        "PMLS 母鲁尔固定在面板上，外侧配 LPS 固定锁圈公鲁尔。锁紧时为外侧公端及软管留出转动空间。",
        "LPS 固定锁圈与 PMLS 穿板母鲁尔的组合及面板安装示意"),
      luerPairGroup("female-port-plug", "母鲁尔口封堵",
        "用 LPBL 公鲁尔堵头封住备用或暂时停用的母鲁尔口。按接口结构核对配套型号。",
        "LPBL 公鲁尔堵头装在 LS 母鲁尔接口上的示意"),
      { slug: "male", hideFromCatalogue: true, name: "公鲁尔接头", description: "先按公端结构、锁紧方式和接管规格选择基准件，再在对应型号详情中核对母端配套。", series: ["lp", "lpr", "lps"] },
      { slug: "female", hideFromCatalogue: true, name: "母鲁尔接头", description: "按直通或穿板安装方式选择母端，再核对接管尺寸和配对的公端。", series: ["ls", "pmls"] },
      { slug: "male-cores", hideFromCatalogue: true, name: "公鲁尔芯子", description: "按公鲁尔芯子结构和接管规格选型，并在型号详情中确认可配套的锁圈。", series: ["lsl", "lrl"] },
      { slug: "accessories", hideFromCatalogue: true, name: "鲁尔配件", description: "查看色环、锁圈、螺母和堵头。按所配鲁尔接头的结构和规格核对型号。", series: ["lcr", "lpt", "lns", "lpbl"] },
    ],
  },
  {
    id: "quick-connect-fittings",
    name: "快插接头",
    groups: [
      { slug: "q20", name: "Q20 快插接头", description: "查看 Q20 系列公端、母端及穿板选项。选定基准型号后可进入详情页进行配对。", series: ["q20"] },
      { slug: "q40", name: "Q40 快插接头", description: "查看 Q40 系列型号，按公母端、接管规格和带阀要求核对，再进入型号页配对。", series: ["q40"] },
      { slug: "q60", name: "Q60 快插接头", description: "查看 Q60 系列型号，按连接端、安装形式和配套接口选型。", series: ["q60"] },
    ],
  },
  {
    id: "female-thread-adapters",
    name: "内螺纹互转接头",
    groups: [
      ...femaleThreadStructuresZh.map(({ slug, title, description, series }) => ({
        slug, name: title, description, series: [series], selector: "female-thread-adapters" as const,
      })),
      { slug: "bulkhead", name: "穿板内螺纹接头", description: "用于穿过设备面板的螺纹转接。选型时核对螺纹、安装孔和面板条件。", series: ["pmu"], selector: "female-thread-adapters" },
    ],
  },
  {
    id: "bulkhead-barbed-fittings",
    name: "穿板倒刺接头",
    groups: [
      { slug: "pmb", name: "PMB 穿板倒刺接头", description: "用于面板固定和两侧软管贯通。按安装螺纹、接管内径和面板条件选型。", series: ["pmb"], selector: "bulkhead-barbed-fittings" },
    ],
  },
  {
    id: "filters",
    name: "过滤器与单向阀",
    groups: [
      { slug: "inline-filter", name: "管路过滤器", description: "用于液路颗粒过滤。核对过滤精度、滤网材料、接管内径及使用条件。", series: ["f"], selector: "filters" },
      { slug: "diaphragm-check-valve", name: "膜片式单向阀", description: "用于限制液体反向流动。按接管内径、壳体和膜片材料核对适配性。", series: ["cv"], selector: "check-valves" },
    ],
  },
];

export function getFittingSelectionImage(type: string) {
  return fittingIntrosZh[type]?.image;
}

const groupCardPhotos: Record<string, { src: string; alt: string }> = {
  "hard-tube-fittings/high-pressure": { src: "/images/products/fittings/hard-tube-fittings/photos/stainless-steel-fitting-nut-and-ferrule-lineup.webp", alt: "PNF 不锈钢高压接头与配套卡箍实拍" },
  "barbed-fittings/tee": { src: "/images/products/fittings/barbed-fittings/selection/tee-barbed-fittings-black-card.webp", alt: "不同尺寸的 T 型倒刺接头实拍" },
  "barbed-fittings/elbow": { src: "/images/products/fittings/barbed-fittings/selection/elbow-barbed-fittings-black-card.webp", alt: "不同尺寸的 L 型倒刺接头实拍" },
  "barbed-fittings/y": { src: "/images/products/fittings/barbed-fittings/selection/y-barbed-fittings-black-card.webp", alt: "不同尺寸的 Y 型倒刺接头实拍" },
  "barbed-fittings/straight": { src: "/images/products/fittings/barbed-fittings/selection/straight-barbed-fittings-black-card.webp", alt: "I 型直通变径倒刺接头系列实拍" },
  "thread-to-barbed-fittings/swivel": { src: "/images/products/fittings/thread-to-barbed-fittings/photos/sbr-u28-pp-swivel-male-thread-to-barb-single-angle.webp", alt: "SBR 可旋转直通外螺纹转倒刺接头实拍" },
  "thread-to-barbed-fittings/female-thread": { src: "/images/products/fittings/thread-to-barbed-fittings/photos/sc-m6-pp-female-thread-to-barb-two-angle-pair.webp", alt: "SC M6 内螺纹转倒刺接头不同角度实拍" },
  "luer-fittings/panel-rotating": { src: "/images/products/fittings/luer-fittings/selection/panel-rotating-luer-assembly-photo.webp", alt: "旋转穿板鲁尔组合实拍" },
  "luer-fittings/inline-rotating": { src: "/images/products/fittings/luer-fittings/selection/inline-rotating-luer-assembly-photo.webp", alt: "旋转鲁尔组合实拍" },
  "luer-fittings/panel-fixed": { src: "/images/products/fittings/luer-fittings/selection/panel-fixed-luer-assembly-photo.webp", alt: "一体式穿板鲁尔组合实拍" },
  "luer-fittings/inline-integral": { src: "/images/products/fittings/luer-fittings/selection/inline-integral-luer-assembly-photo.webp", alt: "一体式鲁尔组合实拍" },
  "luer-fittings/female-port-plug": { src: "/images/products/fittings/luer-fittings/photos/luer-plug-fitting-assembly.webp", alt: "LPBL 公鲁尔堵头与 LS 母鲁尔接口组合实拍" },
  "quick-connect-fittings/q60": { src: "/images/resources/technical-articles/quick-disconnect-fitting/quick-disconnect-fittings-photo.webp", alt: "含 Q60 系列的快插接头实物合照" },
  "female-thread-adapters/straight": { src: "/images/products/fittings/female-thread-adapters/photos/u-us-two-way-female-thread-adapter-black-pair.webp", alt: "U 圆形二通与 US 方形二通内螺纹接头实拍" },
  "female-thread-adapters/square": { src: "/images/products/fittings/female-thread-adapters/photos/u-us-two-way-female-thread-adapter-family-group-angle.webp", alt: "含白色 US 方形二通接头的内螺纹接头实拍" },
  "female-thread-adapters/tee": { src: "/images/products/fittings/female-thread-adapters/photos/ut-u28-tee-female-thread-adapter-natural-single.webp", alt: "UT 本色 T 型内螺纹接头实拍" },
  "female-thread-adapters/y": { src: "/images/products/fittings/female-thread-adapters/photos/uy-u28-y-female-thread-adapter-natural-single.webp", alt: "UY 本色 Y 型内螺纹接头实拍" },
  "female-thread-adapters/bulkhead": { src: "/images/products/fittings/female-thread-adapters/photos/pp-bulkhead-female-thread-union-fitted-metal-nut-side.webp", alt: "PMU 穿板内螺纹接头与金属螺母装配实拍" },
  "bulkhead-barbed-fittings/pmb": { src: "/images/products/fittings/bulkhead-barbed-fittings/photos/pmb-bulkhead-barbed-fittings-assembled-family-group.webp", alt: "不同规格的 PMB 穿板倒刺接头装配实拍" },
};

const groupCardImages: Record<string, string> = {
  "hard-tube-fittings/flat-bottom": "/images/products/fittings/hard-tube-fittings/selection/flat-bottom-fittings-type-card.webp",
  "hard-tube-fittings/ferrule": "/images/products/fittings/hard-tube-fittings/selection/ferrule-fittings-type-card.webp",
  "luer-fittings/male": "/images/products/fittings/luer-fittings/photos/one-piece-male-luer-fitting-color-options.webp",
  "luer-fittings/female": "/images/products/fittings/luer-fittings/photos/female-luer-fitting-size-and-material-options.webp",
  "luer-fittings/male-cores": "/images/products/fittings/luer-fittings/photos/male-luer-core-for-rotating-collar-pp-pa-comparison.webp",
  "luer-fittings/accessories": "/images/products/fittings/luer-fittings/photos/luer-identification-ring-color-assortment.webp",
  "quick-connect-fittings/q20": "/images/products/fittings/quick-connect-fittings/products/q2001-pnv-sppe-main.webp",
  "quick-connect-fittings/q40": "/images/products/fittings/quick-connect-fittings/products/q4004-pnv-sppe-main.webp",
  "filters/inline-filter": "/images/products/fittings/filters/details-zh/f-pe-100-32-pp-n.webp",
  "filters/diaphragm-check-valve": "/images/products/fittings/check-valves/products/cv-be-32-pp-n-selection.webp",
};

export function getFittingGroupCardImage(typeId: string, group: SelectionGroup) {
  const groupKey = `${typeId}/${group.slug}`;
  const photo = getThreadToBarbedCataloguePhoto(groupKey) ?? groupCardPhotos[groupKey];
  if (photo) return photo;

  if (group.image) return { src: group.image.src, alt: group.image.alt };

  const src = groupCardImages[groupKey];
  if (src) return { src, alt: group.name };

  const product = getFittingGroupPage(typeId, group.slug)?.products.find(product => product.imageCard.endsWith(".webp"));
  if (product) return { src: product.imageCard, alt: `${group.name} ${product.foreachModel}` };
}

const typePhotoFramePath = "/images/products/fittings/type-photo-frames";

// Match the widths of the four Luer arrays while leaving room for the tips on hover.
const luerCardPresentation: Record<LuerPairPreset, CataloguePhotoPresentation> = {
  "inline-integral": { scale: 1.2, offsetX: "1.5%" },
  "inline-rotating": { scale: 1.23, offsetX: "0.5%" },
  "panel-rotating": { scale: 1.36, offsetX: "0.5%", tone: "saturate-lower" },
  "panel-fixed": { scale: 1.17, offsetX: "-3.5%" },
  "female-port-plug": { tone: "brighten-subject" },
};

export const greyCatalogueBackground = "linear-gradient(#565656, #565656)";

const barbedPlugCover = {
  src: "/images/products/fittings/barbed-fittings/selection/bbl-32d-pp-n-barbed-plug.webp",
  alt: "BBL-32D-PP-N 本色半透明 PP 软管末端倒刺堵头",
};

// Per-photo lighting for catalogue cards. Keep gallery sources and translated alts intact.
const catalogueMattes: Partial<Record<string, CataloguePhotoMatte>> = {
  "barbed-fittings/tee": { shadow: 0, edge: 39, opaque: 94, strength: 0.37, blur: 0.009, scale: 1.15, subjectTone: "barbed" },
  "barbed-fittings/elbow": { shadow: 0, edge: 38, opaque: 87, strength: 0.36, blur: 0.009, scale: 1.32, subjectTone: "barbed" },
  "barbed-fittings/y": { shadow: 0, edge: 35, opaque: 87, strength: 0.37, blur: 0.009, scale: 1, subjectTone: "barbed" },
  "barbed-fittings/straight": { shadow: 0, edge: 30, opaque: 73, strength: 0.38, blur: 0.009, scale: 1.2, subjectTone: "barbedClear" },
  "thread-to-barbed-fittings/thread-seal": { shadow: 31, edge: 66, opaque: 119, strength: 0.78, blur: 0.006, scale: 1.095 },
  "thread-to-barbed-fittings/bottom-seal": { shadow: 37, edge: 62, opaque: 112, strength: 0.82, blur: 0.005, scale: 1.095, detailMask: "sb-sbs" },
  "thread-to-barbed-fittings/elbow": { shadow: 34, edge: 65, opaque: 113, strength: 0.82, blur: 0.0043, scale: 1.095 },
  "thread-to-barbed-fittings/swivel": { shadow: 14.6, edge: 56, opaque: 96, strength: 0.94, blur: 0.009, subjectTone: "threadBarb" },
  "thread-to-barbed-fittings/female-thread": { shadow: 18.2, edge: 53, opaque: 92, strength: 1.23, blur: 0.01, subjectTone: "threadBarb" },
  "female-thread-adapters/straight": { shadow: 67, edge: 115, opaque: 144, strength: 0.91, blur: 0.009, shadowReach: 0.05, detailMask: "adapter-straight" },
  "female-thread-adapters/square": { shadow: 51, edge: 73, opaque: 116, strength: 0.9, blur: 0.007, shadowReach: 0.05, detailMask: "adapter-square" },
  "female-thread-adapters/tee": { shadow: 71.7, edge: 100, opaque: 145, strength: 2.8, blur: 0.008, shadowReach: 0.09 },
  "female-thread-adapters/y": { shadow: 34, edge: 52, opaque: 87, strength: 0.9, blur: 0.008, shadowReach: 0.08, subjectTone: "yAdapter" },
  "female-thread-adapters/bulkhead": { shadow: 30, edge: 55, opaque: 90, strength: 0.3, blur: 0.018, shadowReach: 0.06, detailMask: "adapter-nut", subjectTone: "bulkheadAdapter" },
  "quick-connect-fittings/elbow": { shadow: 24, edge: 58, opaque: 90, strength: 0.52, blur: 0.009, scale: 1.095, shadowReach: 0.04, detailMask: "quick-elbow", subjectTone: "quickConnect" },
  "quick-connect-fittings/hose-barb": { shadow: 22, edge: 55, opaque: 88, strength: 0.49, blur: 0.009, scale: 1.095, shadowReach: 0.04, detailMask: "quick-hose-barb", subjectTone: "quickConnect" },
  "quick-connect-fittings/npt": { shadow: 12, edge: 46, opaque: 80, strength: 0.51, blur: 0.009, scale: 1.095, shadowReach: 0.043, detailMask: "quick-npt", subjectTone: "quickConnect" },
  "quick-connect-fittings/bulkhead": { shadow: 19, edge: 62, opaque: 90, strength: 0.47, blur: 0.009, scale: 1.095, shadowReach: 0.039, detailMask: "quick-bulkhead", subjectTone: "quickConnect" },
  "quick-connect-fittings/valved": { shadow: 25, edge: 57, opaque: 88, strength: 0.69, blur: 0.009, scale: 1.095, shadowReach: 0.04, detailMask: "quick-valved", subjectTone: "quickConnect" },
  "quick-connect-fittings/1-4-inch-hose-barb": { shadow: 21, edge: 80, opaque: 110, strength: 0.53, blur: 0.009, scale: 1.095, shadowReach: 0.04, detailMask: "quick-1-4-inch-hose-barb", subjectTone: "quickConnect" },
};

const typePhotoFrames: Partial<Record<string, true | string>> = {
  "thread-to-barbed-fittings/swivel": true,
  "thread-to-barbed-fittings/female-thread": "thread-to-barbed-fittings-female-thread-photo.webp",
  "luer-fittings/female-port-plug": "luer-fittings-female-port-plug-photo.webp",
  "quick-connect-fittings/q60": true,
  "bulkhead-barbed-fittings/pmb": true,
};

const quickConnectCatalogueCoverRoot = "/images/products/fittings/quick-connect-fittings/selection/";
const quickConnectCatalogueCards: readonly { slug?: QuickConnectCollectionSlug; description: string }[] = [
  { slug: "elbow", description: "90° 弯头改变软管引出方向，适合侧向出管和转角布管。按接管尺寸、安装位置和截止要求选择同系列公母端。" },
  { slug: "hose-barb", description: "适配 1.6–19.0 mm 范围内的八种软管内径。按两侧管径分别选倒刺规格，并核对出管方向。" },
  { slug: "npt", description: "通过 NPT 外螺纹连接仪器内螺纹端口。按螺纹规格和快拆端的公母配对要求选型。" },
  { slug: "bulkhead", description: "在仪器外壳或安装板上固定拆接点。按软管内径初选，再核对开孔和允许板厚。" },
  { slug: "valved", description: "分离时关闭带阀一侧的流路。根据维护需求选择单侧截止或双侧截止的配对。" },
  { slug: "1-4-inch-hose-barb", description: "连接 1/4″（6.4 mm）内径软管。按所需通径、安装方式和截止要求选择公母端。" },
];

const hardTubeSeriesCatalogueGroups = new Set(["flat-bottom", "ferrule", "retaining-ring", "high-pressure", "plugs"]);

export function getFittingTypeCatalogue(type: SelectionType): FittingCatalogueType {
  if (type.id === "quick-connect-fittings") {
    return {
      id: type.id,
      groups: quickConnectCatalogueCards.map(({ slug, description }) => {
        const { title } = getQuickConnectCollection(slug);
        const pair = slug ? QUICK_CONNECT_CATEGORY_DEFAULT_CHOICES[slug] : undefined;
        const catalogueImage = slug ? getQuickConnectCataloguePhoto(slug) : undefined;
        const photoMatte = catalogueImage ? catalogueMattes[`${type.id}/${slug}`] : undefined;
        return localizeFittingCatalogueCardZh(type.id, {
          slug: slug ?? "overview",
          name: title,
          href: getQuickConnectCollectionHref(slug ?? "overview"),
          description,
          // Balance the margins around the two outer hose barbs on narrow cards.
          catalogueImage: slug === "bulkhead" && catalogueImage
            ? { ...catalogueImage, offsetX: "2.25%" }
            : catalogueImage,
          photoMatte,
          photoBackground: photoMatte ? greyCatalogueBackground : undefined,
          fullBleedPhoto: Boolean(catalogueImage && !photoMatte),
          image: pair ? {
            src: `${quickConnectCatalogueCoverRoot}${slug === "elbow" ? "1-4-inch-hose-barb" : slug}-quick-connect-pair.webp`,
            alt: `${title}，公端 ${pair.maleModel} 与母端 ${pair.femaleModel} 分离及对接视图`,
          } : getFittingSelectionImage(type.id),
        });
      }),
    };
  }

  return {
    id: type.id,
    groups: type.groups.filter(group => !group.hideFromCatalogue).flatMap<FittingCatalogueType["groups"][number]>(group => {
      if (type.id === "hard-tube-fittings" && hardTubeSeriesCatalogueGroups.has(group.slug)) {
        const products = getFittingGroupPage(type.id, group.slug)?.products ?? [];
        return getHardTubeSeries(group.slug, products)
          .filter(isVisibleFittingSubgroup)
          .map(subgroup => toFittingSubgroupCard(type.id, group.slug, subgroup));
      }

      const key = type.id + "/" + group.slug;
      const intro = fittingGroupIntrosZh[key];
      const frame = typePhotoFrames[key];
      const image = getFittingGroupCardImage(type.id, group);
      // Only catalogue cards use the grey covers. Detail galleries keep their original images.
      const catalogueImage = group.luerPair ? {
        src: `/images/products/fittings/luer-fittings/selection/${group.luerPair}-luer-catalogue-card.webp`,
        alt: intro?.title ?? group.name,
        ...luerCardPresentation[group.luerPair],
      } : key === "barbed-fittings/plugs" ? barbedPlugCover : undefined;
      const photoMatte = catalogueMattes[key];
      const greyBackground = catalogueImage || photoMatte;
      const photoBackdrop = frame && !greyBackground ? typePhotoFramePath + "/" + key.replace("/", "-") + "-backdrop.webp" : undefined;

      return [localizeFittingCatalogueCardZh(type.id, {
        slug: group.slug,
        name: intro?.title ?? group.name,
        href: getFittingGroupHref(type.id, group.slug),
        description: intro?.paragraphs[0] ?? group.description,
        image: image && typeof frame === "string" ? { ...image, src: typePhotoFramePath + "/" + frame } : image,
        catalogueImage,
        photoMatte,
        photoBackground: greyBackground ? greyCatalogueBackground : undefined,
        compactImage: group.compactImage,
        blackPhotoBackground: group.blackPhotoBackground,
        photoBackdrop,
      })];
    }),
  };
}

const washerBaseConfigs = HARD_TUBE_ACCESSORY_CONFIGS
  .filter(config => config.accessoryKind === "垫片" && config.accessories.length > 0);
const washerBaseCodes = new Set(washerBaseConfigs.map(config => config.productCode));

export function getFittingGroupPage(typeId: string, groupSlug: string) {
  const type = fittingSelectionTypes.find(type => type.id === typeId);
  const group = type?.groups.find(group => group.slug === groupSlug);
  if (!type || !group) return undefined;
  const productType = group.selector === "check-valves" ? group.selector : type.id;
  const products = FITTING_PUBLISHED_PRODUCTS.filter(product => product.productTypeId === productType &&
    (group.slug === "washers" ? washerBaseCodes.has(product.productCode) : group.series?.includes(product.seriesId)));

  const washers = group.slug === "washers" ? [
    ...new Map(washerBaseConfigs
      .filter(config => products.some(product => product.productCode === config.productCode))
      .flatMap(config => config.accessories)
      .map(washer => [washer.model, washer])).values(),
  ] : [];

  return { type, group, products, washers };
}
