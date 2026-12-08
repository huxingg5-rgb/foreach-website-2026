"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import LoadingProgress from "@/components/common/LoadingProgress";
import styles from "./ProductCadViewer.module.css";
import type { FittingCadFinish } from "@/data/products/detail/flat-bottom-fitting-cad-assets";
import type { ProductResourceSelection } from "./ProductResourceSelector";

type CadViewerProps = {
  modelId?: string;
  title: string;
  locale: string;
  active: boolean;
  drawingUrl?: string;
  previewImageUrl?: string;
  productFamily?: "quick-connect" | "fitting";
  headMaterial?: "pmma" | "peek";
  fittingFinish?: FittingCadFinish;
  fittingProduct?: string;
  fittingAccessory?: string;
  lockFittingAccessory?: boolean;
  quickConnectMate?: string;
  externalResourceTabs?: boolean;
  embeddedLayout?: "quick-connect-category";
  productSelection?: ProductResourceSelection;
};
const loadingCopy = {
  zh: ["3D 模型加载中", "3D 模型加载失败，请重试。", "重新加载"],
  en: ["Loading 3D model", "The 3D model could not load. Please try again.", "Retry"],
  de: ["3D-Modell wird geladen", "Das 3D-Modell konnte nicht geladen werden. Versuchen Sie es erneut.", "Erneut versuchen"],
  it: ["Caricamento del modello 3D", "Impossibile caricare il modello 3D. Riprova.", "Riprova"],
  hi: ["3D मॉडल लोड हो रहा है", "3D मॉडल लोड नहीं हो सका। फिर कोशिश करें।", "फिर कोशिश करें"],
  es: ["Cargando modelo 3D", "No se pudo cargar el modelo 3D. Inténtelo de nuevo.", "Reintentar"],
  fr: ["Chargement du modèle 3D", "Le modèle 3D n’a pas pu être chargé. Veuillez réessayer.", "Réessayer"],
  ko: ["3D 모델 로딩 중", "3D 모델을 불러오지 못했습니다. 다시 시도해 주세요.", "다시 시도"],
  ru: ["Загрузка 3D-модели", "Не удалось загрузить 3D-модель. Повторите попытку.", "Повторить"],
};

/** Shared CAD viewer for prepared product display models. */
export default function ProductCadViewer(props: CadViewerProps) {
  return <LoadedCadViewer key={`${props.modelId || "placeholder"}:${props.locale}:${props.drawingUrl || ""}:${props.previewImageUrl || ""}:${props.productFamily || ""}:${props.headMaterial || ""}:${props.fittingFinish || ""}:${props.fittingProduct || ""}:${Boolean(props.lockFittingAccessory)}:${props.embeddedLayout || ""}`} {...props} />;
}

function LoadedCadViewer(props: CadViewerProps) {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const text = loadingCopy[props.locale === "zh-CN" ? "zh" : props.locale as keyof typeof loadingCopy] || loadingCopy.en;
  const onState = useCallback((next: "ready" | "error") => {
    // A late completion must not silently dismiss a timed-out error.
    setStatus(current => current === "error" ? current : next);
  }, []);
  useEffect(() => {
    if (status !== "loading" || !props.active) return;
    const timer = window.setTimeout(() => setStatus("error"), 60000);
    return () => window.clearTimeout(timer);
  }, [status, props.active, attempt]);
  return <div className={styles.frame} data-cad-model-status={status} data-rpl-model-status={props.modelId && ["rpl-p4", "rpl-p635", "rpl-p15", "drpl-0109"].includes(props.modelId) ? status : undefined} aria-busy={status === "loading"}>
    <div inert={status !== "ready"}>
      <CadFrame key={attempt} {...props} attempt={attempt} onState={onState} />
    </div>
    <LoadingProgress active={status === "loading"} label={text[0]} />
    {status === "error" && <div className={styles.error} role="status">
      <p>{text[1]}</p>
      <button type="button" onClick={() => { setStatus("loading"); setAttempt(value => value + 1); }}>{text[2]}</button>
    </div>}
  </div>;
}

