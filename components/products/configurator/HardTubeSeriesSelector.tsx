"use client";

import { Fragment, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import {
  formatTubeDiameters,
  hardTubeProductCodeText,
  type HardTubeAccessory,
} from "@/data/products/configurator/hard-tube-accessories";
import {
  getHardTubeAccessoryCopy,
  getHardTubeColorLabel,
  getHardTubeMaterialLabel,
} from "@/data/products/configurator/hard-tube-accessories.intl";
import {
  buildHardTubeSeriesDiameterSelection,
  getHardTubeSeriesAccessoryConfig,
  hardTubeSeriesAccessoryLabel,
  matchingHardTubeSeriesAccessories,
  pickHardTubeSeriesAccessory,
  type HardTubeSeriesChoice,
  type HardTubeSeriesLocale,
} from "@/data/products/configurator/hard-tube-series-configuration";
import {
  getStandaloneDimensionValues,
  pickStandaloneDimension,
  type StandaloneFittingOption,
  type StandaloneFittingSelection,
} from "@/data/products/configurator/standalone-fitting-selection";
import washerPreviews from "@/data/products/configurator/hard-tube-washer-previews.generated.json";
import { normalizeDrawingTypes, type CadDrawingType } from "@/data/products/detail/drawing-requirements";
import { fittingText } from "@/data/products/detail/fitting-ui.intl";
import ConfiguratorButton from "./ConfiguratorButton";
import ConfiguratorDialogFrame from "./ConfiguratorDialogFrame";
import DrawingRequirements from "./DrawingRequirements";
import ProductCadViewer from "@/components/products/detail/ProductCadViewer";
import { getCl1MatingFittings } from "@/data/products/configurator/hard-tube-ring-series";
import { getHardTubeSeriesCadProps, getHardTubeSeriesSelectionAssets } from "@/data/products/detail/hard-tube-series-resources";
import shared from "./QuickConnectPairSelector.module.css";
import luerLayout from "./LuerPairSelector.module.css";
import styles from "./HardTubeSeriesSelector.module.css";

type Props = {
  series: string;
  config: StandaloneFittingSelection;
  locale?: HardTubeSeriesLocale;
  initialChoice: HardTubeSeriesChoice;
  drawingTypes: CadDrawingType[];
  isAdded: (choice: HardTubeSeriesChoice, drawings: CadDrawingType[]) => boolean;
  onAdd: (choice: HardTubeSeriesChoice, drawings: CadDrawingType[]) => void;
  onConfirm: (choice: HardTubeSeriesChoice, drawings: CadDrawingType[]) => void;
  onClose: () => void;
};

function SelectionRow({ label, children, description }: { label: string; children: ReactNode; description?: string }) {
  const descriptionId = useId();
  return (
    <div className={shared.row} role="group" aria-label={label} aria-describedby={description ? descriptionId : undefined}>
      <span className={shared.rowLabel}>{label}</span>
      <div className={shared.chips}>{children}</div>
      {description !== undefined && (
        <p id={descriptionId} className={styles.tubeOdNote} aria-live="polite">{description}</p>
      )}
    </div>
  );
}

function SelectionChip({ selected, onClick, children }: {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button type="button" className={selected ? shared.chipActive : shared.chip}
      aria-pressed={selected} onClick={onClick}>
      {children}
    </button>
  );
}

const selectorCopy = {
  zh: {
    title: (series: string, isKit: boolean) => {
      if (isKit) return series + " 卡环套件选型";
      if (series === "HSF6") return series + " 卡环接头选型";
      if (series === "HFL6-U40") return series + " 微型卡环接头选型";
      if (series.startsWith("HBL")) return series + " 堵头选型";
      return series + " 系列接头选型";
    },
    intro: (isKit: boolean, series: string) => {
      if (isKit) return "先选接头系列，再按硬管外径选择套件。";
      if (series === "HSF6") return "先确认端口螺纹，再选择接头材质和硬管外径。可一并选配 CL-1S 卡环套件。";
      if (series === "HFL6-U40") return "请核对 6-40 UNF 端口螺纹和 1.6 mm 硬管外径。CL-1X-16 卡环套件请另选。";
      if (series.startsWith("HBL")) return "请按端口螺纹及材质要求选择堵头规格。";
      return "请核对端口及管路尺寸，选择接头规格。可选配件会随所选型号更新。";
    },
    close: "关闭选型", adjust: "加入清单后可调整数量。", unavailable: "该系列暂无可选型号。",
    add: "加入清单", added: "已加入清单", confirm: "保存配置", mode: "选型方式",
    pair: (label: string) => "接头与" + label, only: "仅选接头",
    kitPair: "套件与接头", kitOnly: "仅选套件", fittingOptions: "接头螺纹和材质",
    choose: (isKit: boolean) => isKit ? "套件规格" : "接头规格",
    accessory: (label: string) => "配套" + label, accessoryMaterial: (label: string) => label + "材质",
    noAccessory: (label: string) => "所选管外径暂无匹配的" + label + "。",
    lookup: "按型号或商品编码查找", example: "例如 ", matches: "匹配型号", noMatch: "未找到匹配的型号。",
    result: "所选配置", selectedOd: "硬管外径", parts: "所选部件", part: "部件", model: "型号", code: "商品编码",
    fitting: "接头", kit: "卡环套件",
    viewModel: "查看 3D 模型", closeModel: "返回产品预览",
    ringReference: "外观以同系列 PEEK 接头为参考，内部尺寸请查看所选型号的图纸。", ferrulePreview: "配套卡箍型号见部件清单。",
  },
  en: {
    title: (series: string, isKit: boolean) => series + (isKit ? " Compression Ring Kit Selector" : series === "HSF6" ? " Compression Ring Fitting Selector" : " Series Fitting Selector"),
    intro: (isKit: boolean) => isKit ? "Select the kit by mating fitting and tube OD." : "Select the fitting specifications and any matching accessory.",
    close: "Close fitting selector", adjust: "Adjust quantities in your list.", unavailable: "No fitting models are available for this series.",
    add: "Add to List", added: "Added to List", confirm: "Confirm configuration", mode: "Selection mode",
    pair: (label: string) => "Fitting with " + label, only: "Fitting only",
    kitPair: "Kit with fitting", kitOnly: "Kit only", fittingOptions: "Mating fitting thread and material",
    choose: (isKit: boolean) => isKit ? "Choose kit specifications" : "Choose fitting specifications",
    accessory: (label: string) => "Choose a matching " + label.toLowerCase(), accessoryMaterial: (label: string) => label + " material",
    noAccessory: (label: string) => "No matching " + label.toLowerCase() + " is available for this tube OD.",
    lookup: "Know the fitting model or product code?", example: "e.g. ", matches: "Matching models", noMatch: "No model in this series matches your search.",
    result: "Selected configuration", selectedOd: "Selected Tube OD", parts: "Selected parts", part: "Part", model: "Model", code: "Product code",
    fitting: "Fitting", kit: "Compression ring kit",
    viewModel: "View 3D model", closeModel: "Back to rendered views",
    ringReference: "Exterior reference from the same PEEK series. See the selected model’s drawing for internal dimensions.", ferrulePreview: "Fitting shown. See the parts list for the matching ferrule.",
  },
  es: {
    title: (series: string, isKit: boolean) => (isKit ? "Selección del kit de anillo de compresión " : series === "HSF6" ? "Selección del racor de anillo de compresión " : "Selección de racores de la serie ") + series,
    intro: (isKit: boolean) => isKit ? "Seleccione el kit según el racor compatible y el diámetro exterior del tubo." : "Seleccione las especificaciones del racor y los accesorios compatibles.",
    close: "Cerrar selección de racores", adjust: "Ajuste las cantidades en su lista.", unavailable: "No hay modelos disponibles para esta serie.",
    add: "Añadir a la lista", added: "Añadido a la lista", confirm: "Confirmar configuración", mode: "Modo de selección",
    pair: (label: string) => "Racor con " + label.toLowerCase(), only: "Solo el racor",
    kitPair: "Kit con racor", kitOnly: "Solo el kit", fittingOptions: "Rosca y material del racor compatible",
    choose: (isKit: boolean) => isKit ? "Seleccionar las especificaciones del kit" : "Seleccionar las especificaciones del racor",
    accessory: (label: string) => label + " compatible", accessoryMaterial: (label: string) => "Material del accesorio: " + label.toLowerCase(),
    noAccessory: (label: string) => "No hay un accesorio compatible con este diámetro exterior de tubo: " + label.toLowerCase() + ".",
    lookup: "¿Conoce el modelo o el código de producto?", example: "p. ej. ", matches: "Modelos coincidentes", noMatch: "Ningún modelo de esta serie coincide con su búsqueda.",
    result: "Configuración seleccionada", selectedOd: "Diámetro exterior del tubo seleccionado", parts: "Piezas seleccionadas", part: "Pieza", model: "Modelo", code: "Código de producto",
    fitting: "Racor", kit: "Kit de anillo de compresión",
    viewModel: "Ver modelo 3D", closeModel: "Volver a las vistas del producto",
    ringReference: "Referencia del exterior en PEEK de la misma serie. Consulte el plano del modelo seleccionado para conocer las dimensiones internas.", ferrulePreview: "La imagen muestra el racor. Consulte la lista de piezas para identificar la virola compatible.",
  },
  fr: {
    title: (series: string, isKit: boolean) => (isKit ? "Sélection du kit de bague de compression " : series === "HSF6" ? "Sélection du raccord à bague de compression " : "Sélection des raccords de la série ") + series,
    intro: (isKit: boolean) => isKit ? "Sélectionnez le kit selon le raccord compatible et le diamètre extérieur du tube." : "Sélectionnez les caractéristiques du raccord et les accessoires compatibles.",
    close: "Fermer le sélecteur de raccords", adjust: "Modifiez les quantités dans votre liste.", unavailable: "Aucun modèle de raccord n’est disponible dans cette série.",
    add: "Ajouter à la liste", added: "Ajouté à la liste", confirm: "Confirmer la configuration", mode: "Mode de sélection",
    pair: (label: string) => "Raccord avec " + label.toLowerCase(), only: "Raccord seul",
    kitPair: "Kit avec raccord", kitOnly: "Kit seul", fittingOptions: "Filetage et matériau du raccord compatible",
    choose: (isKit: boolean) => isKit ? "Choisir les caractéristiques du kit" : "Choisir les caractéristiques du raccord",
    accessory: (label: string) => label + " compatible", accessoryMaterial: (label: string) => "Matériau de l’accessoire : " + label.toLowerCase(),
    noAccessory: (label: string) => "Aucun accessoire compatible avec ce diamètre extérieur de tube : " + label.toLowerCase() + ".",
    lookup: "Vous connaissez le modèle ou le code produit ?", example: "p. ex. ", matches: "Modèles correspondants", noMatch: "Aucun modèle de cette série ne correspond à votre recherche.",
    result: "Configuration sélectionnée", selectedOd: "Diamètre extérieur du tube sélectionné", parts: "Pièces sélectionnées", part: "Pièce", model: "Modèle", code: "Code produit",
    fitting: "Raccord", kit: "Kit de bague de compression",
    viewModel: "Voir le modèle 3D", closeModel: "Revenir aux vues du produit",
    ringReference: "Vue extérieure de référence pour la même série en PEEK. Consultez le plan du modèle sélectionné pour les dimensions intérieures.", ferrulePreview: "Le raccord est illustré. Consultez la liste des pièces pour identifier la férule compatible.",
  },
  ko: {
    title: (series: string, isKit: boolean) => series + (isKit ? " 압축 링 키트 선택" : series === "HSF6" ? " 압축 링 피팅 선택" : " 시리즈 피팅 선택"),
    intro: (isKit: boolean) => isKit ? "호환 피팅과 튜브 외경에 맞는 키트를 선택하세요." : "피팅 규격과 함께 사용할 호환 부품을 선택하세요.",
    close: "피팅 선택 창 닫기", adjust: "목록에서 수량을 조정할 수 있습니다.", unavailable: "이 시리즈에는 선택할 수 있는 피팅 모델이 없습니다.",
    add: "목록에 추가", added: "목록에 추가됨", confirm: "구성 확정", mode: "선택 방식",
    pair: (label: string) => "피팅과 " + label, only: "피팅만 선택",
    kitPair: "키트와 피팅", kitOnly: "키트만 선택", fittingOptions: "호환 피팅의 나사 규격과 재질",
    choose: (isKit: boolean) => isKit ? "키트 규격 선택" : "피팅 규격 선택",
    accessory: (label: string) => "호환 " + label + " 선택", accessoryMaterial: (label: string) => label + " 재질",
    noAccessory: (label: string) => "이 튜브 외경에 맞는 부품이 없습니다 (" + label + ").",
    lookup: "피팅 모델명이나 제품 코드를 알고 계신가요?", example: "예: ", matches: "일치하는 모델", noMatch: "이 시리즈에서 검색 조건에 맞는 모델을 찾지 못했습니다.",
    result: "선택한 구성", selectedOd: "선택한 튜브 외경", parts: "선택한 부품", part: "부품", model: "모델", code: "제품 코드",
    fitting: "피팅", kit: "압축 링 키트",
    viewModel: "3D 모델 보기", closeModel: "제품 이미지로 돌아가기",
    ringReference: "동일 시리즈의 PEEK 제품 외관을 참고용으로 표시합니다. 내부 치수는 선택한 모델의 도면에서 확인하세요.", ferrulePreview: "이미지는 피팅을 보여 줍니다. 호환 페룰은 부품 목록에서 확인하세요.",
  },
  ru: {
    title: (series: string, isKit: boolean) => (isKit ? "Подбор комплекта обжимного кольца " : series === "HSF6" ? "Подбор фитинга с обжимным кольцом " : "Подбор фитинга серии ") + series,
    intro: (isKit: boolean) => isKit ? "Подберите комплект по ответному фитингу и наружному диаметру трубки." : "Выберите параметры фитинга и подходящие комплектующие.",
    close: "Закрыть окно подбора фитинга", adjust: "Количество можно изменить в списке.", unavailable: "В этой серии нет доступных моделей фитингов.",
    add: "Добавить в список", added: "Добавлено в список", confirm: "Подтвердить конфигурацию", mode: "Режим подбора",
    pair: (label: string) => "Фитинг + " + label.toLowerCase(), only: "Только фитинг",
    kitPair: "Комплект с фитингом", kitOnly: "Только комплект", fittingOptions: "Резьба и материал ответного фитинга",
    choose: (isKit: boolean) => isKit ? "Выберите параметры комплекта" : "Выберите параметры фитинга",
    accessory: (label: string) => "Подходящие комплектующие · " + label.toLowerCase(), accessoryMaterial: (label: string) => "Материал · " + label.toLowerCase(),
    noAccessory: (label: string) => "Для выбранного наружного диаметра трубки нет подходящей детали (" + label.toLowerCase() + ").",
    lookup: "Знаете модель или код изделия?", example: "например, ", matches: "Подходящие модели", noMatch: "В этой серии нет моделей, соответствующих запросу.",
    result: "Выбранная конфигурация", selectedOd: "Выбранный наружный диаметр трубки", parts: "Выбранные детали", part: "Деталь", model: "Модель", code: "Код изделия",
    fitting: "Фитинг", kit: "Комплект обжимного кольца",
    viewModel: "Посмотреть 3D-модель", closeModel: "Вернуться к изображениям изделия",
    ringReference: "Для справки показан внешний вид модели из PEEK той же серии. Внутренние размеры см. на чертеже выбранной модели.", ferrulePreview: "На изображении показан фитинг. Подходящую феррулу см. в списке деталей.",
  },
  de: {
    title: (series: string, isKit: boolean) => isKit ? `Klemmringsatz ${series} auswählen` : series === "HSF6" ? `Klemmringverschraubung ${series} auswählen` : `Verschraubung der Baureihe ${series} auswählen`,
    intro: (isKit: boolean) => isKit ? "Wählen Sie den Satz nach der passenden Verschraubung und dem Rohraußendurchmesser." : "Wählen Sie die Spezifikationen der Verschraubung und passendes Zubehör.",
    close: "Auswahlfenster schließen", adjust: "Die Mengen lassen sich in der Liste ändern.", unavailable: "Für diese Baureihe sind keine Modelle verfügbar.",
    add: "Zur Liste hinzufügen", added: "Zur Liste hinzugefügt", confirm: "Konfiguration bestätigen", mode: "Auswahlmodus",
    pair: (label: string) => "Verschraubung mit " + label, only: "Nur Verschraubung",
    kitPair: "Satz mit Verschraubung", kitOnly: "Nur Satz", fittingOptions: "Gewinde und Werkstoff der passenden Verschraubung",
    choose: (isKit: boolean) => isKit ? "Spezifikationen des Satzes wählen" : "Spezifikationen der Verschraubung wählen",
    accessory: (label: string) => "Passendes Zubehör wählen · " + label, accessoryMaterial: (label: string) => "Werkstoff · " + label,
    noAccessory: (label: string) => "Für diesen Rohraußendurchmesser ist kein passendes Zubehör verfügbar (" + label + ").",
    lookup: "Kennen Sie das Modell oder die Artikelnummer?", example: "z. B. ", matches: "Passende Modelle", noMatch: "Kein Modell dieser Baureihe entspricht Ihrer Suche.",
    result: "Gewählte Konfiguration", selectedOd: "Gewählter Rohraußendurchmesser", parts: "Gewählte Teile", part: "Teil", model: "Modell", code: "Artikelnummer",
    fitting: "Verschraubung", kit: "Klemmringsatz",
    viewModel: "3D-Modell ansehen", closeModel: "Zurück zu den Produktansichten",
    ringReference: "Die Außenansicht zeigt eine Ausführung aus PEEK derselben Baureihe. Die Innenmaße entnehmen Sie der Zeichnung des gewählten Modells.", ferrulePreview: "Abgebildet ist die Verschraubung. Den passenden Klemmkonus finden Sie in der Teileliste.",
  },
  it: {
    title: (series: string, isKit: boolean) => (isKit ? "Selezione del kit dell’anello di compressione " : series === "HSF6" ? "Selezione del raccordo ad anello di compressione " : "Selezione del raccordo della serie ") + series,
    intro: (isKit: boolean) => isKit ? "Scegliete il kit in base al raccordo abbinato e al diametro esterno del tubo." : "Scegliete le specifiche del raccordo e gli eventuali accessori compatibili.",
    close: "Chiudi la selezione del raccordo", adjust: "Potete modificare le quantità nella lista.", unavailable: "Per questa serie non sono disponibili modelli di raccordo.",
    add: "Aggiungi alla lista", added: "Aggiunto alla lista", confirm: "Conferma la configurazione", mode: "Modalità di selezione",
    pair: (label: string) => "Raccordo con " + label.toLowerCase(), only: "Solo raccordo",
    kitPair: "Kit con raccordo", kitOnly: "Solo kit", fittingOptions: "Filettatura e materiale del raccordo abbinato",
    choose: (isKit: boolean) => isKit ? "Scegliete le specifiche del kit" : "Scegliete le specifiche del raccordo",
    accessory: (label: string) => "Accessorio compatibile · " + label.toLowerCase(), accessoryMaterial: (label: string) => "Materiale · " + label.toLowerCase(),
    noAccessory: (label: string) => "Per questo diametro esterno del tubo non è disponibile un accessorio compatibile (" + label.toLowerCase() + ").",
    lookup: "Conoscete il modello o il codice articolo?", example: "ad es. ", matches: "Modelli corrispondenti", noMatch: "Nessun modello della serie corrisponde alla ricerca.",
    result: "Configurazione selezionata", selectedOd: "Diametro esterno del tubo selezionato", parts: "Componenti selezionati", part: "Componente", model: "Modello", code: "Codice articolo",
    fitting: "Raccordo", kit: "Kit dell’anello di compressione",
    viewModel: "Visualizza il modello 3D", closeModel: "Torna alle viste del prodotto",
    ringReference: "Vista esterna di riferimento di una versione in PEEK della stessa serie. Per le dimensioni interne consultate il disegno del modello selezionato.", ferrulePreview: "La vista mostra il raccordo. Consultate l’elenco dei componenti per l’ogiva compatibile.",
  },
  hi: {
    title: (series: string, isKit: boolean) => series + (isKit ? " कम्प्रेशन रिंग किट का चयन" : series === "HSF6" ? " कम्प्रेशन रिंग फिटिंग का चयन" : " सीरीज़ की फिटिंग का चयन"),
    intro: (isKit: boolean) => isKit ? "संगत फिटिंग और ट्यूब के बाहरी व्यास के अनुसार किट चुनें।" : "फिटिंग के विनिर्देश और संगत एक्सेसरी चुनें।",
    close: "फिटिंग चयन बंद करें", adjust: "सूची में मात्रा बदल सकते हैं।", unavailable: "इस सीरीज़ में फिटिंग का कोई मॉडल उपलब्ध नहीं है।",
    add: "सूची में जोड़ें", added: "सूची में जोड़ा गया", confirm: "कॉन्फ़िगरेशन की पुष्टि करें", mode: "चयन का तरीका",
    pair: (label: string) => label + " के साथ फिटिंग", only: "केवल फिटिंग",
    kitPair: "फिटिंग के साथ किट", kitOnly: "केवल किट", fittingOptions: "संगत फिटिंग का थ्रेड और सामग्री",
    choose: (isKit: boolean) => isKit ? "किट के विनिर्देश चुनें" : "फिटिंग के विनिर्देश चुनें",
    accessory: (label: string) => "संगत " + label + " चुनें", accessoryMaterial: (label: string) => label + " की सामग्री",
    noAccessory: (label: string) => "ट्यूब के इस बाहरी व्यास के लिए संगत " + label + " उपलब्ध नहीं है।",
    lookup: "फिटिंग का मॉडल या उत्पाद कोड पता है?", example: "जैसे ", matches: "मिलते-जुलते मॉडल", noMatch: "इस सीरीज़ में आपकी खोज से मेल खाने वाला कोई मॉडल नहीं मिला।",
    result: "चुना हुआ कॉन्फ़िगरेशन", selectedOd: "ट्यूब का चुना हुआ बाहरी व्यास", parts: "चुने गए पुर्जे", part: "पुर्जा", model: "मॉडल", code: "उत्पाद कोड",
    fitting: "फिटिंग", kit: "कम्प्रेशन रिंग किट",
    viewModel: "3D मॉडल देखें", closeModel: "उत्पाद के चित्रों पर लौटें",
    ringReference: "बाहरी रूप के संदर्भ के लिए इसी सीरीज़ का PEEK मॉडल दिखाया गया है। अंदरूनी माप के लिए चुने हुए मॉडल की ड्रॉइंग देखें।", ferrulePreview: "चित्र में फिटिंग दिखाई गई है। संगत फेरूल पुर्जों की सूची में देखें।",
  },
};

type WasherView = readonly [endX: number, axisY: number, outerSpan: number];

// Percentages of the original square fitting image, measured at the end face.
const washerViews: Partial<Record<string, readonly [WasherView, WasherView]>> = {
  "HF-M6": [[98.25, 24.56, 22], [98.38, 75.56, 22]],
  "HF-U28": [[98.13, 24.5, 23.88], [98.38, 75.5, 23.88]],
  "HFL-M6": [[89.25, 24.75, 22.38], [89.25, 75.81, 22.25]],
  "HFL-U28": [[89.38, 24.75, 24], [89.25, 75.81, 23.88]],
  "HF6-M6": [[98, 20.31, 25.5], [98, 79.56, 25.5]],
  "HF6-U28": [[98, 20.38, 27.63], [98, 79.56, 27.63]],
  "HFL6-M6": [[98.25, 28, 25.87], [98.38, 71.38, 25.37]],
  "HFL6-U28": [[98, 27.38, 27.13], [98, 70.81, 27]],
};

type WasherRender = { src: string; widthMm: number; heightMm: number };
const washerRenderByCode: Partial<Record<string, {
  side: WasherRender; section: WasherRender; angled?: WasherRender;
}>> = washerPreviews;

// The original two-view renders separate the fitting and ferrule with a white
// strip. These widths end within that strip in both views of each render.
const ferrulePreviewBodyWidths: Partial<Record<string, number>> = {
  "hn-16": 75,
  "hn-32": 77,
  "hn6-16": 72,
  "hn6-32": 74,
  hnf: 76,
  hnf6: 80,
};

function getFerrulePreviewBodyWidth(src: string) {
  const match = src.match(/\/(?:standard|compact)-ferrule-fitting\/(hn|hn6|hnf|hnf6)-(?:m6|u28)-(\d+)(?:-[a-z]+)*-main\.jpg$/);
  if (!match) return undefined;
  const [, family, diameter] = match;
  return ferrulePreviewBodyWidths[family + "-" + diameter] ?? ferrulePreviewBodyWidths[family];
}

function FittingPreview({ option, washer, fittingOnly, ringKitModel, locale }: {
  option: StandaloneFittingOption;
  washer?: HardTubeAccessory;
  fittingOnly: boolean;
  ringKitModel?: string;
  locale: HardTubeSeriesLocale;
}) {
  const bodyWidth = fittingOnly ? getFerrulePreviewBodyWidth(option.imagePath) : undefined;
  const ferruleInset = bodyWidth !== undefined ? 100 - bodyWidth : 0;
  const [family, thread] = option.model.split("-");
  const views = washerViews[`${family}-${thread}`];
  const render = washer && washerRenderByCode[washer.productCode];
  const angled = option.model === "HFL6-U40-16-PK-N" && render ? render.angled : undefined;
  const showWasher = washer && render && (views || angled);
  const isRingKit = /^CL-1[XS]-/.test(option.model);
  const hasRingRender = family === "HSF6" || isRingKit || Boolean(ringKitModel);
  const ringModel = [option.model, ringKitModel].filter(Boolean).join("--").toLowerCase();
  const ringImage = "/images/products/fittings/hard-tube-fittings/ring-preview/" + ringModel + ".webp";
  const previewClass = hasRingRender ? styles.renderedFitting : ferruleInset ? styles.fittingOnlyImage : "";
  const alt = isRingKit
    ? option.model + (locale === "zh" ? " 外观与轴向剖面" : locale === "hi" ? " का पार्श्व दृश्य और लंबाई का काट" : locale === "it" ? ", vista laterale e sezione longitudinale" : locale === "de" ? ", Seitenansicht und Längsschnitt" : locale === "ru" ? ", вид сбоку и продольный разрез" : locale === "ko" ? " 측면도 및 종단면도" : locale === "fr" ? ", vue latérale et coupe longitudinale" : locale === "es" ? ", vista lateral y sección longitudinal" : " side view and longitudinal section")
    : showWasher ? option.model + (locale === "zh" ? " 与所选垫片 " : locale === "hi" ? " और चुना हुआ वॉशर " : locale === "it" ? " e rondella selezionata " : locale === "de" ? " und gewählte Scheibe " : locale === "ru" ? " и выбранная шайба " : locale === "ko" ? " 및 선택한 와셔 " : locale === "fr" ? " et rondelle sélectionnée " : locale === "es" ? " y arandela seleccionada " : " and selected washer ") + washer.model
    : ringKitModel ? option.model + " + " + ringKitModel : option.model;
  // eslint-disable-next-line @next/next/no-img-element
  const image = <img
    className={[styles.fittingPreviewImage, previewClass].filter(Boolean).join(" ")}
    src={hasRingRender ? ringImage : option.imagePath}
    alt={alt}
    style={ferruleInset ? {
      clipPath: "inset(0 " + ferruleInset + "% 0 0)",
      transform: "translateX(" + ferruleInset / 2 + "%)",
    } : undefined}
  />;
  if (!washer || !render || !showWasher) return image;

  return (
    <div className={styles.washerStage} data-preview-washer={washer.model}>
      {image}
      {views?.map(([endX, axisY, outerSpan], index) => {
        const view = index === 0 ? "side" : "section";
        const scale = outerSpan / (thread === "M6" ? 4.6 : 5.1);
        const position = (projection: WasherRender) => ({
          left: `${endX + 1.5}%`,
          top: `${view === "section" && option.model === "HFL6-U28-32-PS-B" ? 72.3 : axisY}%`,
          width: `${projection.widthMm * scale}%`,
          height: `${projection.heightMm * scale}%`,
        });
        return (
          <Fragment key={view}>
            {view === "section" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className={styles.washerImage} src={render.side.src}
                data-washer-view="section-body" alt="" style={position(render.side)} />
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.washerImage} src={render[view].src}
              data-washer-view={view} alt="" style={position(render[view])} />
          </Fragment>
        );
      })}
      {angled && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={`${styles.washerImage} ${styles.washerImageAngled}`} src={angled.src}
          data-washer-view="angled" alt="" style={{
            width: `${angled.widthMm * 15 / 2.7}%`,
            height: `${angled.heightMm * 15 / 2.7}%`,
          }} />
      )}
    </div>
  );
}

