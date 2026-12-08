import { LUER_PAIR_PRESETS, type LuerPairPreset } from "../configurator/luer-combination";
import { getLuerPairConfig, getLuerSeriesPairConfig, LUER_COLOR_NAMES, type LuerPart } from "../configurator/luer-pairing";
import { fittingCategoryDetailCopyEs } from "./fitting-category-detail-copy.es";
import { fittingCategoryDetailCopyFr } from "./fitting-category-detail-copy.fr";
import { fittingCategoryDetailCopyKo } from "./fitting-category-detail-copy.ko";
import { fittingCategoryDetailCopyRu } from "./fitting-category-detail-copy.ru";
import { fittingCategoryDetailCopyDe } from "./fitting-category-detail-copy.de";
import { fittingCategoryDetailCopyIt } from "./fitting-category-detail-copy.it";
import { fittingCategoryDetailCopyHi } from "./fitting-category-detail-copy.hi";

type Language = "zh" | "en";
type PresetLanguage = Language | "es" | "fr" | "ko" | "ru" | "de" | "it" | "hi";
type Paragraphs = readonly [string, string, string];
type Localized<T> = Record<Language, T>;
type Specification = { label: string; value: string };

const colorsEn: Record<string, string> = {
  N: "natural", W: "white", B: "black", R: "red", G: "green", U: "blue", O: "orange", Y: "yellow",
};

const colorsEs: Record<string, string> = {
  N: "natural", W: "blanco", B: "negro", R: "rojo", G: "verde", U: "azul", O: "naranja", Y: "amarillo",
};

const colorsFr: Record<string, string> = {
  N: "naturel", W: "blanc", B: "noir", R: "rouge", G: "vert", U: "bleu", O: "orange", Y: "jaune",
};

const colorsKo: Record<string, string> = {
  N: "무착색", W: "흰색", B: "검정", R: "빨강", G: "초록", U: "파랑", O: "주황", Y: "노랑",
};

const colorsRu: Record<string, string> = {
  N: "неокрашенный", W: "белый", B: "чёрный", R: "красный", G: "зелёный", U: "синий", O: "оранжевый", Y: "жёлтый",
};

const colorsDe: Record<string, string> = {
  N: "natur", W: "weiß", B: "schwarz", R: "rot", G: "grün", U: "blau", O: "orange", Y: "gelb",
};

const colorsIt: Record<string, string> = {
  N: "naturale", W: "bianco", B: "nero", R: "rosso", G: "verde", U: "blu", O: "arancione", Y: "giallo",
};

const colorsHi: Record<string, string> = {
  N: "प्राकृतिक रंग", W: "सफ़ेद", B: "काला", R: "लाल", G: "हरा", U: "नीला", O: "नारंगी", Y: "पीला",
};

