import type { SelectionCartItem } from "@/components/selection-cart/selection-cart.types";
import { getHardTubeRingSeriesHref, getHsf6Part } from "../configurator/hard-tube-ring-series";
import { getPublishedFittingProductByCode } from "./fitting-publication.generated";
import { normalizeFittingSelectionPath } from "./fitting-selection-paths";

export const hardTubeSeriesCopy: Record<string, [title: string, description: string, cardTitle?: string]> = {
  hf: [
    "HF Standard Flanged Tube End Fitting with PEEK, PVDF and PPS Options",
    "Standard flanged tube end fitting available in PEEK, PVDF or PPS. It has an 8.2 mm head and an overall length of 20.5 mm. M6×1 and 1/4-28 UNF versions fit tubing with an OD of 1.6, 2.0, 2.5, 3.0 or 3.2 mm. It pairs with a backing washer and rigid tubing to form a flanged tubing assembly.",
  ],
  hfl: [
    "HFL PVDF Tube Fittings for Flanged Tubing and Flat-Bottom Ports",
    "Short-body PVDF fitting with a 10 mm head and an overall length of 16.5 mm. It comes in M6×1 and 1/4-28 UNF versions for 1.6, 2.0, 2.5, 3.0 or 3.2 mm OD tubing. Its short body suits flanged tubing assemblies with limited axial space at the port.",
  ],
  hf6: [
    "HF6 Compact Flanged Tube End Fittings for Closely Spaced Ports",
    "Compact flanged tube end fitting available in PEEK, PVDF or PPS. It has a 6.4 mm head and an overall length of 17.6 mm. M6×1 and 1/4-28 UNF versions fit tubing with an OD of 1.6, 2.0, 2.5, 3.0 or 3.2 mm. Paired with a backing washer and rigid tubing, its narrow body suits flanged assemblies at closely spaced ports.",
  ],
  hfl6: [
    "HFL6 Slim-Head Flanged Tube End Fittings for Flat-Bottom Ports",
    "The M6×1 and 1/4-28 UNF versions use a PPS body with a 6 mm head and an overall length of 20 mm. The miniature 6-40 UNF version has a PEEK body measuring 4.2 mm in diameter and 9 mm in length and fits 1.6 mm OD tubing. Both designs pair with a backing washer and rigid tubing to form flanged tubing assemblies for flat-bottom ports.",
  ],
  hn: [
    "HN Flangeless Fittings with POM, PEEK, PVDF and PPS Body Options",
    "Standard flangeless fitting with an 8.2 mm head and an overall length of 18.1 mm. It comes in M6×1 and 1/4-28 UNF. PEEK and PVDF models are listed online, and the series specifications also cover POM and PPS. It pairs with a ferrule and rigid tubing to form a flangeless tubing assembly.",
  ],
  hnf: [
    "HNF PVDF Flangeless Fittings for M6×1 or 1/4-28 UNF Fluidic Ports",
    "Short-body PVDF flangeless fitting with a 10 mm head and an overall length of 16.5 mm. Both M6×1 and 1/4-28 UNF versions cover tubing ODs of 1.6, 2.0, 2.5, 3.0 and 3.2 mm. The fitting pairs with a ferrule and rigid tubing for connections with limited axial space.",
  ],
  hn6: [
    "HN6 Compact Flangeless Fittings for Closely Spaced Fluidic Ports",
    "Compact flangeless fitting with a 6.4 mm head and an overall length of 15.5 mm. Listed models use PEEK or PVDF and cover M6×1 and 1/4-28 UNF ports. Its narrow body suits ferrule and rigid tubing assemblies at closely spaced ports.",
  ],
  hnf6: [
    "HNF6 Slim-Head PPS Flangeless Fittings for Rigid Instrument Tubing",
    "Slim-head PPS flangeless fitting with a 6 mm head and an overall length of 20 mm. The series covers M6×1 and 1/4-28 UNF ports. The narrow head leaves more room around the port when assembled with a ferrule and rigid tubing.",
  ],
  hne: [
    "HNE Extended PP Ferrule Fitting with 1/4-28 UNF for 3.2 mm OD Tubing",
    "Extended ferrule fitting with a natural PP body and a 1/4-28 UNF thread. It pairs with a ferrule and 3.2 mm OD rigid tubing to form a flangeless tubing assembly with an extended fitting body.",
  ],
  hne6: [
    "HNE6 Hex-Head PPS Ferrule Fitting with 1/4-28 UNF for 3.2 mm OD Tubing",
    "Compact hex-head ferrule fitting with a black PPS body and a 1/4-28 UNF thread. It pairs with a ferrule and 3.2 mm OD rigid tubing. The hex head provides a grip for a spanner during installation.",
  ],
  hsf6: [
    "HSF6 Super Flangeless Fitting for M6×1 or 1/4-28 UNF Ports",
    "Compression ring fitting with black PPS for M6×1 and black PPS or natural PEEK for 1/4-28 UNF. The illustrated PPS and PEEK bodies are 20 mm and 15.5 mm long respectively. The matching CL-1S kit combines a stainless steel compression sleeve and a PEEK sealing washer for assembly with rigid tubing. Standard assembly sizes cover tubing ODs of 1.6, 2.0, 2.5, 3.0 and 3.2 mm.",
  ],
  "hfl6-u40": [
    "HFL6-U40 6-40 UNF PEEK Compression Ring Fitting for 1.6 mm OD Tubing",
    "Miniature 6-40 UNF fitting with a natural PEEK body measuring 4.2 mm in diameter and 9 mm in length. It pairs with a miniature compression ring kit and 1.6 mm OD rigid tubing to form a compact tubing assembly.",
  ],
  "cl-1": [
    "CL-1 Compression Ring Kit for Rigid Tubing in Instrument Fluidics",
    "Each kit combines a stainless steel compression sleeve and a PEEK sealing washer. CL-1S pairs with HSF6 and covers tubing ODs of 1.6, 2.0, 2.5, 3.0 and 3.2 mm. The miniature CL-1X-16 pairs with HFL6-U40 and 1.6 mm OD tubing.",
  ],
  pnc: [
    "PNC One-Piece PEEK High-Pressure Fitting for 10-32 UNF Coned Ports",
    "One-piece PEEK high-pressure fitting with a 9.15 mm head and an overall length of 20.8 mm. It connects 1.6 mm OD rigid tubing to a matching 10-32 UNF coned port. The listed pressure resistance is 25 MPa.",
    "PNC One-Piece PEEK HPLC Fitting for 10-32 UNF Coned Ports",
  ],
  pnc6: [
    "PNC6 Slim-Head PEEK High-Pressure Fitting for 1.6 mm OD Tubing",
    "Slim-head one-piece PEEK high-pressure fitting with a 7.33 mm head and an overall length of 28.1 mm. It connects 1.6 mm OD rigid tubing to a matching 10-32 UNF coned port. The smaller head reduces radial space around the connection. The listed pressure resistance is 25 MPa.",
    "PNC6 Slim-Head PEEK HPLC Fitting for 10-32 UNF Coned Ports",
  ],
  pnf: [
    "PNF Stainless Steel High-Pressure Ferrule Fitting Kit for 10-32 UNF",
    "High-pressure kit combining a stainless steel fitting and a separate metal ferrule. The head diameter is 7.3 mm and the fitting body is 18.4 mm long. It connects 1.6 mm OD rigid tubing to a matching 10-32 UNF coned port. The listed pressure resistance is 25 MPa.",
    "PNF Stainless Steel HPLC Fitting and Ferrule Kit for 10-32 UNF Coned Ports",
  ],
  pu: [
    "PU High-Pressure Union with Female Threads and a 0.8 mm Bore",
    "Stainless steel high-pressure union with an 8 mm body width and a 0.8 mm flow bore. The 21.8 mm version joins two 10-32 UNF connections. The 18.4 mm version joins a 10-32 UNF connection to a 1/4-28 UNF connection. Both list a pressure resistance of 25 MPa.",
    "PU High-Pressure Union with a 0.8 mm Bore for Analytical Instruments",
  ],
  put: [
    "PUT High-Pressure Tee with Three 10-32 UNF Ports and a 0.5 mm Bore",
    "Stainless steel high-pressure tee with a 23.4 mm body diameter and a 0.5 mm flow bore. Its three 10-32 UNF female ports split one line into two branches or combine two branches into one line. The listed pressure resistance is 25 MPa.",
    "PUT 10-32 UNF High-Pressure Tee with a 0.5 mm Bore for Analytical Instruments",
  ],
  hbl: [
    "Knurled Threaded Port Plug",
    "PVDF port plug with a 9.4 mm knurled head for closing unused fluidic ports in instruments. The M6×1 version is 16.8 mm long, and the 1/4-28 UNF version is 16.5 mm long. Check the thread and sealing surface of the receiving port.",
    "HBL Knurled PVDF Threaded Plug for M6×1 or 1/4-28 UNF Ports",
  ],
  hbl6: [
    "Compact Threaded Port Plug",
    "Compact PPS port plug with a 6.3 mm outside diameter and an overall length of 21.5 mm. It comes in M6×1 and 1/4-28 UNF. The narrow grip suits ports with limited radial clearance. Check port depth and tool access.",
    "HBL6 Slim-Head PPS Threaded Plug for M6×1 or 1/4-28 UNF Ports",
  ],
  hbl6x: [
    "Set-Screw Port Plug",
    "Slotted, set-screw-style PVDF plug with an overall length of 6.5 mm. It comes in M6×1 and 1/4-28 UNF. The short body suits installations with limited axial space. Check the available thread depth and access for a flat-blade tool.",
    "HBL6X Slotted PVDF Threaded Plug for M6×1 or 1/4-28 UNF Ports",
  ],
};

