"use client";

import ConfiguratorButton from "@/components/products/configurator/ConfiguratorButton";
import { hardTubeSeriesAccessoryLabel, type resolveHardTubeSeriesChoice } from "@/data/products/configurator/hard-tube-series-configuration";
import { getHardTubeSeriesSelectionAssets, getHardTubeSeriesCadProps } from "@/data/products/detail/hard-tube-series-resources";
import FittingResourceViewer, { type FittingDrawing, type FittingModelSource } from "./FittingResourceViewer";
import ProductResourceSelector, { type ProductResourceSelection } from "./ProductResourceSelector";
import styles from "./HardTubeSeriesResources.module.css";

type Props = {
  selection: ProductResourceSelection;
  selected: ReturnType<typeof resolveHardTubeSeriesChoice>;
  tubeOuterDiameter?: number;
  active: boolean;
  onNew: () => void;
  analyticsProductId?: string;
  locale?: string;
  referenceDrawings?: FittingDrawing[];
};

export default function HardTubeSeriesResources({
  selection, selected, tubeOuterDiameter, active, onNew, analyticsProductId, locale = "en", referenceDrawings,
}: Props) {
  const text = locale === "zh" ? {
    empty: "添加并确认配置后，即可查看对应的二维图纸和 3D 模型。", add: "新增配置",
    saved: "已保存的配置", fitting: "接头", kit: "卡环套件", matingFitting: "配套接头", od: "接管外径", mode: "选型方式", fittingOnly: "仅接头",
    fittingDrawing: "接头图纸", kitDrawing: "套件图纸", seriesDrawing: "系列参考图纸", accessoryDrawing: (label: string) => label + "图纸",
    drawingNote: "请按所选接头型号核对图纸中对应的尺寸。",
    noDrawing: "所选接头暂无公开二维图纸。", noModel: "所选接头暂无公开 3D 模型，请查看对应图纸。",
    noAccessoryModel: (label?: string) => "所选" + label + "暂无公开 3D 模型，预览显示接头本体。",
  } : locale === "es" ? {
    empty: "Añada y confirme una configuración para ver su plano 2D y su modelo 3D.", add: "Añadir configuración",
    saved: "Configuraciones guardadas", fitting: "Racor", kit: "Kit de anillo de compresión", matingFitting: "Racor compatible", od: "Diámetro exterior del tubo seleccionado", mode: "Modo de selección", fittingOnly: "Solo el racor",
    fittingDrawing: "Plano del racor", kitDrawing: "Plano del kit", seriesDrawing: "Plano de referencia de la serie", accessoryDrawing: (label: string) => "Plano del accesorio: " + label.toLowerCase(),
    drawingNote: "Plano de referencia de la serie. Compruebe qué dimensiones corresponden al racor seleccionado.",
    noDrawing: "No hay un plano 2D público para el racor seleccionado.", noModel: "No hay un modelo 3D público para el racor seleccionado.",
    noAccessoryModel: (label?: string) => `El accesorio seleccionado (${label?.toLowerCase()}) no tiene un modelo 3D público para este racor. La vista previa muestra el cuerpo del racor.`,
  } : locale === "fr" ? {
    empty: "Ajoutez et confirmez une configuration pour afficher son plan 2D et son modèle 3D.", add: "Ajouter une configuration",
    saved: "Configurations enregistrées", fitting: "Raccord", kit: "Kit de bague de compression", matingFitting: "Raccord compatible", od: "Diamètre extérieur du tube sélectionné", mode: "Mode de sélection", fittingOnly: "Raccord seul",
    fittingDrawing: "Plan du raccord", kitDrawing: "Plan du kit", seriesDrawing: "Plan de référence de la série", accessoryDrawing: (label: string) => "Plan de l’accessoire : " + label.toLowerCase(),
    drawingNote: "Plan de référence de la série. Vérifiez les cotes qui s’appliquent au raccord sélectionné.",
    noDrawing: "Aucun plan 2D public n’est disponible pour le raccord sélectionné.", noModel: "Aucun modèle 3D public n’est disponible pour le raccord sélectionné.",
    noAccessoryModel: (label?: string) => `Aucun modèle 3D public de l’accessoire sélectionné (${label?.toLowerCase()}) n’est disponible pour ce raccord. L’aperçu montre le corps du raccord.`,
  } : locale === "ko" ? {
    empty: "구성을 추가하고 확정하면 해당 2D 도면과 3D 모델을 볼 수 있습니다.", add: "구성 추가",
    saved: "저장한 구성", fitting: "피팅", kit: "압축 링 키트", matingFitting: "호환 피팅", od: "선택한 튜브 외경", mode: "선택 방식", fittingOnly: "피팅만 선택",
    fittingDrawing: "피팅 도면", kitDrawing: "키트 도면", seriesDrawing: "시리즈 참조 도면", accessoryDrawing: (label: string) => label + " 도면",
    drawingNote: "시리즈 참조 도면입니다. 선택한 피팅에 해당하는 치수를 확인하세요.",
    noDrawing: "선택한 피팅의 공개 2D 도면이 없습니다.", noModel: "선택한 피팅의 공개 3D 모델이 없습니다.",
    noAccessoryModel: (label?: string) => `선택한 부품(${label})과 이 피팅의 조합에 대한 공개 3D 모델이 없습니다. 미리 보기에는 피팅 본체가 표시됩니다.`,
  } : locale === "ru" ? {
    empty: "Добавьте и подтвердите конфигурацию, чтобы посмотреть её 2D-чертёж и 3D-модель.", add: "Добавить конфигурацию",
    saved: "Сохранённые конфигурации", fitting: "Фитинг", kit: "Комплект обжимного кольца", matingFitting: "Ответный фитинг", od: "Выбранный наружный диаметр трубки", mode: "Режим подбора", fittingOnly: "Только фитинг",
    fittingDrawing: "Чертёж фитинга", kitDrawing: "Чертёж комплекта", seriesDrawing: "Справочный чертёж серии", accessoryDrawing: (label: string) => "Чертёж детали · " + label.toLowerCase(),
    drawingNote: "Справочный чертёж серии. Проверьте, какие размеры относятся к выбранному фитингу.",
    noDrawing: "Для выбранного фитинга нет общедоступного 2D-чертежа.", noModel: "Для выбранного фитинга нет общедоступной 3D-модели.",
    noAccessoryModel: (label?: string) => `Для выбранной детали (${label?.toLowerCase()}) в сочетании с этим фитингом нет общедоступной 3D-модели. На экране показан корпус фитинга.`,
  } : locale === "de" ? {
    empty: "Fügen Sie eine Konfiguration hinzu und bestätigen Sie sie, um ihre 2D-Zeichnung und ihr 3D-Modell anzuzeigen.", add: "Konfiguration hinzufügen",
    saved: "Gespeicherte Konfigurationen", fitting: "Verschraubung", kit: "Klemmringsatz", matingFitting: "Passende Verschraubung", od: "Gewählter Rohraußendurchmesser", mode: "Auswahlmodus", fittingOnly: "Nur Verschraubung",
    fittingDrawing: "Zeichnung der Verschraubung", kitDrawing: "Zeichnung des Satzes", seriesDrawing: "Referenzzeichnung der Baureihe", accessoryDrawing: (label: string) => "Zeichnung · " + label,
    drawingNote: "Referenzzeichnung der Baureihe. Prüfen Sie, welche Maße für die gewählte Verschraubung gelten.",
    noDrawing: "Für die gewählte Verschraubung ist keine öffentliche 2D-Zeichnung verfügbar.", noModel: "Für die gewählte Verschraubung ist kein öffentliches 3D-Modell verfügbar.",
    noAccessoryModel: (label?: string) => `Für das gewählte Zubehör (${label}) ist in Kombination mit dieser Verschraubung kein öffentliches 3D-Modell verfügbar. Die Vorschau zeigt den Grundkörper der Verschraubung.`,
  } : locale === "it" ? {
    empty: "Aggiungete e confermate una configurazione per vedere il relativo disegno 2D e il modello 3D.", add: "Aggiungi configurazione",
    saved: "Configurazioni salvate", fitting: "Raccordo", kit: "Kit dell’anello di compressione", matingFitting: "Raccordo abbinato", od: "Diametro esterno del tubo selezionato", mode: "Modalità di selezione", fittingOnly: "Solo raccordo",
    fittingDrawing: "Disegno del raccordo", kitDrawing: "Disegno del kit", seriesDrawing: "Disegno di riferimento della serie", accessoryDrawing: (label: string) => "Disegno dell’accessorio · " + label.toLowerCase(),
    drawingNote: "Disegno di riferimento della serie. Verificate quali quote si applicano al raccordo selezionato.",
    noDrawing: "Non è disponibile un disegno 2D pubblico del raccordo selezionato.", noModel: "Non è disponibile un modello 3D pubblico del raccordo selezionato.",
    noAccessoryModel: (label?: string) => `Non è disponibile un modello 3D pubblico dell’accessorio selezionato (${label?.toLowerCase()}) per questo raccordo. L’anteprima mostra il corpo del raccordo.`,
  } : locale === "hi" ? {
    empty: "2D ड्रॉइंग और 3D मॉडल देखने के लिए कॉन्फ़िगरेशन जोड़ें और उसकी पुष्टि करें।", add: "कॉन्फ़िगरेशन जोड़ें",
    saved: "सेव किए गए कॉन्फ़िगरेशन", fitting: "फिटिंग", kit: "कम्प्रेशन रिंग किट", matingFitting: "संगत फिटिंग", od: "ट्यूब का चुना हुआ बाहरी व्यास", mode: "चयन का तरीका", fittingOnly: "केवल फिटिंग",
    fittingDrawing: "फिटिंग की ड्रॉइंग", kitDrawing: "किट की ड्रॉइंग", seriesDrawing: "सीरीज़ की संदर्भ ड्रॉइंग", accessoryDrawing: (label: string) => label + " की ड्रॉइंग",
    drawingNote: "यह सीरीज़ की संदर्भ ड्रॉइंग है। देखें कि कौन-से माप आपकी चुनी हुई फिटिंग पर लागू होते हैं।",
    noDrawing: "चुनी हुई फिटिंग की सार्वजनिक 2D ड्रॉइंग उपलब्ध नहीं है।", noModel: "चुनी हुई फिटिंग का सार्वजनिक 3D मॉडल उपलब्ध नहीं है।",
    noAccessoryModel: (label?: string) => `इस फिटिंग के साथ चुनी गई एक्सेसरी (${label}) का सार्वजनिक 3D मॉडल उपलब्ध नहीं है। प्रीव्यू में फिटिंग की बॉडी दिखती है।`,
  } : {
    empty: "Add and confirm a configuration to view its 2D drawing and 3D model.", add: "Add configuration",
    saved: "Saved configurations", fitting: "Fitting", kit: "Compression ring kit", matingFitting: "Mating fitting", od: "Selected Tube OD", mode: "Selection mode", fittingOnly: "Fitting only",
    fittingDrawing: "Fitting drawing", kitDrawing: "Kit drawing", seriesDrawing: "Series reference drawing", accessoryDrawing: (label: string) => label + " drawing",
    drawingNote: "Series reference drawing. Check which dimensions apply to your selected fitting.",
    noDrawing: "No public 2D drawing is available for the selected fitting.", noModel: "No public 3D model is available for the selected fitting.",
    noAccessoryModel: (label?: string) => "The selected " + label?.toLowerCase() + " has no public 3D model for this fitting. The preview shows the fitting body.",
  };
  if (!selected) return <div className={styles.empty}>
    <p>{text.empty}</p>
    <ConfiguratorButton variant="secondary" onClick={onNew}>{text.add}</ConfiguratorButton>
  </div>;

  const { option, accessory, matingFitting } = selected;
  const isKit = /^CL-1[XS]-/.test(option.model);
  const selectedOd = isKit ? option.attributes.tube
    : tubeOuterDiameter === undefined ? undefined : tubeOuterDiameter.toFixed(1) + " mm";
  const assets = getHardTubeSeriesSelectionAssets(option, accessory, matingFitting);
  const accessoryLabel = accessory ? hardTubeSeriesAccessoryLabel(accessory.kind, locale) : undefined;
  const drawings: FittingDrawing[] = [{
    role: "fitting",
    label: assets.fittingDrawingIsFamily ? text.seriesDrawing : isKit ? text.kitDrawing : text.fittingDrawing,
    model: option.model,
    url: assets.fittingDrawingUrl,
    note: assets.fittingDrawingIsFamily ? text.drawingNote : undefined,
  }];
  if (accessoryLabel && accessory && assets.accessoryDrawingUrl) drawings.push({
    role: "accessory", label: text.accessoryDrawing(accessoryLabel), model: accessory.model, url: assets.accessoryDrawingUrl,
  });
  if (matingFitting && assets.accessoryDrawingUrl) drawings.push({
    role: "mating-fitting", label: text.fittingDrawing, model: matingFitting.model, url: assets.accessoryDrawingUrl,
  });
  if (referenceDrawings) drawings.push(...referenceDrawings.filter(drawing => drawing.model !== option.model));

  const cadProps = getHardTubeSeriesCadProps(assets, locale);
  const modelSource: FittingModelSource = cadProps ? { kind: "cad", props: cadProps } : null;

  return <div className={styles.layout}>
    <aside className={styles.configurations} aria-label={text.saved}>
      {selection.options.length > 0 && <><h3>{text.saved}</h3><ProductResourceSelector selection={selection} className={styles.choices} /></>}
      <dl className={styles.parts} aria-live="polite">
        <div><dt>{isKit ? text.kit : text.fitting}</dt><dd translate="no">{option.model}</dd></div>
        {isKit && <div><dt>{text.matingFitting}</dt><dd translate="no">{matingFitting?.model ?? option.attributes.mate}</dd></div>}
        {selectedOd && <div><dt>{text.od}</dt><dd>{selectedOd}</dd></div>}
        {accessory && <div><dt>{accessoryLabel}</dt><dd translate="no">{accessory.model}</dd></div>}
        {!isKit && !accessory && <div><dt>{text.mode}</dt><dd>{text.fittingOnly}</dd></div>}
      </dl>
      {accessory && cadProps && assets.cadAccessoryCode === "none" && <p className={styles.resourceNote}>
        {text.noAccessoryModel(accessoryLabel)}
      </p>}
    </aside>
    <FittingResourceViewer locale={locale} drawings={drawings} modelSource={modelSource} active={active}
      drawingUnavailableMessage={text.noDrawing}
      modelUnavailableMessage={text.noModel}
      analyticsProductId={analyticsProductId} />
  </div>;
}