const familyNames: Record<string, Record<PresetLanguage, string>> = {
  LP: { zh: "LP 一体式公鲁尔", en: "LP integral male Luer", es: "Racor Luer macho monobloque LP", fr: "Raccord Luer mâle monobloc LP", ko: "LP 일체형 수 루어", ru: "Цельный штекер Луер LP", de: "Einteiliger männlicher Luer-Verbinder LP", it: "Raccordo Luer maschio monoblocco LP", hi: "LP एक-टुकड़ा मेल लुअर" },
  LS: { zh: "LS 普通母鲁尔", en: "LS standard female Luer", es: "Racor Luer hembra estándar LS", fr: "Raccord Luer femelle standard LS", ko: "LS 일반형 암 루어", ru: "Стандартное гнездо Луер LS", de: "Weiblicher Standard-Luer-Verbinder LS", it: "Raccordo Luer femmina standard LS", hi: "LS मानक फ़ीमेल लुअर" },
  LPR: { zh: "LPR 旋转锁圈公鲁尔", en: "LPR rotating-collar male Luer", es: "Racor Luer macho LPR con anillo giratorio", fr: "Raccord Luer mâle LPR à bague tournante", ko: "LPR 회전식 잠금 링 수 루어", ru: "Штекер Луер LPR с поворотным кольцом", de: "Männlicher Luer-Verbinder LPR mit drehbarem Verriegelungsring", it: "Raccordo Luer maschio LPR con ghiera girevole", hi: "LPR घूमने वाले लॉकिंग कॉलर के साथ मेल लुअर" },
  LPS: { zh: "LPS 固定锁圈公鲁尔", en: "LPS fixed-collar male Luer", es: "Racor Luer macho LPS con anillo fijo", fr: "Raccord Luer mâle LPS à bague fixe", ko: "LPS 고정식 잠금 링 수 루어", ru: "Штекер Луер LPS с кольцом, закреплённым на сердечнике", de: "Männlicher Luer-Verbinder LPS mit fest am Einsatz sitzendem Verriegelungsring", it: "Raccordo Luer maschio LPS con ghiera fissa sull’inserto", hi: "LPS स्टेम पर स्थिर लॉकिंग कॉलर के साथ मेल लुअर" },
  PMLS: { zh: "PMLS 穿板母鲁尔", en: "PMLS panel-mount female Luer", es: "Racor Luer hembra PMLS para montaje en panel", fr: "Raccord Luer femelle traversant PMLS", ko: "PMLS 패널 관통형 암 루어", ru: "Гнездо Луер PMLS для монтажа на панели", de: "Weiblicher Luer-Verbinder PMLS zur Schalttafeldurchführung", it: "Raccordo Luer femmina passaparete PMLS", hi: "PMLS पैनल-माउंट फ़ीमेल लुअर" },
  LPBL: { zh: "LPBL 公鲁尔堵头", en: "LPBL male Luer plug", es: "Tapón Luer macho LPBL", fr: "Bouchon Luer mâle LPBL", ko: "LPBL 수 루어 플러그", ru: "Штекерная заглушка Луер LPBL", de: "Männlicher Luer-Lock-Verschlussstopfen LPBL", it: "Tappo Luer Lock maschio LPBL", hi: "LPBL मेल लुअर लॉक प्लग" },
};

