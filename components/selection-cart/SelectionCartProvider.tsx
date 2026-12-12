"use client";
import { degassingModuleZh } from "@/data/products/detail/degassing-module.zh";
import { drawingRequirementsLine, getDrawingTypes, normalizeDrawingTypes, type CadDrawingType } from "@/data/products/detail/drawing-requirements";
import { changeCartGroupDrawingTypes } from "./selection-cart-bundles";
import { normalizeFlangedChoice, validateFlangedChoice } from "@/data/products/configurator/flanged-tubing";
import { eaPumpInquirySummary } from "@/data/products/configurator/ea-pump-inquiry";
import { instrumentInquiryProductName, instrumentInquirySummary, isInstrumentInquiryFamily, normalizeInstrumentInquiry, resolveInstrumentInquiry } from "@/data/products/configurator/instrument-inquiry";

/* =========================================================
   SelectionCartProvider.tsx
   恒永达官网｜全局选型清单状态 Provider

   文件路径：
   components/selection-cart/SelectionCartProvider.tsx

   作用：
   1. 在全站最高层维护统一选型清单
   2. 首页、详情页、后续产品页都通过 useSelectionCart 使用同一个清单
   3. 清单数据写入 localStorage，刷新页面后仍可保留
   4. 后续统一提交需求、生成资料包、发送邮件都基于这里的数据
========================================================= */

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useContentPathname } from "@/lib/i18n/use-content-pathname";

import { getLocalizedFilterOptionLabel } from "@/components/products/selection/filter-option-i18n";
import { getLocaleFromPathname } from "@/lib/i18n";
import { getHindiNavigationText } from "@/data/navigation.hi";
import { getItalianNavigationText } from "@/data/navigation.it";
import { isHardTubeAccessoryCartItem, hardTubeProductCodeText } from "@/data/products/configurator/hard-tube-accessories";
import {
  trackAddToInquiryList,
  trackInquiryListView,
  trackRemoveFromInquiryList,
} from "@/lib/analytics/track-event";
import {
  isPublishedFittingProductCode,
} from "@/data/products/selection/fitting-publication.generated";

import type {
  SelectionCartItem,
  SelectionCartItemInput,
  SelectionCartSourceType,
} from "./selection-cart.types";
import { changeCartGroupDrawing, changeCartGroupQuantity, createCartBundle, getCartGroupMemberIds, getCartGroups, migrateLegacyHflBundle } from "./selection-cart-bundles";

/* 新版全局清单缓存 key */
const GLOBAL_CART_STORAGE_KEY = "foreach_global_selection_cart_v1";

/* 旧版接头清单缓存 key
   说明：
   用于兼容之前已经写入浏览器的清单数据。
*/
const LEGACY_FITTING_CART_STORAGE_KEY = "foreach_fitting_replacement_cart_v1";

const TARGET_CART_TEXT: Record<
  "de" | "it" | "es" | "fr" | "ko" | "ru",
  Record<string, string>
