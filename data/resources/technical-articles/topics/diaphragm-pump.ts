export const pumpDirectoryPath = "/resources/technical-articles/miniature-diaphragm-pumps-topics/";
// Existing article links target chapters in the selection guide.
export const diaphragmTopicPath = pumpDirectoryPath + "selection-and-applications/";
export const pumpInstallationPath = pumpDirectoryPath + "installation-and-commissioning/";
export const diaphragmTopicCover = "/images/products/pumps/diaphragm-pumps/series/images/dpl-diaphragm-pump-series-main.webp";

export function getTopicPath(locale: string) {
  return (locale === "zh-CN" ? "" : "/" + locale) + diaphragmTopicPath;
}