export default function HardTubeSeriesSelector({
  series,
  config,
  locale = "en",
  initialChoice,
  drawingTypes,
  isAdded,
  onAdd,
  onConfirm,
  onClose,
}: Props) {
  const copy = selectorCopy[locale];
  const isHsf6 = series === "HSF6";
  const isKit = series === "CL-1";
  const { selection, diameters } = useMemo(() => buildHardTubeSeriesDiameterSelection(series, config), [series, config]);
  const [draft, setDraft] = useState(() => {
    const option = config.options.find(item => item.model === initialChoice.model) ?? config.options[0];
    const compatible = option && getHardTubeSeriesAccessoryConfig(series, option);
    const savedAccessory = compatible?.accessories.find(item => item.productCode === initialChoice.accessoryCode);
    const sizes = compatible?.tubeOuterDiameters ?? [];
    const diameter = sizes.find(size => size === initialChoice.tubeOuterDiameter)
      ?? sizes.find(size => savedAccessory?.tubeOuterDiameters.includes(size))
      ?? sizes[0];
    const accessory = pickHardTubeSeriesAccessory(matchingHardTubeSeriesAccessories(compatible, diameter), savedAccessory);
    const mates = isKit && option ? getCl1MatingFittings(option) : [];
    const savedMate = mates.find(fitting => fitting.model === initialChoice.matingFittingModel);
    return {
      model: option?.model ?? "",
      withAccessory: Boolean(savedAccessory || savedMate) || (isHsf6 && initialChoice.model === series),
      matingFittingModel: (savedMate ?? mates[0])?.model,
      accessoryCode: accessory?.productCode ?? null,
      diameter,
    };
  });
  const [inspectModel, setInspectModel] = useState(false);
  const [drawings, setDrawings] = useState(() => normalizeDrawingTypes(drawingTypes));
  const [lookup, setLookup] = useState("");
  const id = useId();
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    const backdrop = dialogRef.current?.parentElement;
    const background = Array.from(document.body.children)
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== backdrop)
      .map(element => ({ element, inert: element.inert }));
    background.forEach(({ element }) => { element.inert = true; });
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKey(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        "button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled)",
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = overflow;
      background.forEach(({ element, inert }) => { element.inert = inert; });
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, []);

  const option = selection.options.find(item => item.model === draft.model && diameters.get(item) === draft.diameter);
  const compatible = option && getHardTubeSeriesAccessoryConfig(series, option);
  const accessoryCopy = getHardTubeAccessoryCopy(locale);
  const accessoryLabel = compatible ? hardTubeSeriesAccessoryLabel(compatible.accessoryKind, locale) : "";
  const availableAccessories = matchingHardTubeSeriesAccessories(compatible, draft.diameter);
  const matingOptions = isKit && option ? getCl1MatingFittings(option) : [];
  const canPair = Boolean(compatible?.accessories.length || matingOptions.length);
  const withAccessory = canPair && draft.withAccessory;
  const accessory = withAccessory
    ? availableAccessories.find(item => item.productCode === draft.accessoryCode)
    : undefined;
  const matingFitting = withAccessory ? matingOptions.find(fitting => fitting.model === draft.matingFittingModel) : undefined;
  const cad = (isHsf6 || isKit) && option
    ? getHardTubeSeriesCadProps(getHardTubeSeriesSelectionAssets(option, accessory, matingFitting), locale)
    : undefined;
  const inlineCad = isHsf6 ? cad : undefined;
  const sharedTubeOds = compatible?.tubeOuterDiameters ?? [];
  let tubeOdNote = "";
  if (locale === "es" && sharedTubeOds.length > 1) {
    const sizes = new Intl.ListFormat("es", { type: "disjunction" }).format(sharedTubeOds.map(size => formatTubeDiameters([size])));
    const sharesAccessory = accessory && sharedTubeOds.every(size => accessory.tubeOuterDiameters.includes(size));
    const part = accessoryLabel.toLowerCase();
    tubeOdNote = sharesAccessory
      ? `Los tubos con un diámetro exterior de ${sizes} usan el mismo racor y el mismo accesorio (${part}).`
      : `Los tubos con un diámetro exterior de ${sizes} usan el mismo racor.`;
    if (accessory && !sharesAccessory) tubeOdNote += ` El código del accesorio (${part}) cambia según el diámetro seleccionado.`;
  } else if (locale === "fr" && sharedTubeOds.length > 1) {
    const sizes = new Intl.ListFormat("fr", { type: "disjunction" }).format(sharedTubeOds.map(size => formatTubeDiameters([size])));
    const sharesAccessory = accessory && sharedTubeOds.every(size => accessory.tubeOuterDiameters.includes(size));
    const part = accessoryLabel.toLowerCase();
    tubeOdNote = sharesAccessory
      ? `Les tubes de diamètre extérieur ${sizes} utilisent le même raccord et le même accessoire (${part}).`
      : `Les tubes de diamètre extérieur ${sizes} utilisent le même raccord.`;
    if (accessory && !sharesAccessory) tubeOdNote += ` Le code de l’accessoire (${part}) varie selon le diamètre sélectionné.`;
  } else if (locale === "ko" && sharedTubeOds.length > 1) {
    const sizes = new Intl.ListFormat("ko", { type: "disjunction" }).format(sharedTubeOds.map(size => formatTubeDiameters([size])));
    const sharesAccessory = accessory && sharedTubeOds.every(size => accessory.tubeOuterDiameters.includes(size));
    tubeOdNote = sharesAccessory
      ? `외경이 ${sizes}인 튜브에는 동일한 피팅과 호환 부품(${accessoryLabel})을 사용합니다. 두 부품의 모델 번호는 같습니다.`
      : `외경이 ${sizes}인 튜브에는 동일한 피팅을 사용합니다.`;
    if (accessory && !sharesAccessory) tubeOdNote += ` 호환 부품(${accessoryLabel})의 모델 번호는 선택한 튜브 외경에 따라 달라집니다.`;
  } else if (locale === "ru" && sharedTubeOds.length > 1) {
    const sizes = new Intl.ListFormat("ru", { type: "disjunction" }).format(sharedTubeOds.map(size => formatTubeDiameters([size])));
    const sharesAccessory = accessory && sharedTubeOds.every(size => accessory.tubeOuterDiameters.includes(size));
    tubeOdNote = sharesAccessory
      ? `Для трубок с наружным диаметром ${sizes} используется тот же фитинг и та же дополнительная деталь (${accessoryLabel.toLowerCase()}). Номера обеих деталей совпадают.`
      : `Для трубок с наружным диаметром ${sizes} используется один и тот же фитинг.`;
    if (accessory && !sharesAccessory) tubeOdNote += ` Номер дополнительной детали (${accessoryLabel.toLowerCase()}) зависит от выбранного наружного диаметра трубки.`;
  } else if (locale === "de" && sharedTubeOds.length > 1) {
    const sizes = new Intl.ListFormat("de", { type: "disjunction" }).format(sharedTubeOds.map(size => formatTubeDiameters([size])));
    const sharesAccessory = accessory && sharedTubeOds.every(size => accessory.tubeOuterDiameters.includes(size));
    tubeOdNote = sharesAccessory
      ? `Für Rohre mit ${sizes} Außendurchmesser eignen sich dieselbe Verschraubung und dasselbe Zubehör (${accessoryLabel}). Beide Teilenummern bleiben gleich.`
      : `Für Rohre mit ${sizes} Außendurchmesser eignet sich dieselbe Verschraubung.`;
    if (accessory && !sharesAccessory) tubeOdNote += ` Die Teilenummer des Zubehörs (${accessoryLabel}) richtet sich nach dem gewählten Rohraußendurchmesser.`;
  } else if (locale === "it" && sharedTubeOds.length > 1) {
    const sizes = new Intl.ListFormat("it", { type: "disjunction" }).format(sharedTubeOds.map(size => formatTubeDiameters([size])));
    const sharesAccessory = accessory && sharedTubeOds.every(size => accessory.tubeOuterDiameters.includes(size));
    tubeOdNote = sharesAccessory
      ? `Per tubi con diametro esterno di ${sizes} si usano lo stesso raccordo e lo stesso accessorio (${accessoryLabel.toLowerCase()}). I codici di entrambi i componenti restano gli stessi.`
      : `Per tubi con diametro esterno di ${sizes} si usa lo stesso raccordo.`;
    if (accessory && !sharesAccessory) tubeOdNote += ` Il codice dell’accessorio (${accessoryLabel.toLowerCase()}) varia in base al diametro esterno del tubo selezionato.`;
  } else if (locale === "hi" && sharedTubeOds.length > 1) {
    const sizes = new Intl.ListFormat("hi", { type: "disjunction" }).format(sharedTubeOds.map(size => formatTubeDiameters([size])));
    const sharesAccessory = accessory && sharedTubeOds.every(size => accessory.tubeOuterDiameters.includes(size));
    tubeOdNote = sharesAccessory
      ? `${sizes} बाहरी व्यास वाली ट्यूबों में वही फिटिंग और ${accessoryLabel} इस्तेमाल होते हैं। दोनों के पार्ट नंबर समान रहते हैं।`
      : `${sizes} बाहरी व्यास वाली ट्यूबों में वही फिटिंग इस्तेमाल होती है।`;
    if (accessory && !sharesAccessory) tubeOdNote += ` ट्यूब के चुने हुए बाहरी व्यास के साथ ${accessoryLabel} का पार्ट नंबर बदलता है।`;
  } else if (locale === "en" && sharedTubeOds.length > 1) {
    const sizes = new Intl.ListFormat(locale, { type: "disjunction" }).format(sharedTubeOds.map(size => formatTubeDiameters([size])));
    const part = accessoryLabel.toLowerCase();
    const sharesAccessory = accessory && sharedTubeOds.every(size => accessory.tubeOuterDiameters.includes(size));
    tubeOdNote = sharesAccessory
      ? `Tubing with an OD of ${sizes} uses the same fitting and ${part}. Both part numbers stay the same.`
      : `Tubing with an OD of ${sizes} uses the same fitting.`;
    if (accessory && !sharesAccessory) {
      tubeOdNote += ` The ${part} part number changes with the selected tube OD.`;
    }
  } else if (sharedTubeOds.length > 1) {
    const sizes = sharedTubeOds.map(size => size.toFixed(1)).join("、");
    tubeOdNote = `外径为 ${sizes} mm 的硬管可使用同一接头。`;
    if (accessory) {
      if (isHsf6) {
        tubeOdNote += "卡环套件须按所选外径配用。";
      } else if (sharedTubeOds.every(size => accessory.tubeOuterDiameters.includes(size))) {
        tubeOdNote += `这些外径也可使用同一${accessoryLabel}。`;
      } else {
        tubeOdNote += `${accessoryLabel}型号须按所选硬管外径核对。`;
      }
    }
  }
  const choice: HardTubeSeriesChoice | undefined = option && (!withAccessory || accessory || matingFitting)
    ? { model: option.model, accessoryCode: accessory?.productCode ?? null, tubeOuterDiameter: draft.diameter,
      matingFittingModel: matingFitting?.model }
    : undefined;
  const added = Boolean(choice && isAdded(choice, drawings));
  const query = lookup.trim().toUpperCase();
  const matches = query
    ? config.options.filter(item => item.model.toUpperCase().includes(query) || item.productCode.includes(query))
    : [];

  function chooseModel(next: StandaloneFittingOption) {
    const nextConfig = getHardTubeSeriesAccessoryConfig(series, next);
    setDraft(current => {
      const sizes = nextConfig?.tubeOuterDiameters ?? [];
      const diameter = diameters.get(next) ?? sizes.find(size => size === current.diameter) ?? sizes[0];
      const currentAccessory = compatible?.accessories.find(item => item.productCode === current.accessoryCode);
      const nextAccessory = pickHardTubeSeriesAccessory(
        matchingHardTubeSeriesAccessories(nextConfig, diameter), currentAccessory,
      );
      const mates = isKit ? getCl1MatingFittings(next) : [];
      const currentMate = matingOptions.find(fitting => fitting.model === current.matingFittingModel);
      const nextMate = mates.find(fitting => fitting.model === current.matingFittingModel)
        ?? mates.find(fitting => fitting.attributes.thread === currentMate?.attributes.thread
          && fitting.attributes.material === currentMate?.attributes.material)
        ?? mates[0];
      return { ...current, model: next.model, accessoryCode: nextAccessory?.productCode ?? null, diameter,
        matingFittingModel: nextMate?.model };
    });
    setLookup("");
  }

  return (
    <ConfiguratorDialogFrame
      dialogRef={dialogRef}
      closeRef={closeRef}
      locale={locale}
      className={`${shared.compact} ${styles.dialog}`}
      titleId={`${id}-title`}
      descriptionId={`${id}-description`}
      title={copy.title(series, isKit)}
      description={copy.intro(isKit, series)}
      closeLabel={copy.close}
      onClose={onClose}
      notice={withAccessory && !accessory && !matingFitting
        ? copy.noAccessory(isKit ? copy.fitting : accessoryLabel)
        : option ? copy.adjust : copy.unavailable}
      actions={
        <>
          <ConfiguratorButton active={added} disabled={!choice || added}
            onClick={() => { if (choice) onAdd(choice, drawings); }}>
            {added ? copy.added : copy.add}
          </ConfiguratorButton>
          <ConfiguratorButton variant="primary" disabled={!choice}
            onClick={() => { if (choice) onConfirm(choice, drawings); }}>
            {copy.confirm}
          </ConfiguratorButton>
        </>
      }
    >
      <div className={shared.body} data-hard-tube-series-selector={series}>
        {option && (
          <>
            {canPair && (
              <div className={shared.selectionMode} role="group" aria-label={copy.mode}>
                <span className={shared.rowLabel}>{copy.mode}</span>
                <div className={shared.chips}>
                  <SelectionChip selected={withAccessory}
                    onClick={() => setDraft(current => ({ ...current, withAccessory: true }))}>
                    {isKit ? copy.kitPair : copy.pair(accessoryLabel)}
                  </SelectionChip>
                  <SelectionChip selected={!withAccessory}
                    onClick={() => setDraft(current => ({ ...current, withAccessory: false }))}>
                    {isKit ? copy.kitOnly : copy.only}
                  </SelectionChip>
                </div>
              </div>
            )}
            <div className={shared.columns}>
              <section className={shared.picker} aria-labelledby={`${id}-fitting`}>
                <h3 className={styles.sectionTitle} id={`${id}-fitting`}>{copy.choose(isKit)}</h3>
                <div className={shared.rows}>
                  {config.dimensions.map(field => {
                    if (field.key === "family") return null;
                    const values = getStandaloneDimensionValues(selection, option, field.key);
                    if (!values.length || (field.key === "variant" && values.length === 1)) return null;
                    return (
                      <SelectionRow key={field.key} label={locale === "zh" && field.key === "tube" ? copy.selectedOd : fittingText(field.label, locale)}
                        description={field.key === "tube" ? tubeOdNote : undefined}>
                        {values.map(value => (
                          <SelectionChip key={value} selected={option.attributes[field.key] === value}
                            onClick={() => chooseModel(pickStandaloneDimension(selection, option, field.key, value))}>
                            {fittingText(value, locale)}
                          </SelectionChip>
                        ))}
                      </SelectionRow>
                    );
                  })}
                </div>

                {isKit && withAccessory && (
                  <div className={shared.rows}>
                    <SelectionRow label={copy.fittingOptions}>
                      {matingOptions.map(fitting => (
                        <SelectionChip key={fitting.model} selected={matingFitting?.model === fitting.model}
                          onClick={() => setDraft(current => ({ ...current, matingFittingModel: fitting.model }))}>
                          {fitting.attributes.thread} · {getHardTubeMaterialLabel(fitting.attributes.material, locale)}
                        </SelectionChip>
                      ))}
                    </SelectionRow>
                  </div>
                )}
                {withAccessory && compatible && (
                  <section className={styles.accessories} aria-labelledby={`${id}-accessories`}>
                    <h4 className={styles.sectionTitle} id={`${id}-accessories`}>{copy.accessory(accessoryLabel)}</h4>
                    <div className={shared.rows}>
                      {availableAccessories.length > 0 ? (
                        <SelectionRow label={copy.accessoryMaterial(accessoryLabel)}>
                          {availableAccessories.map(item => (
                            <SelectionChip key={item.productCode} selected={accessory?.productCode === item.productCode}
                              onClick={() => setDraft(current => ({ ...current, accessoryCode: item.productCode }))}>
                              {getHardTubeMaterialLabel(item.material, locale)}
                              {item.kind === "卡箍" ? ` · ${getHardTubeColorLabel(item.color, locale)}` : ""}
                            </SelectionChip>
                          ))}
                        </SelectionRow>
                      ) : <p className={shared.hint}>{copy.noAccessory(accessoryLabel)}</p>}
                    </div>
                  </section>
                )}

                <div className={shared.lookup}>
                  <label htmlFor={`${id}-model`}>{copy.lookup}</label>
                  <input id={`${id}-model`} type="search" value={lookup} autoComplete="off" spellCheck={false}
                    placeholder={copy.example + option.model}
                    onChange={event => {
                      const value = event.currentTarget.value;
                      const exact = value.trim().toUpperCase();
                      const match = config.options.find(item =>
                        item.model.toUpperCase() === exact || item.productCode === exact,
                      );
                      if (match) chooseModel(match);
                      else setLookup(value);
                    }}
                    onKeyDown={event => {
                      if (event.key === "Enter" && matches.length) {
                        event.preventDefault();
                        chooseModel(matches[0]);
                      } else if (event.key === "Escape" && lookup) {
                        event.preventDefault();
                        setLookup("");
                      }
                    }} />
                  {matches.length > 0 && (
                    <div className={shared.suggestions} aria-label={copy.matches} role="group">
                      {matches.slice(0, 6).map(item => (
                        <button type="button" key={item.model} className={shared.suggestion} onClick={() => chooseModel(item)}>
                          {item.model}
                        </button>
                      ))}
                    </div>
                  )}
                  {query && !matches.length && <p className={shared.lookupStatusError} role="status">{copy.noMatch}</p>}
                </div>
              </section>
              <section className={`${shared.result} ${styles.result}`} aria-labelledby={`${id}-result`}>
                <DrawingRequirements locale={locale} value={drawings} onChange={setDrawings} />
                <h3 className={styles.sectionTitle} id={`${id}-result`}>{copy.result}</h3>
                {draft.diameter !== undefined && (
                  <p className={styles.selectedTubeOd} aria-live="polite">{copy.selectedOd} · {formatTubeDiameters([draft.diameter])}</p>
                )}
                <figure className={styles.preview}>
                  {inlineCad && inspectModel ? <ProductCadViewer {...inlineCad} active externalResourceTabs /> : (
                    <FittingPreview option={matingFitting ?? option} locale={locale} washer={accessory?.kind === "垫片" ? accessory : undefined}
                      ringKitModel={matingFitting ? option.model : accessory?.kind === "卡环组件" ? accessory.model : undefined}
                      fittingOnly={compatible?.accessoryKind === "卡箍" && !withAccessory} />
                  )}
                  {inlineCad && <ConfiguratorButton onClick={() => setInspectModel(value => !value)} aria-pressed={inspectModel}>
                    {inspectModel ? copy.closeModel : copy.viewModel}
                  </ConfiguratorButton>}
                  {(isHsf6 || matingFitting) && !cad && <figcaption className={luerLayout.previewNote}>{copy.ringReference}</figcaption>}
                  {accessory?.kind === "卡箍" && <figcaption className={luerLayout.previewNote}>{copy.ferrulePreview}</figcaption>}
                </figure>
                <table className={luerLayout.partsTable} aria-label={copy.parts} aria-live="polite">
                  <thead>
                    <tr><th scope="col">{copy.part}</th><th scope="col">{copy.model}</th><th scope="col">{copy.code}</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>{isKit ? copy.kit : copy.fitting}</td><td>{option.model}</td><td>{option.productCode}</td></tr>
                    {matingFitting && (
                      <tr><td>{copy.fitting}</td><td>{matingFitting.model}</td><td>{matingFitting.productCode}</td></tr>
                    )}
                    {accessory && (
                      <tr><td>{accessoryLabel}</td><td>{accessory.model}</td>
                        <td>{hardTubeProductCodeText(accessory, accessoryCopy.pendingCode)}</td></tr>
                    )}
                  </tbody>
                </table>
              </section>
            </div>
          </>
        )}
      </div>
    </ConfiguratorDialogFrame>
  );
}
