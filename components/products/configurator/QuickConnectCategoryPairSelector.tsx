"use client";

import type { QuickConnectCategoryLocale } from "@/data/products/configurator/quick-connect-category-pairing";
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
  locale: QuickConnectCategoryLocale;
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
  es: {
    title: "Configure una pareja de acoplamiento rápido",
    description: "Elija una serie de acoplamientos. Después, seleccione la terminación, el montaje, el cierre y los materiales de cada extremo.",
    close: "Cerrar configuración",
    series: "Serie de acoplamiento",
    male: "Extremo macho",
    female: "Extremo hembra",
    result: "Piezas seleccionadas",
    model: "Modelo",
    code: "Código de producto",
    save: "Guardar configuración",
    add: "Añadir pareja a la lista",
    notice: "Esta configuración incluye un extremo macho y un extremo hembra.",
    dimension: { tubeOrThread: "Diámetro interior del tubo / rosca", panelCode: "Montaje", valvedCode: "Cierre", shapeCode: "Forma del cuerpo", bodyAndSeal: "Cuerpo / junta" },
    panel: { M: "Montaje en panel", N: "Sin montaje en panel" },
    valve: { V: "Con válvula", X: "Sin válvula" },
    shape: { S: "Recto", L: "Codo" },
    invalidPair: "Elija un extremo macho y uno hembra de la misma serie.",
  },
  fr: {
    title: "Configurer une paire de raccords rapides",
    description: "Choisissez une série, puis sélectionnez le type de raccordement, le montage, l’obturation et les matériaux de chaque embout.",
    close: "Fermer la configuration",
    series: "Série du raccord",
    male: "Embout mâle",
    female: "Embout femelle",
    result: "Pièces sélectionnées",
    model: "Modèle",
    code: "Code produit",
    save: "Enregistrer la configuration",
    add: "Ajouter la paire à la liste",
    notice: "Cette configuration comprend un embout mâle et un embout femelle.",
    dimension: { tubeOrThread: "Diamètre intérieur du tube / filetage", panelCode: "Montage", valvedCode: "Obturation", shapeCode: "Forme du corps", bodyAndSeal: "Corps / joint" },
    panel: { M: "Montage sur panneau", N: "Sans montage sur panneau" },
    valve: { V: "Avec clapet", X: "Sans clapet" },
    shape: { S: "Droit", L: "Coudé" },
    invalidPair: "Choisissez un embout mâle et un embout femelle de la même série.",
  },
  ko: {
    title: "퀵 커넥트 커플링 조합 구성",
    description: "커플링 시리즈를 선택한 뒤 플러그와 소켓 각각의 연결 방식, 장착 방식, 차단 밸브 유무와 재질을 선택하세요.",
    close: "구성 창 닫기",
    series: "커플링 시리즈",
    male: "수형 플러그",
    female: "암형 소켓",
    result: "선택한 부품",
    model: "모델",
    code: "제품 코드",
    save: "구성 저장",
    add: "조합을 목록에 추가",
    notice: "이 구성에는 플러그와 소켓이 각각 1개씩 포함됩니다.",
    dimension: { tubeOrThread: "튜브 내경 / 나사", panelCode: "장착 방식", valvedCode: "차단 밸브", shapeCode: "본체 형상", bodyAndSeal: "본체 / 씰" },
    panel: { M: "패널 장착형", N: "비패널 장착형" },
    valve: { V: "차단 밸브 있음", X: "차단 밸브 없음" },
    shape: { S: "직선형", L: "엘보형" },
    invalidPair: "같은 시리즈의 플러그와 소켓을 선택하세요.",
  },
  ru: {
    title: "Подбор пары быстроразъёмного соединения",
    description: "Выберите серию, а затем для каждой половины укажите тип присоединения, способ монтажа, наличие запорного клапана и материалы.",
    close: "Закрыть окно подбора",
    series: "Серия соединения",
    male: "Ниппель",
    female: "Муфта",
    result: "Выбранные детали",
    model: "Модель",
    code: "Код изделия",
    save: "Сохранить конфигурацию",
    add: "Добавить пару в список",
    notice: "В конфигурацию входят один ниппель и одна муфта.",
    dimension: { tubeOrThread: "Внутренний диаметр трубки / резьба", panelCode: "Монтаж", valvedCode: "Запорный клапан", shapeCode: "Форма корпуса", bodyAndSeal: "Корпус / уплотнение" },
    panel: { M: "Монтаж на панели", N: "Без панельного крепления" },
    valve: { V: "С клапаном", X: "Без клапана" },
    shape: { S: "Прямой", L: "Угловой" },
    invalidPair: "Выберите ниппель и муфту одной серии.",
  },
  de: {
    title: "Schnellverschlusskupplung konfigurieren",
    description: "Wählen Sie eine Baureihe. Legen Sie danach Anschluss, Montageart, Absperrung und Werkstoffe für Stecker und Buchse fest.",
    close: "Konfiguration schließen",
    series: "Kupplungsbaureihe",
    male: "Stecker",
    female: "Buchse",
    result: "Ausgewählte Bauteile",
    model: "Modell",
    code: "Bestellnummer",
    save: "Konfiguration speichern",
    add: "Kupplungspaar zur Anfrageliste hinzufügen",
    notice: "Diese Konfiguration umfasst einen Stecker und eine Buchse.",
    dimension: { tubeOrThread: "Schlauchinnendurchmesser / Gewinde", panelCode: "Montageart", valvedCode: "Absperrung", shapeCode: "Gehäuseform", bodyAndSeal: "Gehäuse / Dichtung" },
    panel: { M: "Schottmontage", N: "Ohne Schottmontage" },
    valve: { V: "Mit Absperrventil", X: "Ohne Absperrventil" },
    shape: { S: "Gerade", L: "Gewinkelt" },
    invalidPair: "Wählen Sie Stecker und Buchse aus derselben Baureihe.",
  },
  it: {
    title: "Configura una coppia di innesti rapidi",
    description: "Scegliete una serie, quindi selezionate il tipo di attacco, il montaggio, la presenza della valvola di intercettazione e i materiali per ciascuna parte.",
    close: "Chiudi configurazione",
    series: "Serie dell’innesto",
    male: "Innesto maschio",
    female: "Presa femmina",
    result: "Componenti selezionati",
    model: "Modello",
    code: "Codice articolo",
    save: "Salva configurazione",
    add: "Aggiungi la coppia alla lista",
    notice: "Questa configurazione comprende un innesto maschio e una presa femmina.",
    dimension: { tubeOrThread: "Diametro interno del tubo / filettatura", panelCode: "Montaggio", valvedCode: "Valvola di intercettazione", shapeCode: "Forma del corpo", bodyAndSeal: "Corpo / guarnizione" },
    panel: { M: "Montaggio a pannello", N: "Senza montaggio a pannello" },
    valve: { V: "Con valvola", X: "Senza valvola" },
    shape: { S: "Diritto", L: "A gomito" },
    invalidPair: "Scegliete un innesto maschio e una presa femmina della stessa serie.",
  },
  hi: {
    title: "क्विक-कनेक्ट कपलिंग की जोड़ी का कॉन्फ़िगरेशन",
    description: "पहले कपलिंग की सीरीज़ चुनें। फिर हर सिरे का कनेक्शन, माउंटिंग, शट-ऑफ वाल्व और सामग्री चुनें।",
    close: "कॉन्फ़िगरेशन बंद करें",
    series: "कपलिंग की सीरीज़",
    male: "मेल प्लग",
    female: "फ़ीमेल सॉकेट",
    result: "चुने गए पुर्ज़े",
    model: "मॉडल",
    code: "उत्पाद कोड",
    save: "कॉन्फ़िगरेशन सहेजें",
    add: "जोड़ी को पूछताछ सूची में जोड़ें",
    notice: "इस कॉन्फ़िगरेशन में एक मेल प्लग और एक फ़ीमेल सॉकेट है।",
    dimension: { tubeOrThread: "ट्यूब का आंतरिक व्यास / थ्रेड", panelCode: "माउंटिंग", valvedCode: "शट-ऑफ वाल्व", shapeCode: "बॉडी का आकार", bodyAndSeal: "बॉडी / सील" },
    panel: { M: "पैनल-माउंट", N: "बिना पैनल माउंटिंग" },
    valve: { V: "वाल्व के साथ", X: "बिना वाल्व" },
    shape: { S: "सीधा", L: "एल्बो" },
    invalidPair: "एक ही सीरीज़ से मेल प्लग और फ़ीमेल सॉकेट चुनें।",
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
              const display = displayValue(text, dimension, value);
              const label = (locale === "es" || locale === "fr" || locale === "ru" || locale === "de" || locale === "it") && dimension === "tubeOrThread" ? display.replace(/(\d)\.(\d)/g, "$1,$2") : display;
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