> = {
  de: {
    "No products selected": "Sie haben noch keine Produkte ausgewählt.",
    Products: "Produkte", "Fitting Replacement Search": "Vergleich von Fluidik-Fittings",
    Source: "Quelle", "Product Type": "Produkttyp", "Product Model": "Modell",
    "To be confirmed": "Noch zu bestätigen", Quantity: "Menge", Product: "Produkt",
    "Product Code": "Artikelnummer", "Foreach Model": "FOREACH-Modell", "Compatible Models": "Kompatible Modelle",
    "Clear the current product selection list?": "Möchten Sie die aktuelle Produktauswahlliste leeren?",
    "Selection list copied": "Auswahlliste kopiert.",
    "The selection list is empty. Add a product first.": "Die Auswahlliste ist leer. Fügen Sie zuerst ein Produkt hinzu.",
  },
  it: {
    "No products selected": "Nessun prodotto selezionato",
    Products: "Prodotti", "Fitting Replacement Search": "Ricerca di raccordi compatibili",
    Source: "Origine", "Product Type": "Tipo di prodotto", "Product Model": "Modello",
    "To be confirmed": "Da confermare", Quantity: "Quantità", Product: "Prodotto",
    "Product Code": "Codice prodotto", "Foreach Model": "Modello FOREACH", "Compatible Models": "Modelli compatibili",
    "Clear the current product selection list?": "Vuoi svuotare l’elenco dei prodotti selezionati?",
    "Selection list copied": "Elenco copiato.",
    "The selection list is empty. Add a product first.": "L’elenco è vuoto. Aggiungi un prodotto.",
  },
  es: {
    "No products selected": "No hay productos seleccionados",
    Products: "Productos",
    "Fitting Replacement Search": "Búsqueda de racores equivalentes",
    Source: "Origen",
    "Product Type": "Tipo de producto",
    "Product Model": "Modelo de producto",
    Quantity: "Cantidad",
    "2D Drawing": "Plano 2D",
    Required: "Requerido",
    "Not Required": "No requerido",
    Product: "Producto",
    "Product Code": "Código de producto",
    "Foreach Model": "Modelo Foreach",
    "Compatible Models": "Modelos compatibles",
    "Clear the current product selection list?": "¿Desea vaciar la lista de selección de productos actual?",
    "Selection list copied": "Lista de selección copiada",
    "The selection list is empty. Add a product first.": "La lista de selección está vacía. Añada primero un producto.",
  },
  fr: {
    "No products selected": "Aucun produit sélectionné",
    Products: "Produits",
    "Fitting Replacement Search": "Recherche de raccords équivalents",
    Source: "Source",
    "Product Type": "Type de produit",
    "Product Model": "Modèle de produit",
    Quantity: "Quantité",
    "2D Drawing": "Plan 2D",
    Required: "Requis",
    "Not Required": "Non requis",
    Product: "Produit",
    "Product Code": "Code produit",
    "Foreach Model": "Modèle Foreach",
    "Compatible Models": "Modèles compatibles",
    "Clear the current product selection list?": "Vider la liste de sélection de produits actuelle ?",
    "Selection list copied": "Liste de sélection copiée",
    "The selection list is empty. Add a product first.": "La liste de sélection est vide. Ajoutez d'abord un produit.",
  },
  ko: {
    "No products selected": "선택한 제품이 없습니다",
    Products: "제품",
    "Fitting Replacement Search": "피팅 대체품 검색",
    Source: "출처",
    "Product Type": "제품 유형",
    "Product Model": "제품 모델",
    Quantity: "수량",
    "2D Drawing": "2D 도면",
    Required: "필요",
    "Not Required": "불필요",
    Product: "제품",
    "Product Code": "제품 코드",
    "Foreach Model": "Foreach 모델",
    "Compatible Models": "호환 모델",
    "Clear the current product selection list?": "현재 제품 선정 목록을 비우시겠습니까?",
    "Selection list copied": "제품 선정 목록을 복사했습니다",
    "The selection list is empty. Add a product first.": "제품 선정 목록이 비어 있습니다. 먼저 제품을 추가하십시오.",
  },
  ru: {
    "No products selected": "Продукция не выбрана",
    Products: "Продукция",
    "Fitting Replacement Search": "Поиск аналогов фитингов",
    Source: "Источник",
    "Product Type": "Тип продукции",
    "Product Model": "Модель продукции",
    Quantity: "Количество",
    "2D Drawing": "2D-чертеж",
    Required: "Требуется",
    "Not Required": "Не требуется",
    Product: "Продукция",
    "Product Code": "Код продукции",
    "Foreach Model": "Модель Foreach",
    "Compatible Models": "Совместимые модели",
    "Clear the current product selection list?": "Очистить текущий список выбранной продукции?",
    "Selection list copied": "Список выбранной продукции скопирован",
    "The selection list is empty. Add a product first.": "Список выбранной продукции пуст. Сначала добавьте продукцию.",
  },
};

