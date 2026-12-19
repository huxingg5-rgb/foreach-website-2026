import type {
  ProductSelectionFilterLabel,
  ProductSelectionProduct,
} from "./types";
import { getSyringeModelPath, hldProducts } from "./syringe-pump-routes";
import { hmd6EightChannelImages, hmd6SingleCard } from "../detail/syringe-pump-images";
import { hmdProducts, type HmdProduct } from "./hmd-products";
import { hmdLocales } from "./hmd-page-copy";
import { getSyringePageCopy } from "./syringe-pump-page-copy";

type SyringeProduct = HmdProduct | (typeof hldProducts)[number];

const cardImages: Record<SyringeProduct["model"], string> = {
  hmd3: "/images/products/pumps/syringe-pumps/foreach-hmd3-solenoid-valve-syringe-pump-front-side.webp",
  "hmd6-single-channel": hmd6SingleCard,
  hmd6: "/images/products/pumps/syringe-pumps/foreach-hmd6-4-channel-syringe-pump-front-side.webp",
  "hmd6-8-channel": hmd6EightChannelImages[0],
  hld3: "/images/products/pumps/syringe-pumps/foreach-hld3-rotary-valve-syringe-pump-front-side.webp",
  hld6: "/images/products/pumps/syringe-pumps/foreach-hld6-rotary-valve-syringe-pump-front-side.webp",
};

function syringeCard(product: SyringeProduct, index: number): ProductSelectionProduct {
  const { legacy, model, stroke } = product;
  const cardTitle: Record<string, string> = {};
  const cardSubtitle: Record<string, string> = {};
  for (const locale of hmdLocales) {
    const copy = getSyringePageCopy(legacy, locale)!;
    cardTitle[locale] = copy.cardHeading;
    cardSubtitle[locale] = copy.label;
  }
  return {
    productId: legacy,
    categoryId: "pumps",
    productTypeId: "syringe-pump",
    cardTitle,
    cardSubtitle,
    filters: {
      filter01: "valveWays" in product ? "HLD 旋转阀系列注射泵" : "HMD 电磁阀系列注射泵",
      filter02: `${stroke}mm`,
    },
    imagePath: cardImages[model],
    imageCard: cardImages[model],
    detailSlug: legacy,
    detailHref: getSyringeModelPath("zh", legacy)!,
    sortOrder: 1201 + index,
  };
}

export const syringePumpFilterLabels: ProductSelectionFilterLabel[] = [
  {
    categoryId: "pumps",
    productTypeId: "syringe-pump",
    filterKey: "filter01",
    label: {
      zh: "产品类型",
      en: "Product Type",
      es: "Tipo de producto",
      fr: "Type de produit",
      ko: "제품 유형",
      ru: "Тип продукта",
    },
    inputType: "single",
    sortOrder: 10,
    visible: true,
  },
  {
    categoryId: "pumps",
    productTypeId: "syringe-pump",
    filterKey: "filter02",
    label: {
      zh: "行程",
      en: "Stroke",
      es: "Carrera",
      fr: "Course",
      ko: "스트로크",
      ru: "Ход",
    },
    inputType: "single",
    sortOrder: 20,
    visible: true,
  },
];

export const syringePumpSelectionProducts: ProductSelectionProduct[] = [
  ...hmdProducts,
  ...hldProducts,
].map(syringeCard);
