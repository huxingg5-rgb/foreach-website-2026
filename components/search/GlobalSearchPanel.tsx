"use client";

import {
  Fragment,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import {
  getCachedGlobalSearchIndex,
  preloadGlobalSearchIndex,
  type CompactSearchItem,
  type SearchModule,
} from "@/components/search/global-search-index";
import { getLocalizedSearchPageCopy, useLocalizedSearchPageCopy } from "@/components/search/useLocalizedSearchPageCopy";
import { getGermanNavigationText } from "@/data/navigation.de";
import { getControlModuleSearchItems, isControlModuleSearchDetail } from "@/data/search/control-module-search";
import { getHindiProductSearchAliases } from "@/data/search/hindi-product-search";
import pipettingPumpVolumeErrorSearch from "@/data/search/pipetting-pump-volume-error-search.json";
import { pipettingPumpVolumeErrorSlug } from "@/data/resources/technical-articles/technical-article-availability";
import { getHindiNavigationText } from "@/data/navigation.hi";
import { getItalianNavigationText } from "@/data/navigation.it";
import { getDraftHrefForEnglish, getEnglishDraftSourcePath, getHindiDraftLink, hindiEnglishFallbackSuffix, getItalianDraftLink, isLocalizedGermanDraftPath, type DraftLocale } from "@/lib/i18n/draft-languages";
import { getInternationalUiText } from "@/lib/international-ui";
import { getAnalyticsProductId, trackProductSelect, trackSearchWithResults } from "@/lib/analytics/track-event";
import type { LocaleCode } from "@/lib/i18n";

type GlobalSearchPanelProps = {
  isOpen: boolean;
  query: string;
  locale: string;
  draftLocale?: DraftLocale;
  germanUi?: boolean;
  italianUi?: boolean;
  hindiUi?: boolean;
  fittingPathPattern?: string;
  onQueryChange: (value: string) => void;
  onClose: () => void;
};

type ScoredItem = {
  item: CompactSearchItem;
  score: number;
};

const DEFAULT_VISIBLE_COUNT = 6;
const LOAD_MORE_COUNT = 6;
const SEARCH_DEBOUNCE_MS = 180;

const MODULE_ORDER: SearchModule[] = [
  "products",
  "compatible-models",
  "datasheets",
  "installation-guides",
  "technical-articles",
  "material-compatibility",
  "applications",
  "news",
  "pages",
];

const MODULE_TEXT: Record<
  SearchModule,
  {
    title: string;
    action: string;
  }
> = {
  products: {
    title: "产品中心",
    action: "查看产品",
  },
  "compatible-models": {
    title: "兼容型号查询",
    action: "查看兼容产品",
  },
  datasheets: {
    title: "规格书下载",
    action: "查看规格书",
  },
  "installation-guides": {
    title: "使用教程",
    action: "查看使用教程",
  },
  "technical-articles": {
    title: "技术文章",
    action: "阅读文章",
  },
  "material-compatibility": {
    title: "材料兼容性",
    action: "查看材料信息",
  },
  applications: {
    title: "应用领域",
    action: "查看应用",
  },
  news: {
    title: "新闻资讯",
    action: "查看新闻",
  },
  pages: {
    title: "网站页面",
    action: "打开页面",
  },
};

const MODULE_TEXT_EN: typeof MODULE_TEXT = {
  products: {
    title: "Products",
    action: "View Product",
  },
  "compatible-models": {
    title: "Compatible Model Search",
    action: "View Compatible Product",
  },
  datasheets: {
    title: "Datasheets",
    action: "View Datasheet",
  },
  "installation-guides": {
    title: "Usage Guides",
    action: "View Usage Guide",
  },
  "technical-articles": {
    title: "Technical Articles",
    action: "Read Article",
  },
  "material-compatibility": {
    title: "Material Compatibility",
    action: "View Material Data",
  },
  applications: {
    title: "Applications",
    action: "View Application",
  },
  news: {
    title: "News",
    action: "View News",
  },
  pages: {
    title: "Pages",
    action: "Open Page",
  },
};

const INITIAL_SUGGESTIONS = [
  "Q2002",
  "PMC1702",
  "柱塞泵",
  "PEEK",
  "接头安装",
  "ADLM",
];

const INITIAL_SUGGESTIONS_EN = [
  "Q2002",
  "PMC1702",
  "Piston Pump",
  "PEEK",
  "Fitting Installation",
  "ADLM",
];

function normalize(value: string): string {
  return value
    .trim()
    .toUpperCase()
    .replace(/[‐‑‒–—―﹘﹣－]/g, "-")
    .replace(/[\s\-_/·|.]+/g, "");
}

function isSearchQueryLongEnough(value: string): boolean {
  const normalizedValue = normalize(value);

  if (!normalizedValue) return false;

  const containsChinese =
    /[\u3400-\u9fff]/.test(normalizedValue);

  return containsChinese || normalizedValue.length >= 2;
}

function useDebouncedValue(
  value: string,
  delay: number
): string {
  const [debouncedValue, setDebouncedValue] =
    useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      window.clearTimeout(timer);
    };
  }, [delay, value]);

  return debouncedValue;
}

