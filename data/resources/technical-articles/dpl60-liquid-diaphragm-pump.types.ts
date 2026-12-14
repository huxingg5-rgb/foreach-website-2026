import type { Dpl30ArticleCopy, Dpl30FaqCopy } from "./dpl30-liquid-diaphragm-pump.types";
import type { EngineeringArticleSection } from "./diaphragm-pump-engineering-article.types";

export type Dpl60GuideBody = {
  metadata: Dpl30ArticleCopy["metadata"];
  summary: string;
  introduction: string;
  sections: readonly (EngineeringArticleSection & {
    anchor: string;
    previousAnchor?: string;
  })[];
};

export type Dpl60GuideCopy = Dpl60GuideBody & {
  coverAlt: string;
  models: string;
  modelHeaders: readonly string[];
  swipe: string;
  faq: Dpl30FaqCopy;
};