function getCartText(locale: string, english: string, chinese: string) {
  if (locale === "hi") {
    const actionCopy: Readonly<Record<string, string>> = {
      "Selection list copied": "चयन सूची कॉपी हो गई।",
      "Source": "स्रोत",
      "Fitting Replacement Search": "फिटिंग के विकल्प खोजें",
      "To be confirmed": "पुष्टि बाकी",
      "Foreach Model": "FOREACH मॉडल",
      "Clear the current product selection list?": "मौजूदा उत्पाद चयन सूची खाली करें?",
      "The selection list is empty. Add a product first.": "चयन सूची खाली है। पहले कोई उत्पाद जोड़ें।",
      "2D Drawing": "2D ड्रॉइंग",
      "3D Model": "3D मॉडल",
      "Required": "ज़रूरी",
      "Not Required": "ज़रूरी नहीं",
    };
    return actionCopy[english] ?? getHindiNavigationText(english);
  }
  if (locale === "en") return english;
  if (locale === "zh-CN") return chinese;

  return TARGET_CART_TEXT[locale as keyof typeof TARGET_CART_TEXT]?.[english] || english;
}

interface SelectionCartContextValue {
  items: SelectionCartItem[];
  isOpen: boolean;

  openCart: () => void;
  closeCart: () => void;

  addItem: (item: SelectionCartItemInput) => void;
  addBundle: (primary: SelectionCartItemInput, accessories: SelectionCartItemInput[]) => void;
  removeItem: (id: string) => void;
  clearCart: (localeOverride?: "de" | "it" | "hi") => void;

  changeQuantity: (id: string, quantity: number) => void;
  toggleDrawingNeed: (id: string, needDrawing: boolean) => void;
  setDrawingTypes: (id: string, value: CadDrawingType[]) => void;

  /* Compatibility action for older entry points; configuration requests retain each saved selection. */
  setAllDrawingNeeds: (needDrawing: boolean) => void;

  getItem: (
    sourceType: SelectionCartSourceType,
    productCode: string
  ) => SelectionCartItem | undefined;

  copyCartText: (localeOverride?: "de" | "it" | "hi") => Promise<void>;
  generatePdfList: (localeOverride?: "de" | "it" | "hi") => void;

  printTime: string;
}

const SelectionCartContext = createContext<SelectionCartContextValue | null>(
  null
);

/* =========================================================
   生成清单项 ID
========================================================= */
function buildCartItemId(item: {
  sourceType: SelectionCartSourceType;
  productCode: string;
}) {
  return `${item.sourceType}:${item.productCode}`;
}

function isPublishedCartItem(item: {
  sourceType: SelectionCartSourceType;
  productCode: string;
  foreachModel?: string;
  detailHref?: string;
}) {
  const isFittingItem =
    item.sourceType === "fitting-replacement" ||
    String(item.detailHref ?? "").includes("/products/fittings/") ||
    String(item.detailHref ?? "").includes("/fitting-replacement/");

  const isDegassingModule = item.sourceType === "pump-selection"
    && item.productCode === degassingModuleZh.slug
    && item.foreachModel === degassingModuleZh.model
    && item.detailHref?.replace(/^\/(?:en|es|fr|ko|ru|de|it|hi)(?=\/)/, "").replace(/\/?$/, "/") === degassingModuleZh.href;

  return (
    !isFittingItem ||
    isDegassingModule ||
    isPublishedFittingProductCode(item.productCode) ||
    isHardTubeAccessoryCartItem(item)
  );
}

