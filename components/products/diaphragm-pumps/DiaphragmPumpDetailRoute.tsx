import { notFound } from "next/navigation";
import type { ComponentType, ReactNode } from "react";
import RelatedResources from "@/components/common/related-resources/RelatedResources";
import DiaphragmPumpSeriesOptions from "@/components/products/diaphragm-pumps/DiaphragmPumpSeriesOptions";
import ProductDetailClient from "@/components/products/detail/ProductDetailClient";
import { DiaphragmPumpSelectionContent, DiaphragmPumpDeliveryContent } from "./DiaphragmPumpDetailContent";
import { DPGL800_BS_HEADINGS, DPGL800_BS_INTRODUCTIONS } from "@/data/products/detail/dpgl800-bs-introductions";
import { getDiaphragmPumpGuide } from "@/data/products/detail/diaphragm-pump-guide";
import { diaphragmText } from "@/data/products/detail/diaphragm-pump-ui.intl";
import { PRODUCT_CENTER_BREADCRUMB_LABELS } from "@/lib/seo/product-breadcrumb-label";
import {
  applyDiaphragmPumpDetailCopy,
  getDiaphragmPumpCopy,
  getDiaphragmPumpGallery,
  getDiaphragmPumpSeriesSeoDescription,
} from "@/data/products/detail/diaphragm-pump-copy";
import { getDiaphragmPumpApplicationDetails } from "@/data/products/detail/applications/diaphragm-pump-applications";
import { getDiaphragmPumpProductPhotos } from "@/data/products/detail/diaphragm-pump-product-photos";
import {
  diaphragmPumpReferenceModels,
  getDiaphragmPumpReferenceModel,
  isLegacyDiaphragmPumpSlug,
  type DiaphragmPumpReferenceModel,
} from "@/data/products/detail/diaphragm-pump-reference-models";
import {
  getDiaphragmPumpLanguageAlternates,
  getDiaphragmPumpLocalePrefix,
  getDiaphragmPumpPath,
  normalizeDiaphragmPumpLocale,
} from "@/data/products/detail/diaphragm-pump-routes";
import { getCanonicalUrl } from "@/lib/seo/site-url";
import { getHindiDiaphragmDetailContent, hindiDiaphragmText } from "@/data/products/detail/diaphragm-pump-content.hi";
import { italianDiaphragmText, getItalianDiaphragmDetailContent, translateItalianDiaphragmCopy } from "@/data/products/detail/diaphragm-pump-content.it";
import { germanDiaphragmText, getGermanDiaphragmDetailContent, localizeGermanDiaphragmData } from "@/data/products/detail/diaphragm-pump-content.de";
import type { GermanProductDetailContent } from "@/data/products/detail/product-detail-content.de";
import { getDiaphragmPumpNeutralSeriesSlug } from "@/data/products/detail/diaphragm-pump-series-copy";

import detailsJson from "@/data/products/generated/pumps/diaphragm-pumps/detail/index.json";

type PageParams = {
  slug: string;
};

export type DiaphragmPumpDetailRouteProps = {
  params: Promise<PageParams>;
  locale?: "zh-CN" | "en" | "es" | "fr" | "ko" | "ru";
  germanDraft?: boolean;
  italianDraft?: boolean;
  hindiDraft?: boolean;
};

type DiaphragmMedia = {
  resourceId?: string;
  version?: string;
  displayName?: string;
  resourceType?: string;
  pagePosition?: string;
  fileName?: string;
  path?: string;
  fullPath?: string;
  alt?: string;
  caption?: string;
  sourcePdfPage?: string;
  status?: string;
};

type DiaphragmSpec = {
  tableName?: string;
  parameter?: string;
  value?: string;
  note?: string;
};

type DiaphragmModelConfig = {
  itemCode?: string;
  model?: string;
  category?: string;
  motorType?: string;
  voltage?: string;
  connectionType?: string;
  portDirection?: string;
  diaphragm?: string;
  valvePlate?: string;
  pumpHead?: string;
  detailSlug?: string;
  reservedModelSlug?: string;
  note?: string;
};

type DiaphragmFaq = {
  question?: string;
  answer?: string;
  seoDirection?: string;
};

type DiaphragmDetail = {
  seriesId: string;
  slug: string;
  datasheetId?: string;
  cadRequestAvailable?: boolean;
  relationKeys?: string[];
  relationPriority?: number;
  category?: string;
  title?: string;
  displayName?: string;
  path?: string;
  description?: string;
  commonApplications?: string;
  modelDisplay?: string;
  modelButtonText?: string;
  status?: string;
  seo?: {
    title?: string;
    description?: string;
    pageTitle?: string;
    path?: string;
  };
  specifications?: DiaphragmSpec[];
  modelConfigurations?: DiaphragmModelConfig[];
  faqs?: DiaphragmFaq[];
  media?: DiaphragmMedia[];
};

const details = detailsJson as DiaphragmDetail[];

const ProductDetailView = ProductDetailClient as unknown as ComponentType<{
  data: any;
  headingOverride?: string;
  diaphragmIntroductionOverride?: readonly string[];
  afterContent?: ReactNode;
  customerCategoryMode?: "diaphragm-pump";
  germanDetail?: GermanProductDetailContent;
  localizedDetail?: { locale: "it" | "hi"; copy: GermanProductDetailContent };
  customerCategoryContent?: Partial<Record<"product" | "selection" | "delivery", ReactNode>>;
}>;

function getText(value: unknown) {
  return String(value || "").trim();
}

function normalizeSlug(value: unknown) {
  const parts = getText(value).split("/").filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : "";
}

function findDetail(slug: string) {
  const targetSlug = normalizeSlug(slug);

  return details.find((item) => {
    return normalizeSlug(item.slug) === targetSlug;
  });
}

