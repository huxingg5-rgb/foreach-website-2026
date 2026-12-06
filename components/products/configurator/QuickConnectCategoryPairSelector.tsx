"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  getQuickConnectCategorySeriesChoice,
  resolveQuickConnectCategoryPair,
  type QuickConnectCategoryChoice,
  type QuickConnectCategoryPairing,
  type QuickConnectCategoryPart,
} from "@/data/products/configurator/quick-connect-category-pairing";
import { normalizeDrawingTypes, type CadDrawingType } from "@/data/products/detail/drawing-requirements";
import ConfiguratorButton from "./ConfiguratorButton";
import ConfiguratorDialogFrame from "./ConfiguratorDialogFrame";
import DrawingRequirements from "./DrawingRequirements";
import styles from "./QuickConnectPairSelector.module.css";
import layout from "./LuerPairSelector.module.css";

type Props = {
  pairing: QuickConnectCategoryPairing;
  locale: "zh-CN" | "en";
  initialChoice: QuickConnectCategoryChoice;
  drawingTypes?: CadDrawingType[];
  onClose: () => void;
  onSave: (choice: QuickConnectCategoryChoice, drawingTypes: CadDrawingType[]) => void;
  onAdd: (choice: QuickConnectCategoryChoice, drawingTypes: CadDrawingType[]) => void;
};

const dimensions = ["tubeOrThread", "panelCode", "valvedCode", "shapeCode", "bodyAndSeal"] as const;
type Dimension = (typeof dimensions)[number];

const copy = {
  "zh-CN": {
    title: "快插接头组合选型",
    description: "先选择配对系列，再分别为公端和母端选择尾端连接、安装形式、截止方式和材质。",
    close: "关闭组合选型",
    series: "配对系列",
    male: "公端",
    female: "母端",
    result: "选型结果",
    model: "型号",
    code: "商品编码",
    save: "保存配置",
    add: "加入组合清单",
    notice: "本配置包含公端和母端各 1 件。",
    dimension: { tubeOrThread: "管径 / 螺纹", panelCode: "安装", valvedCode: "截止", shapeCode: "出管方向", bodyAndSeal: "本体 / 密封圈" },
    panel: { M: "穿板", N: "非穿板" },
    valve: { V: "带阀", X: "无阀" },
    shape: { S: "直通", L: "弯头" },
    invalidPair: "请从同一系列中选择公端和母端。",
  },
  en: {
    title: "Configure a quick-connect pair",
    description: "Select a coupling series, then choose the termination, mounting, shutoff and materials for each end.",
    close: "Close configuration",
    series: "Coupling series",
    male: "Male end",
    female: "Female end",
    result: "Selected parts",
    model: "Model",
    code: "Product code",
    save: "Save configuration",
    add: "Add pair to list",
    notice: "This configuration includes one male end and one female end.",
    dimension: { tubeOrThread: "Tubing ID / thread", panelCode: "Mounting", valvedCode: "Shutoff", shapeCode: "Body shape", bodyAndSeal: "Body / seal" },
    panel: { M: "Panel mount", N: "Non-panel" },
    valve: { V: "Valved", X: "Non-valved" },
    shape: { S: "Straight", L: "Elbow" },
    invalidPair: "Choose a male and a female end from the same series.",
  },
};

function valueFor(part: QuickConnectCategoryPart, dimension: Dimension) {
  return dimension === "bodyAndSeal" ? part.material + " / " + part.seal : part[dimension];
}

function displayValue(text: (typeof copy)[keyof typeof copy], dimension: Dimension, value: string) {
  if (dimension === "panelCode") return text.panel[value as keyof typeof text.panel] || value;
  if (dimension === "valvedCode") return text.valve[value as keyof typeof text.valve] || value;
  if (dimension === "shapeCode") return text.shape[value as keyof typeof text.shape] || value;
  return value.replace('"', "″");
}

