import copy from "./smtp4-reviewed-page-copy.json";
import { getLocaleFromPathname } from "../../languages";
import { draftLanguages, type DraftLocale } from "../../../lib/i18n/draft-language-identifiers";

export function getReviewedSmtp4Copy(slug: string, pathname: string | null) {
  if (!pathname || (slug !== "smtp4-100ul" && slug !== "smtp4-250ul")) return undefined;

  const segment = pathname.split("/", 2)[1];
  const locale = segment && Object.hasOwn(draftLanguages, segment)
    ? segment as DraftLocale
    : getLocaleFromPathname(pathname);
  return copy[locale === "zh-CN" ? "zh" : locale][slug];
}