const presetIntroductions: Record<LuerPairPreset, Localized<Paragraphs>> = {
  "inline-integral": {
    zh: [
      "LP 一体式公鲁尔与 LS 母鲁尔配合，用于仪器内两段软管的直通对接。LP 的本体与锁紧部分一体成型，适合轴向空间有限的布置。",
      "公母两端分别按软管内径选配，可选 1.6、2.4 或 3.2 mm。LP 公端可选本色 PP 或不同颜色的 PA，LS 母端可选本色 PP 或白色 PA。不同尺寸的材料和颜色按完整型号核对。",
      "公母锥面贴合形成密封，锁紧结构负责维持连接。布管时留出一端旋合以及软管弯曲的空间，锁紧后检查两端接管和锥面密封。",
    ],
    en: [
      "An LP integral male Luer pairs with an LS female Luer to join two lengths of flexible tubing in line. The male body and its locking feature are molded as one piece for compact instrument layouts.",
      "Select a tubing ID of 1.6, 2.4, or 3.2 mm for each side independently. The LP is available in natural PP or colored PA. The LS is available in natural PP or white PA. Check the full part number for the material and color at the required size.",
      "The mating tapers make the seal and the locking feature holds the joint together. Leave room for one side to turn and for the tubing to bend. After tightening, check both tubing connections and the taper seal.",
    ],
  },
  "inline-rotating": {
    zh: [
      "LPR 旋转锁圈公鲁尔与 LS 母鲁尔组成直通连接。装配时可单独拧紧锁圈，适合已经固定走向或不便转动的软管。",
      "两端可分别选择 1.6、2.4 或 3.2 mm 内径软管。LPR 公端按规格提供 PP 或 PA，颜色按型号选择。LS 母端可选本色 PP 或白色 PA。",
      "对正公母锥面，保持公端芯子和软管的方向后再旋紧锁圈。预留手指或匹配批头的操作空间，在实际工况下检查密封及软管是否受扭。",
    ],
    en: [
      "An LPR rotating-collar male Luer pairs with an LS female Luer for an in-line connection. The collar tightens independently, so the tubing can stay in position during assembly.",
      "Select a tubing ID of 1.6, 2.4, or 3.2 mm for each side independently. The LPR is available in PP or PA, with colors depending on the model. The LS is available in natural PP or white PA.",
      "Align the mating tapers and hold the male stem and tubing in position while tightening the collar. Leave room for fingers or the matching driver bit. Check sealing and tubing twist under the intended operating conditions.",
    ],
  },
  "panel-rotating": {
    zh: [
      "PMLS 穿板母鲁尔固定在仪器面板上，外侧与 LPR 旋转锁圈公鲁尔配合。外部软管已固定走向时，可保持管路方向并单独旋紧锁圈。",
      "公母两侧可分别选择 1.6、2.4 或 3.2 mm 内径软管。LPR 公端按规格可选 PP 或 PA。PMLS 的 1.6、2.4 mm 款可选本色 PP 或白色 PA，3.2 mm 款为白色 PA。PMLS 通过 1/4-28 UNF 安装螺纹与配套螺母固定，配套板厚不超过 3.5 mm。",
      "按穿板组合图核对开孔和板厚，先固定母端，再对接公端。配用 LCR 色环时按对应孔形加工，并为面板背面的螺母与软管、面板外侧的旋转锁圈分别留出操作空间。",
    ],
    en: [
      "A PMLS female Luer mounts through the instrument panel and pairs with an LPR rotating-collar male Luer on the outside. The collar can be tightened while the external tubing stays in position.",
      "Select a tubing ID of 1.6, 2.4, or 3.2 mm for each side independently. The LPR is available in PP or PA. PMLS sizes for 1.6 and 2.4 mm tubing are available in natural PP or white PA. The 3.2 mm size is white PA. The PMLS uses a 1/4-28 UNF mounting thread and matching nut for panel thicknesses up to 3.5 mm.",
      "Check the cutout and panel thickness against the assembly drawing. Secure the female fitting before mating it with the male end. When using an LCR identification ring, use the specified cutout and leave access for the nut and tubing behind the panel and for the collar on the outside.",
    ],
  },
  "panel-fixed": {
    zh: [
      "PMLS 穿板母鲁尔固定在仪器面板上，外侧与 LPS 固定锁圈公鲁尔配合。锁紧时公端本体与锁圈一起转动，适合外接软管能够随公端旋合的布置。",
      "公母两侧可分别选择 1.6、2.4 或 3.2 mm 内径软管。LPS 公端为 PP，有本色及多种颜色。PMLS 的 1.6、2.4 mm 款可选本色 PP 或白色 PA，3.2 mm 款为白色 PA。PMLS 用 1/4-28 UNF 安装螺纹和配套螺母固定，配套板厚不超过 3.5 mm。",
      "按穿板组合图核对开孔和板厚。先固定母端，再旋合公端。为面板外侧的公端和软管保留转动余量，锁紧后确认软管走向与连接处密封，再完成外部布管固定。",
    ],
    en: [
      "A PMLS female Luer mounts through the instrument panel and pairs with an LPS fixed-collar male Luer on the outside. The male body and collar turn together during tightening, so this combination suits tubing that can turn with the male end.",
      "Select a tubing ID of 1.6, 2.4, or 3.2 mm for each side independently. The LPS is available in natural or colored PP. PMLS sizes for 1.6 and 2.4 mm tubing are available in natural PP or white PA. The 3.2 mm size is white PA. The PMLS uses a 1/4-28 UNF mounting thread and matching nut for panel thicknesses up to 3.5 mm.",
      "Check the cutout and panel thickness against the assembly drawing. Secure the female fitting before tightening the male end. Leave room for the male fitting and tubing to turn outside the panel, and check tubing routing and sealing before securing the external line.",
    ],
  },
  "female-port-plug": {
    zh: [
      "LPBL 公鲁尔堵头用于封闭备用或暂时停用的 LS 母鲁尔口。尾端拉环便于拿取并对准接口。",
      "堵头总长 14.65 mm，凸缘外径 Ø6.35 mm，提供本色 PP 或白色 PA。堵头端无软管接管规格。若同时配选 LS 母端，可按该侧软管内径选 1.6、2.4 或 3.2 mm。",
      "停流并泄压后，将堵头与母端锥面及锁合位置对正。装好后检查封堵处的密封和固定效果。",
    ],
    en: [
      "An LPBL male Luer plug closes a spare or temporarily unused LS female Luer port. The pull ring makes it easier to handle and align the plug.",
      "The plug measures 14.65 mm overall with a 6.35 mm flange OD and is available in natural PP or white PA. Tubing attaches only to the LS side. Choose an LS for 1.6, 2.4, or 3.2 mm ID tubing as needed.",
      "Stop the flow and release pressure before fitting the plug. Align the mating taper and locking features at the female port, then check sealing and retention.",
    ],
  },
};

