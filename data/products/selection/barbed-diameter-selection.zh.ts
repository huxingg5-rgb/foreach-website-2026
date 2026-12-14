import barbedDetails from "@/data/products/generated/fittings/barbed-fittings/detail/index.json";
import type { FITTING_PUBLISHED_PRODUCTS } from "./fitting-publication.generated";
import type { CataloguePhotoMatte } from "@/components/products/selection/CatalogueMatteImage";
import { getFittingSubgroupHref, greyCatalogueBackground } from "./fitting-group-selection.zh";

type PublishedProduct = (typeof FITTING_PUBLISHED_PRODUCTS)[number];

const imageRoot = "/images/products/fittings/barbed-fittings/";
type BarbedFormPhoto = { filename: string; matte: CataloguePhotoMatte };

type BarbedShape = {
  name: string;
  end: string;
  nameEn: string;
  equal: string;
  reducing: string;
  photos: Record<"equal" | "reducing", BarbedFormPhoto>;
};
const portFormByCode = new Map(barbedDetails.map(detail => [
  detail.productCode,
  detail.specs.find(spec => spec.label === "接口形式")?.value,
]));

const shapes: Readonly<Partial<Record<string, BarbedShape>>> = {
  tee: {
    name: "T 型", end: "倒刺接头", nameEn: "Tee Barbed Fittings",
    photos: {
      equal: {
        filename: "equal-tee-barbed-fittings-seven-piece-mixed-lineup.webp",
        matte: { shadow: 32, shadowReach: 0.03, edge: 51, opaque: 78, strength: 0.57, blur: 0.006, scale: 1.13, subjectTone: "barbed" },
      },
      reducing: {
        filename: "aab-reducing-tee-barbed-fittings-mixed-material-group.webp",
        matte: { shadow: 33, shadowReach: 0.03, edge: 56, opaque: 77, strength: 0.6, blur: 0.005, scale: 1.15, subjectTone: "barbed" },
      },
    },
    equal: "三个接管端适配相同内径的软管，用于 T 形分支。",
    reducing: "用于不同内径软管的 T 形连接。分别核对直通两端和侧支路的接管内径。",
  },
  elbow: {
    name: "L 型", end: "倒刺接头", nameEn: "Elbow Barbed Fittings",
    photos: {
      equal: {
        filename: "elbow-barbed-fittings-size-lineup.webp",
        matte: { shadow: 0, edge: 38, opaque: 87, strength: 0.36, blur: 0.009, scale: 1.32, subjectTone: "barbed" },
      },
      reducing: {
        filename: "reducing-elbow-barbed-fittings-mixed-material-group.webp",
        matte: { shadow: 35, shadowReach: 0.03, edge: 57, opaque: 91, strength: 0.74, blur: 0.006, scale: 1.33, subjectTone: "barbed" },
      },
    },
    equal: "两端适配相同内径的软管，用于直角转向。",
    reducing: "两端适配不同内径的软管，用于直角转向时的口径过渡。",
  },
  y: {
    name: "Y 型", end: "倒刺接头", nameEn: "Y Barbed Fittings",
    photos: {
      equal: {
        filename: "y-equal-barbed-fittings-six-piece-dark-lineup.webp",
        matte: { shadow: 62, shadowReach: 0.03, edge: 88, opaque: 123, strength: 0.55, blur: 0.006, scale: 1.02, subjectTone: "barbedY" },
      },
      reducing: {
        filename: "y-reducing-barbed-fittings-mixed-material-group.webp",
        matte: { shadow: 60, shadowReach: 0.03, edge: 83, opaque: 116, strength: 0.6, blur: 0.006, scale: 1.2, subjectTone: "barbedY" },
      },
    },
    equal: "三个接管端适配相同内径的软管，用于 Y 形分支。",
    reducing: "用于不同内径软管的 Y 形连接。分别核对主端和两个支路的接管内径。",
  },
  straight: {
    name: "I 型", end: "直通倒刺接头", nameEn: "Straight Barbed Fittings",
    photos: {
      equal: {
        filename: "equal-straight-barbed-fittings-mixed-lineup-dark.webp",
        matte: { shadow: 26, shadowReach: 0.03, edge: 41, opaque: 70, strength: 0.62, blur: 0.007, scale: 1.03, subjectTone: "barbedClear" },
      },
      reducing: {
        filename: "straight-reducing-barbed-fittings-black-background-group.webp",
        matte: { shadow: 28, shadowReach: 0.03, edge: 46, opaque: 74, strength: 0.59, blur: 0.006, scale: 1, subjectTone: "barbedClear" },
      },
    },
    equal: "用于相同内径软管之间的直线连接。",
    reducing: "用于不同内径软管之间的直线过渡。按两端实际接管内径选型。",
  },
};

const diameterForms = [
  { id: "equal", spec: "等径", name: "等径" },
  { id: "reducing", spec: "异径", name: "变径" },
] as const;

export function getBarbedDiameterGroupTitleEn(groupTitle: string, form: string) {
  return `${form === "equal" ? "Equal-Size" : "Reducing"} ${groupTitle}`;
}

export function getBarbedDiameterGroups(group: string, products: readonly PublishedProduct[]) {
  const shape = shapes[group];
  if (!shape) return [];

  const groups = diameterForms.flatMap(form => {
    const matches = products.filter(product => portFormByCode.get(product.productCode)?.endsWith(form.spec));
    const representative = matches[0];
    if (!representative) return [];
    const name = `${shape.name}${form.name}${shape.end}`;
    const photo = shape.photos[form.id];
    const galleryCover = `${imageRoot}photos/${photo.filename}`;

    return [{
      slug: form.id,
      name,
      description: shape[form.id],
      href: getFittingSubgroupHref("barbed-fittings", group, form.id),
      image: {
        src: `${imageRoot}selection/${group}-${form.id}-photo-cover.webp`,
        alt: `${name}系列实拍合照`,
      },
      imageAltEn: `${getBarbedDiameterGroupTitleEn(shape.nameEn, form.id)} family photo`,
      photoBackground: greyCatalogueBackground,
      photoMatte: photo.matte,
      galleryCover,
      models: matches.map(product => ({
        name: product.foreachModel,
        href: product.detailHref.replace(/\/?$/, "/"),
        productCode: product.productCode,
      })),
    }];
  });

  return groups.reduce((total, item) => total + item.models.length, 0) === products.length ? groups : [];
}
