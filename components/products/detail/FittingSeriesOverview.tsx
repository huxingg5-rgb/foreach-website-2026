import Image from "next/image";
import type { ReactNode } from "react";
import type { SiteBreadcrumbItem } from "@/components/common/SiteBreadcrumb";
import SitePageShell from "@/components/layout/SitePageShell";
import type { CompleteFittingCatalogueLocale } from "@/lib/i18n/fitting-category-detail-paths";
import styles from "./product-detail.module.css";

type Props = {
  locale: "zh" | "en" | CompleteFittingCatalogueLocale;
  title: string;
  image: { src: string; alt: string };
  paragraphs: readonly string[];
  breadcrumbs: SiteBreadcrumbItem[];
  afterContent?: ReactNode;
};

export default function FittingSeriesOverview({ locale, title, image, paragraphs, breadcrumbs, afterContent }: Props) {
  return (
    <SitePageShell
      breadcrumbItems={breadcrumbs}
      breadcrumbAriaLabel={locale === "zh" ? "面包屑导航" : locale === "es" ? "Ruta de navegación" : locale === "fr" ? "Fil d’Ariane" : locale === "ko" ? "탐색 경로" : locale === "ru" ? "Путь навигации" : locale === "de" ? "Brotkrümelnavigation" : locale === "it" ? "Percorso di navigazione" : locale === "hi" ? "नेविगेशन पथ" : "Breadcrumb navigation"}
    >
      <main className={styles.page} data-product-detail-page="true">
        <div className={styles.container}>
          <section className={styles.productTop}>
            <div className={styles.seriesOverviewGallery} data-product-gallery="true">
              <div data-product-main-stage="true">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 720px, 35vw"
                  loading="eager"
                  data-product-main-image="true"
                />
              </div>
            </div>
            <div className={styles.productInfo}>
              <div className={styles.titleGroup}>
                <h1 className={styles.productModelTitle}>{title}</h1>
              </div>
              <div className={`${styles.productDesc} ${styles.productDescParagraphs}`}>
                {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
          </section>
          {afterContent}
        </div>
      </main>
    </SitePageShell>
  );
}