type SingleCopy = { purpose: string; installation: string; dimensions?: string };
const singles: Record<string, Localized<SingleCopy>> = {
  LP: {
    zh: { purpose: "LP 一体式公鲁尔将鲁尔接合端与锁紧部分做成整体，便于两段软管直通对接和紧凑布管。", installation: "按软管内径核对倒刺端，再选择装配方向匹配的母鲁尔。对接时给一端留出转动空间，并检查公母锥面与软管连接的密封。" },
    en: { purpose: "The LP integral male Luer combines the mating end and the locking feature in one piece for in-line connections and compact tubing layouts.", installation: "Match the barb to the tubing ID and choose a compatible female Luer. Allow one side to turn during assembly and check the taper seal and tubing connection." },
  },
  LS: {
    zh: { purpose: "LS 普通母鲁尔一端与公鲁尔对接，另一端用倒刺连接软管，适合布置在仪器内部的直通接驳点。", installation: "根据对接时软管能否转动，配选一体式、固定锁圈或旋转锁圈公端。两边分别按软管内径选型，安装后检查锥面和倒刺端。" },
    en: { purpose: "The LS standard female Luer mates with a male Luer at one end and connects to flexible tubing at the other. It provides an in-line connection inside the instrument.", installation: "Choose an integral, fixed-collar, or rotating-collar male fitting according to whether the tubing can turn during assembly. Match the tubing ID at each end and check the taper and barb connections after assembly." },
  },
  LPR: {
    zh: { purpose: "LPR 旋转锁圈公鲁尔的锁圈可相对芯子转动，装配时可保持软管原有方向，适合短管或走向已固定的液路。", installation: "对正公母锥面，稳住芯子后拧紧锁圈。为锁圈留出操作空间，安装后检查软管是否受扭，并验证连接处密封。" },
    en: { purpose: "The LPR rotating-collar male Luer lets the collar turn independently of the stem during assembly. It suits short runs or tubing that is already secured.", installation: "Align the mating tapers, hold the stem steady, and tighten the collar. Leave access for the collar, then verify the seal and check for tubing twist." },
  },
  LPS: {
    zh: { purpose: "LPS 固定锁圈公鲁尔由芯子与锁圈组成，两者在锁合时同步转动。适合公端或配对端有转动余量的液路。", installation: "先匹配母鲁尔和两侧接管规格，布管最终固定前完成锁合。为连接处留出操作空间，装好后核对密封和软管走向。" },
    en: { purpose: "The LPS fixed-collar male Luer uses a stem and collar that turn together during tightening. It suits connections where one side has room to rotate during assembly.", installation: "Match the female fitting and both tubing sizes. Complete the connection before securing the tubing, then check the seal and tubing routing." },
  },
  PMLS: {
    zh: { purpose: "PMLS 穿板母鲁尔将可拆接的母端固定在仪器面板上。外侧与公鲁尔对接，内侧以倒刺连接软管。", dimensions: "本体使用 1/4-28 UNF 安装螺纹，配套板厚不超过 3.5 mm。", installation: "按装配图核对板厚、开孔和配套 LNS-U28 螺母。配用 LCR 色环时按完整孔形加工。固定面板端后再锁合公母鲁尔。" },
    en: { purpose: "The PMLS panel-mount female Luer provides a detachable connection at an instrument panel. Its outer end mates with a male Luer and its inner barb connects flexible tubing.", dimensions: "The mounting thread is 1/4-28 UNF for panels up to 3.5 mm thick.", installation: "Check the panel thickness, cutout, and matching LNS-U28 nut against the assembly drawing. Use the specified cutout when fitting an LCR ring. Secure the panel mount before mating the Luer ends." },
  },
  LPBL: {
    zh: { purpose: "LPBL 公鲁尔堵头用于封闭闲置的 LS 母鲁尔口，尾端拉环便于拿取。", dimensions: "堵头总长 14.65 mm，凸缘外径 Ø6.35 mm。", installation: "停流并泄压后再拆装。对正母端锥面与锁合位置，装好后检查密封与固定效果。" },
    en: { purpose: "The LPBL male Luer plug closes an unused LS female Luer port. Its pull ring makes the plug easier to handle.", dimensions: "The plug is 14.65 mm long with a 6.35 mm flange OD.", installation: "Stop the flow and release pressure before installing or removing the plug. Align the taper and locking features, then verify sealing and retention." },
  },
  LSL: {
    zh: { purpose: "LSL 是固定式公鲁尔芯子，与 LPT 锁圈配成固定锁圈公鲁尔。芯子一侧为鲁尔锥面，另一侧为软管倒刺。", installation: "先按软管内径选芯子，配装时对正芯子与锁圈的固定点，再核对母端配合并检查装配密封。" },
    en: { purpose: "The LSL male stem pairs with an LPT collar to form a fixed-collar male Luer. The stem provides the Luer taper and the tubing barb.", installation: "Select the stem for the tubing ID. Align the locating points when fitting the collar, then check the female mating end and verify sealing." },
  },
  LRL: {
    zh: { purpose: "LRL 是旋转式公鲁尔芯子，与 LPT 锁圈配成旋转锁圈公鲁尔，装配时可单独转动锁圈。", installation: "按软管内径选芯子，装好 LPT 后检查锁圈能否独立旋转。对接母端时固定芯子方向，再检查连接处密封。" },
    en: { purpose: "The LRL male stem pairs with an LPT collar to form a rotating-collar male Luer. The collar can turn independently during assembly.", installation: "Match the stem to the tubing ID. After fitting the LPT, check that the collar turns independently. Hold the stem in position when mating the female end and verify the seal." },
  },
  LPT: {
    zh: { purpose: "LPT 鲁尔锁圈用于配套 LSL 或 LRL 公鲁尔芯子。搭配 LSL 形成固定锁圈公端，搭配 LRL 形成旋转锁圈公端。", dimensions: "锁圈外径和轴向长度均为 11.0 mm。", installation: "按需要的锁圈动作选择配套芯子。组装后核对锁圈定位或转动状态，再与母端对接并检查锥面密封。" },
    en: { purpose: "The LPT locking collar fits LSL or LRL male stems. The LSL combination produces a fixed collar and the LRL combination produces a rotating collar.", dimensions: "The collar is 11.0 mm in OD and 11.0 mm long.", installation: "Choose the stem for the required collar motion. Check collar location or rotation after assembly, then mate the female end and verify the taper seal." },
  },
  LCR: {
    zh: { purpose: "LCR 色环用于识别 PMLS 穿板母鲁尔接口，便于在设备面板上区分不同液路。", dimensions: "色环外径 11.0 mm，配合孔直径 9.55 mm。", installation: "按实际 PMLS、LCR 与 LNS-U28 组合核对板厚和定位孔形。装配时先对正色环与开孔，再固定面板端。" },
    en: { purpose: "The LCR identification ring marks PMLS female Luer connections so different fluid lines can be distinguished at the panel.", dimensions: "The ring has an OD of 11.0 mm and a 9.55 mm mating hole.", installation: "Check the panel thickness and locating cutout for the selected PMLS, LCR, and LNS-U28 assembly. Align the ring with the cutout before securing the panel mount." },
  },
  LNS: {
    zh: { purpose: "LNS-U28 滚花螺母与 PMLS 穿板母鲁尔的外侧安装螺纹配合，用于夹持仪器面板。", dimensions: "螺母外径 11.0 mm，内螺纹为 1/4-28 UNF。", installation: "按实际组合图核对面板开孔与板厚，从面板背面装入螺母并保持母鲁尔方向。固定后为软管和公母端对接留出空间。" },
    en: { purpose: "The LNS-U28 knurled nut engages the external mounting thread of a PMLS female Luer to clamp it to the instrument panel.", dimensions: "The nut has an OD of 11.0 mm and a 1/4-28 UNF female thread.", installation: "Check the cutout and panel thickness against the assembly drawing. Fit the nut from behind the panel while keeping the female fitting in position. Leave room for tubing and for mating the Luer ends." },
  },
};

