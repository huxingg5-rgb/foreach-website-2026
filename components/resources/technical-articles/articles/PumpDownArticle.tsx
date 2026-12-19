import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getDiaphragmPumpProductPhotos } from "@/data/products/detail/diaphragm-pump-product-photos";
import { getVideoGuideDetail } from "@/data/resources/installation-guide/video-guide-details.en";
import { pumpDownTranslations } from "@/data/resources/technical-articles/instrument-fluidics/pump-down-locales";
import ArticleVideo from "./ArticleVideo";
import type { PumpDownLocale } from "./pumpDown";
import { PumpDownReadings, VacuumPumpDownCalculator } from "./VacuumPumpDownCalculator";
import styles from "./RplSelectionArticle.module.css";

// All editions share the same test footage and section anchors. Send only the
// active calculator dictionary to the interactive components.
export function getPumpDownWidgets(locale: PumpDownLocale) {
  const translation = locale === "zh-CN" || locale === "en" ? undefined : pumpDownTranslations[locale];
  const words = translation?.ui;
  const label = translation?.photo ?? (locale === "zh-CN"
    ? "DPGL800-BS 双头微型隔膜真空泵" : "DPGL800-BS dual-head miniature diaphragm vacuum pump");
  const product = (locale === "zh-CN" ? "" : "/" + locale) + "/products/pumps/miniature-diaphragm-pumps/dpgl800-bs/";
  const photoViews = locale === "de" ? ["Schrägansicht", "aufrechte Ansicht"]
    : locale === "it" ? ["vista obliqua", "vista verticale"]
    : locale === "hi" ? ["तिरछा दृश्य", "सीधा खड़ा पंप"] : undefined;
  const photos = getDiaphragmPumpProductPhotos("dpgl800-brushless", locale)?.filter(
    ({ src }) => src.endsWith("-diaphragm-vacuum-pump.webp") || src.endsWith("-gas-liquid-diaphragm-pump.webp"),
  );
  // Use the English guide when a localized detail page is unavailable.
  const video = getVideoGuideDetail(locale, "youtube-dpgl800-vacuum-test")
    ?? getVideoGuideDetail("en", "youtube-dpgl800-vacuum-test");
  const caption = translation?.video ?? (locale === "zh-CN"
    ? "DPGL800 双头隔膜泵三种接法的真空测试（英文视频）" : video?.caption);
  const sectionFooters: Record<string, ReactNode> = {
    "pump-down-formula": video && caption && (
      <div className={styles.pumpDownVideo} data-article-video>
        <ArticleVideo video={{ ...video, caption }} locale={locale === "zh-CN" ? "zh-Hans" : locale} />
      </div>
    ),
    "dpgl800-test": <PumpDownReadings locale={locale} words={words} />,
  };
  return {
    afterLeadContent: (
      <>
        {photos?.length === 2 && (
          <Link className={styles.pumpDownProduct} href={product} aria-label={translation?.product ?? label}>
            {photos.map((photo, index) => (
              <Image key={photo.src} src={photo.src} alt={photoViews ? label + ", " + photoViews[index] : photo.alt} width={1500} height={1500}
                sizes="(max-width: 600px) 130px, 160px" />
            ))}
            <span>{label}</span>
          </Link>
        )}
        <VacuumPumpDownCalculator locale={locale} words={words} />
      </>
    ),
    sectionFooters,
  };
}
