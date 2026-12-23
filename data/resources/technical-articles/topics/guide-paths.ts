import { getTopicPath, pumpDirectoryPath, pumpInstallationPath } from "./diaphragm-pump";
import { guideLabels } from "./guide-labels";
import type { TopicIndex, TopicLocale } from "./topic-copy";

export { pumpDirectoryPath, pumpInstallationPath };

export function getPumpDirectoryPath(locale: TopicLocale, installation = false) {
  return (locale === "zh-CN" ? "" : "/" + locale) + (installation ? pumpInstallationPath : pumpDirectoryPath);
}

export function getPumpGuides(locale: TopicLocale, index: TopicIndex) {
  const labels = guideLabels[locale];
  return [
    { key: "selection", href: getTopicPath(locale), title: index.title, summary: index.summary },
    { key: "installation", href: getPumpDirectoryPath(locale, true), title: labels.installation, summary: labels.summary },
  ] as const;
}
