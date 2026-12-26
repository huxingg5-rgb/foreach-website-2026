import { breadcrumbOverflowLabels } from "@/components/common/breadcrumb-overflow-labels";
import SiteBreadcrumb from "@/components/common/SiteBreadcrumb";
import { getTopicPath } from "@/data/resources/technical-articles/topics/diaphragm-pump";
import { guideLabels } from "@/data/resources/technical-articles/topics/guide-labels";
import { getPumpDirectoryPath } from "@/data/resources/technical-articles/topics/guide-paths";
import { getTopicCopy, type TopicLocale } from "@/data/resources/technical-articles/topics/topic-copy";
import { SITE_ORIGIN } from "@/lib/seo/site-url";
import styles from "./PumpGuideBreadcrumb.module.css";

type Props = { locale: TopicLocale; page: "directory" | "selection" | "installation" };

export default function PumpGuideBreadcrumb({ locale, page }: Props) {
  const { ui } = getTopicCopy(locale);
  const labels = guideLabels[locale];
  const prefix = locale === "zh-CN" ? "" : "/" + locale;
  const items = [
    { label: ui.home, href: prefix + "/" },
    { label: ui.resources, href: prefix + "/resources/" },
    { label: ui.articles, href: prefix + "/resources/technical-articles/" },
    { label: labels.heading, href: getPumpDirectoryPath(locale) },
  ];
  if (page === "selection") {
    items.push({ label: labels.selectionBreadcrumb, href: getTopicPath(locale) });
  } else if (page === "installation") {
    items.push({ label: labels.installationBreadcrumb, href: getPumpDirectoryPath(locale, true) });
  }
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ label, href }, i) => ({
      "@type": "ListItem", position: i + 1, name: label, item: SITE_ORIGIN + href,
    })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <SiteBreadcrumb
        items={items}
        className={page === "directory" ? styles.directory : undefined}
        singleLine={{
          keepNearest: "ifFits",
          overflowLabel: breadcrumbOverflowLabels[locale === "zh-CN" ? "zh" : locale],
        }}
      />
    </>
  );
}
