"use client";

import { usePathname } from "next/navigation";
import { useContentPathname } from "@/lib/i18n/use-content-pathname";
import { getSiteIdentity } from "@/lib/seo/site-identity";
import { getCanonicalUrl } from "@/lib/seo/site-url";
import { normalizeProductBreadcrumbLabel } from "@/lib/seo/product-breadcrumb-label";
import { getByTypeFittingDetailBreadcrumbs } from "@/lib/seo/by-type-fitting-detail-breadcrumbs";

type Props = {
  locale: string;
  name: string;
  breadcrumbs: { label: string; href?: string }[];
  items?: { name: string; href: string; image?: string }[];
  usePublicPath?: boolean;
};

/** Describe the same localized breadcrumbs and cards rendered by the selector. */
export default function ProductSelectionStructuredData({
  locale,
  name,
  breadcrumbs,
  items,
  usePublicPath,
}: Props) {
  const publicPathname = usePathname();
  const contentPathname = useContentPathname();
  const byTypeBreadcrumbs = getByTypeFittingDetailBreadcrumbs(publicPathname);
  const productRoot = /^\/(?:de|it|hi)\/products\/?$/.test(publicPathname || "");
  const pathname = productRoot || byTypeBreadcrumbs || usePublicPath || locale === "de-DE" || locale === "it-IT" ? publicPathname : contentPathname;
  if (!pathname) return null;

  const breadcrumbItems: Props["breadcrumbs"] = productRoot
    ? breadcrumbs.map((item, index) => index === 0 ? { ...item, href: pathname.replace(/products\/?$/, "") } : { label: item.label })
    : byTypeBreadcrumbs ?? breadcrumbs;
  const url = getCanonicalUrl(pathname);
  const listId = `${url}#product-list`;
  const breadcrumbId = `${url}#breadcrumb`;
  const isProductCenter = /^\/(?:en\/|es\/|fr\/|ko\/|ru\/|de\/|hi\/|it\/)?products\/?$/.test(pathname);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      ...getSiteIdentity(locale)["@graph"],
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: isProductCenter ? normalizeProductBreadcrumbLabel(breadcrumbItems[1].label, url) : name,
        inLanguage: locale === "zh" ? "zh-CN" : locale,
        isPartOf: { "@id": `${getCanonicalUrl("/")}#website` },
        breadcrumb: { "@id": breadcrumbId },
        ...(items ? { mainEntity: { "@id": listId } } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: breadcrumbItems.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: normalizeProductBreadcrumbLabel(item.label, item.href || url),
          item: item.href ? getCanonicalUrl(item.href) : url,
        })),
      },
      ...(items ? [{
        "@type": "ItemList",
        "@id": listId,
        // Only mark up the currently rendered page of cards, including after filtering.
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          url: getCanonicalUrl(item.href),
          ...(item.image ? { image: new URL(item.image, url).href } : {}),
        })),
      }] : []),
    ],
  };

  return (
    <script
      id="product-selection-structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