function list(values: readonly string[], language: PresetLanguage) {
  return values.join(language === "zh" ? "、" : ", ");
}

function tubeIds(options: readonly LuerPart[]) {
  return [...new Set(options.map(({ tube }) => tube).filter(Boolean))].sort((a, b) => Number(a) - Number(b));
}

function presetDimension(value: string, language: PresetLanguage) {
  if (language === "ru") return value.replace(".", ",").replace("mm", "мм");
  return language === "es" || language === "fr" || language === "de" || language === "it" ? value.replace(".", ",") : value;
}

function materialAndColor(options: readonly LuerPart[], language: PresetLanguage) {
  const colorNames = ({ zh: LUER_COLOR_NAMES, en: colorsEn, es: colorsEs, fr: colorsFr, ko: colorsKo, ru: colorsRu, de: colorsDe, it: colorsIt, hi: colorsHi })[language];
  const allDiameters = tubeIds(options);
  const materials = [...new Set(options.map(option => option.material))].sort((a, b) => b.localeCompare(a));
  return materials.flatMap(material => {
    const byMaterial = options.filter(option => option.material === material);
    const byColors = new Map<string, string[]>();
    const diameters = tubeIds(byMaterial);
    for (const diameter of diameters.length ? diameters : [""]) {
      const colors = list(Object.keys(colorNames)
        .filter(color => byMaterial.some(option => option.colorCode === color && option.tube === diameter))
        .map(color => colorNames[color]), language);
      const sizes = byColors.get(colors) ?? [];
      if (diameter) sizes.push(diameter);
      byColors.set(colors, sizes);
    }
    return [...byColors].map(([colors, sizes]) => {
      const sizeLabel = sizes.length === allDiameters.length ? "" : " " + list(sizes.map(size => presetDimension(size, language)), language) + presetDimension(" mm", language);
      return language === "zh" ? material + sizeLabel + "（" + colors + "）" : material + sizeLabel + " (" + colors + ")";
    });
  }).join(language === "zh" ? "。" : ". ");
}

