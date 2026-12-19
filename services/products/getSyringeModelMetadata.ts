import type { Metadata } from "next";
import syringePumpDetails from "@/data/products/generated/pumps/syringe-pumps/detail/index.json";
import { getSyringePageCopy } from "@/data/products/selection/syringe-pump-page-copy";
import { getHmdProduct } from "@/data/products/selection/hmd-products";
import { getHmdVariantGallery, getSyringePumpPhotoAlt } from "@/data/products/detail/syringe-pump-images";
import { getCanonicalUrl } from "@/lib/seo/site-url";
import { getSyringePumpProductDetailData } from "./adapters/getSyringePumpProductDetailData";
import { getSyringeModelPath, syringeModelRoutes } from "@/data/products/selection/syringe-pump-routes";
import { instrumentCardsZh } from "@/data/products/selection/instrument-fluidics-copy.zh";
import { syringePumpCardsLocales } from "@/data/products/selection/syringe-pump-cards.locales";
export function getSyringeModelMetadata(locale: string, legacy: string): Metadata {
 const card = locale === "zh" ? instrumentCardsZh[legacy] : syringePumpCardsLocales[locale]?.[legacy];
 const r = syringeModelRoutes.find(r => r.legacy === legacy);
 const copy = getSyringePageCopy(legacy, locale);
 if (!r || !copy) return {};
 const title = copy.heading + " | FOREACH";
 const description = copy.intro ?? card?.heading ?? copy.heading;
 const draft = ["it", "hi", "de"].includes(locale);
 const canonical = getSyringeModelPath(locale, legacy)!;
 const languages = Object.fromEntries(["zh", "en", "es", "fr", "ko", "ru"].map(l => [l === "zh" ? "zh-CN" : l === "en" ? "en-US" : l, getSyringeModelPath(l, legacy)!]));
 const base = getHmdProduct(legacy)?.base ?? legacy;
 const detail = syringePumpDetails.find(item => item.slug === base);
 const mainImage = getHmdVariantGallery(legacy)?.[0] ?? (detail && getSyringePumpProductDetailData(detail).mainImage);
 const images = mainImage ? [{ url: getCanonicalUrl(mainImage), alt: getSyringePumpPhotoAlt(mainImage, locale) || title }] : undefined;
 return {
   title: { absolute: title },
   description,
   robots: { index: !draft, follow: true },
   alternates: draft ? { canonical } : { canonical, languages: { ...languages, "x-default": getSyringeModelPath("zh", legacy)! } },
   openGraph: { type: "website", url: canonical, title, description, ...(images && { images }) },
   twitter: { card: images ? "summary_large_image" : "summary", title, description, ...(images && { images }) },
 };
}