export default function QuickConnectCategoryPairSelector({ pairing, locale, initialChoice, drawingTypes, onClose, onSave, onAdd }: Props) {
  const text = copy[locale];
  const [choice, setChoice] = useState(() => resolveQuickConnectCategoryPair(pairing, initialChoice) ? initialChoice : pairing.defaultChoice);
  const [drawings, setDrawings] = useState(() => normalizeDrawingTypes(drawingTypes));
  const id = useId();
  const dialog = useRef<HTMLElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; }, [onClose]);
  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const overlay = dialog.current?.parentElement;
    const siblings = Array.from(document.body.children)
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== overlay);
    const previousInert = siblings.map(element => element.inert);
    siblings.forEach(element => { element.inert = true; });
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    function handleKey(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close.current();
      }
      if (event.key !== "Tab") return;
      const controls = dialog.current?.querySelectorAll<HTMLElement>("button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled)");
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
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
      document.body.style.overflow = previousOverflow;
      siblings.forEach((element, index) => { element.inert = previousInert[index]; });
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) previousFocus.focus();
    };
  }, []);

  const male = pairing.options.find(part => part.model === choice.maleModel);
  const female = pairing.options.find(part => part.model === choice.femaleModel);
  const activeSeries = male?.series || female?.series;
  const validPair = resolveQuickConnectCategoryPair(pairing, choice);
  const seriesParts = pairing.options.filter(part => part.series === activeSeries);

  function pickModel(part: QuickConnectCategoryPart) {
    const field = part.genderCode === "P" ? "maleModel" : "femaleModel";
    setChoice(current => ({ ...current, [field]: part.model }));
  }

  function endPicker(current: QuickConnectCategoryPart, name: string) {
    const options = seriesParts.filter(part => part.genderCode === current.genderCode);
    return <section className={layout.endPicker} aria-labelledby={id + "-" + current.genderCode}>
      <h4 id={id + "-" + current.genderCode}>{name}</h4>
      <div className={styles.rows}>
        {dimensions.map(dimension => {
          const dimensionId = id + "-" + current.genderCode + "-" + dimension;
          const values = Array.from(new Set(options.map(part => valueFor(part, dimension))))
            .sort((a, b) => a.localeCompare(b, locale, { numeric: true }));
          return <div key={dimension} className={styles.row} role="group" aria-labelledby={dimensionId}>
            <span id={dimensionId} className={styles.rowLabel}>{text.dimension[dimension]}</span>
            <div className={styles.chips}>{values.map(value => {
              const pressed = valueFor(current, dimension) === value;
              const label = displayValue(text, dimension, value);
              function selectValue() {
                const matching = options.filter(part => valueFor(part, dimension) === value);
                const score = (part: QuickConnectCategoryPart) =>
                  dimensions.filter(key => valueFor(part, key) === valueFor(current, key)).length;
                const selected = matching.sort((a, b) => score(b) - score(a) || a.model.localeCompare(b.model))[0];
                if (selected) pickModel(selected);
              }
              return <button key={value} type="button" className={pressed ? styles.chipActive : styles.chip}
                aria-pressed={pressed} onClick={pressed ? undefined : selectValue}>{label}</button>;
            })}</div>
          </div>;
        })}
        <div className={styles.row}>
          <label className={styles.rowLabel} htmlFor={id + "-" + current.genderCode + "-model"}>{text.model}</label>
          <select id={id + "-" + current.genderCode + "-model"} aria-label={name + " · " + text.model} className={`${styles.chip} ${styles.categoryModelSelect}`}
            value={current.model} onChange={event => {
              const selected = options.find(part => part.model === event.currentTarget.value);
              if (selected) pickModel(selected);
            }}>
            {options.map(part => <option key={part.model} value={part.model}>{part.model}</option>)}
          </select>
        </div>
      </div>
    </section>;
  }

  return <ConfiguratorDialogFrame
    locale={locale} dialogRef={dialog} closeRef={closeButton} titleId={id + "-title"} descriptionId={id + "-description"}
    title={text.title} description={text.description} closeLabel={text.close} onClose={onClose} className={styles.compact}
    notice={validPair ? text.notice : <span role="status" className={layout.error}>{text.invalidPair}</span>}
    actions={<>
      <ConfiguratorButton variant="secondary" disabled={!validPair} onClick={() => onAdd(choice, drawings)}>{text.add}</ConfiguratorButton>
      <ConfiguratorButton variant="primary" disabled={!validPair} onClick={() => onSave(choice, drawings)}>{text.save}</ConfiguratorButton>
    </>}
  >
    <div className={styles.body} data-quick-connect-category-selector={pairing.category}>
      <div className={styles.columns}>
        <section className={styles.picker} aria-labelledby={id + "-series"}>
          <h3 className={styles.pickerTitle} id={id + "-series"}>{text.series}</h3>
          <div className={styles.chips} role="group" aria-labelledby={id + "-series"}>
            {pairing.series.map(series => {
              const selected = series === activeSeries;
              return <button key={series} type="button" aria-pressed={selected} className={selected ? styles.chipActive : styles.chip}
                onClick={() => {
                  if (selected) return;
                  const next = getQuickConnectCategorySeriesChoice(pairing, series);
                  if (next) setChoice(next);
                }}>{series}</button>;
            })}
          </div>
          {male && endPicker(male, text.male)}
          {female && endPicker(female, text.female)}
        </section>
        <section className={styles.result} aria-label={text.result}>
          <DrawingRequirements locale={locale} value={drawings} onChange={setDrawings} />
          <h3 className={styles.pickerTitle}>{text.result}</h3>
          <div className={styles.pair} aria-live="polite">
            {[male, female].map(part => part && <figure className={styles.part} key={part.genderCode}>
              {part.imagePath ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={part.genderCode === "P" ? styles.mirror : undefined} src={part.imagePath} alt="" />
              ) : <div className={styles.partBlank} aria-hidden="true" />}
              <figcaption>
                <span className={styles.partRole}>{part.genderCode === "P" ? text.male : text.female}</span>
                <strong className={styles.partModel}>{part.model}</strong>
                <span className={styles.partRole}>{text.code} {part.productCode}</span>
              </figcaption>
            </figure>)}
          </div>
        </section>
      </div>
    </div>
  </ConfiguratorDialogFrame>;
}
