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