const seriesByTitle = new Map(
  Object.entries(hardTubeSeriesCopy).map(([slug, [title]]) => [title, slug.toUpperCase()]),
);
const hsf6SeriesDetailHref = "/en" + getHardTubeRingSeriesHref("hsf6").replace(/\/+$/, "");

export function getEnglishHardTubeSeriesCartLabel(
  item: Pick<SelectionCartItem, "sourceType" | "bundleRole" | "productName" | "productCode" | "foreachModel" | "detailHref">,
) {
  if (item.sourceType !== "pump-selection" || item.bundleRole === "accessory") return undefined;
  const detailHref = item.detailHref && normalizeFittingSelectionPath(item.detailHref).replace(/\/+$/, "");
  if (detailHref === hsf6SeriesDetailHref) {
    return getHsf6Part(item.foreachModel, item.productCode) ? "HSF6" : undefined;
  }

  const series = seriesByTitle.get(item.productName);
  if (!series || !item.foreachModel.startsWith(series + "-")) return undefined;

  const product = getPublishedFittingProductByCode(item.productCode);
  if (product?.productTypeId !== "hard-tube-fittings" || product.foreachModel !== item.foreachModel) return undefined;
  const englishDetailHref = "/en" + product.detailHref.replace(/\/+$/, "");
  if (detailHref !== englishDetailHref) return undefined;

  return series + " Series";
}
