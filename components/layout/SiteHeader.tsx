"use client"; // 声明这是客户端组件，因为这里需要使用 useState、useEffect、window 等浏览器能力

import Image from "next/image"; // 引入 Next.js 图片组件，用于导航栏产品图片展示
import Link from "next/link"; // 引入 Next.js 的 Link 组件，用于站内跳转
import dynamic from "next/dynamic";
import headerToolStyles from "./SiteHeaderTools.module.css";
import tubingMenuStyles from "./SiteHeaderTubingMenu.module.css";
import { usePathname, useRouter } from "next/navigation"; // 引入路径和路由工具，用于语言判断与按意图预取
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react"; // 引入 React 状态、生命周期、缓存、Ref 和事件类型

import { preloadGlobalSearchIndex } from "@/components/search/global-search-index";

import {
  getLocalizedHref, // 从多语言路径对象中读取当前语言路径
  getLocalizedText, // 从多语言文字对象中读取当前语言文字
  getProductImageDisplayMeta, // 根据产品图片路径读取兜底产品名称和说明
  getVisibleNavigationItems, // 获取当前可显示的导航数据
  type NavigationItem, // 导航项类型
  type NavigationKey, // 导航 key 类型
} from "@/data/navigation"; // 从导航数据文件读取导航结构和产品兜底文案

import {
  getLocaleFromPathname, // 根据当前 URL 判断语言
  getLocaleHomePath, // 根据语言获取首页路径
  headerI18n, // Header 里的搜索框、无障碍文案等多语言文字
  languageItems, // 语言切换菜单
  type LocaleCode, // 当前官网支持的语言类型
} from "@/lib/i18n"; // 从 i18n 文件读取语言工具和语言文案
import { germanHeaderText, getGermanNavigationText } from "@/data/navigation.de";
import { italianHeaderText, getItalianNavigationText } from "@/data/navigation.it";
import { hindiHeaderText, getHindiNavigationText } from "@/data/navigation.hi";
import { getInternationalUiText } from "@/lib/international-ui";
import { getHindiDraftLink, hindiEnglishFallbackSuffix, isLocalizedHindiDraftPath, germanEnglishFallbackSuffix, getDraftHrefForEnglish, getDraftLinkLocaleFromPath, getEnglishDraftSourcePath, getGermanDraftLink, getItalianDraftLink, isDraftLocale, isLocalizedGermanDraftPath, isLocalizedItalianDraftPath, italianEnglishFallbackSuffix, type DraftLocale } from "@/lib/i18n/draft-languages";
import { getLanguageHref, stripLocalePrefixFromPath } from "@/lib/i18n/language-switch";
import { FITTING_SELECTION_PATH } from "@/data/products/selection/fitting-selection-paths";
import { trackLanguageChange } from "@/lib/analytics/track-event";
import SiteAnnouncementBar from "./SiteAnnouncementBar"; // 全站顶部公告条（展会等），删除时连同下方一行一起删

const loadGlobalSearchPanel = () =>
  import("@/components/search/GlobalSearchPanel");

const GlobalSearchPanel = dynamic(loadGlobalSearchPanel, {
  ssr: false,
});

function preloadGlobalSearchResources(locale: string) {
  void Promise.allSettled([
    loadGlobalSearchPanel(),
    preloadGlobalSearchIndex(locale),
  ]);
}

// 顶部栏展开面板类型
// none：没有展开
// language：语言菜单展开
// mobileNav：手机端导航菜单展开
type OpenPanel = "none" | "language" | "mobileNav";

// 语言偏好 Cookie 名称
// 说明：这里必须和 proxy.ts 里的 LOCALE_COOKIE_NAME 保持一致
const LOCALE_COOKIE_NAME = "foreach_locale";
/* ================================
   语言路径前缀配置
   说明：
   1. 中文默认不使用 /zh-CN 前缀
   2. 英文使用 /en
   3. 西班牙语使用 /es
   4. 法语使用 /fr
   5. 韩语使用 /ko
   6. 俄语使用 /ru
   7. 这里不要直接拿 localeCode 拼 URL，避免以后语言代码变化导致路径错误
================================ */
const PUBLIC_TOP_LEVEL_PATH_SEGMENTS = new Set([
  "about",
  "api",
  "applications",
  "contact",
  "privacy-policy",
  "products",
  "resources",
  "search",
]);

/**
 * SiteHeader
 * 全站顶部导航栏组件
 *
 * 说明：
 * 1. PC 端显示 Logo、主导航、搜索图标、语言栏
 * 2. PC 端产品中心 / 关于我们等支持 Mega 大下拉菜单
 * 3. 资源中心 / 联系与合作等支持 simple 简单下拉菜单
 * 4. 左侧分类和右侧内容卡片通过 categoryKey 对应
 * 5. 多语言切换时，会尽量保留当前页面路径
 * 6. 接头型号替代详情页已经去掉 Banner，所以需要一进入页面就使用白底 Header
 */
function subscribeToLocationSuffix(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener("hashchange", onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener("hashchange", onChange);
  };
}
const getLocationSuffix = () => window.location.search + window.location.hash;
const getServerLocationSuffix = () => "";