function scoreItem(
  item: CompactSearchItem,
  normalizedQuery: string,
  aliases: readonly string[] = []
): number {
  const searchText = normalize(item.x);
  const keywords = normalize(aliases.length ? [item.k, ...aliases].filter(Boolean).join(" ") : item.k ?? "");

  if (
    !normalizedQuery ||
    (
      !searchText.includes(normalizedQuery) &&
      !keywords.includes(normalizedQuery)
    )
  ) {
    return 0;
  }

  const title = normalize(item.t);
  const subtitle = normalize(item.s ?? "");

  let score = 10;

  if (keywords.includes(normalizedQuery)) {
    score += 90;
  }

  if (title === normalizedQuery) score += 1200;

  if (
    item.m === "compatible-models" &&
    title === normalizedQuery
  ) {
    score += 700;
  }

  if (title.startsWith(normalizedQuery)) {
    score += 600;
  } else if (title.includes(normalizedQuery)) {
    score += 330;
  }

  if (subtitle === normalizedQuery) {
    score += 500;
  } else if (subtitle.startsWith(normalizedQuery)) {
    score += 260;
  } else if (subtitle.includes(normalizedQuery)) {
    score += 150;
  }

  return score;
}

function escapeRegExp(value: string): string {
  return value.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );
}

function highlightText(
  value: string,
  query: string
): ReactNode {
  const keyword = query.trim();

  if (!keyword) return value;

  const parts = value.split(
    new RegExp(
      `(${escapeRegExp(keyword)})`,
      "ig"
    )
  );

  return parts.map((part, index) => {
    if (
      part.toLowerCase() ===
      keyword.toLowerCase()
    ) {
      return (
        <mark key={`${part}-${index}`}>
          {part}
        </mark>
      );
    }

    return (
      <Fragment key={`${part}-${index}`}>
        {part}
      </Fragment>
    );
  });
}

function getLocalizedHref(
  href: string,
  locale: string
): string {
  if (
    !href.startsWith("/") ||
    href.startsWith("/downloads/") ||
    locale === "zh-CN" ||
    locale === "zh"
  ) {
    return href;
  }

  const firstSegment = href
    .split("/")
    .filter(Boolean)[0];

  if (
    ["en", "es", "fr", "ko", "ru", "de", "it", "hi"].includes(
      firstSegment ?? ""
    )
  ) {
    return href;
  }

  return `/${locale}${href}`;
}

const localResultLabels = {
  de: { code: "Artikelnummer", model: "Modell", compatible: "Das passende FOREACH-Produkt ansehen." },
  it: { code: "Codice articolo", model: "Modello", compatible: "Consulta il prodotto FOREACH compatibile." },
  hi: { code: "उत्पाद कोड", model: "मॉडल", compatible: "संगत FOREACH उत्पाद देखें।" },
};