/* =========================================================
   兼容旧版接头清单数据

   说明：
   旧版 FittingSelectionCartItem 没有 sourceType、sourceLabel、productName。
   这里做一次兼容转换。
========================================================= */
function normalizeLegacyFittingItems(rawItems: unknown): SelectionCartItem[] {
  if (!Array.isArray(rawItems)) return [];

  return rawItems
    .map((item) => {
      if (!item || typeof item !== "object") return null;

      const raw = item as Partial<SelectionCartItem> & {
        productCode?: string;
        foreachModel?: string;
        competitorModels?: string[];
        quantity?: number;
        needDrawing?: boolean;
        imagePath?: string;
      };

      if (!raw.productCode || !raw.foreachModel) return null;
      if (!isPublishedFittingProductCode(raw.productCode)) {
        return null;
      }

      const normalizedItem: SelectionCartItem = {
        id: buildCartItemId({
          sourceType: "fitting-replacement",
          productCode: raw.productCode,
        }),
        sourceType: "fitting-replacement",
        sourceLabel: "接头型号替代查询",
        productName: "Q20 快插接头",
        productCode: raw.productCode,
        foreachModel: raw.foreachModel,
        competitorModels: Array.isArray(raw.competitorModels)
          ? raw.competitorModels
          : [],
        quantity: Math.max(1, Number(raw.quantity || 1)),
        needDrawing: Boolean(raw.needDrawing),
        imagePath: raw.imagePath,
        detailHref: `/resources/selection-support/fitting-replacement/q20/${raw.productCode}`,
      };

      return normalizedItem;
    })
    .filter(Boolean) as SelectionCartItem[];
}

