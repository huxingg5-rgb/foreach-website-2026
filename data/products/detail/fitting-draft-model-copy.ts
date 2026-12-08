import { getItalianBarbedFittingContent } from "./barbed-fitting-detail.it";
import { getItalianCompactFittingContent } from "./compact-fitting-detail.it";
import { getItalianFemaleAdapterContent } from "./female-adapter-detail.it";
import { getItalianLuerFittingContent } from "./luer-fitting-detail.it";
import { getItalianQuickConnectFittingContent } from "./quick-connect-detail.it";
import { getItalianThreadToBarbedFittingContent } from "./thread-to-barbed-fitting-detail.it";
import { getHindiBarbedFittingContent } from "./barbed-fitting-detail.hi";
import { getHindiCompactFittingContent } from "./compact-fitting-detail.hi";
import { getHindiFemaleAdapterContent } from "./female-adapter-detail.hi";
import { getHindiLuerFittingContent } from "./luer-fitting-detail.hi";
import { getHindiQuickConnectFittingContent } from "./quick-connect-detail.hi";
import { getHindiThreadToBarbedFittingContent } from "./thread-to-barbed-fitting-detail.hi";
import type { GermanProductDetailContent } from "./product-detail-content.de";

const families: Record<"it" | "hi", Record<string, (model: string) => GermanProductDetailContent | undefined>> = {
  it: {
    "barbed-fittings": getItalianBarbedFittingContent,
    "thread-to-barbed-fittings": getItalianThreadToBarbedFittingContent,
    "luer-fittings": getItalianLuerFittingContent,
    "female-thread-adapters": getItalianFemaleAdapterContent,
    "quick-connect-fittings": getItalianQuickConnectFittingContent,
  },
  hi: {
    "barbed-fittings": getHindiBarbedFittingContent,
    "thread-to-barbed-fittings": getHindiThreadToBarbedFittingContent,
    "luer-fittings": getHindiLuerFittingContent,
    "female-thread-adapters": getHindiFemaleAdapterContent,
    "quick-connect-fittings": getHindiQuickConnectFittingContent,
  },
};

const compactFittings = { it: getItalianCompactFittingContent, hi: getHindiCompactFittingContent };

export function getDraftFittingDetail(locale: "it" | "hi", segments: readonly string[]) {
  const [category, type, model] = segments;
  if (category !== "fittings" || segments.length !== 3) return;
  const catalogue = families[locale];
  return Object.hasOwn(catalogue, type) ? catalogue[type](model) : compactFittings[locale](type, model);
}
