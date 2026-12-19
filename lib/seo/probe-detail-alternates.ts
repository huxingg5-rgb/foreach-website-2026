import { isProbeSlug } from "@/data/products/selection/probe-routes";

export function getProbeDetailAlternates(canonicalUrl: string) {
  const path = new URL(canonicalUrl, "https://www.foreachtek.com").pathname.replace(/^\/(?:en|es|fr|ko|ru)\//, "/");
  const slug = /^\/products\/probes\/([^/]+)\/?$/.exec(path)?.[1];
  if (!isProbeSlug(slug)) return undefined;
  const chinese = `/products/probes/${slug}/`;
  return getProbeAlternates(chinese, new URL(canonicalUrl, "https://www.foreachtek.com").pathname);
}

export function getProbeAlternates(chinese: string, canonical = chinese) {
  return {
    canonical: canonical.replace(/\/?$/, "/"),
    languages: { "zh-CN": chinese, "en-US": `/en${chinese}`, es: `/es${chinese}`,
      fr: `/fr${chinese}`, ko: `/ko${chinese}`, ru: `/ru${chinese}`, "x-default": chinese },
  };
}
