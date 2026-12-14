import Image, { type ImageProps } from "next/image";
import { useId } from "react";
import {
  getCatalogueContactShadow,
  getCatalogueDetailMask,
  getWhiteBodyMask,
  type CatalogueDetailMask,
} from "@/data/products/selection/fitting-catalogue-masks";

export type CataloguePhotoMatte = {
  // sRGB levels bracketing the tabletop, in the original photo's 0–255 range.
  // A zero shadow level denotes a pure black cutout with no recorded cast shadow.
  shadow: number;
  edge: number;
  opaque: number;
  blur: number;
  strength: number;
  scale?: number;
  detailMask?: CatalogueDetailMask;
  shadowReach?: number;
  subjectTone?: keyof typeof subjectCurves;
};

// Lift midtones on the two translucent thread-to-barb fittings. Keep the
// original lower end of the curve and taper the lift to zero at white.
const threadBarbCurve = Array.from({ length: 33 }, (_, level) => {
  const original = level / 32;
  const adjusted = ((original - 0.5) * 1.15 + 0.5) * 1.07;
  const base = Math.min(1, Math.max(original, adjusted));
  const tone = Math.max(0, (base - 0.35) / 0.65);
  return base + 0.4 * tone * (1 - tone);
}).join(" ");

// Sample the two adapter curves at equal sRGB intervals. The T fitting is
// the brightness reference, so its original photo needs no correction.
const subjectCurves = {
  threadBarb: threadBarbCurve,
  yAdapter: [0, 32, 140, 178, 204, 225, 240, 249, 255].map(v => v / 255).join(" "),
  bulkheadAdapter: [0, 32, 131, 169, 199, 217, 235, 248, 255].map(v => v / 255).join(" "),
  // Lift grey and cream bodies while retaining detail in white plastic.
  quickConnect: [0, 32, 69, 110, 146, 179, 207, 233, 255].map(v => v / 255).join(" "),
  // The 4:3 barbed fitting covers mix clear plastic with opaque white parts.
  barbed: [0, 47, 91, 123, 151, 177, 203, 224, 246].map(v => v / 255).join(" "),
  barbedClear: [0, 54, 109, 139, 169, 189, 205, 222, 246].map(v => v / 255).join(" "),
  barbedY: [0, 32, 76, 109, 143, 171, 199, 222, 245].map(v => v / 255).join(" "),
};

// Convert luminance to opacity. A descending interval extracts the cast shadow.
function alphaMatrix(start: number, end: number, strength = 1) {
  const factor = strength / (end - start);
  const rgb = [0.2126, 0.7152, 0.0722].map(weight => weight * 255 * factor);
  return `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${rgb.join(" ")} ${-start * factor} 0`;
}

function shadowMatrix(opacity: number) {
  return `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${opacity} 0`;
}

