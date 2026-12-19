import type { Metadata } from "next";
import { controlLabels, getControlSelectionPath, type ControlLocale } from "@/data/products/selection/control-catalog";
import { controlTypesEn } from "@/data/products/selection/probe-control-selection.en";
import { buildProductSocialMetadata } from "./product-social-metadata";

const socialLocale = {
  zh: "zh_CN", en: "en_US", es: "es_ES", fr: "fr_FR", ko: "ko_KR", ru: "ru_RU",
  de: "de_DE", it: "it_IT", hi: "hi_IN",
};

export function getControlSelectionMetadata(
  locale: ControlLocale, typeId: string | undefined, title: string, description: string,
): Metadata {
  const canonical = getControlSelectionPath(locale, typeId);
  const draft = locale === "de" || locale === "it" || locale === "hi";
  const path = (language: ControlLocale) => getControlSelectionPath(language, typeId);
  // The series uses the first product displayed in the catalogue for its social preview.
  const type = controlTypesEn.find(entry => entry.id === typeId) ?? controlTypesEn[0];
  const imageAlt = "FOREACH " + type.modelSlug.split("-")[0].toUpperCase() + " · " + controlLabels[locale][type.id];
  const social = buildProductSocialMetadata({
    data: { image: type.image, imageAlt }, title, description, canonicalUrl: canonical,
  });
  return {
    ...social,
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: draft ? undefined : {
        "zh-CN": path("zh"), "en-US": path("en"), es: path("es"), fr: path("fr"),
        ko: path("ko"), ru: path("ru"), "x-default": path("zh"),
      },
    },
    robots: { index: !draft, follow: true },
    openGraph: { ...social.openGraph, siteName: "Foreach Technology", locale: socialLocale[locale] },
  };
}