function presetSpecifications(preset: LuerPairPreset, language: PresetLanguage, male: LuerPart[], female: LuerPart[]): Specification[] {
  const copy = (zh: string, en: string, es: string, fr: string, ko: string, ru: string, de: string, it: string, hi: string) => ({ zh, en, es, fr, ko, ru, de, it, hi })[language];
  const family = LUER_PAIR_PRESETS[preset];
  const plug = preset === "female-port-plug";
  const panel = family.female === "PMLS";
  const diameterRow = (options: LuerPart[]) => list(tubeIds(options).map(size => presetDimension(size, language)), language) + presetDimension(" mm", language);
  return [
    { label: copy("公端", "Male end", "Extremo macho", "Extrémité mâle", "수 루어", "Штекер", "Männlicher Anschluss", "Estremità maschio", "मेल सिरा"), value: familyNames[family.male][language] },
    { label: copy("公端适配软管内径", "Male-side tubing ID", "Diámetro interior del tubo del lado macho", "Diamètre intérieur du tube côté mâle", "수 루어 쪽 튜브 내경", "Внутренний диаметр трубки со стороны штекера", "Schlauchinnendurchmesser am männlichen Anschluss", "Diametro interno del tubo lato maschio", "मेल सिरे की ट्यूब का भीतरी व्यास"), value: plug ? copy("无接管端", "No tubing connection", "Sin conexión para tubo", "Sans raccordement de tube", "튜브 연결부 없음", "Без подключения трубки", "Kein Schlauchanschluss", "Nessun attacco per il tubo", "ट्यूब कनेक्शन नहीं है") : diameterRow(male) },
    { label: copy("公端材质与颜色", "Male-side materials and colors", "Materiales y colores del lado macho", "Matériaux et couleurs côté mâle", "수 루어 쪽 재질과 색상", "Материалы и цвета штекера", "Werkstoffe und Farben des männlichen Anschlusses", "Materiali e colori lato maschio", "मेल सिरे की सामग्री और रंग"), value: materialAndColor(male, language) },
    { label: copy("母端", "Female end", "Extremo hembra", "Extrémité femelle", "암 루어", "Гнездо", "Weiblicher Anschluss", "Estremità femmina", "फ़ीमेल सिरा"), value: familyNames[family.female][language] },
    { label: copy("母端适配软管内径", "Female-side tubing ID", "Diámetro interior del tubo del lado hembra", "Diamètre intérieur du tube côté femelle", "암 루어 쪽 튜브 내경", "Внутренний диаметр трубки со стороны гнезда", "Schlauchinnendurchmesser am weiblichen Anschluss", "Diametro interno del tubo lato femmina", "फ़ीमेल सिरे की ट्यूब का भीतरी व्यास"), value: diameterRow(female) },
    { label: copy("母端材质与颜色", "Female-side materials and colors", "Materiales y colores del lado hembra", "Matériaux et couleurs côté femelle", "암 루어 쪽 재질과 색상", "Материалы и цвета гнезда", "Werkstoffe und Farben des weiblichen Anschlusses", "Materiali e colori lato femmina", "फ़ीमेल सिरे की सामग्री और रंग"), value: materialAndColor(female, language) },
    ...(plug ? [
      { label: copy("堵头总长", "Plug overall length", "Longitud total del tapón", "Longueur hors tout du bouchon", "플러그 전체 길이", "Общая длина заглушки", "Gesamtlänge des Stopfens", "Lunghezza totale del tappo", "प्लग की कुल लंबाई"), value: presetDimension("14.65 mm", language) },
      { label: copy("堵头凸缘外径", "Plug flange OD", "Diámetro exterior del reborde del tapón", "Diamètre extérieur de la collerette du bouchon", "플러그 플랜지 외경", "Наружный диаметр фланца заглушки", "Flanschaußendurchmesser des Stopfens", "Diametro esterno della flangia del tappo", "प्लग के फ़्लैंज का बाहरी व्यास"), value: presetDimension("Ø6.35 mm", language) },
    ] : []),
    ...(panel ? [
      { label: copy("穿板安装螺纹", "Panel-mount thread", "Rosca de montaje en panel", "Filetage de montage sur panneau", "패널 장착 나사산", "Резьба для монтажа на панели", "Gewinde für die Schalttafelmontage", "Filettatura di montaggio a pannello", "पैनल-माउंट थ्रेड"), value: "1/4-28 UNF" },
      { label: copy("配套面板厚度", "Panel thickness", "Espesor del panel", "Épaisseur du panneau", "패널 두께", "Толщина панели", "Schalttafeldicke", "Spessore del pannello", "पैनल की मोटाई"), value: presetDimension("≤3.5 mm", language) },
      { label: copy("安装配件", "Mounting accessories", "Accesorios de montaje", "Accessoires de montage", "장착 부품", "Монтажные комплектующие", "Montagezubehör", "Accessori di montaggio", "माउंटिंग के सहायक हिस्से"), value: copy("LNS-U28 固定螺母，LCR 识别色环选配", "LNS-U28 mounting nut and optional LCR identification ring", "Tuerca de fijación LNS-U28 y anillo de identificación LCR opcional", "Écrou de fixation LNS-U28 et bague d’identification LCR en option", "LNS-U28 고정 너트 및 LCR 식별 링(선택)", "Крепёжная гайка LNS-U28 и маркировочное кольцо LCR по выбору", "Befestigungsmutter LNS-U28 und optionaler Kennzeichnungsring LCR", "Dado di fissaggio LNS-U28 e anello di identificazione LCR opzionale", "कसने के लिए LNS-U28 नट और वैकल्पिक LCR पहचान रिंग") },
    ] : []),
  ];
}