export default function GlobalSearchPanel({
  isOpen,
  query,
  locale,
  draftLocale,
  germanUi = false,
  italianUi = false,
  hindiUi = false,
  fittingPathPattern,
  onQueryChange,
  onClose,
}: GlobalSearchPanelProps) {
  // 每个语言加载自己的构建期索引，避免中文字段在外语界面降级显示。
  const isEnglish = locale !== "zh-CN" && locale !== "zh";
  const activeLocale = locale as LocaleCode;
  const searchIndexLocale = germanUi ? "de" : locale;
  const translatedSearchLocale = germanUi ? "de" : italianUi ? "it" : hindiUi ? "hi" : undefined;
  const { pages: localizedPages, isLoading: localizedCopyLoading } = useLocalizedSearchPageCopy(isOpen ? translatedSearchLocale : undefined);
  const initialCachedItems = getCachedGlobalSearchIndex(searchIndexLocale);
  const t = (text: string) => germanUi ? getGermanNavigationText(text) : italianUi ? getItalianNavigationText(text) : hindiUi ? getHindiNavigationText(text) : getInternationalUiText(activeLocale, text);
  const moduleText = isEnglish
    ? Object.fromEntries(Object.entries(MODULE_TEXT_EN).map(([key, value]) => [key, { title: t(value.title), action: t(value.action) }])) as typeof MODULE_TEXT_EN
    : MODULE_TEXT;
  const suggestions = hindiUi ? ["Q2002", "PMC1702", "पिस्टन पंप", "PEEK", "डेटाशीट", "ADLM"]
    : italianUi
    ? ["Q2002", "PMC1702", "pompa a pistone", "PEEK", "schede tecniche", "ADLM"]
    : germanUi
    ? ["Q2002", "PMC1702", "Kolbenpumpe", "PEEK", "Datenblätter", "ADLM"]
    : isEnglish
    ? INITIAL_SUGGESTIONS_EN
    : INITIAL_SUGGESTIONS;

  const debouncedQuery = useDebouncedValue(
    query,
    SEARCH_DEBOUNCE_MS
  );

  const [items, setItems] =
    useState<CompactSearchItem[] | null>(
      initialCachedItems
    );

  const [loadState, setLoadState] = useState<
    "idle" | "loading" | "ready" | "error"
  >(initialCachedItems ? "ready" : "idle");

  const [headerBottom, setHeaderBottom] =
    useState(84);

  const [visibleCounts, setVisibleCounts] =
    useState<
      Partial<Record<SearchModule, number>>
    >({});

  const mobileSearchInputRef =
    useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen || items) return;

    let cancelled = false;

    window.setTimeout(() => {
      if (!cancelled && !getCachedGlobalSearchIndex(searchIndexLocale)) {
        setLoadState("loading");
      }
    }, 0);

    void preloadGlobalSearchIndex(searchIndexLocale)
      .then((loadedItems) => {
        if (cancelled) return;

        setItems(loadedItems);
        setLoadState("ready");
      })
      .catch(() => {
        if (cancelled) return;

        setLoadState("error");
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, items, searchIndexLocale]);

  useEffect(() => {
    if (!isOpen) return;

    function updateHeaderBottom() {
      const header =
        document.querySelector(".site-header");

      const nextBottom =
        header?.getBoundingClientRect().bottom ??
        84;

      setHeaderBottom(
        Math.max(0, nextBottom)
      );
    }

    updateHeaderBottom();

    window.addEventListener(
      "resize",
      updateHeaderBottom
    );

    window.addEventListener(
      "scroll",
      updateHeaderBottom,
      { passive: true }
    );

    document.body.classList.add(
      "global-search-lock"
    );

    return () => {
      window.removeEventListener(
        "resize",
        updateHeaderBottom
      );

      window.removeEventListener(
        "scroll",
        updateHeaderBottom
      );

      document.body.classList.remove(
        "global-search-lock"
      );
    };
  }, [isOpen]);

  useEffect(() => {
    if (
      !isOpen ||
      typeof window === "undefined" ||
      !window.matchMedia("(max-width: 1000px)").matches
    ) {
      return;
    }

    const animationFrameId =
      window.requestAnimationFrame(() => {
        mobileSearchInputRef.current?.focus({
          preventScroll: true,
        });
      });

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [isOpen]);

  useEffect(() => {
    const resetVisibleCountsTimer = window.setTimeout(() => {
      setVisibleCounts({});
    }, 0);

    return () => {
      window.clearTimeout(resetVisibleCountsTimer);
    };
  }, [debouncedQuery]);

  const queryIsLongEnough =
    isSearchQueryLongEnough(debouncedQuery);

  const controlSearchLocale = germanUi ? "de" : italianUi ? "it" : hindiUi ? "hi" : locale;
  const displayItems = useMemo(() => {
    if (!items) return items;

    const searchItems = translatedSearchLocale
      ? items.filter(item => item.m !== "material-compatibility" || !/[?&]tab=features&q=(?:PSU|PMMA)(?:[&#]|$)/.test(item.h))
      : items;
    const localizedItems = searchItems.map(item => {
      if ((translatedSearchLocale === "it" || translatedSearchLocale === "hi") &&
        item.m === "technical-articles" && item.h.replace(/\/+$/, "").endsWith("/" + pipettingPumpVolumeErrorSlug)) {
        // This localized reference is an intentional noindex page and is absent from the generated page-copy overlay.
        const articleCopy = pipettingPumpVolumeErrorSearch[translatedSearchLocale];
        return {
          ...item,
          t: articleCopy.title,
          s: articleCopy.subtitle,
          d: articleCopy.summary,
          i: articleCopy.image,
          k: articleCopy.keywords,
          x: [item.x, articleCopy.title, articleCopy.summary, articleCopy.keywords].join(" "),
          g: true as const,
        };
      }
      if (!translatedSearchLocale || item.g) return item;
      const labels = localResultLabels[translatedSearchLocale];
      const labeledSubtitle = item.s
        ?.replace(/^Product code: /, labels.code + ": ")
        .replace(/^Model: /, labels.model + ": ");
      if (item.m === "compatible-models") {
        return { ...item, s: labeledSubtitle, d: labels.compatible, g: true as const };
      }

      const href = getDraftHrefForEnglish(getLocalizedHref(item.h, "en"), translatedSearchLocale);
      const copy = getLocalizedSearchPageCopy(localizedPages, href, item.t);
      if (!copy) return item;
      const subtitle = labeledSubtitle !== item.s || /^[A-Z\d._ /−–-]+$/u.test(item.s ?? "")
        ? labeledSubtitle : undefined;
      return {
        ...item,
        t: copy.title,
        s: copy.subtitle ?? (item.m === "products" ? subtitle : undefined),
        d: copy.description,
        x: [item.x, copy.title, copy.description].join(" "),
        g: true as const,
      };
    });
    const controlItems = getControlModuleSearchItems(controlSearchLocale);
    if (!controlItems.length) return localizedItems;

    return [
      ...localizedItems.filter(item => (item.m !== "pages" && item.m !== "products") || !isControlModuleSearchDetail(item.h)),
      ...controlItems.map((item): CompactSearchItem => ({
        m: item.module,
        t: item.title,
        d: item.description,
        h: getEnglishDraftSourcePath(item.href),
        i: item.image,
        x: [item.title, item.description, ...item.keywords].join(" "),
        k: item.keywords.join(" "),
        a: item.actionLabel,
        g: translatedSearchLocale ? true : undefined,
      })),
    ];
  }, [items, localizedPages, controlSearchLocale, translatedSearchLocale]);

  const groupedResults = useMemo(() => {
    const grouped = new Map<
      SearchModule,
      ScoredItem[]
    >();

    for (const moduleId of MODULE_ORDER) {
      grouped.set(moduleId, []);
    }

    const normalizedQuery =
      normalize(debouncedQuery);

    if (
      !normalizedQuery ||
      !queryIsLongEnough ||
      !displayItems
    ) {
      return grouped;
    }

    for (const item of displayItems) {
      const score = scoreItem(
        item,
        normalizedQuery,
        hindiUi ? getHindiProductSearchAliases(item.h) : undefined
      );

      if (score <= 0) continue;

      grouped.get(item.m)?.push({
        item,
        score,
      });
    }

    for (const moduleId of MODULE_ORDER) {
      const moduleItems =
        grouped.get(moduleId) ?? [];

      moduleItems.sort((a, b) => {
        return (
          b.score - a.score ||
          a.item.t.localeCompare(
            b.item.t,
            germanUi ? "de" : italianUi ? "it" : hindiUi ? "hi-IN" : "zh-CN"
          )
        );
      });

      grouped.set(moduleId, moduleItems);
    }

    return grouped;
  }, [
    debouncedQuery,
    displayItems,
    germanUi,
    italianUi,
    hindiUi,
    queryIsLongEnough,
  ]);

  const visibleModules = MODULE_ORDER.filter(
    (module) => {
      return (
        groupedResults.get(module)?.length ?? 0
      ) > 0;
    }
  );

  const totalCount = visibleModules.reduce(
    (sum, module) => {
      return (
        sum +
        (groupedResults.get(module)?.length ?? 0)
      );
    },
    0
  );

  const lastTrackedSearch = useRef("");
  useEffect(() => {
    if (!isOpen || !queryIsLongEnough) {
      lastTrackedSearch.current = "";
      return;
    }
    const term = debouncedQuery.trim();
    const key = `${searchIndexLocale}:${term}`;
    if (loadState !== "ready" || localizedCopyLoading || !items || query.trim() !== term || key === lastTrackedSearch.current) return;
    lastTrackedSearch.current = key;
    trackSearchWithResults({ searchTerm: term, searchLocation: "global_search_overlay", locale: searchIndexLocale, resultCount: totalCount });
  }, [debouncedQuery, isOpen, items, loadState, localizedCopyLoading, query, queryIsLongEnough, searchIndexLocale, totalCount]);

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  const isWaitingForDebounce =
    query.trim() !== debouncedQuery.trim();

  const showLoading =
    Boolean(query.trim()) &&
    (
      isWaitingForDebounce ||
      loadState === "loading" ||
      (localizedCopyLoading && loadState !== "error") ||
      (!items && loadState !== "error")
    );

  const queryTooShort =
    Boolean(debouncedQuery.trim()) &&
    !queryIsLongEnough;

  return createPortal(
    <section
      className="global-search-panel"
      data-global-search-panel="true"
      aria-label={
        isEnglish
          ? t("Site search results")
          : "全站搜索结果"
      }
      style={{
        top: headerBottom,
      }}
      onPointerDownCapture={(event) => {
        event.stopPropagation();
      }}
      onClick={(event) => {
        event.stopPropagation();
      }}
    >
      <div className="global-search-panel-inner">
        <div className="global-search-panel-toolbar">
          <div className="global-search-panel-head">
            <div>
              <strong>
                {isEnglish
                  ? t("Site Search")
                  : "全站搜索"}
              </strong>
            </div>

            <div className="global-search-panel-head-actions">
              {query.trim() &&
              !showLoading &&
              !queryTooShort &&
              loadState === "ready" ? (
                <span>
                  {isEnglish
                    ? `${totalCount} ${totalCount === 1 && (germanUi || italianUi) ? (germanUi ? "Ergebnis" : "risultato") : t("results")}`
                    : `共 ${totalCount} 条结果`}
                </span>
              ) : null}

              <button
                className="global-search-close"
                type="button"
                aria-label={
                  isEnglish
                    ? germanUi ? "Website-Suche schließen" : italianUi ? "Chiudi la ricerca nel sito" : `${t("Close")} ${t("Site Search")}`
                    : "关闭全站搜索"
                }
                onClick={onClose}
              >
                <svg
                  className="global-search-close-icon"
                  viewBox="0 0 20 20"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  focusable="false"
                  aria-hidden="true"
                >
                  <path d="M5 5L15 15M15 5L5 15" />
                </svg>
              </button>
            </div>
          </div>

          <form
            className="global-search-mobile-form"
            role="search"
            onSubmit={(event) => {
              event.preventDefault();

              const formData =
                new FormData(event.currentTarget);

              const nextQuery = String(
                formData.get(
                  "mobile-site-search"
                ) ?? ""
              ).trim();

              onQueryChange(nextQuery);
              mobileSearchInputRef.current?.blur();
            }}
          >
            <span
              className="site-search-icon global-search-mobile-icon"
              aria-hidden="true"
            />

            <input
              key={query}
              ref={mobileSearchInputRef}
              className="global-search-mobile-input"
              type="search"
              name="mobile-site-search"
              defaultValue={query}
              placeholder={
                isEnglish
                  ? t("Search products and technical resources")
                  : "搜索产品、型号与技术资料"
              }
              aria-label={
                isEnglish
                  ? t("Site Search")
                  : "全站搜索"
              }
              autoComplete="off"
              enterKeyHint="search"
            />

            <button
              className="global-search-mobile-submit"
              type="submit"
            >
              {isEnglish
                ? t("Search")
                : "搜索"}
            </button>
          </form>
        </div>

        {!query.trim() ? (
          <div className="global-search-start">
            <p>
              {isEnglish
                ? t("Search by product name, model, compatible model, datasheet, guide, or technical keyword.")
                : "输入产品名称、型号、兼容型号、规格书、教程或技术关键词。"}
            </p>

            <div className="global-search-suggestions">
              {suggestions.map(
                (suggestion) => (
                  <button
                    type="button"
                    key={suggestion}
                    onClick={() => {
                      onQueryChange(suggestion);
                    }}
                  >
                    {suggestion}
                  </button>
                )
              )}
            </div>
          </div>
        ) : showLoading ? (
          <div className="global-search-status">
            {isEnglish ? t("Searching") : "正在搜索……"}
          </div>
        ) : queryTooShort ? (
          <div className="global-search-status">
            <strong>
              {isEnglish
                ? t("Enter another character")
                : "请继续输入关键词"}
            </strong>
            <p>
              {isEnglish
                ? t("Enter at least two letters or numbers.")
                : "英文字母或数字至少输入 2 个字符；中文可输入 1 个字。"}
            </p>
          </div>
        ) : loadState === "error" ? (
          <div className="global-search-status">
            <strong>
              {isEnglish
                ? t("Search data could not be loaded")
                : "搜索数据加载失败"}
            </strong>
            <p>
              {isEnglish
                ? t("Refresh the page and try again.")
                : "请重新启动开发服务并刷新页面。"}
            </p>
          </div>
        ) : totalCount === 0 ? (
          <div className="global-search-status">
            <strong>
              {isEnglish
                ? t("No matching results")
                : "没有找到匹配结果"}
            </strong>
            <p>
              {isEnglish
                ? t("Check the model number or try a product name, series, material, or application keyword.")
                : "请检查型号是否完整，或尝试产品名称、系列、材料及应用关键词。"}
            </p>
          </div>
        ) : (
          <div
            className="global-search-modules"
            aria-live="polite"
          >
            {visibleModules.map((module) => {
              const moduleResults =
                groupedResults.get(module) ?? [];

              const visibleCount =
                visibleCounts[module] ??
                DEFAULT_VISIBLE_COUNT;

              const visibleResults =
                moduleResults.slice(
                  0,
                  visibleCount
                );

              const allVisible =
                visibleCount >=
                moduleResults.length;

              return (
                <section
                  className="global-search-module"
                  key={module}
                >
                  <div className="global-search-module-head">
                    <h2>
                      {moduleText[module].title}
                    </h2>

                    <span>
                      {isEnglish
                        ? moduleResults.length
                        : `${moduleResults.length} 条`}
                    </span>
                  </div>

                  <div className="global-search-result-grid">
                    {visibleResults.map(
                      ({ item }) => {
                        const sourceHref = getLocalizedHref(item.h, locale);
                        const draftHref = getDraftHrefForEnglish(sourceHref, draftLocale);
                        const draftPath = draftHref.split(/[?#]/, 1)[0];
                        const englishTarget = germanUi && draftPath.startsWith("/de/") &&
                          !isLocalizedGermanDraftPath(draftPath, fittingPathPattern);
                        const italianLink = italianUi ? getItalianDraftLink(sourceHref) : undefined;
                        const hindiLink = hindiUi ? getHindiDraftLink(sourceHref) : undefined;
                        const pdf = (germanUi || italianUi || hindiUi) && item.m === "datasheets" && /\.pdf(?:$|[?#])/i.test(sourceHref);
                        const resultHref = hindiLink?.href ?? italianLink?.href ?? (englishTarget
                          ? draftHref.replace(/^\/de(?=\/)/, "/en")
                          : draftHref);
                        const action = hindiUi
                          ? pdf ? "PDF देखें (अंग्रेज़ी में)" : item.m === "datasheets" ? "कस्टम उत्पाद का अनुरोध" : moduleText[module].action + (hindiLink?.hrefLang === "en" ? hindiEnglishFallbackSuffix : "")
                          : italianUi
                          ? pdf ? "Vedi PDF (in inglese)" : item.m === "datasheets" ? "Richiedi una versione personalizzata" : moduleText[module].action + (italianLink?.hrefLang === "en" ? " (in inglese)" : "")
                          : pdf ? "PDF ansehen (Englisch)"
                          : germanUi && item.m === "datasheets" ? "Sonderanfertigung anfragen"
                          : englishTarget ? `${moduleText[module].action} (Englisch)`
                          : germanUi ? moduleText[module].action
                          : item.a ?? moduleText[module].action;
                        const copyLanguage = translatedSearchLocale && !item.g ? "en" : undefined;
                        return (
                          <a
                            className="global-search-result"
                            href={resultHref}
                            hrefLang={englishTarget || pdf ? "en" : hindiLink?.hrefLang ?? italianLink?.hrefLang ?? (germanUi && draftPath.startsWith("/de/") ? "de" : undefined)}
                            data-analytics-resource-action={
                              item.m === "datasheets" ? "view" : undefined
                            }
                            data-analytics-resource-type={
                              item.m === "datasheets" ? "datasheet" : undefined
                            }
                            data-analytics-resource-file-type={
                              item.m === "datasheets" ? "pdf" : undefined
                            }
                            data-analytics-section="global_search_results"
                            key={`${item.m}-${item.h}-${item.t}`}
                            onClick={(event) => {
                              if (item.m === "products") {
                                trackProductSelect({
                                  locale: searchIndexLocale, listId: "global_search_overlay", sourceSection: "global_search_results",
                                  productId: getAnalyticsProductId(item.h), productName: item.t,
                                });
                              }
                              /*
                                MOBILE_SEARCH_LINK_FIX_20260713

                                手机端点击搜索结果时，明确执行页面跳转，
                                避免搜索面板先卸载导致默认链接跳转被中断。
                              */
                              if (
                                event.metaKey ||
                                event.ctrlKey ||
                                event.shiftKey ||
                                event.altKey ||
                                event.button !== 0
                              ) {
                                return;
                              }

                              event.preventDefault();

                              const nextHref =
                                event.currentTarget.href;

                              window.location.assign(nextHref);
                            }}
                          >
                            {item.i ? (
                              <span className="global-search-result-image">
                                {/* eslint-disable-next-line @next/next/no-img-element -- 搜索索引图片路径为运行时数据，保留原生延迟加载图片。 */}
                                <img
                                  src={item.i}
                                  alt={item.t}
                                  loading="lazy"
                                />
                              </span>
                            ) : (
                              <span
                                className="global-search-result-image global-search-result-image-empty"
                                aria-hidden="true"
                              >
                                F
                              </span>
                            )}

                            <span className="global-search-result-copy">
                              <strong lang={copyLanguage}>
                                {highlightText(
                                  item.t,
                                  debouncedQuery
                                )}
                              </strong>

                              {item.s ? (
                                <span className="global-search-result-subtitle" lang={copyLanguage}>
                                  {highlightText(
                                    item.s,
                                    debouncedQuery
                                  )}
                                </span>
                              ) : null}

                              {item.d ? (
                                <span className="global-search-result-description" lang={copyLanguage}>
                                  {item.d}
                                </span>
                              ) : null}

                              <span className="global-search-result-action">
                                {action}

                                <span aria-hidden="true">
                                  →
                                </span>
                              </span>
                            </span>
                          </a>
                        );
                      }
                    )}
                  </div>

                  {moduleResults.length >
                  DEFAULT_VISIBLE_COUNT ? (
                    <button
                      className="global-search-more"
                      type="button"
                      onClick={() => {
                        setVisibleCounts(
                          (current) => ({
                            ...current,
                            [module]: allVisible
                              ? DEFAULT_VISIBLE_COUNT
                              : Math.min(
                                  moduleResults.length,
                                  visibleCount +
                                    LOAD_MORE_COUNT
                                ),
                          })
                        );
                      }}
                    >
                      {allVisible
                        ? isEnglish
                          ? t("Show Less")
                          : "收起结果"
                        : isEnglish
                          ? `${t("Show More")} (${moduleResults.length - visibleCount} ${t("remaining")})`
                          : `查看更多（剩余 ${
                              moduleResults.length -
                              visibleCount
                            } 条）`}
                    </button>
                  ) : null}
                </section>
              );
            })}
          </div>
        )}
      </div>
    </section>,
    document.body
  );
}