function publicSrcFromFullPath(fullPath?: string) {
  const value = String(fullPath || "").replaceAll("\\", "/");

  if (!value) return "";

  if (value.startsWith("public/")) {
    return "/" + value.slice("public/".length);
  }

  if (value.startsWith("/public/")) {
    return value.replace(/^\/public\//, "/");
  }

  return value.startsWith("/") ? value : "/" + value;
}

function shouldUseMedia(media?: DiaphragmMedia) {
  const status = getText(media?.status);

  if (!media?.fullPath) return false;

  /*
   * 不使用 fs.existsSync，避免 Turbopack 全项目扫描。
   * 如果资源索引里明确写了“待 / 缺失 / MISS / 未放置”，前台先不输出，避免破图。
   * 后续真实资源放好后，只需要把资源索引状态改成可用，或清空这些负向状态。
   */
  if (/待|缺失|MISS|未放置|missing/i.test(status)) {
    return false;
  }

  return true;
}

function findMediaByType(detail: DiaphragmDetail, keyword: string) {
  return (detail.media || []).find((item) => {
    return getText(item.resourceType).includes(keyword);
  });
}

function findMediaUrlByType(detail: DiaphragmDetail, keyword: string) {
  const media = findMediaByType(detail, keyword);

  if (!shouldUseMedia(media)) {
    return "";
  }

  return publicSrcFromFullPath(media?.fullPath);
}

function splitApplications(value?: string) {
  return String(value || "")
    .split(/[、,，]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeSpecifications(detail: DiaphragmDetail) {
  return (detail.specifications || [])
    .map((item) => {
      const label = getText(item.parameter);
      const value = getText(item.value);
      const note = getText(item.note);

      return {
        label,
        name: label,
        title: label,
        value,
        content: value,
        note,
        remark: note,
      };
    })
    .filter((item) => item.label && item.value);
}


function normalizeSpecGroupTitle(value: unknown) {
  const title = getText(value);

  /*
   * ProductDetailClient 外层已经显示“规格参数”。
   * 如果数据分组标题也叫“规格参数”，页面会出现重复标题。
   * 这里仅针对隔膜泵详情页做显示层归一，不改原始参数数据。
   */
  if (!title || title === "规格参数") {
    return "技术参数";
  }

  return title;
}


function dedupeSpecifications<T extends { label?: string; name?: string; title?: string; value?: string; content?: string; note?: string; remark?: string }>(items: T[]) {
  const seen = new Set<string>();

  return items.filter((item) => {
    const key = [
      item.label || item.name || item.title || "",
      item.value || item.content || "",
      item.note || item.remark || "",
    ]
      .map((value) => String(value).trim())
      .join("||");

    if (!key.replace(/\|/g, "")) {
      return false;
    }

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

function groupSpecifications(detail: DiaphragmDetail) {
  const map = new Map<string, DiaphragmSpec[]>();

  (detail.specifications || []).forEach((item) => {
    const key = normalizeSpecGroupTitle(item.tableName);
    const rows = map.get(key) || [];
    rows.push(item);
    map.set(key, rows);
  });

  const groups = Array.from(map.entries()).map(([title, rows]) => ({
    title,
    items: rows
      .map((item) => {
        const label = getText(item.parameter);
        const value = getText(item.value);
        const note = getText(item.note);

        return {
          label,
          name: label,
          title: label,
          value,
          content: value,
          note,
          remark: note,
        };
      })
      .filter((item) => item.label && item.value),
  }));

  return groups.filter((group) => group.items.length > 0);
}

function normalizeFaqs(detail: DiaphragmDetail) {
  return (detail.faqs || [])
    .map((item) => ({
      question: getText(item.question),
      answer: getText(item.answer),
    }))
    .filter((item) => item.question && item.answer);
}

function getSeriesTypeLabel(detail: DiaphragmDetail) {
  const category = getText(detail.category);

  if (category) return category;

  const title = getText(detail.title);

  if (title.includes("气液")) return "气液混合隔膜泵";
  if (title.includes("液体")) return "液体隔膜泵";

  return "隔膜泵";
}

function getModelDisplay(detail: DiaphragmDetail) {
  return (
    getText(detail.modelDisplay) ||
    `${getText(detail.seriesId)} 标准型号`
  );
}

function toPublicAssetHref(value: unknown) {
  const text = getText(value).replaceAll("\\", "/");

  if (!text) return "";

  if (text.startsWith("/public/")) {
    return text.replace(/^\/public/, "");
  }

  if (text.startsWith("public/")) {
    return "/" + text.slice("public/".length);
  }

  return text.startsWith("/") ? text : "/" + text;
}

function findDiaphragmMediaUrlByPathKeywords(detail: DiaphragmDetail, keywords: string[]) {
  const matched = (detail.media || []).find((item) => {
    const text = [
      item.resourceType,
      item.displayName,
      item.caption,
      item.fileName,
      item.path,
      item.fullPath,
      (item as any).url,
    ]
      .map((value) => getText(value).toLowerCase())
      .join(" ");

    return keywords.every((keyword) => text.includes(keyword.toLowerCase()));
  });

  return matched
    ? toPublicAssetHref((matched as any).url || matched.fullPath || matched.path || matched.fileName)
    : "";
}


function getCleanDiaphragmModelCode(detail: DiaphragmDetail) {
  const reference = getDiaphragmPumpReferenceModel(detail.slug);

  if (reference) {
    return reference.model;
  }

  const seriesSlugMatch = getText(detail.slug).match(
    /^(DPL30H?|DPL60|DPGL800)-(?:liquid|gas-liquid)-diaphragm-pump$/i,
  );

  if (seriesSlugMatch) {
    return seriesSlugMatch[1].toUpperCase();
  }

  const text = [
    detail.modelDisplay,
    detail.modelConfigurations?.[0]?.model,
    detail.title,
    detail.displayName,
    detail.seriesId,
    detail.slug,
  ]
    .map(getText)
    .filter(Boolean)
    .join(" ")
    .toUpperCase();

  const directMatch = text.match(/\b(DPL\d+H?|DPGL\d+)-([A-Z0-9]+)-([A-Z]{2})\/([A-Z]{2})\b/i);

  if (directMatch) {
    return [
      directMatch[1],
      directMatch[2],
      directMatch[3] + "/" + directMatch[4],
    ].join("-").toUpperCase();
  }

  const slugText = getText(detail.slug).toUpperCase();
  const slugMatch = slugText.match(/\b(DPL\d+H?|DPGL\d+)-([A-Z0-9]+)-([A-Z]{2})-([A-Z]{2})\b/i);

  if (slugMatch) {
    return [
      slugMatch[1],
      slugMatch[2],
      slugMatch[3] + "/" + slugMatch[4],
    ].join("-").toUpperCase();
  }

  return getText(detail.modelDisplay || detail.title || detail.displayName)
    .replace(/\s*(高压液体隔膜泵|气液混合隔膜泵|液体隔膜泵|隔膜泵).*$/g, "")
    .trim();
}

function getDiaphragmSeoProductTitle(detail: DiaphragmDetail, cleanModelCode: string, fallbackTitle: string) {
  const sourceText = [
    cleanModelCode,
    detail.modelDisplay,
    detail.title,
    detail.displayName,
    detail.slug,
    detail.seriesId,
    detail.modelConfigurations?.[0]?.motorType,
    detail.category,
  ]
    .map(getText)
    .join(" ")
    .toUpperCase();

  let series = "";

  if (sourceText.includes("DPGL800")) {
    series = "DPGL800";
  } else if (sourceText.includes("DPL30H")) {
    series = "DPL30H";
  } else if (sourceText.includes("DPL60")) {
    series = "DPL60";
  } else if (sourceText.includes("DPL30")) {
    series = "DPL30";
  }

  let motorType = "";

  if (
    sourceText.includes("无刷") ||
    sourceText.includes("BRUSHLESS") ||
    sourceText.includes("24BB") ||
    sourceText.includes("24BS")
  ) {
    motorType = "无刷电机";
  } else if (
    sourceText.includes("有刷") ||
    sourceText.includes("BRUSHED") ||
    sourceText.includes("24DB") ||
    sourceText.includes("24DS")
  ) {
    motorType = "有刷电机";
  }

  let productType = "液体隔膜泵";

  if (sourceText.includes("DPGL800") || sourceText.includes("气液混合") || sourceText.includes("GAS")) {
    productType = "气液混合隔膜泵";
  } else if (sourceText.includes("DPL30H")) {
    productType = "高压液体隔膜泵";
  }

  const parts = [series, motorType, productType].filter(Boolean);

  return parts.length > 0 ? parts.join(" ") : fallbackTitle;
}

// DIAPHRAGM_DETAIL_MAIN_IMAGE_MAPPING_START
/*
 * 根据当前隔膜泵详情数据中的型号、路由和标题，
 * 从 media 数组中选择与当前产品对应的主图。
 *
 * 原来的逻辑只取第一个 resourceType 包含“主图”的资源，
 * 同系列同时存在有刷和无刷主图时会出现错配。
 */
function getPreferredDiaphragmMainImageFileName(
  detail: DiaphragmDetail
) {
  const identity = [
    getText(detail.slug),
    getText(detail.path),
    getText(detail.modelDisplay),
    getText(detail.title),
    getText(detail.displayName),
    getText(detail.seriesId),
  ]
    .join(" ")
    .toLowerCase();

  /*
   * DPGL800 的 EP 与 FF 当前共用同一张产品主图。
   * 两种型号的 2D 和 3D 仍分别对应。
   */
  if (identity.includes("dpgl800")) {
    return "dpgl800-gas-liquid-diaphragm-pump-main.webp";
  }

  /*
   * DPL30H 必须放在 DPL30 前面，
   * 否则 dpl30h 会被 dpl30 的判断提前命中。
   */
  if (identity.includes("dpl30h")) {
    if (
      identity.includes("24bs") ||
      identity.includes("brushless") ||
      identity.includes("无刷")
    ) {
      return "dpl30h-brushless-liquid-diaphragm-pump-main.webp";
    }

    if (
      identity.includes("24ds") ||
      identity.includes("brushed") ||
      identity.includes("有刷")
    ) {
      return "dpl30h-brushed-liquid-diaphragm-pump-main.webp";
    }
  }

  if (identity.includes("dpl60")) {
    if (
      identity.includes("24bb") ||
      identity.includes("brushless") ||
      identity.includes("无刷")
    ) {
      return "dpl60-brushless-liquid-diaphragm-pump-main.webp";
    }

    if (
      identity.includes("24db") ||
      identity.includes("brushed") ||
      identity.includes("有刷")
    ) {
      return "dpl60-brushed-liquid-diaphragm-pump-main.webp";
    }
  }

  if (identity.includes("dpl30")) {
    if (
      identity.includes("24bb") ||
      identity.includes("brushless") ||
      identity.includes("无刷")
    ) {
      return "dpl30-brushless-liquid-diaphragm-pump-main.webp";
    }

    if (
      identity.includes("24db") ||
      identity.includes("brushed") ||
      identity.includes("有刷")
    ) {
      return "dpl30-brushed-liquid-diaphragm-pump-main.webp";
    }
  }

  /*
   * 老的系列总览路由可能没有具体电机型号，
   * 这种情况继续使用原来的主图回退逻辑。
   */
  return "";
}

function findPreferredDiaphragmMainImageUrl(
  detail: DiaphragmDetail
) {
  const preferredFileName =
    getPreferredDiaphragmMainImageFileName(detail);

  if (preferredFileName) {
    const preferredMedia = detail.media?.find((item) => {
      const fileName = String(
        item.fileName || ""
      ).toLowerCase();

      const fullPath = String(
        item.fullPath || ""
      )
        .replaceAll("\\", "/")
        .toLowerCase();

      return (
        fileName === preferredFileName ||
        fullPath.endsWith(`/${preferredFileName}`)
      );
    });

    if (preferredMedia) {
      /*
       * 复用页面原有的媒体 URL 转换逻辑，
       * 不另外硬编码网站 URL。
       */
      const preferredDetail: DiaphragmDetail = {
        ...detail,
        media: [preferredMedia],
      };

      const preferredUrl =
        findMediaUrlByType(
          preferredDetail,
          "主图"
        ) ||
        findDiaphragmMediaUrlByPathKeywords(
          preferredDetail,
          ["images"]
        );

      if (preferredUrl) {
        return preferredUrl;
      }
    }
  }

  /*
   * 未识别具体型号或目标媒体不存在时，
   * 保留原有回退逻辑，避免详情页显示空白。
   */
  return (
    findMediaUrlByType(detail, "主图") ||
    findDiaphragmMediaUrlByPathKeywords(
      detail,
      ["images"]
    )
  );
}
// DIAPHRAGM_DETAIL_MAIN_IMAGE_MAPPING_END

// DIAPHRAGM_DETAIL_2D_3D_MAPPING_START
type DiaphragmPreferredAssetKind = "2D" | "3D";

/*
 * 根据详情页当前型号，返回唯一对应的 PDF 或 GLB 文件名。
 *
 * 原逻辑只取 media 数组中第一个 2D 或 3D，
 * 同系列同时收录有刷和无刷资源时会发生错配。
 */
function getPreferredDiaphragmAssetFileName(
  detail: DiaphragmDetail,
  kind: DiaphragmPreferredAssetKind
) {
  const identity = [
    getText(detail.slug),
    getText(detail.path),
    getText(detail.modelDisplay),
    getText(detail.title),
    getText(detail.displayName),
    getText(detail.seriesId),
  ]
    .join(" ")
    .toLowerCase();

  /*
   * DPGL800 必须按照 EP / FF 区分。
   */
  if (identity.includes("dpgl800")) {
    const isFf =
      identity.includes("24bs6-ff") ||
      identity.includes("ff/ps") ||
      identity.includes("-ff-");

    if (isFf) {
      return kind === "2D"
        ? "dpgl800-24bs6-ff-ps-gas-liquid-diaphragm-pump-2d-drawing.pdf"
        : "dpgl800-24bs6-ff-ps-gas-liquid-diaphragm-pump.glb";
    }

    const isEp =
      identity.includes("24bs6-ep") ||
      identity.includes("ep/ps") ||
      identity.includes("-ep-");

    if (isEp) {
      return kind === "2D"
        ? "dpgl800-24bs6-ep-ps-gas-liquid-diaphragm-pump-2d-drawing.pdf"
        : "dpgl800-24bs6-ep-ps-gas-liquid-diaphragm-pump.glb";
    }
  }

  /*
   * DPL30H 必须放在 DPL30 前面，
   * 防止 dpl30h 被误判为 dpl30。
   */
  if (identity.includes("dpl30h")) {
    const isBrushless =
      identity.includes("24bs") ||
      identity.includes("brushless") ||
      identity.includes("无刷");

    if (isBrushless) {
      return kind === "2D"
        ? "dpl30h-brushless-liquid-diaphragm-pump-2d-drawing.pdf"
        : "dpl30h-brushless-liquid-diaphragm-pump.glb";
    }

    const isBrushed =
      identity.includes("24ds") ||
      identity.includes("brushed") ||
      identity.includes("有刷");

    if (isBrushed) {
      return kind === "2D"
        ? "dpl30h-brushed-liquid-diaphragm-pump-2d-drawing.pdf"
        : "dpl30h-brushed-liquid-diaphragm-pump.glb";
    }
  }

  if (identity.includes("dpl60")) {
    const isBrushless =
      identity.includes("24bb") ||
      identity.includes("brushless") ||
      identity.includes("无刷");

    if (isBrushless) {
      return kind === "2D"
        ? "dpl60-brushless-liquid-diaphragm-pump-2d-drawing.pdf"
        : "dpl60-brushless-liquid-diaphragm-pump.glb";
    }

    const isBrushed =
      identity.includes("24db") ||
      identity.includes("brushed") ||
      identity.includes("有刷");

    if (isBrushed) {
      return kind === "2D"
        ? "dpl60-brushed-liquid-diaphragm-pump-2d-drawing.pdf"
        : "dpl60-brushed-liquid-diaphragm-pump.glb";
    }
  }

  if (identity.includes("dpl30")) {
    const isBrushless =
      identity.includes("24bb") ||
      identity.includes("brushless") ||
      identity.includes("无刷");

    if (isBrushless) {
      return kind === "2D"
        ? "dpl30-brushless-liquid-diaphragm-pump-2d-drawing.pdf"
        : "dpl30-brushless-liquid-diaphragm-pump.glb";
    }

    const isBrushed =
      identity.includes("24db") ||
      identity.includes("brushed") ||
      identity.includes("有刷");

    if (isBrushed) {
      return kind === "2D"
        ? "dpl30-brushed-liquid-diaphragm-pump-2d-drawing.pdf"
        : "dpl30-brushed-liquid-diaphragm-pump.glb";
    }
  }

  return "";
}

/*
 * 从当前详情对象的 media 中找到指定文件，
 * 再复用现有 URL 转换逻辑。
 */
function findPreferredDiaphragmAssetUrl(
  detail: DiaphragmDetail,
  kind: DiaphragmPreferredAssetKind
) {
  const preferredFileName =
    getPreferredDiaphragmAssetFileName(
      detail,
      kind
    );

  if (preferredFileName) {
    const preferredMedia = detail.media?.find((item) => {
      const fileName = String(
        item.fileName || ""
      ).toLowerCase();

      const fullPath = String(
        item.fullPath || ""
      )
        .replace(/\\/g, "/")
        .toLowerCase();

      return (
        fileName === preferredFileName ||
        fullPath.endsWith(`/${preferredFileName}`)
      );
    });

    if (preferredMedia) {
      const preferredDetail: DiaphragmDetail = {
        ...detail,
        media: [preferredMedia],
      };

      if (kind === "2D") {
        const preferred2dUrl =
          findMediaUrlByType(
            preferredDetail,
            "2D"
          ) ||
          findMediaUrlByType(
            preferredDetail,
            "零件图"
          ) ||
          findDiaphragmMediaUrlByPathKeywords(
            preferredDetail,
            ["drawings", ".pdf"]
          );

        if (preferred2dUrl) {
          return preferred2dUrl;
        }
      }

      if (kind === "3D") {
        const preferred3dUrl =
          findMediaUrlByType(
            preferredDetail,
            "3D"
          ) ||
          findDiaphragmMediaUrlByPathKeywords(
            preferredDetail,
            ["models", ".glb"]
          );

        if (preferred3dUrl) {
          return preferred3dUrl;
        }
      }
    }
  }

  /*
   * 旧系列总览路由没有具体型号时保留原有回退逻辑。
   */
  if (kind === "2D") {
    return (
      findMediaUrlByType(detail, "2D") ||
      findMediaUrlByType(detail, "零件图") ||
      findDiaphragmMediaUrlByPathKeywords(
        detail,
        ["drawings", ".pdf"]
      )
    );
  }

  return (
    findMediaUrlByType(detail, "3D") ||
    findDiaphragmMediaUrlByPathKeywords(
      detail,
      ["models", ".glb"]
    )
  );
}
// DIAPHRAGM_DETAIL_2D_3D_MAPPING_END

function adaptToProductDetailClientData(
  detail: DiaphragmDetail,
  locale: ReturnType<typeof normalizeDiaphragmPumpLocale>,
) {
  const slug = normalizeSlug(detail.slug);
  const localePrefix = getDiaphragmPumpLocalePrefix(locale);
  const isNeutralSeries = Boolean(getDiaphragmPumpNeutralSeriesSlug(slug));
  const title = getText(detail.title || detail.displayName || detail.seriesId);
  const cleanModelCode = getCleanDiaphragmModelCode(detail);
  const seoProductTitle = getDiaphragmSeoProductTitle(detail, cleanModelCode, title);
  const seriesId = getText(detail.seriesId);
  const description = getText(detail.description);
  const applications = splitApplications(detail.commonApplications);
  const specifications = dedupeSpecifications(normalizeSpecifications(detail));
  const specGroups = groupSpecifications(detail);
  // The public FAQ copy is applied centrally in ProductDetailClient. Keeping
  // source FAQs out of this DTO prevents stale selection instructions from
  // being serialized into the public RSC payload.
  const faqs: ReturnType<typeof normalizeFaqs> = [];
  const seriesTypeLabel = getSeriesTypeLabel(detail);
  const reference = getDiaphragmPumpReferenceModel(slug);
  const applicationDetails = getDiaphragmPumpApplicationDetails(
    reference?.copyKey,
    locale,
  );

  const mainImageUrl =
    findPreferredDiaphragmMainImageUrl(detail);
  const productPhotos = getDiaphragmPumpProductPhotos(reference?.copyKey, locale);
  const additionalImages =
    productPhotos?.map((photo) => photo.src) ?? (
    reference?.copyKey === "dpl30-brushless"
      ? [
          "/images/products/pumps/diaphragm-pumps/dpl30/images/dpl30-brushless-2-wire-real-product-photo.webp",
          "/images/products/pumps/diaphragm-pumps/dpl30/images/dpl30-brushless-liquid-diaphragm-pump-rear-three-quarter-view.webp",
          "/images/products/pumps/diaphragm-pumps/dpl30/images/dpl30-brushless-liquid-diaphragm-pump-side-two-wire-motor-view.webp",
          "/images/products/pumps/diaphragm-pumps/dpl30/images/dpl30-brushless-liquid-diaphragm-pump-bottom-mounting-view.webp",
          "/images/products/pumps/diaphragm-pumps/dpl30/images/dpl30-brushless-liquid-diaphragm-pump-front-port-view.webp",
        ]
      : reference?.copyKey === "dpl60-brushless"
        ? [
            "/images/products/pumps/diaphragm-pumps/dpl60/images/foreach-dpl60-600ml-min-brushless-pwm-miniature-liquid-diaphragm-pump-front-side.webp",
            "/images/products/pumps/diaphragm-pumps/dpl60/images/foreach-dpl60-600ml-min-brushless-pwm-miniature-liquid-diaphragm-pump-rear-angle.webp",
            "/images/products/pumps/diaphragm-pumps/dpl60/images/foreach-dpl60-600ml-min-brushless-pwm-miniature-liquid-diaphragm-pump-side-angle.webp",
            "/images/products/pumps/diaphragm-pumps/dpl60/images/foreach-dpl60-600ml-min-brushless-pwm-miniature-liquid-diaphragm-pump-rear.webp",
            "/images/products/pumps/diaphragm-pumps/dpl60/images/foreach-dpl60-600ml-min-brushless-pwm-miniature-liquid-diaphragm-pump-front.webp",
          ]
        : reference?.copyKey === "dpl60-brushed"
          ? [
              "/images/products/pumps/diaphragm-pumps/dpl60/images/foreach-dpl60-600ml-min-brushed-miniature-liquid-diaphragm-pump-front-side.webp",
              "/images/products/pumps/diaphragm-pumps/dpl60/images/foreach-dpl60-600ml-min-brushed-miniature-liquid-diaphragm-pump-rear-angle.webp",
            ]
          : []);
  const additionalImageAlts =
    productPhotos?.map((photo) => photo.alt) ?? (
    reference?.copyKey === "dpl30-brushless"
      ? locale === "zh"
        ? [
            "恒永达 DPL30 直流无刷微型液体隔膜泵，流量范围 0–300 mL/min，正侧视图",
            "恒永达 DPL30 直流无刷微型隔膜液泵，最高耐压 100 kPa，背面三分之四视图",
            "恒永达 DPL30 直流无刷微型液体隔膜泵，流量范围 0–300 mL/min，横置侧视图，展示双软管接口",
            "恒永达 DPL30 直流无刷微型隔膜液泵，最高耐压 100 kPa，底部安装面视图",
            "恒永达 DPL30 直流无刷微型液体隔膜泵，流量范围 0–300 mL/min，正面视图，展示双软管接口",
          ]
        : [
            "Foreach DPL30 brushless DC miniature liquid diaphragm pump, 0–300 mL/min flow range, front three-quarter view",
            "Foreach DPL30 brushless micro liquid diaphragm pump, maximum pressure 100 kPa, rear three-quarter view",
            "Foreach DPL30 brushless DC micro liquid diaphragm pump, 0–300 mL/min flow range, side view showing twin hose barbs",
            "Foreach DPL30 brushless miniature liquid diaphragm pump, maximum pressure 100 kPa, bottom mounting view",
            "Foreach DPL30 brushless DC micro liquid diaphragm pump, 0–300 mL/min flow range, front port view",
          ]
      : reference?.copyKey === "dpl60-brushless"
        ? locale === "zh"
          ? [
              "恒永达 DPL60 直流无刷微型液体隔膜泵，五线 PWM 调速，流量范围 0–600 mL/min，正侧视图",
              "恒永达 DPL60 五线 PWM 调速直流无刷微型隔膜液泵，最高耐压 100 kPa，横置后侧视图",
              "恒永达 DPL60 0–600 mL/min PWM 调速微型液体隔膜泵，展示五线电机引线和双软管接口",
              "恒永达 DPL60 五线 PWM 调速直流无刷微型液体隔膜泵，背面结构视图",
              "恒永达 DPL60 直流无刷微型隔膜液泵，流量范围 0–600 mL/min，最高耐压 100 kPa，正面视图",
            ]
          : [
              "Foreach DPL60 brushless DC miniature liquid diaphragm pump with five-wire PWM control, 0–600 mL/min flow range, front-side view",
              "Foreach DPL60 five-wire PWM brushless micro liquid diaphragm pump, maximum pressure 100 kPa, horizontal rear-side view",
              "Foreach DPL60 PWM-controlled micro liquid diaphragm pump with 0–600 mL/min flow range, showing five motor leads and twin hose barbs",
              "Foreach DPL60 five-wire PWM brushless DC miniature liquid diaphragm pump, rear structure view",
              "Foreach DPL60 brushless DC micro liquid diaphragm pump, 0–600 mL/min flow range and maximum pressure 100 kPa, front view",
            ]
        : reference?.copyKey === "dpl60-brushed"
          ? locale === "zh"
            ? [
                "恒永达 DPL60 直流有刷微型液体隔膜泵，流量范围 0–600 mL/min，正侧视图",
                "恒永达 DPL60 直流有刷微型隔膜液泵，最高耐压 100 kPa，横置后侧视图，展示电机端子",
              ]
            : [
                "Foreach DPL60 brushed DC miniature liquid diaphragm pump, 0–600 mL/min flow range, front-side view",
                "Foreach DPL60 brushed DC micro liquid diaphragm pump, maximum pressure 100 kPa, horizontal rear-side view showing motor terminals",
              ]
          : []);

  const drawing2dUrl = isNeutralSeries
    ? ""
    : findPreferredDiaphragmAssetUrl(
        detail,
        "2D"
      );

  const model3dUrl = isNeutralSeries
    ? ""
    : findPreferredDiaphragmAssetUrl(
        detail,
        "3D"
      );

  const curveImageUrl =
    findMediaUrlByType(detail, "曲线") ||
    findDiaphragmMediaUrlByPathKeywords(detail, ["curves"]);

  const datasheetUrl =
    findMediaUrlByType(detail, "规格书") ||
    findDiaphragmMediaUrlByPathKeywords(detail, ["datasheets", ".pdf"]);

  const productData = {
    id: slug,
    productId: slug,
    slug,
    detailSlug: slug,
    relationKeys: detail.relationKeys,
    relationPriority: detail.relationPriority,
    datasheetId: detail.datasheetId,
    cadRequestAvailable: detail.cadRequestAvailable,

    name: seoProductTitle,
    title: seoProductTitle,
    model: cleanModelCode,
    productName: seoProductTitle,
    productCode: seriesId,

    series: seriesTypeLabel,
    seriesName: seriesTypeLabel,
    seriesCode: seriesId,

    category: "pumps",
    categoryId: "pumps",
    productType: "diaphragm-pump",
    productTypeId: "diaphragm-pump",
    productTypeName: "隔膜泵",

    description,
    summary: description,
    intro: description,
    productIntro: description,
    overview: description,
    advantages: description ? [description] : [],

    commonApplications: applications,
    applications,
    applicationScenarios: applications,
    ...(applicationDetails ? { applicationDetails } : {}),

    modelDisplay: cleanModelCode,
    displayModel: cleanModelCode,
    foreachModel: cleanModelCode,
    modelCode: cleanModelCode,
    showConfigurator: false,

    image: mainImageUrl,
    imageUrl: mainImageUrl,
    imageCard: mainImageUrl,
    heroImage: mainImageUrl,
    mainImage: mainImageUrl,
    coverImage: mainImageUrl,
    imageAlt: seoProductTitle,

    images: mainImageUrl ? [{ src: mainImageUrl, alt: seoProductTitle }] : [],
    additionalImages,
    additionalImageAlts,
    galleryImages: mainImageUrl
      ? [mainImageUrl, ...additionalImages]
      : additionalImages,

    productImages: mainImageUrl
      ? {
          main: {
            src: mainImageUrl,
            alt: seoProductTitle,
          },
        }
      : undefined,

    specifications,
    specs: specifications,
    specList: specifications,
    technicalSpecifications: specifications,
    specGroups,

    faqs,

    resources: {
      drawing2dRequestOnly: false,
      model3dRequestOnly: false,
      drawing2dUrl,
      model3dUrl,
      curveImageUrl,
      datasheetUrl,
    },

    drawing2dRequestOnly: false,
    model3dRequestOnly: false,

    showDatasheetRequest: false,
    showDrawingRequest: Boolean(drawing2dUrl),
    show3DRequest: false,

    model3dUrl,
    drawing2dUrl,
    drawingPdfUrl: drawing2dUrl,

    model3dHref: model3dUrl,
    drawing2dHref: drawing2dUrl,
    drawingHref: drawing2dUrl,
    partDrawingUrl: drawing2dUrl,
    partDrawingHref: drawing2dUrl,

    curveImageUrl,
    datasheetUrl,
    datasheetHref: datasheetUrl,

    model3dText: "查看 3D 模型",
    drawing2dText: "查看 2D 图纸",
    drawingText: "查看零件图",
    partDrawingText: "查看零件图",

    breadcrumbs: [
      { label: PRODUCT_CENTER_BREADCRUMB_LABELS[locale], href: `${localePrefix}/products/` },
      { label: diaphragmText("泵", locale), href: `${localePrefix}/products/pumps/` },
      { label: diaphragmText("微型隔膜泵", locale), href: getDiaphragmPumpPath(locale) },
      { label: cleanModelCode, href: getDiaphragmPumpPath(locale, slug) },
    ],

    seoTitle: getText(detail.seo?.title || seoProductTitle),
    seoDescription: getText(detail.seo?.description || description),
    metaTitle: getText(detail.seo?.title || seoProductTitle),
    metaDescription: getText(detail.seo?.description || description),
  };

  // Share the same main photo across the gallery, structured data and metadata.
  const gallery = reference
    ? getDiaphragmPumpGallery(reference.copyKey, productData, locale)
    : null;
  return { ...productData, ...gallery };
}

function getPreferredProductDetailData(
  slug: string,
  locale: DiaphragmPumpDetailRouteProps["locale"] = "zh-CN",
) {
  const detail = createReferenceDetail(slug) || findDetail(slug);

  if (!detail) {
    return null;
  }

  return adaptToProductDetailClientData(
    detail,
    normalizeDiaphragmPumpLocale(locale),
  );
}

export function getDiaphragmPumpStaticParams() {
  const slugs = [
    ...details
      .map((item) => normalizeSlug(item.slug))
      .filter((slug) => slug && !isLegacyDiaphragmPumpSlug(slug)),
    ...diaphragmPumpReferenceModels.map((item) => item.slug),
  ];

  return Array.from(new Set(slugs)).map((slug) => ({ slug }));
}

export async function getDiaphragmPumpMetadata({
  params,
  locale = "zh-CN",
  germanDraft = false,
  italianDraft = false,
  hindiDraft = false,
}: DiaphragmPumpDetailRouteProps) {
  const resolvedParams = await params;
  const data = getPreferredProductDetailData(resolvedParams.slug, locale);
  const targetLocale = normalizeDiaphragmPumpLocale(locale);

  if (!data) {
    return {
      title: "Diaphragm Pump | Foreach Technology",
    };
  }

  const slug = normalizeSlug(resolvedParams.slug);
  const reference = getDiaphragmPumpReferenceModel(slug);
  const localizedReference = reference?.localized[targetLocale];
  const localizedSeriesCopy =
    !reference
      ? getDiaphragmPumpCopy(data, targetLocale)
      : null;
  const localizedSeriesTitle = localizedSeriesCopy
    ? localizedSeriesCopy.seoTitle || localizedSeriesCopy.title
    : "";
  const title = getText(
    localizedReference?.seoTitle ||
      localizedSeriesTitle ||
      data.seoTitle ||
      data.metaTitle ||
      data.model ||
      data.title,
  );
  const description = getText(
    localizedReference?.seoDescription ||
      (localizedSeriesCopy
        ? getDiaphragmPumpSeriesSeoDescription(
            data,
            targetLocale,
            localizedSeriesTitle,
          )
        : "") ||
      data.seoDescription ||
      data.metaDescription ||
      data.description ||
      data.summary,
  );
  const metadataTitle = /FOREACH|恒永达/i.test(title)
    ? title
    : `${title} | Foreach Technology`;
  const canonicalPath = getDiaphragmPumpPath(targetLocale, slug);
  const languageAlternates = getDiaphragmPumpLanguageAlternates(slug);
  const draftLocale = hindiDraft ? "hi" : italianDraft ? "it" : germanDraft ? "de" : undefined;
  const localizedCanonical = draftLocale ? getCanonicalUrl(canonicalPath.replace(/^\/en\//, "/" + draftLocale + "/")) : canonicalPath;
  const text = hindiDraft ? hindiDiaphragmText : italianDraft ? italianDiaphragmText : germanDraft ? germanDiaphragmText : (value: string) => value;
  const localizedTitle = text(metadataTitle);
  const localizedDescription = text(description);
  const socialImage = data.mainImage
    ? new URL(data.mainImage, "https://www.foreachtek.com").toString()
    : undefined;
  const socialImageAlt =
    getText(
      localizedReference?.h1 ||
        localizedSeriesCopy?.title ||
        data.imageAlt ||
        title,
    );

  return {
    title: draftLocale ? { absolute: localizedTitle } : localizedTitle,
    description: localizedDescription,
    alternates: {
      canonical: localizedCanonical,
      ...(!draftLocale ? { languages: languageAlternates } : {}),
    },
    robots: {
      index: !draftLocale,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: hindiDraft ? "hi_IN" : italianDraft ? "it_IT" : germanDraft ? "de_DE" : targetLocale === "zh" ? "zh_CN" : targetLocale,
      url: localizedCanonical,
      siteName: "Foreach Technology",
      title: localizedTitle,
      description: localizedDescription,
      ...(socialImage
        ? { images: [{ url: socialImage, alt: text(socialImageAlt) }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: localizedTitle,
      description: localizedDescription,
      ...(socialImage ? { images: [socialImage] } : {}),
    },
  };
}

function filterReferenceModelConfigurations(
  detail: DiaphragmDetail,
  reference: DiaphragmPumpReferenceModel,
) {
  const configurationCode = getText(reference.configurationCode).toUpperCase();

  if (!configurationCode) {
    return [...(detail.modelConfigurations || [])];
  }

  const configurationPattern = new RegExp(
    `-\\d+${configurationCode}-`,
    "i",
  );

  return (detail.modelConfigurations || []).filter((item) => {
    return configurationPattern.test(getText(item.model));
  });
}

function createReferenceDetail(slug: string): DiaphragmDetail | null {
  const reference = getDiaphragmPumpReferenceModel(slug);

  if (!reference) return null;

  const seriesDetail = findDetail(reference.sourceSeriesSlug);
  const sourceDetail = reference.configurationCode
    ? findDetail(reference.legacySlugs[0]) || seriesDetail
    : seriesDetail;

  if (!sourceDetail || !seriesDetail) return null;

  const path = getDiaphragmPumpPath("zh", reference.slug, {
    trailingSlash: false,
  });

  return {
    ...sourceDetail,
    slug: reference.slug,
    path,
    title: reference.localized.zh.h1,
    displayName: reference.localized.zh.h1,
    description: reference.localized.zh.description,
    modelDisplay: reference.model,
    seo: {
      ...sourceDetail.seo,
      title: reference.localized.zh.h1,
      description: reference.localized.zh.seoDescription,
      pageTitle: reference.localized.zh.h1,
      path,
    },
    modelConfigurations: filterReferenceModelConfigurations(
      seriesDetail,
      reference,
    ),
  };
}

export default async function DiaphragmPumpDetailPage({
  params,
  locale = "zh-CN",
  germanDraft = false,
  italianDraft = false,
  hindiDraft = false,
}: DiaphragmPumpDetailRouteProps) {
  const resolvedParams = await params;
  const data = getPreferredProductDetailData(resolvedParams.slug, locale);

  if (!data) {
    notFound();
  }

  const guide = getDiaphragmPumpGuide(resolvedParams.slug);
  const presentationLocale = hindiDraft ? "hi" : italianDraft ? "it" : germanDraft ? "de" : locale;
  const isDpgl800 = resolvedParams.slug === "dpgl800-bs";
  const hindiDetail = hindiDraft ? getHindiDiaphragmDetailContent(applyDiaphragmPumpDetailCopy(data, "en")) : undefined;
  const italianDetail = italianDraft ? getItalianDiaphragmDetailContent(applyDiaphragmPumpDetailCopy(data, "en")) : undefined;
  const germanDetail = germanDraft ? getGermanDiaphragmDetailContent(localizeGermanDiaphragmData(applyDiaphragmPumpDetailCopy(data, "en"))) : undefined;

  return (
    <ProductDetailView
      data={data}
      headingOverride={isDpgl800 ? DPGL800_BS_HEADINGS[presentationLocale] : undefined}
      diaphragmIntroductionOverride={isDpgl800 ? DPGL800_BS_INTRODUCTIONS[presentationLocale] : undefined}
      germanDetail={germanDetail}
      localizedDetail={hindiDetail ? { locale: "hi", copy: hindiDetail } : italianDetail ? { locale: "it", copy: italianDetail } : undefined}
      customerCategoryMode={guide ? "diaphragm-pump" : undefined}
      customerCategoryContent={guide ? {
        selection: <>
          <DiaphragmPumpSelectionContent guide={guide} locale={presentationLocale} applications={italianDraft ? translateItalianDiaphragmCopy(data.applicationDetails) : data.applicationDetails} />
          <DiaphragmPumpSeriesOptions locale={presentationLocale} seriesSlug={data.slug} />
        </>,
        delivery: <DiaphragmPumpDeliveryContent guide={guide} locale={presentationLocale} />,
      } : undefined}
      afterContent={
        <>
          {!guide ? <DiaphragmPumpSeriesOptions
            locale={presentationLocale}
            seriesSlug={data.slug}
          /> : null}
          <RelatedResources
            key="product-related-resources"
            sourceType="product"
            sourceId={data.id}
            sourceSlug={data.slug}
            relationKeys={data.relationKeys}
            locale={locale}
            uiLocale={hindiDraft ? "hi" : italianDraft ? "it" : germanDraft ? "de" : undefined}
          />
        </>
      }
    />
  );
}