export default function CatalogueMatteImage({ matte, ...image }: ImageProps & { matte: CataloguePhotoMatte }) {
  const id = "photo-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const { edge, opaque, shadow, strength, blur, detailMask, shadowReach, subjectTone } = matte;
  const curve = subjectTone && subjectCurves[subjectTone];
  const partColor = !curve ? "SourceGraphic" : shadowReach ? "tonedParts" : "brighter";
  const silhouette = detailMask ? "allParts" : "lightParts";
  const isBulkheadAdapter = detailMask === "adapter-nut";
  const isQuickConnect = detailMask?.startsWith("quick-");
  const isBarbedCover = subjectTone?.startsWith("barbed");
  const whiteBodyMask = detailMask && getWhiteBodyMask(detailMask);
  const contactShadow = detailMask && getCatalogueContactShadow(detailMask);
  return (
    <>
      <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <filter id={id} x="0" y="0" width="100%" height="100%"
            primitiveUnits="objectBoundingBox" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" values={alphaMatrix(edge, opaque)} result="lightParts" />
            {detailMask && (
              <>
                <feImage href={getCatalogueDetailMask(detailMask)} x="0" y="0" width="100%" height="100%" result="darkParts" />
                <feComposite in="darkParts" in2="lightParts" operator="over" result="allParts" />
              </>
            )}
            {shadow === 0 ? (
              <>
                <feOffset in={silhouette} dx={-0.003} dy={0.012} result="cast" />
                <feColorMatrix in="cast" values={shadowMatrix(strength)} result="shade" />
              </>
            ) : (
              <feColorMatrix in="SourceGraphic" values={alphaMatrix(shadow, 0, strength)} result="shade" />
            )}
            <feGaussianBlur in="shade" stdDeviation={blur} result="shadow" />
            {/* Exclude uneven tabletop lighting away from the actual parts. */}
            {shadowReach && (
              <>
                <feGaussianBlur in={silhouette} stdDeviation={shadowReach} result="nearby" />
                <feComponentTransfer in="nearby" result="shadowArea">
                  <feFuncA type="linear" slope="6" />
                </feComponentTransfer>
                <feComposite in="shadow" in2="shadowArea" operator="in" result="localShadow" />
              </>
            )}
            {curve && (
              <feComponentTransfer in="SourceGraphic" result="brighter">
                <feFuncR type="table" tableValues={curve} />
                <feFuncG type="table" tableValues={curve} />
                <feFuncB type="table" tableValues={curve} />
              </feComponentTransfer>
            )}
            {curve && shadowReach && (
              <>
                {/* Exclude protected details such as metal, buttons and dark seals. */}
                {detailMask && <feComposite in="shadowArea" in2="darkParts" operator="out" result="plasticArea" />}
                <feComposite in="brighter" in2={detailMask ? "plasticArea" : "shadowArea"} operator="in" result="plastic" />
                {whiteBodyMask && (
                  <>
                    <feImage href={whiteBodyMask} x="0" y="0" width="100%" height="100%" result="whiteBodies" />
                    <feComposite in="plastic" in2="whiteBodies" operator="out" result="balancedPlastic" />
                  </>
                )}
                <feComposite in={whiteBodyMask ? "balancedPlastic" : "plastic"} in2="SourceGraphic" operator="over" result="tonedParts" />
              </>
            )}
            <feComposite in={partColor} in2={silhouette} operator="in" result="parts" />
            {isBulkheadAdapter && (
              <>
                {/* Keep fine thread shadows only where the original photo casts shade. */}
                <feOffset in={silhouette} dx={-0.014} dy={0.021} result="threadOffset" />
                <feGaussianBlur in="threadOffset" stdDeviation={0.004} result="threadEdge" />
                <feComposite in="shade" in2="threadEdge" operator="in" result="threadShadow" />
              </>
            )}
            {(isQuickConnect || isBarbedCover) && (
              <>
                {/* A faint, close shadow bridges each contact patch to the softer cast shadow. */}
                <feOffset in={silhouette} dy={isBarbedCover ? 0.006 : 0.008} result="underParts" />
                <feGaussianBlur in="underParts" stdDeviation={isBarbedCover ? 0.004 : 0.006} result="softEdge" />
                <feColorMatrix in="softEdge" values={shadowMatrix(isBarbedCover ? 0.32 : 0.15)} result="edgeShadow" />
              </>
            )}
            {contactShadow && <feImage href={contactShadow} x="0" y="0" width="100%" height="100%" result="contactShadow" />}
            <feMerge>
              <feMergeNode in={shadowReach ? "localShadow" : "shadow"} />
              {isBulkheadAdapter && <feMergeNode in="threadShadow" />}
              {(isQuickConnect || isBarbedCover) && <feMergeNode in="edgeShadow" />}
              {contactShadow && <feMergeNode in="contactShadow" />}
              <feMergeNode in="parts" />
            </feMerge>
          </filter>
        </defs>
      </svg>
      <Image {...image} alt={image.alt} style={{
        ...image.style,
        filter: `url(#${id})`,
        // Exclude the letterbox seams of the 4:3 covers inside the square frame.
        clipPath: isBarbedCover ? "inset(14.5% 1%)" : shadowReach ? "inset(1%)" : undefined,
      }} />
    </>
  );
}