/* =========================================================
   生成复制文本
========================================================= */
function buildCartText(
  items: SelectionCartItem[],
  locale: string,
) {
  if (items.length === 0) {
    return getCartText(locale, "No products selected", "暂无选型产品");
  }

  const lines = getCartGroups(items).flatMap((group, groupIndex) => group.items.map((item, partIndex) => {
    const number = group.accessories.length ? `${groupIndex + 1}.${partIndex + 1}` : `${groupIndex + 1}`;
    const isProductSelection = item.sourceType === "pump-selection" || item.sourceType === "tubing-selection";
    const localizedProductName = item.instrumentConfiguration ? instrumentInquiryProductName(item.instrumentConfiguration.family, locale) : isProductSelection
      ? locale === "hi" ? getHindiNavigationText(getLocalizedFilterOptionLabel(item.productName, "en")) : locale === "it" ? getItalianNavigationText(getLocalizedFilterOptionLabel(item.productName, "en")) : getLocalizedFilterOptionLabel(item.productName, locale)
      : item.productName;
    const sourceLabel = getCartText(
      locale,
      isProductSelection ? "Products" : "Fitting Replacement Search",
      item.sourceLabel,
    );

    if (isProductSelection) {
      return [
        `#${number}`,
        `${getCartText(locale, "Source", "来源")}: ${sourceLabel}`,
        `${getCartText(locale, "Product Type", "产品类型")}: ${localizedProductName}`,
        `${getCartText(locale, "Product Model", "产品型号")}: ${item.foreachModel}`,
        ...(item.eaPumpConfiguration ? [eaPumpInquirySummary(item.eaPumpConfiguration, locale)] : []),
        ...(item.instrumentConfiguration ? [instrumentInquirySummary(item.instrumentConfiguration, locale)] : []),
        ...(item.bundleId ? [`${getCartText(locale, "Product Code", "商品编码")}: ${hardTubeProductCodeText(item, getCartText(locale, "To be confirmed", "待确认"))}`] : []),
        `${getCartText(locale, "Quantity", "数量")}: ${item.quantity}`,
        drawingRequirementsLine(item, locale),
      ].join("\n");
    }

    return [
      `#${number}`,
      `${getCartText(locale, "Source", "来源")}: ${sourceLabel}`,
      `${getCartText(locale, "Product", "产品")}: ${locale === "de" && item.sourceType === "fitting-replacement" ? "FOREACH-Fitting" : locale === "it" && item.sourceType === "fitting-replacement" ? "Raccordo FOREACH" : locale === "hi" && item.sourceType === "fitting-replacement" ? "FOREACH फिटिंग" : item.productName}`,
      `${getCartText(locale, "Product Code", "商品编码")}: ${item.productCode}`,
      `${getCartText(locale, "Foreach Model", "恒永达型号")}: ${item.foreachModel}`,
      `${getCartText(locale, "Compatible Models", "兼容编码")}: ${item.competitorModels.join(" / ") || "-"}`,
      `${getCartText(locale, "Quantity", "数量")}: ${item.quantity}`,
      drawingRequirementsLine(item, locale),
    ].join("\n");
  }));

  return lines.join("\n\n");
}
export function SelectionCartProvider({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = useContentPathname();
  const locale = getLocaleFromPathname(pathname);

  const [items, setItems] = useState<SelectionCartItem[]>([]);
  const currentItems = useRef(items);
  useEffect(() => { currentItems.current = items; }, [items]);
  const [isOpen, setIsOpen] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);
  const [printTime, setPrintTime] = useState("");

  /* 读取本地缓存 */
  useEffect(() => {
    try {
      const rawGlobalCart = window.localStorage.getItem(GLOBAL_CART_STORAGE_KEY);

      if (rawGlobalCart) {
        let parsedGlobalCart: SelectionCartItem[] = [];

      try {
        parsedGlobalCart = JSON.parse(rawGlobalCart) as SelectionCartItem[];
      } catch {
        parsedGlobalCart = [];
      }

        setItems(
          migrateLegacyHflBundle(parsedGlobalCart
            .filter(isPublishedCartItem)
            .map((item) => {
              const previous = item.instrumentConfiguration;
              const instrumentConfiguration = previous && isInstrumentInquiryFamily(previous.family)
                && previous.choice && typeof previous.choice === "object" ? normalizeInstrumentInquiry(previous) : undefined;
              const reference = instrumentConfiguration ? resolveInstrumentInquiry(instrumentConfiguration) : undefined;
              return {
                ...item,
                // Keep saved quantities and IDs while removing obsolete selection fields
                // and correcting references that are no longer backed by an assigned SKU.
                ...(instrumentConfiguration && reference ? { instrumentConfiguration, foreachModel: reference.model, productCode: reference.productCode } : {}),
                quantity: Math.max(1, Number(item.quantity || 1)),
                needDrawing: Boolean(item.needDrawing), drawingTypes: getDrawingTypes(item),
              };
            }))
        );

        setHasMounted(true);
        return;
      }

      /* 兼容旧版接头清单 */
      const rawLegacyCart = window.localStorage.getItem(
        LEGACY_FITTING_CART_STORAGE_KEY
      );

      if (rawLegacyCart) {
        let parsedLegacyCart: any = [];

      try {
        parsedLegacyCart = JSON.parse(rawLegacyCart);
      } catch {
        parsedLegacyCart = [];
      }
        const migratedItems = normalizeLegacyFittingItems(parsedLegacyCart);

        setItems(migratedItems);
      }
    } catch {
      setItems([]);
    }

    setHasMounted(true);
  }, []);

  /* 写入本地缓存 */
  useEffect(() => {
    if (!hasMounted) return;

    // Storage can be blocked or full. Keep the current in-memory cart usable.
    try {
      window.localStorage.setItem(GLOBAL_CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Do not clear items or let persistence failure reach the page error boundary.
    }
  }, [items, hasMounted]);

  function openCart() {
    if (!isOpen) {
      trackInquiryListView({
        locale,
        sourceSection: "global_selection_cart",
        products: items.map((item) => ({
          productId: item.productCode,
          productName: item.flangedConfiguration ? item.productName : item.foreachModel,
          productCategory: item.productName,
          productSeries: item.sourceType,
        })),
      });
    }

    setIsOpen(true);
  }

  function closeCart() {
    setIsOpen(false);
  }

  function addItem(input: SelectionCartItemInput) {
    if (!isPublishedCartItem(input)) {
      return;
    }

    const id =
      input.id ||
      buildCartItemId({
        sourceType: input.sourceType,
        productCode: input.productCode,
      });

    const quantity = Math.max(1, Number(input.quantity || 1));
    const existingItem = items.find((item) => item.id === id);

    if (input.flangedConfiguration) {
      const invalid = validateFlangedChoice(normalizeFlangedChoice(input.flangedConfiguration.choice));
      if (invalid) throw new Error(invalid);
      if (!input.drawingAttachment) throw new Error("请先生成配置 PDF 附件。");
      const live = currentItems.current;
      const existing = live.find(item => item.id === id);
      if (existing?.flangedConfiguration && JSON.stringify(existing.flangedConfiguration) !== JSON.stringify(input.flangedConfiguration)) {
        throw new Error("清单中已有不同内容的同名版本，请保存为新版本后重新加入。");
      }
      // Persist this versioned item before reporting success. Other products retain
      // the existing in-memory fallback when browser storage is unavailable.
      const next = existing ? live.map(item => item.id === id ? { ...item, drawingAttachment: input.drawingAttachment, needDrawing: true, drawingTypes: normalizeDrawingTypes(input.drawingTypes) } : item)
        : [...live, { ...input, id, quantity, needDrawing: true, drawingTypes: normalizeDrawingTypes(input.drawingTypes) }];
      try { window.localStorage.setItem(GLOBAL_CART_STORAGE_KEY, JSON.stringify(next)); }
      catch { throw new Error("清单保存失败，请检查浏览器存储权限或可用空间。配置尚未加入清单。"); }
      currentItems.current = next; setItems(next);
      if (!existing) trackAddToInquiryList({ locale, sourceSection: input.sourceType, listSize: next.length, productId: input.productCode, productName: input.productName, productCategory: input.productName, productSeries: input.sourceType });
      return;
    }

    setItems((prev) => {
      const currentItem = prev.find((item) => item.id === id);

      if (currentItem) {
        return prev.map((item) => {
          if (item.id !== id) return item;

          return {
            ...item,
            quantity: item.quantity + quantity,
            needDrawing: Boolean(item.needDrawing || input.needDrawing),
            drawingTypes: input.drawingTypes === undefined ? getDrawingTypes(item) : normalizeDrawingTypes(input.drawingTypes),
          };
        });
      }

      return [
        ...prev,
        {
          ...input,
          id,
          quantity,
          needDrawing: Boolean(input.needDrawing), drawingTypes: getDrawingTypes(input),
        },
      ];
    });

    if (!existingItem) {
      trackAddToInquiryList({
        locale,
        sourceSection: input.sourceType,
        listSize: items.length + 1,
        productId: input.productCode,
        productName: input.foreachModel,
        productCategory: input.productName,
        productSeries: input.sourceType,
      });
    }
  }

  function addBundle(primary: SelectionCartItemInput, accessories: SelectionCartItemInput[]) {
    if (!accessories.length || ![primary, ...accessories].every(isPublishedCartItem)) return;
    const bundle = createCartBundle(primary, accessories);
    if (items.some(item => item.bundleId === bundle[0].bundleId)) return;
    setItems(prev => prev.some(item => item.bundleId === bundle[0].bundleId) ? prev : [...prev, ...bundle]);
    bundle.forEach((item, index) => trackAddToInquiryList({
      locale,
      sourceSection: item.sourceType,
      listSize: items.length + index + 1,
      productId: item.productCode,
      productName: item.foreachModel,
      productCategory: item.productName,
      productSeries: item.sourceType,
    }));
  }

  function removeItem(id: string) {
    const ids = getCartGroupMemberIds(items, id);
    const removedItems = items.filter(item => ids.has(item.id));
    if (!removedItems.length) return;

    setItems((prev) => {
      const currentIds = getCartGroupMemberIds(prev, id);
      return prev.filter(item => !currentIds.has(item.id));
    });

    removedItems.forEach(removedItem => trackRemoveFromInquiryList({
      locale,
      sourceSection: "global_selection_cart",
      listSize: Math.max(0, items.length - removedItems.length),
      productId: removedItem.productCode,
      productName: removedItem.flangedConfiguration ? removedItem.productName : removedItem.foreachModel,
      productCategory: removedItem.productName,
      productSeries: removedItem.sourceType,
    }));
  }

  function clearCart(localeOverride?: "de" | "it" | "hi") {
    const confirmed = window.confirm(
      getCartText(
        localeOverride ?? locale,
        "Clear the current product selection list?",
        "确认清空当前选型清单？",
      ),
    );

    if (!confirmed) return;

    setItems([]);

    items.forEach((item, index) => {
      trackRemoveFromInquiryList({
        locale,
        sourceSection: "global_selection_cart_clear",
        listSize: Math.max(0, items.length - index - 1),
        productId: item.productCode,
        productName: item.flangedConfiguration ? item.productName : item.foreachModel,
        productCategory: item.productName,
        productSeries: item.sourceType,
      });
    });
  }

  function changeQuantity(id: string, quantity: number) {
    setItems(prev => changeCartGroupQuantity(prev, id, quantity));
  }

  function setDrawingTypes(id: string, value: CadDrawingType[]) {
    setItems(prev => changeCartGroupDrawingTypes(prev, id, value));
  }

  function toggleDrawingNeed(id: string, needDrawing: boolean) {
    setItems(prev => changeCartGroupDrawing(prev, id, needDrawing));
  }

  /*
   * 批量设置当前选型清单中全部产品的图纸需求。
   *
   * 已经是目标状态的项目直接保留，
   * 只有状态不一致的项目才创建新对象。
   */
  function setAllDrawingNeeds(needDrawing: boolean) {
    setItems((prev) => {
      return prev.map((item) => {
        if (Boolean(item.needDrawing) === needDrawing) {
          return item;
        }

        return {
          ...item,
          needDrawing, drawingTypes: needDrawing ? getDrawingTypes(item).length ? getDrawingTypes(item) : normalizeDrawingTypes(undefined, true) : [],
        };
      });
    });
  }

  function getItem(sourceType: SelectionCartSourceType, productCode: string) {
    const id = buildCartItemId({
      sourceType,
      productCode,
    });

    return items.find((item) => item.id === id);
  }

  async function copyCartText(localeOverride?: "de" | "it" | "hi") {
    const displayLocale = localeOverride ?? locale;
    const text = buildCartText(items, displayLocale);

    try {
      await window.navigator.clipboard.writeText(text);
      window.alert(
        getCartText(displayLocale, "Selection list copied", "清单已复制"),
      );
    } catch {
      window.alert(text);
    }
  }

  function generatePdfList(localeOverride?: "de" | "it" | "hi") {
    const displayLocale = localeOverride ?? locale;
    if (items.length === 0) {
      window.alert(
        getCartText(
          displayLocale,
          "The selection list is empty. Add a product first.",
          "当前清单为空，请先加入产品。",
        ),
      );
      return;
    }

    setPrintTime(
      new Date().toLocaleString(
        displayLocale === "zh-CN"
          ? "zh-CN"
          : displayLocale === "en"
            ? "en-US"
            : displayLocale === "ko"
              ? "ko-KR"
              : displayLocale,
      ),
    );

    window.setTimeout(() => {
      window.print();
    }, 80);
  }

  const contextValue = useMemo<SelectionCartContextValue>(() => {
    return {
      items,
      isOpen,
      openCart,
      closeCart,
      addItem,
      addBundle,
      removeItem,
      clearCart,
      changeQuantity,
      toggleDrawingNeed,
      setDrawingTypes,
      setAllDrawingNeeds,
      getItem,
      copyCartText,
      generatePdfList,
      printTime,
    };
  }, [items, isOpen, locale, printTime]);

  return (
    <SelectionCartContext.Provider value={contextValue}>
      {children}
    </SelectionCartContext.Provider>
  );
}

/* =========================================================
   useSelectionCart
========================================================= */
export function useSelectionCart() {
  const context = useContext(SelectionCartContext);

  if (!context) {
    throw new Error(
      "useSelectionCart must be used inside SelectionCartProvider."
    );
  }

  return context;
}
