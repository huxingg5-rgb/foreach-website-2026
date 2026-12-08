"use client";

import type { QuickConnectCategoryLocale } from "@/data/products/configurator/quick-connect-category-pairing";
import { useRef, useState, type ReactNode } from "react";
import QuickConnectCategoryPairSelector from "@/components/products/configurator/QuickConnectCategoryPairSelector";
import { useSelectionCart } from "@/components/selection-cart/SelectionCartProvider";
import { getCartGroups } from "@/components/selection-cart/selection-cart-bundles";
import type { SelectionCartItemInput } from "@/components/selection-cart/selection-cart.types";
import {
  removeFittingConfiguration,
  saveFittingConfiguration,
  useFittingConfigurations,
  type FittingConfigurationChoice,
} from "@/data/products/configurator/fitting-configurations";
import {
  resolveQuickConnectCategoryPair,
  type QuickConnectCategoryChoice,
  type QuickConnectCategoryPairing,
  type QuickConnectCategoryPart,
} from "@/data/products/configurator/quick-connect-category-pairing";
import type { CadDrawingType, CadRequestConfiguration } from "@/data/products/detail/cad-request";
import { getProductDetailResourceCopy } from "@/data/products/detail/product-detail-resources";
import { getSelectionWorkspaceCopy } from "@/data/products/detail/selection-workspace-copy";
import previewStyles from "@/components/products/configurator/LuerAssemblyPreview.module.css";
import CadRequestModal from "./CadRequestModal";
import DetailSelectionWorkspace from "./DetailSelectionWorkspace";
import FittingResourceViewer, { type FittingModelSource } from "./FittingResourceViewer";
import QuickConnectAssemblyPreview from "./QuickConnectAssemblyPreview";
import QuickConnectSelectedPairUsage from "./QuickConnectSelectedPairUsage";
import selectionBase from "./EaPumpDetailContent.module.css";
import selectionStyles from "./PipettingSelectionContent.module.css";
import { ProductDetailActionButton, ProductDetailActions } from "./ProductDetailActions";
import ProductResourceSelector from "./ProductResourceSelector";
import styles from "./product-detail.module.css";
import categoryStyles from "./QuickConnectCategoryProductView.module.css";
import resourceStyles from "./HardTubeSeriesResources.module.css";

type Props = {
  title: string;
  paragraphs: readonly string[];
  introductionLocale?: string;
  locale: QuickConnectCategoryLocale;
  pairing: QuickConnectCategoryPairing;
  images: { src: string; alt: string }[];
  specifications: { label: string; value: string }[];
  selectionContent: {
    configuration: ReactNode;
    installation: ReactNode;
    checks: ReactNode;
  };
  deliveryContent: ReactNode;
  afterContent: ReactNode;
};

type Panel = "product" | "selection" | "delivery";
type Pair = NonNullable<ReturnType<typeof resolveQuickConnectCategoryPair>>;
type Editor = { id: string | null; requestCadOnSave: boolean };
const sourceType = "pump-selection";

function encodeChoice(choice: QuickConnectCategoryChoice): FittingConfigurationChoice {
  return { kind: "quick-connect", choice: [choice.maleModel, choice.femaleModel].join("|") };
}

function decodeChoice(value: FittingConfigurationChoice): QuickConnectCategoryChoice | null {
  if (value.kind !== "quick-connect") return null;
  const models = value.choice.split("|");
  return models.length === 2 && models[0] && models[1] ? { maleModel: models[0], femaleModel: models[1] } : null;
}

function modelSourceFor(pair: Pair, locale: string): FittingModelSource {
  const { male, female } = pair;
  if (!male.cadViewerId || !female.cadViewerId) return null;
  return {
    kind: "cad",
    props: {
      modelId: male.cadViewerId,
      title: male.model + " + " + female.model,
      locale,
      productFamily: "quick-connect",
      embeddedLayout: "quick-connect-category",
      fittingProduct: male.model.toLowerCase(),
      quickConnectMate: female.model.toLowerCase(),
    },
  };
}