function getSingleIntroduction(option: LuerPart, language: Language): Paragraphs {
  const copy = singles[option.family][language];
  const material = materialAndColor([option], language);
  const { model, tube } = option;
  const specification = language === "zh"
    ? model + " 为 " + material + (tube ? "，适配 " + tube + " mm 内径软管。" : "。")
    : model + " uses " + material + (tube ? " and fits " + tube + " mm ID tubing." : ".");
  return [copy.purpose, copy.dimensions ? specification + (language === "zh" ? "" : " ") + copy.dimensions : specification, copy.installation];
}

export function getLuerDetailPresentation(model: string, locale: string, preset?: LuerPairPreset): {
  introductionParagraphs: readonly string[];
  specifications?: Specification[];
} | undefined {
  const language = locale === "zh-CN" ? "zh" : locale;
  if (language !== "zh" && language !== "en" && !((language === "es" || language === "fr" || language === "ko" || language === "ru" || language === "de" || language === "it" || language === "hi") && preset)) return undefined;
  const productTypeId = "luer-fittings";
  const option = getLuerPairConfig({ model, productTypeId }, language === "de" || language === "it" || language === "hi" ? "en" : language)?.base;
  if (!option || !singles[option.family]) return undefined;

  const selection = getLuerSeriesPairConfig({ productTypeId }, language, preset);
  if (preset && selection?.base.family === option.family) {
    return {
      introductionParagraphs: language === "es" ? fittingCategoryDetailCopyEs.luer[preset] : language === "fr" ? fittingCategoryDetailCopyFr.luer[preset] : language === "ko" ? fittingCategoryDetailCopyKo.luer[preset] : language === "ru" ? fittingCategoryDetailCopyRu.luer[preset] : language === "de" ? fittingCategoryDetailCopyDe.luer[preset] : language === "it" ? fittingCategoryDetailCopyIt.luer[preset] : language === "hi" ? fittingCategoryDetailCopyHi.luer[preset] : presetIntroductions[preset][language],
      specifications: presetSpecifications(preset, language, selection.males, selection.females),
    };
  }
  return language === "zh" || language === "en" ? { introductionParagraphs: getSingleIntroduction(option, language) } : undefined;
}