export default function SiteHeader({ fittingPathPattern }: { fittingPathPattern?: string } = {}) {
  const locationSuffix = useSyncExternalStore(subscribeToLocationSuffix, getLocationSuffix, getServerLocationSuffix);
  const pathname = usePathname(); // 获取当前页面路径，例如 /、/about/culture、/en/resources/datasheets 等
  const draftLocale = getDraftLinkLocaleFromPath(pathname);
  const isGermanPage = isLocalizedGermanDraftPath(pathname, fittingPathPattern);
  const isItalianPage = isLocalizedItalianDraftPath(pathname);
  const isHindiPage = isLocalizedHindiDraftPath(pathname);
  const hasLocalizedPreviewLinks = isItalianPage || isHindiPage;
  const localizedHeaderLang = isGermanPage ? "de-DE" : isItalianPage ? "it-IT" : isHindiPage ? "hi-IN" : undefined;
  const englishFallbackSuffix = isHindiPage ? hindiEnglishFallbackSuffix
    : isItalianPage ? italianEnglishFallbackSuffix : germanEnglishFallbackSuffix;
  const router = useRouter();
  const normalizedPathname = getEnglishDraftSourcePath(pathname).replace(/\/+$/, "");
  const isLocalizedApplicationDomainPage =
    /^\/(?:en|es|fr|ko|ru)\/applications\/(?:ivd|life-science|lab-automation|analytical-instruments|environmental-monitoring|synthetic-biology|industrial-inkjet-printing)(?:\/|$)/.test(normalizedPathname);

  /**
   * 当前顶部栏显示语言
   *
   * 说明：
   * 1. 直接根据当前 URL 路径同步计算语言
   * 2. 不再用 useState + useEffect 二次切换语言
   * 3. 避免非中文页面加载时 Top 栏先按默认语言渲染，再切换成目标语言导致跳动
   */
  const currentLocale = useMemo<LocaleCode>(() => {
    return getLocaleFromPathname(pathname);
  }, [pathname]);
  const menuLocale = (draftLocale === "de" && !isGermanPage) || (draftLocale === "it" && !isItalianPage) || (draftLocale === "hi" && !isHindiPage) ? currentLocale : draftLocale ?? currentLocale;
  const searchIndexLocale = isGermanPage ? "de" : currentLocale;
  useEffect(() => {
    document.documentElement.lang = localizedHeaderLang ?? currentLocale;
  }, [currentLocale, localizedHeaderLang]);

  /* ================================
     Header 当前语言 class
     说明：
     1. 不依赖 html[lang]
     2. 直接根据当前 URL 语言给 Header 加 class
     3. 方便 CSS 精准控制 Top 栏多语言字距
  ================================ */
  const headerLocaleClass =
    currentLocale === "zh-CN"
      ? "site-header-locale-zh"
      : `site-header-locale-${currentLocale}`;

  const headerText = isGermanPage ? germanHeaderText : isItalianPage ? italianHeaderText : isHindiPage ? hindiHeaderText : headerI18n[currentLocale];
  const mobileSiteSearchLabel = (currentLocale === "zh-CN"
      ? "全站搜索"
      : isGermanPage ? getGermanNavigationText("Site Search") : isItalianPage ? getItalianNavigationText("Site Search") : isHindiPage ? getHindiNavigationText("Site Search") : getInternationalUiText(currentLocale, "Site Search"));

  function getNavigationText(text: Parameters<typeof getLocalizedText>[0], locale: LocaleCode) {
    const value = getLocalizedText(text, locale);
    return isGermanPage ? getGermanNavigationText(value) : isItalianPage ? getItalianNavigationText(value) : isHindiPage ? getHindiNavigationText(value) : value;
  }

  function getPreviewAwareHref(href: Parameters<typeof getLocalizedHref>[0]) {
    const localizedHref = getLocalizedHref(href, currentLocale);
    if (draftLocale && stripLocalePrefixFromPath(localizedHref).replace(/\/?$/, "/") === FITTING_SELECTION_PATH) {
      return getLocalizedPreviewLink(href).href;
    }
    return isHindiPage ? getHindiDraftLink(localizedHref).href : isItalianPage ? getItalianDraftLink(localizedHref).href : getDraftHrefForEnglish(localizedHref, draftLocale);
  }

  function getLocalizedPreviewLink(href: Parameters<typeof getLocalizedHref>[0]) {
    const englishHref = getLocalizedHref(href, "en");
    if (draftLocale && stripLocalePrefixFromPath(englishHref).replace(/\/?$/, "/") === FITTING_SELECTION_PATH) {
      const target = getLanguageHref(englishHref, draftLocale, "", fittingPathPattern);
      return { href: target, hrefLang: target.startsWith("/en/") ? "en" as const : draftLocale };
    }
    return isHindiPage ? getHindiDraftLink(englishHref) : isItalianPage ? getItalianDraftLink(englishHref) : getGermanDraftLink(englishHref, fittingPathPattern);
  }

  /* ================================
     当前路径去掉语言前缀

     说明：
     1. 中文：/resources/xxx
     2. 英文：/en/resources/xxx → /resources/xxx
     3. 用于判断当前页面是否属于某个业务页面
  ================================ */
  const currentPathWithoutLocale = useMemo(() => {
    return stripLocalePrefixFromPath(pathname);
  }, [pathname]);

  /* ================================
     当前路径规范化

     说明：
     1. 解决 /resources/news 和 /resources/news/ 被当成不同路径的问题
     2. 除首页 / 之外，统一去掉末尾斜杠
     3. 后续页面类型判断优先使用 normalizedPathWithoutLocale
  ================================ */
  const normalizedPathWithoutLocale = useMemo(() => {
    if (currentPathWithoutLocale === "/") {
      return "/";
    }

    return currentPathWithoutLocale.replace(/\/+$/, "");
  }, [currentPathWithoutLocale]);

  const topLevelPathSegment =
    normalizedPathWithoutLocale.split("/").filter(Boolean)[0] ?? "";
  const isUnknownTopLevelPath =
    normalizedPathWithoutLocale !== "/" &&
    !PUBLIC_TOP_LEVEL_PATH_SEGMENTS.has(topLevelPathSegment);

  /* ================================
     接头型号替代详情页判断

     说明：
     1. 这个页面已经去掉 Banner
     2. 页面一进入就是白底内容
     3. Header 不能再用透明状态
     4. 所以这个页面需要强制使用白底 Header
  ================================ */
const isFittingReplacementDetailPage =
  normalizedPathWithoutLocale.startsWith(
    "/resources/selection-support/fitting-replacement/q20/",
  );

  const navigationItems = useMemo(
    () => getVisibleNavigationItems(currentLocale),
    [currentLocale],
  ); // 根据当前语言获取可显示导航，并缓存结果

  const [isScrolled, setIsScrolled] = useState(false); // 控制 Top 栏是否进入滚动后的白底状态

  const [openPanel, setOpenPanel] = useState<OpenPanel>("none"); // 控制语言菜单 / 手机导航菜单哪个正在展开

  const [desktopMegaKey, setDesktopMegaKey] = useState<NavigationKey | null>(
    null,
  ); // 控制 PC 端当前打开哪个 mega / simple 下拉菜单

  const desktopClickOpenKeyRef = useRef<NavigationKey | null>(null); // 区分 hover 临时展开与 click 锁定展开

  const [activeMegaCategoryKey, setActiveMegaCategoryKey] = useState<
    string | null
  >(null); // 控制 PC 端 mega 下拉左侧当前鼠标选中的分类

  /* ================================
     手机端导航当前展开栏目
     说明：
     1. 用于实现手机端手风琴菜单
     2. 同一时间只允许展开一个栏目
     3. 点击产品中心时，其他栏目会自动收缩
  ================================ */
  const [openMobileSectionKey, setOpenMobileSectionKey] =
    useState<NavigationKey | null>(null);

  /* ================================
     PC 端搜索模式
     说明：
     1. 默认只显示一个搜索图标按钮，避免搜索框长期占用导航宽度
     2. 点击搜索图标后，中间导航区域切换成搜索输入框
     3. 点击搜索框以外区域、点击关闭按钮或按 ESC，会退出搜索模式
  ================================ */
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // 搜索模式表单区域，用于判断点击是否发生在搜索框内部
  const searchModeRef = useRef<HTMLFormElement | null>(null);

  // 搜索图标按钮，用于避免点击按钮时被判断成外部点击
  const searchTriggerRef = useRef<HTMLButtonElement | null>(null);

  // 搜索输入框，用于打开搜索模式后自动聚焦
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  // Header 元素，用于获取 Header 真实底边位置
  const headerRef = useRef<HTMLElement | null>(null);

  // Language 按钮区域，用于获取菜单水平中心位置
  const languageSwitcherRef = useRef<HTMLDivElement | null>(null);
  // 语言菜单延迟关闭计时器
  const languageCloseTimerRef =
    useRef<ReturnType<typeof setTimeout> | null>(null);

  // 判断语言菜单是否展开
  const isLanguageOpen = openPanel === "language";
    /* LANGUAGE_MENU_FIXED_POSITION_EFFECT
     让语言菜单始终贴合实际 Header 底边。
     不再依赖按钮高度或猜测固定像素。
  */
  useEffect(() => {
    let animationFrameId = 0;

    function updateLanguageMenuPosition() {
      const headerElement = headerRef.current;
      const languageElement = languageSwitcherRef.current;

      if (!headerElement || !languageElement) {
        return;
      }

      /*
       * site-header 外层高度可能小于实际白色导航栏高度。
       * 应读取 site-header-inner 的真实底边。
       */
      const headerInnerElement =
        headerElement.querySelector<HTMLElement>(".site-header-inner");

      const headerRect =
        (headerInnerElement ?? headerElement).getBoundingClientRect();
      const languageRect = languageElement.getBoundingClientRect();

      const headerBottom = Math.max(
        0,
        Math.ceil(headerRect.bottom),
      );

      const languageCenter = Math.round(
        languageRect.left + languageRect.width / 2,
      );

      headerElement.style.setProperty(
        "--language-menu-fixed-top",
        `${headerBottom}px`,
      );

      headerElement.style.setProperty(
        "--language-menu-fixed-left",
        `${languageCenter}px`,
      );
    }

    function scheduleLanguageMenuPositionUpdate() {
      window.cancelAnimationFrame(animationFrameId);

      animationFrameId = window.requestAnimationFrame(
        updateLanguageMenuPosition,
      );
    }

    scheduleLanguageMenuPositionUpdate();

    window.addEventListener(
      "resize",
      scheduleLanguageMenuPositionUpdate,
    );

    window.addEventListener(
      "scroll",
      scheduleLanguageMenuPositionUpdate,
      { passive: true },
    );

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(
            scheduleLanguageMenuPositionUpdate,
          )
        : null;

    if (headerRef.current) {
      resizeObserver?.observe(headerRef.current);
    }

    if (languageSwitcherRef.current) {
      resizeObserver?.observe(languageSwitcherRef.current);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);

      window.removeEventListener(
        "resize",
        scheduleLanguageMenuPositionUpdate,
      );

      window.removeEventListener(
        "scroll",
        scheduleLanguageMenuPositionUpdate,
      );

      resizeObserver?.disconnect();
    };
  }, [isLanguageOpen]);

  const isMobileMenuOpen = openPanel === "mobileNav"; // 判断手机端导航是否展开

    /* ================================
     Header 最终白底状态

     说明：
     1. 普通页面：滚动后才变白
     2. 接头替代详情页：页面一进入就白底
     3. 新闻详情页：页面一进入就白底
     4. 产品中心页：页面一进入就白底
     5. 下拉菜单 / 搜索展开时也保持白底
  ================================ */

  /* ================================
     新闻详情页判断

     说明：
     1. /resources/news 和 /resources/news/ 都是新闻首页
     2. /resources/news/[slug] 才是新闻详情页
     3. 多语言路径已经通过 stripLocalePrefixFromPath 去掉语言前缀
     4. 用 path segment 判断，避免新闻首页被误判
  ================================ */
  const newsPathSegments = normalizedPathWithoutLocale
    .split("/")
    .filter(Boolean);

  const isNewsArticlePage =
    newsPathSegments.length >= 3 &&
    newsPathSegments[0] === "resources" &&
    newsPathSegments[1] === "news" &&
    Boolean(newsPathSegments[2]);


  /* ================================
     技术文章详情页判断

     说明：
     1. /resources/technical-articles 是技术文章列表页
     2. /resources/technical-articles/[slug] 才是详情页
     3. 详情页没有顶部 Banner，需要直接使用白底 Header
     4. 多语言前缀已经通过 normalizedPathWithoutLocale 去除
  ================================ */
  const technicalArticlePathSegments =
    normalizedPathWithoutLocale
      .split("/")
      .filter(Boolean);

  const isTechnicalArticlePage =
    technicalArticlePathSegments.length >= 3 &&
    technicalArticlePathSegments[0] === "resources" &&
    technicalArticlePathSegments[1] === "technical-articles" &&
    Boolean(technicalArticlePathSegments[2]);

  // All video detail pages have a white background and need the color logo
  // from the first render. Listing and /page/N routes retain their hero header.
  const isVideoDetailPage =
    /^\/resources\/installation-guide\/[^/]+$/.test(normalizedPathWithoutLocale);

  const isFaqPage = normalizedPathWithoutLocale === "/resources/faq";

  /* ================================
     产品中心页面判断

     说明：
     1. 中文产品中心：/products
     2. 外语产品中心：/en/products、/es/products 等
     3. normalizedPathWithoutLocale 已经去掉语言前缀
     4. 产品中心没有 Banner，需要直接使用白底 Header + 彩色 Logo
  ================================ */
  const isProductCenterPage =
    normalizedPathWithoutLocale === "/products" ||
    normalizedPathWithoutLocale.startsWith("/products/");
  /* ================================
     隐私政策页面判断

     隐私政策页面没有深色 Banner，
     所以页面顶部需要直接使用白底 Header。
  ================================ */
  const isPrivacyPolicyPage =
    normalizedPathWithoutLocale === "/privacy-policy";

  const shouldUseSolidHeader =
    isScrolled ||
    isFittingReplacementDetailPage || isNewsArticlePage ||
    isTechnicalArticlePage || isProductCenterPage || isPrivacyPolicyPage || isVideoDetailPage || isFaqPage || isLocalizedApplicationDomainPage ||
    isUnknownTopLevelPath ||
    openPanel !== "none" ||
    Boolean(desktopMegaKey) ||
    isSearchOpen;

  const activeMegaItem = navigationItems.find(
    (item) =>
      item.key === desktopMegaKey &&
      item.dropdownType === "mega" &&
      item.megaDropdown,
  ); // 找到当前 PC 端正在展开的 Mega 菜单数据

  /* ================================
     当前 Mega 菜单分类与右侧卡片筛选
     说明：
     1. activeMegaCategories：当前下拉菜单左侧分类
     2. currentMegaCategoryKey：当前真正选中的分类 key
     3. activeMegaCategory：当前选中的分类对象
     4. activeMegaCards：右侧根据 categoryKey 筛选后的卡片
  ================================ */
  const activeMegaCategories =
    activeMegaItem?.megaDropdown?.categories
      .filter((category) => category.enabled)
      .sort((a, b) => a.order - b.order) ?? [];

  const currentMegaCategoryKey = activeMegaCategories.some(
    (category) => category.key === activeMegaCategoryKey,
  )
    ? activeMegaCategoryKey
    : activeMegaCategories[0]?.key ?? null;

  const activeMegaCategory =
    activeMegaCategories.find(
      (category) => category.key === currentMegaCategoryKey,
    ) ??
    activeMegaCategories[0] ??
    null;

  const hasCategoryBoundCards =
    activeMegaItem?.megaDropdown?.cards.some((card) =>
      Boolean(card.categoryKey),
    ) ?? false;

  const activeMegaCards =
    activeMegaItem?.megaDropdown?.cards
      .filter((card) => card.enabled)
      .filter((card) => {
        // 如果没有任何卡片配置 categoryKey，就兼容旧数据，全部显示
        if (!hasCategoryBoundCards) {
          return true;
        }

        // 如果配置了 categoryKey，就只显示当前左侧分类对应的卡片
        return card.categoryKey === currentMegaCategoryKey;
      })
      .sort((a, b) => a.order - b.order) ?? [];

  /**
   * 判断当前是不是 PC 鼠标设备
   *
   * 说明：
   * 1. PC 端才使用 hover 展开 mega 下拉
   * 2. 手机端 / 触摸设备不走这个逻辑，避免误触
   */
  function isPcHoverDevice() {
    if (typeof window === "undefined") {
      return false;
    }

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)")
      .matches;

    const isWideScreen = window.innerWidth > 1000;

    return canHover && isWideScreen;
  }

  /**
   * 判断某个导航是否为当前选中状态
   *
   * 说明：
   * 1. 所有页面都会先去掉语言前缀再比较
   * 2. /en/about/history 会识别为 /about/history
   * 3. About / Products / Applications 等栏目都能正常高亮
   */
  function isNavActive(item: NavigationItem) {
    // 资源中心是无 href 的父级；其任意子页面都应保持栏目高亮。
    if (item.key === "resources") {
      return (
        normalizedPathWithoutLocale === "/resources" ||
        normalizedPathWithoutLocale.startsWith("/resources/")
      );
    }

    if (!item.href) {
      return false;
    }

    const itemHref = getLocalizedHref(item.href, currentLocale);

    const itemPathWithoutLocale = stripLocalePrefixFromPath(itemHref);

    const normalizedItemPathWithoutLocale =
      itemPathWithoutLocale !== "/"
        ? itemPathWithoutLocale.replace(/\/+$/, "")
        : itemPathWithoutLocale;

    if (item.key === "home") {
      return normalizedPathWithoutLocale === "/";
    }

    // “应用领域”的默认入口是 IVD，但其余应用分类是同级页面。
    // 统一按 /applications 路由段判断，避免进入生命科学、实验室自动化等
    // 页面后顶部栏目失去选中状态。
    if (item.key === "applications") {
      return (
        normalizedPathWithoutLocale === "/applications" ||
        normalizedPathWithoutLocale.startsWith("/applications/")
      );
    }

    if (
      !normalizedItemPathWithoutLocale ||
      normalizedItemPathWithoutLocale === "/"
    ) {
      return false;
    }

    return (
      normalizedPathWithoutLocale === normalizedItemPathWithoutLocale ||
      normalizedPathWithoutLocale.startsWith(
        `${normalizedItemPathWithoutLocale}/`,
      )
    );
}

    useEffect(() => {
      if (desktopMegaKey === null) {
        desktopClickOpenKeyRef.current = null;
      }
    }, [desktopMegaKey]);

    /**
     * 页面滚动监听
     *
     * 作用：
     * 1. 普通页面顶部时 Top 栏透明
     * 2. 普通页面向下滚动后 Top 栏变白
     * 3. 详情页即使在顶部，也会通过 shouldUseSolidHeader 保持白底
     * 4. 给 html 添加 page-scrolled 类名
     */
    useEffect(() => {
      function handleScroll() {
        const scrollTop =
          window.scrollY ||
          window.pageYOffset ||
          document.documentElement.scrollTop ||
          document.body.scrollTop ||
          0;

        const nextScrolled = scrollTop > 1;

        setIsScrolled(nextScrolled);

        document.documentElement.classList.toggle("page-scrolled", nextScrolled);
      }

      handleScroll();

      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("touchmove", handleScroll, { passive: true });
      document.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("touchmove", handleScroll);
        document.removeEventListener("scroll", handleScroll);
        document.documentElement.classList.remove("page-scrolled");
      };
    }, []);

    /* ================================
       搜索模式关闭逻辑

       说明：
       1. 点击搜索框内部，不关闭搜索模式
       2. 点击搜索图标按钮，不关闭搜索模式
       3. 点击页面其他区域，关闭搜索模式
       4. 按 ESC，关闭搜索模式
    ================================ */
    useEffect(() => {
      if (!isSearchOpen) {
        return;
      }

      function handleDocumentMouseDown(event: globalThis.MouseEvent) {
        const target = event.target as Node | null;

        if (!target) {
          return;
        }
        const clickedInsideSearchMode =
          searchModeRef.current?.contains(target);

        const clickedSearchTrigger =
          searchTriggerRef.current?.contains(target);

        const clickedInsideSearchPanel =
          target instanceof Element &&
          Boolean(
            target.closest(
              '[data-global-search-panel="true"]',
            ),
          );

        if (
          clickedInsideSearchMode ||
          clickedSearchTrigger ||
          clickedInsideSearchPanel
        ) {
          return;
        }

        setIsSearchOpen(false);
      }

      function handleDocumentKeyDown(event: KeyboardEvent) {
        if (event.key === "Escape") {
          setIsSearchOpen(false);

          searchInputRef.current?.blur();
        }
      }

      document.addEventListener("mousedown", handleDocumentMouseDown);
      document.addEventListener("keydown", handleDocumentKeyDown);

      return () => {
        document.removeEventListener("mousedown", handleDocumentMouseDown);
        document.removeEventListener("keydown", handleDocumentKeyDown);
      };
    }, [isSearchOpen]);

    /**
     * PC 端鼠标进入导航项时执行
     */
    function handleDesktopNavMouseEnter(item: NavigationItem) {
      if (item.href) {
        router.prefetch(getLocalizedHref(item.href, currentLocale));
      }

      if (!isPcHoverDevice()) {
        return;
      }

      if (item.dropdownType === "mega" && item.megaDropdown) {
        /*
           Mega 大下拉：
           用于产品中心、关于我们等复杂下拉
        */
        const firstCategory = item.megaDropdown.categories
          .filter((category) => category.enabled)
          .sort((a, b) => a.order - b.order)[0];

        setDesktopMegaKey(item.key);
        setActiveMegaCategoryKey(firstCategory?.key ?? null);

        return;
      }

      if (item.dropdownType === "simple" && item.mobileChildren) {
        /*
           Simple 小下拉：
           用于资源中心、外语版 Contact & Partnership 等简单入口
        */
        setDesktopMegaKey(item.key);
        setActiveMegaCategoryKey(null);

        return;
      }

      /*
         没有下拉：
         中文版“联系我们”等普通导航
      */
      setDesktopMegaKey(null);
      setActiveMegaCategoryKey(null);
    }

    /**
     * 点击无链接的 PC 端父级导航时，只切换下拉菜单，不触发路由跳转。
     */
    function toggleDesktopParentMenu(item: NavigationItem) {
      setIsSearchOpen(false);
      setOpenPanel("none");
      setActiveMegaCategoryKey(null);

      // 鼠标进入按钮时 hover 已经会先展开；第一次点击应保持展开并锁定，
      // 第二次点击同一父级时才收起。键盘 Enter / Space 也走同一逻辑。
      if (desktopClickOpenKeyRef.current === item.key) {
        desktopClickOpenKeyRef.current = null;
        setDesktopMegaKey(null);
        return;
      }

      desktopClickOpenKeyRef.current = item.key;
      setDesktopMegaKey(item.key);
    }

    function handleDesktopParentMenuClick(
      event: MouseEvent<HTMLButtonElement>,
      item: NavigationItem,
    ) {
      event.preventDefault();
      event.stopPropagation();
      toggleDesktopParentMenu(item);
    }

    /**
     * 鼠标离开整个 Header 时执行
     */
    function handleHeaderMouseLeave() {
      if (!isPcHoverDevice()) {
        return;
      }

      setDesktopMegaKey(null);

      setActiveMegaCategoryKey(null);

      setOpenPanel("none");
    }

    /**
     * PC 端鼠标进入语言栏时展开
     */
    function handleLanguageMouseEnter() {
      if (!isPcHoverDevice()) {
        return;
      }

      /*
       * 鼠标重新进入语言区域时，
       * 取消此前尚未执行的延迟关闭。
       */
      if (languageCloseTimerRef.current !== null) {
        clearTimeout(languageCloseTimerRef.current);
        languageCloseTimerRef.current = null;
      }

      setIsSearchOpen(false);
      setDesktopMegaKey(null);
      setActiveMegaCategoryKey(null);
      setOpenPanel("language");
    }

    /**
     * PC 端鼠标离开语言栏时执行
     *
     * 延迟关闭可以避免鼠标经过按钮与下拉菜单之间时，
     * 菜单立刻消失。
     */
    function handleLanguageMouseLeave() {
      if (!isPcHoverDevice()) {
        return;
      }

      if (languageCloseTimerRef.current !== null) {
        clearTimeout(languageCloseTimerRef.current);
      }

      languageCloseTimerRef.current = setTimeout(() => {
        /*
         * 只在当前仍是语言菜单时关闭。
         * 避免计时器误关掉随后打开的其他面板。
         */
        setOpenPanel((currentPanel) =>
          currentPanel === "language" ? "none" : currentPanel,
        );

        languageCloseTimerRef.current = null;
      }, 240);
    }

    /**
     * 点击语言按钮时执行
     */
    function handleLanguageButtonClick(event: MouseEvent<HTMLButtonElement>) {
      event.preventDefault();

      if (languageCloseTimerRef.current !== null) {
        clearTimeout(languageCloseTimerRef.current);
        languageCloseTimerRef.current = null;
      }

      setIsSearchOpen(false);

      setDesktopMegaKey(null);

      setActiveMegaCategoryKey(null);

      setOpenPanel((currentPanel) =>
        currentPanel === "language" ? "none" : "language",
      );
    }

    /**
     * 点击手机端三横菜单按钮时执行
     */
    function handleMobileMenuClick(event: MouseEvent<HTMLButtonElement>) {
      event.preventDefault();

      setIsSearchOpen(false);

      setOpenPanel((currentPanel) =>
        currentPanel === "mobileNav" ? "none" : "mobileNav",
      );
    }

    /**
     * 点击手机端菜单中的全站搜索入口
     *
     * 说明：
     * 1. 复用 PC 端的搜索状态和同一份全站索引
     * 2. 先关闭手机导航，避免菜单遮挡搜索结果层
     * 3. 搜索结果层会在手机端显示自己的输入框
     */
    function handleMobileSearchButtonClick(
      event: MouseEvent<HTMLButtonElement>,
    ) {
      event.preventDefault();

      preloadGlobalSearchResources(searchIndexLocale);

      setOpenPanel("none");
      setOpenMobileSectionKey(null);
      setDesktopMegaKey(null);
      setActiveMegaCategoryKey(null);
      setIsSearchOpen(true);
    }

    /**
     * 关闭所有顶部展开内容
     */
    function closeAllPanels() {
      setOpenPanel("none");

      setDesktopMegaKey(null);

      setActiveMegaCategoryKey(null);

      setIsSearchOpen(false);

      // 关闭手机端已展开的折叠菜单
      setOpenMobileSectionKey(null);
    }

    /**
     * 点击 PC 端搜索图标按钮时执行
     *
     * 说明：
     * 1. 打开搜索模式时，关闭 Mega Menu 和语言菜单
     * 2. 再次点击搜索图标，可以退出搜索模式
     * 3. 打开后自动聚焦输入框
     */
    function handleSearchButtonClick(event: MouseEvent<HTMLButtonElement>) {
      event.preventDefault();

      event.stopPropagation();

      if (window.matchMedia("(max-width: 1000px)").matches) {
        handleMobileSearchButtonClick(event);
        return;
      }

      setDesktopMegaKey(null);

      setActiveMegaCategoryKey(null);

      setOpenPanel("none");

      setIsSearchOpen((currentValue) => {
        const nextValue = !currentValue;

        if (nextValue) {
          window.setTimeout(() => {
            searchInputRef.current?.focus();
          }, 80);
        } else {
          searchInputRef.current?.blur();
        }

        return nextValue;
      });
    }

    /**
     * 点击语言选项时执行
     *
     * 说明：
     * 1. 写入 localStorage，方便前端组件读取语言偏好
     * 2. 写入 Cookie，方便 proxy.ts / 服务端读取语言偏好
     * 3. 根据当前路径切换语言前缀
     * 4. 不再使用 ?lang=en 这种方式
     * 5. 当前页面路径会尽量保留，例如：
     *    /resources/datasheets → /en/resources/datasheets
     *    /en/resources/datasheets → /fr/resources/datasheets
     *    /fr/resources/datasheets → /resources/datasheets
     */
    function handleLanguageItemClick(
      event: MouseEvent<HTMLAnchorElement>,
      localeCode: LocaleCode | DraftLocale,
    ) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      if (localeCode !== menuLocale) {
        trackLanguageChange({
          fromLocale: menuLocale,
          toLocale: localeCode,
          sourceSection: "site_header",
        });
      }

      const nextUrl = getLanguageHref(window.location.pathname, localeCode, getLocationSuffix(), fittingPathPattern);
      closeAllPanels();
      if (isDraftLocale(localeCode)) {
        window.location.assign(nextUrl);
        return;
      }

      // 保存语言偏好到浏览器本地
      localStorage.setItem(LOCALE_COOKIE_NAME, localeCode);
      localStorage.setItem("NEXT_LOCALE", localeCode);
      localStorage.setItem("lang", localeCode);

      // 保存语言偏好到 Cookie
      // 说明：这里必须和 proxy.ts 里面读取的 Cookie 名称保持一致
      // eslint-disable-next-line react-hooks/immutability -- 语言切换必须在跳转前写入 Cookie
      document.cookie = `${LOCALE_COOKIE_NAME}=${localeCode}; path=/; max-age=31536000; SameSite=Lax`;

      // eslint-disable-next-line react-hooks/immutability -- 兼容 Next.js 常见语言 Cookie 名称
      document.cookie = `NEXT_LOCALE=${localeCode}; path=/; max-age=31536000; SameSite=Lax`;

      // eslint-disable-next-line react-hooks/immutability -- 兼容旧页面可能读取的 lang Cookie
      document.cookie = `lang=${localeCode}; path=/; max-age=31536000; SameSite=Lax`;

      // 同步修改 html lang，避免部分浏览器辅助能力读取旧语言
      document.documentElement.setAttribute("lang", localeCode);

      // 使用 assign 跳转，让浏览器真正进入新语言路径
      window.location.assign(nextUrl);
    }

    return (
      <header
        lang={localizedHeaderLang}
        ref={headerRef}
        className={`site-header ${headerLocaleClass} ${shouldUseSolidHeader ? "site-header-scrolled" : ""
          } ${isFittingReplacementDetailPage || isNewsArticlePage || isProductCenterPage || isLocalizedApplicationDomainPage
            ? "site-header-solid-page"
            : ""
          } ${openPanel !== "none" || desktopMegaKey ? "header-panel-open" : ""
          } ${isLanguageOpen ? "language-panel-open" : ""} ${isMobileMenuOpen ? "mobile-nav-open" : ""
          } ${isSearchOpen ? "site-header-search-open" : ""}`}
        onMouseLeave={isSearchOpen ? undefined : handleHeaderMouseLeave}
      >
        <SiteAnnouncementBar locale={currentLocale} />

        {/* Top 栏内部容器 */}
        <div className="site-header-inner">
          {/* Logo 区域 */}
          <Link
            className="site-logo"
            href={isHindiPage ? getHindiDraftLink(getLocaleHomePath(currentLocale)).href : isItalianPage ? getItalianDraftLink(getLocaleHomePath(currentLocale)).href : getDraftHrefForEnglish(getLocaleHomePath(currentLocale), draftLocale)}
            aria-label={headerText.logoAriaLabel}
            onClick={closeAllPanels}
          >
            {/* 白色 Logo：透明 Top 栏状态下显示 */}
            <img
              className="site-logo-white"
              src="/images/logo/foreach-logo-color.svg"
              alt="Foreach Technology"
              aria-hidden="true"
            />

            {/* 彩色 Logo：滚动后、hover 后、菜单展开后显示 */}
            <img
              className="site-logo-color"
              src="/images/logo/foreach-logo-color.svg"
              alt="Foreach Technology"
            />
          </Link>

          {/* PC 端中间区域：默认显示导航，搜索模式下切换为搜索框 */}
          <div className="site-header-center">
            {/* PC 端主导航 */}
            <nav className="site-nav" aria-label={headerText.navAriaLabel}>
              {navigationItems.map((item) => {
                const navLabel = getNavigationText(item.label, currentLocale);

                const navHref = item.href
                  ? getPreviewAwareHref(item.href)
                  : null;

                // 判断是否是产品中心 / 关于我们这种复杂 Mega 下拉
                const hasMegaDropdown =
                  item.dropdownType === "mega" && Boolean(item.megaDropdown);

                // 判断是否是资源中心 / 联系与合作这种简单下拉
                const hasSimpleDropdown =
                  item.dropdownType === "simple" &&
                  Boolean(item.mobileChildren?.length);

                // simple 下拉栏的数据
                const simpleChildren =
                  item.mobileChildren
                    ?.filter((child) => child.enabled)
                    .sort((a, b) => a.order - b.order) ?? [];

                // 当前 simple 下拉是否打开
                const isSimpleDropdownOpen =
                  desktopMegaKey === item.key && hasSimpleDropdown;

                return (
                  <div
                    key={item.key}
                    className={`site-nav-item ${hasMegaDropdown || hasSimpleDropdown
                      ? "site-nav-item-has-dropdown"
                      : ""
                      } ${hasSimpleDropdown
                        ? "site-nav-item-has-simple-dropdown"
                        : ""
                      } ${isSimpleDropdownOpen ? "site-nav-item-simple-open" : ""
                      }`}
                    onMouseEnter={() => {
                      handleDesktopNavMouseEnter(item);
                    }}
                    onMouseLeave={() => {
                      /*
                         重点：
                         1. 只要鼠标离开当前 simple 菜单区域，就关闭 simple 下拉栏
                         2. 这样 Resources 和 Contact & Partnership 不会同时保持打开
                         3. 产品中心 / 关于我们 Mega Menu 不在这里处理
                      */
                      if (hasSimpleDropdown) {
                        setDesktopMegaKey(null);
                        setActiveMegaCategoryKey(null);
                      }
                    }}
                    onBlur={(event) => {
                      if (
                        hasSimpleDropdown &&
                        !event.currentTarget.contains(event.relatedTarget)
                      ) {
                        setDesktopMegaKey(null);
                        setActiveMegaCategoryKey(null);
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape" && hasSimpleDropdown) {
                        setDesktopMegaKey(null);
                        setActiveMegaCategoryKey(null);
                        return;
                      }

                      if (
                        !navHref &&
                        (event.key === "Enter" || event.key === " ")
                      ) {
                        event.preventDefault();
                        event.stopPropagation();
                        toggleDesktopParentMenu(item);
                      }
                    }}
                  >
                    {navHref ? (
                      <Link
                        href={navHref}
                        prefetch={false}
                        className={`site-nav-link ${isNavActive(item) ? "site-nav-link-active" : ""
                          }`}
                        onFocus={() => {
                          router.prefetch(navHref);
                        }}
                        onTouchStart={() => {
                          router.prefetch(navHref);
                        }}
                        onClick={closeAllPanels}
                      >
                        {navLabel}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className={`site-nav-link ${isNavActive(item) ? "site-nav-link-active" : ""
                          }`}
                        aria-haspopup="true"
                        aria-expanded={isSimpleDropdownOpen}
                        aria-controls={`site-nav-simple-${item.key}`}
                        onClick={(event) => {
                          handleDesktopParentMenuClick(event, item);
                        }}
                      >
                        {navLabel}
                      </button>
                    )}

                    {/* ================================
                      PC 端 simple 简单下拉栏

                      说明：
                      1. 只在当前 simple 菜单打开时渲染
                      2. 不打开时页面里没有这个下拉 DOM
                      3. 这样可以彻底避免两个下拉栏同时显示
                  ================================ */}
                    {isSimpleDropdownOpen ? (
                      <div
                        id={`site-nav-simple-${item.key}`}
                        className="site-nav-simple-dropdown site-nav-simple-dropdown-open"
                        onMouseEnter={() => {
                          setDesktopMegaKey(item.key);
                          setActiveMegaCategoryKey(null);
                        }}
                      >
                        {simpleChildren.map((child) => {
                          const isCompactRussianResourceLabel =
                            currentLocale === "ru" &&
                            child.key ===
                              "mobile-resource-fluid-resistance-calculator";

                          return (
                            <Link
                              key={child.key}
                              {...(hasLocalizedPreviewLinks ? getLocalizedPreviewLink(child.href) : { href: getPreviewAwareHref(child.href) })}
                              className="site-nav-simple-dropdown-link"
                              onClick={closeAllPanels}
                            >
                              <span
                                style={
                                  isCompactRussianResourceLabel
                                    ? {
                                        display: "block",
                                        width: "100%",
                                        whiteSpace: "normal",
                                        lineHeight: 1.12,
                                      }
                                    : undefined
                                }
                              >
                                {getNavigationText(child.label, currentLocale)}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </nav>

            {/* PC 端搜索模式：点击右侧搜索图标后显示 */}
            <form
              ref={searchModeRef}
              className="site-search-mode-form"
              onSubmit={(event) => {
                event.preventDefault();
              }}
            >
              <label className="site-search-mode-box">
                <span className="site-search-icon" aria-hidden="true" />

                <input
                  ref={searchInputRef}
                  className="site-search-mode-input"
                  type="search"
                  name="q"
                  placeholder={headerText.searchPlaceholder}
                  aria-label={headerText.searchAriaLabel}
                  value={searchQuery}
                  onChange={(event) => {
                    setSearchQuery(event.target.value);
                  }}
                />
              </label>
            </form>
          </div>

          {/* 右侧工具区：搜索栏、语言栏、手机菜单按钮 */}
          <div className="site-header-actions">
            {/* PC 端搜索按钮：点击后中间导航区域切换为搜索模式 */}
            <button
              ref={searchTriggerRef}
              className={`site-search-trigger ${headerToolStyles.control}`}
              type="button"
              aria-label={headerText.searchButtonAriaLabel}
              aria-expanded={isSearchOpen}
              onMouseEnter={() => {
                preloadGlobalSearchResources(searchIndexLocale);
              }}
              onFocus={() => {
                preloadGlobalSearchResources(searchIndexLocale);
              }}
              onTouchStart={() => {
                preloadGlobalSearchResources(searchIndexLocale);
              }}
              onClick={handleSearchButtonClick}
            >
              <span className="site-search-icon" aria-hidden="true" />
            </button>

            {/* 语言栏 */}
            <div
              ref={languageSwitcherRef}
              className={`language-switcher ${headerToolStyles.languageSwitcher} ${isLanguageOpen ? "language-switcher-open" : ""
                }`}
              onMouseEnter={handleLanguageMouseEnter}
              onMouseLeave={handleLanguageMouseLeave}
            >
              <button
                className={`language-summary ${headerToolStyles.control}`}
                type="button"
                aria-label={headerText.languageAriaLabel}
                aria-expanded={isLanguageOpen}
                onClick={handleLanguageButtonClick}
                title={headerText.languageSwitchTitle}
              >
                <svg
                  className="language-summary-icon"
                  viewBox="0 0 1024 1024"
                  width={22}
                  height={22}
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M631.872 905.6c-11.328-21.568-23.424-52.928-16.768-71.68a49.024 49.024 0 0 1 19.392-26.88c12.224-9.984 28.992-23.616 42.304-58.176 5.12-13.376 8.512-26.816 11.712-39.744 11.776-47.04 16-54.272 50.112-50.368 25.6 3.072 41.472 15.36 59.84 29.632 18.048 14.016 38.592 28.864 66.816 33.728a412.16 412.16 0 0 1-233.408 183.424m-472.768-182.72c29.76-3.584 62.272-13.952 85.504-39.296 25.664-28.032 25.856-64.64 25.984-93.952 0.192-40 2.432-51.008 22.656-58.56 27.648-10.24 40.192-0.448 66.176 22.592 15.232 13.568 32.512 28.928 55.488 35.968 27.072 8.32 59.52 4.48 86.656-10.432 27.072-14.72 47.168-39.744 55.68-69.44h0.192l0.256-0.96 0.256-0.768c0.32-1.024 0.32-1.92 0.64-2.944 1.984-6.976 3.392-14.016 4.288-20.992 0.448-3.136 0.64-5.952 0.832-8.96 0.192-2.432 0.512-4.864 0.64-7.232a333.696 333.696 0 0 0-0.896-47.36 361.728 361.728 0 0 1-1.152-20.928 35.328 35.328 0 0 1 4.672-18.432c5.632-2.688 20.608-5.376 30.912-7.168 28.608-5.056 63.616-11.456 84.736-36.288l0.32-0.192h-0.064c1.28-1.536 2.624-2.816 3.776-4.48 35.712-50.304 33.536-102.336-5.632-135.744a129.408 129.408 0 0 0-9.664-7.168c-23.04-16-32.896-27.328-26.176-48.128 1.984-6.272 4.16-11.712 6.272-16.64A411.264 411.264 0 0 1 923.456 512c0 49.536-9.28 96.832-25.28 140.8a76.544 76.544 0 0 1-15.168 2.944c-14.08 0-24.32-7.36-42.496-21.568-22.016-17.088-49.408-38.272-93.888-43.52-95.872-11.392-113.984 59.52-124.608 101.76-2.688 10.816-5.312 21.76-9.28 31.872-6.72 17.536-12.288 22.08-21.568 29.632-12.032 9.856-28.544 23.296-40.576 56.96-13.44 37.312-1.216 79.104 12.16 109.056-16.64 2.112-33.536 3.52-50.752 3.52a410.88 410.88 0 0 1-352.832-200.64m352.768-622.272c24.96 0 49.216 2.56 72.896 6.848a209.6 209.6 0 0 0-4.928 13.504c-23.488 72.768 33.6 112.448 52.288 125.44l4.288 3.008c4.16 3.584 14.784 13.12-3.84 41.088-6.656 5.696-13.44 6.72-30.08 7.488-22.272 1.088-55.872 2.688-85.696 35.84l-0.128 0.192-0.064 0.064-0.384 0.32c-0.64 0.704-1.024 1.472-1.6 2.176-15.808 18.56-20.288 38.848-20.8 58.752a334.08 334.08 0 0 0 0.896 39.04c0.832 13.76 1.6 26.944 0.448 38.656a125.44 125.44 0 0 1-3.328 16.832 46.976 46.976 0 0 1-23.36 29.184c-10.88 6.016-24.128 8-33.408 5.12-8.768-2.752-19.2-11.968-30.272-21.76-27.136-24.128-68.224-60.608-135.552-35.584-66.816 24.96-67.072 83.584-67.264 122.432-0.128 20.352-0.256 39.552-8 48-14.336 15.68-43.712 19.008-67.2 18.432A409.088 409.088 0 0 1 100.608 512 411.456 411.456 0 0 1 512 100.544M512 32C247.296 32 32 247.296 32 512s215.296 480 480 480 480-215.296 480-480S776.704 32 512 32" />
                </svg>
              </button>

              <div className="language-details-menu site-nav-simple-dropdown">
                {languageItems.map((language) => (
                  <a
                    key={language.code}
                    href={getLanguageHref(pathname || "/", language.code, locationSuffix, fittingPathPattern)}
                    lang={language.code}
                    aria-current={language.code === menuLocale ? "true" : undefined}
                    className={`site-nav-simple-dropdown-link language-details-item ${language.code === menuLocale
                      ? "language-details-item-active"
                      : ""
                      }`}
                    onClick={(event) =>
                      handleLanguageItemClick(event, language.code)
                    }
                  >
                    <span className={headerToolStyles.languageOptionContent}>
                      <Image
                        className="language-option-flag"
                        src={`/images/flags/${language.flag}.png`}
                        width={22}
                        height={16}
                        alt=""
                        unoptimized
                      />
                      <span>{language.label}</span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* 手机端导航栏：按钮 + 下拉菜单 */}
            <div
              className={`mobile-nav-switcher ${isMobileMenuOpen ? "mobile-nav-switcher-open" : ""
                }`}
            >
              <button
                className="mobile-menu-btn"
                type="button"
                aria-label={isMobileMenuOpen && headerText.mobileMenuCloseAriaLabel ? headerText.mobileMenuCloseAriaLabel : headerText.mobileMenuAriaLabel}
                aria-expanded={isMobileMenuOpen}
                onClick={handleMobileMenuClick}
              >
                <svg
                  className="mobile-menu-icon"
                  viewBox="0 0 1024 1024"
                  aria-hidden="true"
                >
                  <rect
                    className="mobile-menu-line mobile-menu-line-top"
                    x="180"
                    y="255"
                    width="664"
                    height="72"
                    rx="36"
                    fill="currentColor"
                  />

                  <rect
                    className="mobile-menu-line mobile-menu-line-middle"
                    x="180"
                    y="476"
                    width="664"
                    height="72"
                    rx="36"
                    fill="currentColor"
                  />

                  <rect
                    className="mobile-menu-line mobile-menu-line-bottom"
                    x="180"
                    y="697"
                    width="664"
                    height="72"
                    rx="36"
                    fill="currentColor"
                  />
                </svg>
              </button>

              <nav
                className="mobile-nav"
                aria-label={headerText.mobileNavAriaLabel}
              >
                {navigationItems.map((item) => {
                  const navLabel = getNavigationText(item.label, currentLocale);

                  const navHref = item.href
                    ? getPreviewAwareHref(item.href)
                    : null;

                  const mobileChildren = (item.mobileChildren || [])
                    .filter((child) => child.enabled)
                    .sort((a, b) => a.order - b.order);

                  const hasMobileChildren = mobileChildren.length > 0;

                  if (hasMobileChildren) {
                    return (
                      <details
                        className="mobile-nav-section"
                        key={item.key}
                        open={openMobileSectionKey === item.key}
                      >
                        <summary
                          className="mobile-nav-summary"
                          aria-expanded={openMobileSectionKey === item.key}
                          aria-controls={`mobile-nav-submenu-${item.key}`}
                          onClick={(event) => {
                            event.preventDefault();

                            setOpenMobileSectionKey((currentKey) =>
                              currentKey === item.key ? null : item.key,
                            );
                          }}
                        >
                          {navHref ? (
                            <Link
                              href={navHref}
                              className="mobile-nav-summary-text"
                              onClick={(event) => {
                                // 阻止点击栏目标题时触发 summary 展开逻辑
                                event.stopPropagation();
                                closeAllPanels();
                              }}
                            >
                              {navLabel}
                            </Link>
                          ) : (
                            <span className="mobile-nav-summary-text">
                              {navLabel}
                            </span>
                          )}
                        </summary>

                        <div
                          id={`mobile-nav-submenu-${item.key}`}
                          className="mobile-nav-submenu"
                        >
                          {mobileChildren.map((child) => {
                            const isCompactRussianResourceLabel =
                              currentLocale === "ru" &&
                              child.key ===
                                "mobile-resource-fluid-resistance-calculator";
                            const childLink = hasLocalizedPreviewLinks || (isGermanPage && (item.key === "applications" || item.key === "about"))
                              ? getLocalizedPreviewLink(child.href)
                              : { href: getPreviewAwareHref(child.href) };

                            return (
                              <Link
                                key={child.key}
                                {...childLink}
                                className="mobile-nav-submenu-link"
                                onClick={closeAllPanels}
                              >
                                <span
                                  style={
                                    isCompactRussianResourceLabel
                                      ? {
                                          display: "block",
                                          width: "100%",
                                          whiteSpace: "normal",
                                          lineHeight: 1.12,
                                        }
                                      : undefined
                                  }
                                >
                                  {getNavigationText(child.label, currentLocale)}
                                  {childLink.hrefLang === "en" && (hasLocalizedPreviewLinks || item.key === "about") ? englishFallbackSuffix : null}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </details>
                    );
                  }

                  if (!navHref) {
                    return null;
                  }

                  return (
                    <Link
                      key={item.key}
                      href={navHref}
                      className={`mobile-nav-link ${isNavActive(item) ? "mobile-nav-link-active" : ""
                        }`}
                      onClick={closeAllPanels}
                    >
                      {navLabel}
                    </Link>
                  );
                })}

                <button
                  className="mobile-nav-search-button"
                  type="button"
                  aria-label={headerText.searchAriaLabel}
                  aria-expanded={isSearchOpen}
                  onMouseEnter={() => {
                    preloadGlobalSearchResources(searchIndexLocale);
                  }}
                  onFocus={() => {
                    preloadGlobalSearchResources(searchIndexLocale);
                  }}
                  onTouchStart={() => {
                    preloadGlobalSearchResources(searchIndexLocale);
                  }}
                  onClick={handleMobileSearchButtonClick}
                >
                  <span>{mobileSiteSearchLabel}</span>
                </button>
              </nav>
            </div>
          </div>
        </div>

        {/* PC 端 Mega 下拉面板 */}
        {activeMegaItem?.megaDropdown && (
          <div
            className={`site-nav-mega site-nav-mega-open site-nav-mega-${activeMegaItem.key}`}
            onMouseEnter={() => {
              if (activeMegaItem) {
                setDesktopMegaKey(activeMegaItem.key);
              }
            }}
          >
            <div className="site-nav-mega-inner">
              {/* 左侧分类区 */}
              <div className="site-nav-mega-sidebar">
                {activeMegaCategories.map((category) => {
                  /**
                   * 查找当前左侧栏目对应的右侧 card
                   *
                   * 说明：
                   * 1. 左侧栏目本身 categories 没有 href
                   * 2. 真正的跳转链接在 cards 里面
                   * 3. 所以这里通过 category.key 找到对应 card.categoryKey
                   */
                  const categoryPrimaryCard = activeMegaItem.megaDropdown?.cards
                    .filter((card) => card.enabled)
                    .sort((a, b) => a.order - b.order)
                    .find((card) => card.categoryKey === category.key);

                  /*
                    MEGA_CATEGORY_CLICK_FIX_20260708

                    说明：
                    1. 左侧分类 categories 本身没有 href；
                    2. 原逻辑只从右侧 card 里找 categoryPrimaryCard?.href；
                    3. 如果某个分类暂时没有匹配到右侧 card，左侧分类会被渲染成 div；
                    4. div 只能 hover 切换，点击不会跳转，所以“智控系列”点击没有反应；
                    5. 这里增加兜底跳转：
                       - 优先跳转当前分类对应的产品卡片链接；
                       - 如果没有匹配卡片，就跳转 Mega 菜单底部入口；
                       - 如果底部入口也没有，就回到 /products；
                    6. 后续如果要做到“智控系列”点击后自动筛选到智控产品，
                       应该继续在 data/navigation 里补齐对应 card.categoryKey 和 href。
                  */
                  /*
                    MEGA_CATEGORY_LINK_RESTORE_20260708

                    说明：
                    1. 左侧分类点击应跳转到当前分类对应的真实产品入口；
                    2. 不再兜底跳转 /products，因为当前页面本来就是 /products，会看起来没反应；
                    3. 分类链接只从对应 card.categoryKey 的第一张卡片里读取；
                    4. 如果某个分类没有对应 card，则只保留 hover 切换，不强行跳转。
                  */
                  const categoryHref = categoryPrimaryCard?.href;
                  const categoryLink = categoryHref
                    ? hasLocalizedPreviewLinks || (isGermanPage && (activeMegaItem.key === "applications" || activeMegaItem.key === "about"))
                      ? getLocalizedPreviewLink(categoryHref)
                      : { href: getPreviewAwareHref(categoryHref) }
                    : undefined;

                  const categoryContent = (
                    <>
                      <strong>
                        {getNavigationText(category.title, currentLocale)}
                        {categoryLink?.hrefLang === "en" && (hasLocalizedPreviewLinks || activeMegaItem.key === "about") ? englishFallbackSuffix : null}
                      </strong>

                      <span
                        className="site-nav-mega-category-arrow"
                        aria-hidden="true"
                      />
                    </>
                  );

                  /**
                   * 有 href 的栏目渲染成 Link
                   * 例如：恒永达文化 → /about/culture
                   */
                  if (categoryLink) {
                    return (
                      <Link
                        key={category.key}
                        {...categoryLink}
                        className={`site-nav-mega-category ${currentMegaCategoryKey === category.key
                          ? "site-nav-mega-category-active"
                          : ""
                          }`}
                        onMouseEnter={() =>
                          setActiveMegaCategoryKey(category.key)
                        }
                        onFocus={() => setActiveMegaCategoryKey(category.key)}
                        onClick={closeAllPanels}
                      >
                        {categoryContent}
                      </Link>
                    );
                  }

                  /**
                   * 没有 href 的栏目只做 hover 切换
                   */
                  return (
                    <div
                      key={category.key}
                      className={`site-nav-mega-category ${currentMegaCategoryKey === category.key
                        ? "site-nav-mega-category-active"
                        : ""
                        }`}
                      onMouseEnter={() => setActiveMegaCategoryKey(category.key)}
                    >
                      {categoryContent}
                    </div>
                  );
                })}
              </div>

              {/* 右侧内容区 */}
              <div className="site-nav-mega-main" style={{ gridTemplateRows: "1fr", gap: 0, alignContent: "start" }}>
                {/* 右侧顶部说明区 */}
                <div className="site-nav-mega-heading" style={{ display: "none" }}>
                  <p>
                    {getNavigationText(
                      activeMegaItem.key === "about" &&
                        activeMegaCards[0]?.description
                        ? activeMegaCards[0].description
                        : activeMegaCategory?.description ??
                        activeMegaItem.megaDropdown.description,
                      currentLocale,
                    )}
                  </p>
                </div>

                {/* 产品 / 图片入口区域 */}
                <div className="site-nav-mega-product-area">
                  {activeMegaCards.map((card) => {
                    const cardImages = card.images || []; // 读取当前分类下的产品图片列表

                    const mainImage = card.image; // 读取单张主图，兼容旧数据结构

                    const displayProductImages = cardImages;

                    return (
                      <div key={card.key} className={`site-nav-mega-product-group ${card.categoryKey === "tubing-assemblies" ? tubingMenuStyles.group : ""}`} data-category={card.categoryKey}>
                        {displayProductImages.length > 0 ? (
                          <div className="site-nav-mega-product-grid">
                            {displayProductImages.map((cardImage, cardImageIndex) => {
                              const fallbackProductMeta =
                                getProductImageDisplayMeta(
                                  cardImage.src,
                                  currentLocale,
                                );

                              const productMeta = {
                                title: cardImage.title
                                  ? getNavigationText(
                                    cardImage.title,
                                    currentLocale,
                                  )
                                  : fallbackProductMeta.title,

                                description: cardImage.description
                                  ? getNavigationText(
                                    cardImage.description,
                                    currentLocale,
                                  )
                                  : fallbackProductMeta.description,
                              };

                                                            /* FITTING_MEGA_IMAGE_LINK_START */

                              const imageHref = cardImage.href ?? card.href;
                              const imageLink = hasLocalizedPreviewLinks || (isGermanPage && (
                                activeMegaItem.key === "products" || activeMegaItem.key === "applications"
                              ))
                                ? getLocalizedPreviewLink(imageHref)
                                : { href: getLocalizedHref(imageHref, currentLocale) };
                              const cardImageContent = (
                                <Link
                                  key={cardImage.src}
                                  {...imageLink}
                                  onClick={closeAllPanels}
                                  className="site-nav-product-clean-link"
                                >
                                  <div className="site-nav-product-image-box">
                                    <Image
                                      className="site-nav-product-image"
                                      src={cardImage.src}
                                      alt={getNavigationText(
                                        cardImage.alt,
                                        currentLocale,
                                      )}
                                      width={cardImage.width ?? 600}
                                      height={cardImage.height ?? 380}
                                      loading={cardImageIndex === 0 ? "eager" : "lazy"}
                                    />
                                  </div>

                                  <strong className="site-nav-product-title">
                                    {productMeta.title}
                                  </strong>

                                  {activeMegaItem.key !== "applications" && productMeta.description ? (
                                    <span className="site-nav-product-desc">{productMeta.description}</span>
                                  ) : null}
                                </Link>
                              );

                              return cardImageContent;

                              /* FITTING_MEGA_IMAGE_LINK_END */
                            })}
                          </div>
                        ) : mainImage ? (
                          <div className="site-nav-mega-single-image-box">
                            <Image
                              className="site-nav-mega-single-image"
                              src={mainImage.src}
                              alt={getNavigationText(
                                mainImage.alt,
                                currentLocale,
                              )}
                              width={mainImage.width ?? 600}
                              height={mainImage.height ?? 380}
                            />
                          </div>
                        ) : (
                          <Link
                            href={getPreviewAwareHref(card.href)}                        onClick={closeAllPanels}
                            className="site-nav-mega-icon-link"
                          >
                            <span
                              className="site-nav-mega-card-icon"
                              aria-hidden="true"
                            />
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 手机端遮罩 */}
        {openPanel !== "none" && (
          <button
            className="mobile-nav-backdrop"
            type="button"
            aria-label={headerText.mobileMenuCloseAriaLabel ?? "关闭顶部展开菜单"}
            onClick={closeAllPanels}
          />
        )}
      
        {isSearchOpen ? (
          <GlobalSearchPanel
                isOpen={isSearchOpen}
                query={searchQuery}
                locale={currentLocale}
                draftLocale={draftLocale}
                germanUi={isGermanPage}
                italianUi={isItalianPage}
                hindiUi={isHindiPage}
                fittingPathPattern={fittingPathPattern}
                onQueryChange={setSearchQuery}
                onClose={() => {
                  setIsSearchOpen(false);
                  searchInputRef.current?.blur();
                }}
              />
        ) : null}</header>
    );
  }