export default function QuickConnectCategoryProductView({
  title, paragraphs, introductionLocale, locale, pairing, images, specifications, selectionContent, deliveryContent, afterContent,
}: Props) {
  const zh = locale === "zh-CN";
  const language = zh ? "zh" : locale;
  const text = (cn: string, en: string, es: string, fr: string, ko: string, ru: string, de: string, it: string, hi: string) => zh ? cn : locale === "es" ? es : locale === "fr" ? fr : locale === "ko" ? ko : locale === "ru" ? ru : locale === "de" ? de : locale === "it" ? it : locale === "hi" ? hi : en;
  const workspaceCopy = getSelectionWorkspaceCopy(language);
  const resourceCopy = getProductDetailResourceCopy(language);
  const productType = text("快插接头", "Quick-disconnect couplings", "Acoplamientos rápidos", "Raccords rapides", "퀵 커넥트 커플링", "Быстроразъёмные соединения", "Schnellverschlusskupplungen", "Innesti rapidi", "क्विक-कनेक्ट कपलिंग");
  const sideLabels = [text("公端", "Male end", "Extremo macho", "Embout mâle", "수형 플러그", "Ниппель", "Stecker", "Innesto maschio", "मेल प्लग"), text("母端", "Female end", "Extremo hembra", "Embout femelle", "암형 소켓", "Муфта", "Buchse", "Presa femmina", "फ़ीमेल सॉकेट")];
  const savedLabel = text("已保存的配置", "Saved configurations", "Configuraciones guardadas", "Configurations enregistrées", "저장된 구성", "Сохранённые конфигурации", "Gespeicherte Konfigurationen", "Configurazioni salvate", "सहेजे गए कॉन्फ़िगरेशन");
  const [panel, setPanel] = useState<Panel>("product");
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isZooming, setIsZooming] = useState(false);
  const [showAssembly, setShowAssembly] = useState(false);
  const thumbViewport = useRef<HTMLDivElement>(null);
  const [editor, setEditor] = useState<Editor | null>(null);
  const [cadOpen, setCadOpen] = useState(false);
  const { items, addBundle, openCart, setDrawingTypes } = useSelectionCart();

  const resolveSaved = (value: FittingConfigurationChoice) => {
    const choice = decodeChoice(value);
    return choice ? resolveQuickConnectCategoryPair(pairing, choice) : null;
  };
  const [saved, updateSaved] = useFittingConfigurations(
    "quick-connect-category:" + pairing.category,
    value => Boolean(resolveSaved(value)),
  );
  const active = saved.configurations.find(item => item.id === saved.activeId);
  const activePair = active ? resolveSaved(active.choice) : null;
  const preview = activePair ?? resolveQuickConnectCategoryPair(pairing, pairing.defaultChoice);
  const modelSource = preview ? modelSourceFor(preview, language) : null;
  const assemblyVisible = showAssembly && preview !== null;
  const cartGroups = getCartGroups(items);
  const configurations = saved.configurations.flatMap((item, index): CadRequestConfiguration[] => {
    const pair = resolveSaved(item.choice);
    if (!pair) return [];
    return [{
      id: item.id,
      label: workspaceCopy.configuration(index + 1),
      productType,
      productSeries: pair.male.series,
      model: pair.male.model + " + " + pair.female.model,
      drawingTypes: item.drawingTypes,
      rows: [pair.male, pair.female].map((part, side) => [
        sideLabels[side], [part.model, part.productCode, part.tubeOrThread, part.material + " / " + part.seal].join(" · "),
      ]),
    }];
  });
  const activeConfiguration = configurations.find(item => item.id === saved.activeId);

  function locatePairInCart({ male, female }: Pair) {
    return cartGroups.find(group => group.items.length === 2 &&
      group.items.every(item => item.sourceType === sourceType) &&
      [male, female].every(part => group.items.some(item => item.productCode === part.productCode && item.foreachModel === part.model)));
  }

  function cartItem(part: QuickConnectCategoryPart, types: CadDrawingType[]): SelectionCartItemInput {
    return {
      sourceType,
      sourceLabel: text("产品详情页", "Product Detail Page", "Ficha del producto", "Fiche produit", "제품 상세 페이지", "Карточка изделия", "Produktdetailseite", "Scheda prodotto", "उत्पाद विवरण पृष्ठ"),
      productName: productType,
      productCode: part.productCode,
      foreachModel: part.model,
      competitorModels: [],
      quantity: 1,
      needDrawing: types.length > 0,
      drawingTypes: types,
      imagePath: part.imagePath,
      detailHref: (zh ? "" : "/" + locale) + part.detailHref,
    };
  }

  function addPair(pair: Pair, types: CadDrawingType[], updateExisting: boolean) {
    const existing = locatePairInCart(pair);
    if (!existing) {
      addBundle(cartItem(pair.male, types), [cartItem(pair.female, types)]);
    } else if (updateExisting) {
      setDrawingTypes(existing.primary.id, types);
    } else {
      openCart();
    }
  }

  function addSaved(id: string) {
    const item = saved.configurations.find(option => option.id === id);
    const pair = item && resolveSaved(item.choice);
    if (pair && item) addPair(pair, item.drawingTypes ?? [], false);
  }

  function finishSelection(choice: QuickConnectCategoryChoice, types: CadDrawingType[], addToList = false) {
    const pair = resolveQuickConnectCategoryPair(pairing, choice);
    if (!pair) return;
    updateSaved(current => saveFittingConfiguration(current, encodeChoice(choice), editor?.id ?? null, types));
    setShowAssembly(true);
    if (addToList) addPair(pair, types, true);
    if (editor?.requestCadOnSave) setCadOpen(true);
    setEditor(null);
  }

  function changeDrawingTypes(id: string, types: CadDrawingType[]) {
    const item = saved.configurations.find(config => config.id === id);
    const pair = item && resolveSaved(item.choice);
    if (!item || !pair) return;
    updateSaved(current => ({
      ...current,
      configurations: current.configurations.map(config => config.id === id ? { ...config, drawingTypes: types } : config),
    }));
    const cartGroup = locatePairInCart(pair);
    if (cartGroup) setDrawingTypes(cartGroup.primary.id, types);
  }

  function selectConfiguration(id: string) {
    updateSaved(current => ({ ...current, activeId: id }));
    setShowAssembly(true);
  }

  function selectPhoto(index: number) {
    const selected = (index + images.length) % images.length;
    setPhotoIndex(selected);
    setShowAssembly(false);
    const viewport = thumbViewport.current;
    const thumbnail = viewport?.children.item(selected);
    if (thumbnail instanceof HTMLElement && viewport) {
      const thumbnailOffset = thumbnail.offsetLeft - (viewport.firstElementChild as HTMLElement).offsetLeft;
      viewport.scrollTo({ left: thumbnailOffset - (viewport.clientWidth - thumbnail.offsetWidth) / 2, behavior: "smooth" });
    }
  }

  const photo = images[photoIndex] ?? images[0];
  const editorItem = editor && saved.configurations.find(item => item.id === editor.id);
  const editorChoice = (editorItem && decodeChoice(editorItem.choice)) || pairing.defaultChoice;
  const navigation: { id: Panel; label: string }[] = [
    { id: "product", label: text("图纸与资料", "Drawings and documentation", "Planos y documentación", "Plans et documentation", "도면 및 자료", "Чертежи и документация", "Zeichnungen und Unterlagen", "Disegni e documentazione", "ड्रॉइंग और दस्तावेज़") },
    { id: "selection", label: text("选型与使用", "Selection and use", "Selección y uso", "Sélection et utilisation", "선정 및 사용", "Подбор и применение", "Auswahl und Verwendung", "Selezione e utilizzo", "चयन और उपयोग") },
    { id: "delivery", label: text("交付与售后", "Delivery and after-sales", "Entrega y posventa", "Livraison et service après-vente", "배송 및 사후 지원", "Доставка и сервис", "Lieferung und Service", "Consegna e assistenza post-vendita", "डिलीवरी और बिक्री के बाद सहायता") },
  ];

  return (
    <main className={styles.page} data-product-detail-page="true" data-quick-connect-category-detail={pairing.category} lang={locale}>
      <div className={styles.container}>
        <section className={styles.productTop}>
          <div className={styles.gallery} data-product-gallery="true" aria-label={text("产品图片", "Product images", "Imágenes del producto", "Photos du produit", "제품 이미지", "Изображения изделия", "Produktbilder", "Immagini del prodotto", "उत्पाद की तस्वीरें")}>
            {preview && (
              <div className={previewStyles.switch} role="group" aria-label={text("产品预览方式", "Product preview mode", "Modo de vista previa del producto", "Mode d’aperçu du produit", "제품 미리보기 방식", "Режим просмотра изделия", "Produktansicht", "Modalità di visualizzazione del prodotto", "उत्पाद देखने का तरीका")}>
                <button type="button" aria-pressed={assemblyVisible} onClick={() => setShowAssembly(true)}>
                  {text("组合预览", "Assembly preview", "Vista previa del conjunto", "Aperçu de l’assemblage", "조립 미리보기", "Предпросмотр сборки", "Vorschau der Baugruppe", "Anteprima dell’innesto assemblato", "असेंबली का पूर्वावलोकन")}
                </button>
                <button type="button" aria-pressed={!assemblyVisible} onClick={() => setShowAssembly(false)}>
                  {text("产品图片", "Product images", "Imágenes del producto", "Photos du produit", "제품 이미지", "Изображения изделия", "Produktbilder", "Immagini del prodotto", "उत्पाद की तस्वीरें")}
                </button>
              </div>
            )}
            <div className={styles.mainImage + (assemblyVisible ? " " + categoryStyles.assemblyStage : isZooming ? " " + styles.isZooming : "")}
              data-product-main-stage="true"
              onPointerMove={event => {
                if (event.pointerType !== "mouse" || assemblyVisible) return;
                const { currentTarget, clientX, clientY } = event;
                const rect = currentTarget.getBoundingClientRect();
                currentTarget.style.setProperty("--zoom-x", (100 * (clientX - rect.left) / rect.width) + "%");
                currentTarget.style.setProperty("--zoom-y", (100 * (clientY - rect.top) / rect.height) + "%");
                setIsZooming(true);
              }}
              onPointerLeave={() => setIsZooming(false)}>
              {assemblyVisible && preview ? (
                <QuickConnectAssemblyPreview key={preview.male.model + "|" + preview.female.model}
                  male={preview.male} female={preview.female} locale={locale} />
              ) : photo && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img data-product-main-image="true" src={photo.src} alt={photo.alt} />
              )}
            </div>
            {images.length > 0 && (
              <div className={styles.thumbRow} data-product-thumb-row="true">
                {images.length > 1 && <button type="button" className={styles.thumbArrow}
                  aria-label={text("上一张图片", "Previous image", "Imagen anterior", "Image précédente", "이전 이미지", "Предыдущее изображение", "Vorheriges Bild", "Immagine precedente", "पिछली तस्वीर")} onClick={() => selectPhoto(photoIndex - 1)}>‹</button>}
                <div className={styles.thumbViewport} ref={thumbViewport}>
                  {images.map((image, index) => (
                    <button key={image.src} type="button" data-product-thumb-index={index}
                      className={styles.thumb + (index === photoIndex && !assemblyVisible ? " " + styles.isActive : "")}
                      aria-pressed={index === photoIndex && !assemblyVisible} aria-label={image.alt} onClick={() => selectPhoto(index)}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image.src} alt="" />
                    </button>
                  ))}
                </div>
                {images.length > 1 && <button type="button" className={styles.thumbArrow}
                  aria-label={text("下一张图片", "Next image", "Imagen siguiente", "Image suivante", "다음 이미지", "Следующее изображение", "Nächstes Bild", "Immagine successiva", "अगली तस्वीर")} onClick={() => selectPhoto(photoIndex + 1)}>›</button>}
              </div>
            )}
          </div>
          <div className={styles.productInfo}>
            <div className={styles.titleGroup}><h1 className={styles.productModelTitle} lang={introductionLocale && locale === "en" ? "en" : undefined}>{title}</h1></div>
            <div className={styles.productDesc + " " + styles.productDescParagraphs} lang={introductionLocale}>
              {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className={styles.operationArea}>
              <DetailSelectionWorkspace locale={language} title={text("快插组合配置", "Quick-disconnect assembly configurations", "Configuraciones de acoplamientos rápidos", "Configurations du raccord rapide", "퀵 커넥트 커플링 조합 구성", "Конфигурации быстроразъёмного соединения", "Konfigurationen der Schnellverschlusskupplung", "Configurazioni dell’innesto rapido", "क्विक-कनेक्ट कपलिंग के कॉन्फ़िगरेशन")}
                activeConfigurationId={saved.activeId} configurations={configurations}
                onNew={() => setEditor({ id: null, requestCadOnSave: false })}
                onSelect={selectConfiguration}
                onEdit={id => setEditor({ id, requestCadOnSave: false })}
                onDelete={id => updateSaved(current => removeFittingConfiguration(current, id))}
                onAdd={addSaved}
                isAdded={id => {
                  const item = saved.configurations.find(config => config.id === id);
                  const pair = item && resolveSaved(item.choice);
                  return Boolean(pair && locatePairInCart(pair));
                }} />
              <ProductDetailActions>
                <ProductDetailActionButton aria-haspopup="dialog" onClick={() => {
                  if (activeConfiguration) setCadOpen(true);
                  else setEditor({ id: null, requestCadOnSave: true });
                }}>{resourceCopy.requestCad}</ProductDetailActionButton>
              </ProductDetailActions>
            </div>
          </div>
        </section>

        <section id="product-detail-resources" className={styles.detailSection}>
          <nav className={styles.customerCategoryNav + " " + categoryStyles.resourceNav} aria-label={text("产品内容分类", "Product information categories", "Categorías de información del producto", "Rubriques d’information sur le produit", "제품 정보 분류", "Разделы информации об изделии", "Bereiche der Produktinformationen", "Sezioni delle informazioni sul prodotto", "उत्पाद जानकारी के अनुभाग")}>
            {navigation.map(item => (
              <button type="button" key={item.id} aria-pressed={panel === item.id}
                className={styles.customerCategoryButton + (panel === item.id ? " " + styles.isActive : "")}
                onClick={() => setPanel(item.id)}>{item.label}</button>
            ))}
          </nav>
          <div hidden={panel !== "product"}>
            <div className={styles.panelBox + " " + styles.specPanelClean}>
              <table className={styles.specTable}>
                <tbody>{specifications.map(({ label, value }) => (
                  <tr key={label} data-product-spec-row="true">
                    <th scope="row"><span className={styles.specCellText}>{label}</span></th>
                    <td><span className={styles.specCellText}>{value}</span></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
            {preview && (
              <div className={activePair ? resourceStyles.layout : undefined}>
                {activePair && (
                  <aside className={resourceStyles.configurations} aria-label={savedLabel}>
                    <h3>{savedLabel}</h3>
                    <ProductResourceSelector className={resourceStyles.choices} selection={{
                      label: savedLabel,
                      value: saved.activeId ?? "",
                      options: configurations.map(config => ({ value: config.id, label: config.label ?? config.model })),
                      onChange: selectConfiguration,
                    }} />
                    <dl className={resourceStyles.parts} aria-live="polite">
                      <div><dt>{sideLabels[0]}</dt><dd translate="no">{activePair.male.model}</dd></div>
                      <div><dt>{sideLabels[1]}</dt><dd translate="no">{activePair.female.model}</dd></div>
                    </dl>
                  </aside>
                )}
                <FittingResourceViewer locale={language} active={panel === "product"} analyticsProductId={"quick-connect-" + pairing.category}
                  drawings={[preview.male, preview.female].map((part, index) => ({
                    role: part.genderCode, model: part.model, label: sideLabels[index], url: part.drawingHref,
                  }))}
                  modelSource={modelSource}
                  modelUnavailableMessage={text("此组合暂未提供完整的公开 3D 模型，可申请 CAD 核对。", "A complete public 3D assembly is unavailable for this pair. Request CAD to confirm availability.", "No hay un modelo 3D público completo para este conjunto. Solicite el CAD para confirmar su disponibilidad.", "Aucun assemblage 3D public complet n’est disponible pour cette paire. Faites une demande CAO pour confirmer sa disponibilité.", "이 조합의 전체 3D 모델은 공개되어 있지 않습니다. CAD 자료를 요청하여 제공 여부를 확인하세요.", "Открытая 3D-модель этой пары в сборе недоступна. Запросите CAD-файл, чтобы уточнить возможность его получения.", "Für dieses Paar ist kein vollständiges 3D-Modell öffentlich verfügbar. Fragen Sie CAD-Daten an, um die Verfügbarkeit zu klären.", "Per questa coppia non è disponibile un modello 3D pubblico dell’insieme. Richiedere i file CAD per verificarne la disponibilità.", "इस जोड़ी की पूरी असेंबली का 3D मॉडल सार्वजनिक रूप से उपलब्ध नहीं है। उपलब्धता की पुष्टि के लिए CAD फ़ाइल का अनुरोध करें।")} />
              </div>
            )}
          </div>
          {panel === "selection" && (
            <div className={styles.customerCategoryContent}>
              <section data-quick-connect-category-guide={pairing.category} lang={locale}
                aria-label={text("选型与使用", "Selection and use", "Selección y uso", "Sélection et utilisation", "선정 및 사용", "Подбор и применение", "Auswahl und Verwendung", "Selezione e utilizzo", "चयन और उपयोग")}
                className={selectionBase.content + " " + selectionStyles.guide + " " + selectionStyles.engineeringGuide}>
                {selectionContent.configuration}
                <section key="installation" className={selectionStyles.phase}>
                  <h2>{text("2 接口与安装", "2 Connections and installation", "2 Conexiones e instalación", "2 Raccordement et installation", "2 연결 및 설치", "2 Подключение и монтаж", "2 Anschluss und Montage", "2 Collegamento e montaggio", "2 कनेक्शन और स्थापना")}</h2>
                  {selectionContent.installation}
                  {activePair && <QuickConnectSelectedPairUsage {...activePair} locale={locale} number="2.2" />}
                </section>
                {selectionContent.checks}
              </section>
            </div>
          )}
          {panel === "delivery" && <div className={styles.customerCategoryContent}>{deliveryContent}</div>}
        </section>
        <div className={categoryStyles.relatedContent}>{afterContent}</div>
      </div>
      {editor && (
        <QuickConnectCategoryPairSelector key={editor.id ?? "new"} pairing={pairing} locale={locale}
          initialChoice={editorChoice} drawingTypes={editorItem ? editorItem.drawingTypes : undefined}
          onClose={() => setEditor(null)} onSave={finishSelection} onAdd={(choice, types) => finishSelection(choice, types, true)} />
      )}
      {cadOpen && activeConfiguration && (
        <CadRequestModal locale={language} productName={title} productSeries={activeConfiguration.productSeries ?? ""}
          productModel={activeConfiguration.model} productType={productType}
          configurations={configurations} initialConfigurationId={activeConfiguration.id}
          onDrawingTypesChange={changeDrawingTypes} onClose={() => setCadOpen(false)} />
      )}
    </main>
  );
}