function CadFrame({ modelId, title, locale, active, drawingUrl, productFamily, headMaterial, fittingFinish, fittingProduct, fittingAccessory, lockFittingAccessory, quickConnectMate, externalResourceTabs, embeddedLayout, productSelection, attempt = 0, onState }: CadViewerProps & {
  attempt?: number;
  onState?: (status: "ready" | "error") => void;
}) {
  const viewerModelId = modelId || "base-2nc";
  const isQuickConnect = productFamily === "quick-connect";
  const placeholder = !modelId;
  const frame = useRef<HTMLIFrameElement>(null);
  const accessory = fittingAccessory || (lockFittingAccessory ? "none" : undefined);
  const [initialAccessory] = useState(accessory);
  const latestAccessory = useRef(accessory);
  const [initialMate] = useState(quickConnectMate);
  const latestMate = useRef(quickConnectMate);
  useEffect(() => {
    latestMate.current = quickConnectMate;
    if (quickConnectMate) frame.current?.contentWindow?.postMessage({ type: "quick-connect-mate", slug: quickConnectMate }, window.location.origin);
  }, [quickConnectMate]);
  useEffect(() => {
    latestAccessory.current = accessory;
    if (accessory) frame.current?.contentWindow?.postMessage({ type: "fitting-accessory", code: accessory }, window.location.origin);
  }, [accessory]);
  useEffect(() => {
    const send = () => frame.current?.contentWindow?.postMessage({ type: "solenoid-active", active }, window.location.origin);
    const ready = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data?.type === "product-model-selection" && typeof event.data.value === "string" &&
        productSelection?.options.some(option => option.value === event.data.value && !option.disabled)) {
        productSelection.onChange(event.data.value);
      }
      if (event.data?.type === "solenoid-ready") {
        send();
        if (latestMate.current) frame.current?.contentWindow?.postMessage({ type: "quick-connect-mate", slug: latestMate.current }, window.location.origin);
        if (latestAccessory.current) frame.current?.contentWindow?.postMessage({ type: "fitting-accessory", code: latestAccessory.current }, window.location.origin);
      }
      if (event.data?.type === "cad-rendered") onState?.("ready");
      if (event.data?.type === "cad-error") onState?.("error");
    };
    send(); window.addEventListener("message", ready);
    return () => window.removeEventListener("message", ready);
  }, [active, modelId, onState, productSelection]);
  const selectionQuery = productSelection ? `&selection=${encodeURIComponent(JSON.stringify({
    label: productSelection.label, value: productSelection.value, options: productSelection.options,
  }))}` : "";
  const localizedFitting = (productFamily === "fitting" || productFamily === "quick-connect") && locale !== "en" && locale !== "zh";
  const viewer = localizedFitting
    ? locale === "hi" ? "viewer.hi.html?v=cad-hi-fitting-20261208" : "viewer.fitting.html?v=fitting-en-es-fr-ko-ru-de-it-copy-20261208"
    : "viewer.html?v=cad-viewer-locales-20261128-1";
  return <iframe ref={frame} key={viewerModelId}
    src={`/models/valves/6010/${viewer}&loader=parent&model=${encodeURIComponent(viewerModelId)}&lang=${encodeURIComponent(locale)}${selectionQuery}${externalResourceTabs ? "&resources=external" : ""}${embeddedLayout ? `&layout=${embeddedLayout}` : ""}${placeholder ? "&placeholder=true" : ""}${drawingUrl ? `&drawing=${encodeURIComponent(drawingUrl)}` : ""}${initialMate ? `&mate=${encodeURIComponent(initialMate)}` : ""}${headMaterial ? `&head=${headMaterial}` : ""}${fittingFinish ? `&finish=${fittingFinish}` : ""}${fittingProduct ? `&product=${encodeURIComponent(fittingProduct)}` : ""}${lockFittingAccessory ? "&lockFittingAccessory=true" : ""}${initialAccessory ? `&accessory=${encodeURIComponent(initialAccessory)}` : ""}${attempt ? `&retry=${attempt}` : ""}`}
    onError={() => onState?.("error")}
    title={`${title} 3D`} allow="fullscreen"
    style={{ display: "block", width: "100%", height: "min(680px, 75svh)", minHeight: isQuickConnect || !productFamily ? 640 : 440, border: 0, borderRadius: 12 }} />;
}
