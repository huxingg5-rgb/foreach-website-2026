// Catalogue pages share a hardware family and its ordering codes.
export const hmd3Slug = "hmd3-30mm-solenoid-syringe-pump";
export const hmd6Slug = "hmd6-60mm-solenoid-syringe-pump";
export const hmd6SingleSlug = "hmd6-single-channel-solenoid-syringe-pump";
export const hmd6EightSlug = "hmd6-8-channel-solenoid-syringe-pump";

export const hmdProducts = [
  { model: "hmd3", legacy: hmd3Slug, base: hmd3Slug, family: "HMD3", stroke: 30, channels: ["1"] },
  { model: "hmd6-single-channel", legacy: hmd6SingleSlug, base: hmd6Slug, family: "HMD6", stroke: 60, channels: ["1"] },
  { model: "hmd6", legacy: hmd6Slug, base: hmd6Slug, family: "HMD6", stroke: 60, channels: ["2", "3", "4", "6"] },
  { model: "hmd6-8-channel", legacy: hmd6EightSlug, base: hmd6Slug, family: "HMD6", stroke: 60, channels: ["8"] },
] as const;

export type HmdProduct = typeof hmdProducts[number];

export function getHmdProduct(slug: string) {
  return hmdProducts.find(p => p.legacy === slug || p.model === slug);
}
