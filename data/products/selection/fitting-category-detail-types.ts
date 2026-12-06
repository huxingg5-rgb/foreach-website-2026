import type { LuerPairPreset } from "../configurator/luer-combination";
import type { QuickConnectCategory } from "./quick-connect-collections.zh";

export type FittingCategoryDetailParagraphs = {
  quickConnect: Record<QuickConnectCategory, readonly string[]>;
  luer: Record<LuerPairPreset, readonly string[]>;
};
