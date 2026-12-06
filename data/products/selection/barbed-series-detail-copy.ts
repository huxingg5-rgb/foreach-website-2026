type BarbedSeriesIntro = Record<"zh" | "en", readonly [string, string, string]>;

const introductions: Partial<Record<string, BarbedSeriesIntro>> = {
  "BT:3通等径": {
    zh: [
      "BT 系列等径 T 型宝塔接头设有两个同轴直通端和一个垂直侧支端，用于在保持主管走向的同时接出一路支管，适合仪器的试剂供液和清洗液路。",
      "三端适配相同内径的软管，可选 1.6、2.4、3.2、4.0、6.4、9.5 和 12.7 mm。主体按规格可选本色 PP 或白色 PA，12.7 mm 规格为本色 PP。提供 C、F、D、V、X 型倒刺，可按软管硬度和装配需求选型。",
      "装配时将三根软管套到对应的倒刺端，为侧支管留出弯曲空间。替换国际厂商的同类型三通时，核对各端软管内径、倒刺轮廓和安装尺寸，再用实际软管确认配合。",
    ],
    en: [
      "BT equal-size barbed tees add a perpendicular branch to a straight run of flexible tubing. They suit reagent supply and wash lines in instruments.",
      "All three ports fit the same tubing ID. Sizes are 1.6, 2.4, 3.2, 4.0, 6.4, 9.5, and 12.7 mm. Body options include natural PP and white PA, depending on size. The 12.7 mm version uses natural PP. C, F, D, V, and X barb profiles are available to suit different tubing hardness and assembly requirements.",
      "Seat the tubing on all three barbs and leave room for the side branch to bend. To replace a comparable tee from an international manufacturer, check the tubing ID, barb profile, and installation dimensions at each end, then verify fit with the intended tubing.",
    ],
  },
  "BT:3通异径": {
    zh: [
      "BT 系列变径 T 型宝塔接头用于在主管上接出不同管径的侧支管，也有在一侧直通端过渡管径的规格。",
      "侧支端可选 1.6、2.4、3.2 和 6.4 mm 适配内径，直通端另有 9.5 mm 规格。主体按规格可选本色 PP 或白色 PA。已确认的倒刺轮廓包括 D 型和 V 型，可结合各端软管硬度选择配合规格。",
      "装配前按图纸识别两个直通端与侧支端。用于替换国际厂商的同类型三通时，逐端核对尺寸和轮廓，并用实际软管试装。",
    ],
    en: [
      "BT reducing barbed tees connect a perpendicular branch to a straight tubing run. Depending on the configuration, the change in tubing size is at the branch or at one of the in-line ports.",
      "Branch sizes fit tubing IDs of 1.6, 2.4, 3.2, and 6.4 mm. The in-line ports also have a 9.5 mm option. Body options include natural PP and white PA, depending on size. Verified barb profiles include D and V, with fit determined by the tubing hardness at each port.",
      "Use the fitting drawing to identify the branch and both in-line ports before assembly. To replace a comparable international fitting, check the dimensions and profile at each port and verify fit with the intended tubing.",
    ],
  },
  "BL:2通等径": {
    zh: [
      "BL 系列等径宝塔弯头用于让同一规格的软管转向 90°，适合沿机箱拐角和隔板边缘布管。",
      "两端适配相同内径的软管，可选 1.6、2.4、3.2、4.0、6.4、9.5 和 12.7 mm。主体按规格可选本色 PP 或白色 PA，12.7 mm 规格为本色 PP。提供 F、D、V 型倒刺，可按软管硬度和装配需求选型。",
      "装配时确认两个出管方向，并预留插管空间。替换国际厂商的同类型弯头时，核对两端软管内径、倒刺轮廓及弯头外形尺寸，再确认实际装配效果。",
    ],
    en: [
      "BL equal-size barbed elbows turn a flexible tubing line through 90°. They suit routing around enclosure corners and along panel edges.",
      "Both ports fit the same tubing ID. Sizes are 1.6, 2.4, 3.2, 4.0, 6.4, 9.5, and 12.7 mm. Body options include natural PP and white PA, depending on size. The 12.7 mm version uses natural PP. F, D, and V barb profiles offer options for different tubing hardness and assembly requirements.",
      "Check the direction of both tubing runs and leave room to seat the tubing. When replacing a comparable international elbow, verify the tubing ID, barb profile, and overall dimensions before checking fit.",
    ],
  },
  "BL:2通异径": {
    zh: [
      "BL 系列变径宝塔弯头在同一处完成 90° 转向和管径过渡，适合两段不同内径的软管在拐角处对接。",
      "可选软管内径组合为 1.6 × 2.4、1.6 × 3.2 和 2.4 × 3.2 mm。两端均采用 D 型倒刺，主体按规格可选本色 PP 或白色 PA。选型时结合两侧软管的硬度和壁厚核对配合。",
      "装配后检查软管在弯头附近是否折扁或受拉。替换国际厂商的同类型弯头时，核对两端尺寸、倒刺轮廓和出管方向，并用实际软管确认装配。",
    ],
    en: [
      "BL reducing barbed elbows join different tubing IDs while turning the line through 90°. They suit connections where the size change occurs at a corner.",
      "Tubing ID pairs are 1.6 × 2.4, 1.6 × 3.2, and 2.4 × 3.2 mm. Both ends use D-profile barbs. Body options include natural PP and white PA, depending on size. Check fit against the hardness and wall thickness of both tubes.",
      "After assembly, check for kinks or sideways pull near the elbow. To replace a comparable international fitting, verify both end sizes, barb profiles, and tubing direction, then confirm fit with the intended tubing.",
    ],
  },
  "BY:3通等径": {
    zh: [
      "BY 系列等径 Y 型宝塔接头由一个公共端和两个斜向支路组成，可将一路供液分成两路，也可将两路回液汇入一路。",
      "三端适配相同内径的软管，可选 1.6、2.4、3.2、4.0、4.8、6.4、9.5 和 12.7 mm。主体按规格可选本色 PP 或白色 PA，12.7 mm 规格为本色 PP。提供 F、D、V、X 型倒刺，可按软管硬度和装配需求选型。",
      "沿斜向出口布置两条支管，并为各支管留出弯曲空间。替换国际厂商的同类型 Y 接头时，核对三端尺寸、倒刺轮廓和支路布置，再验证实际配合。",
    ],
    en: [
      "BY equal-size barbed Y fittings have one common port and two angled branches. They can split a supply line into two or combine two return lines.",
      "All three ports fit the same tubing ID. Sizes are 1.6, 2.4, 3.2, 4.0, 4.8, 6.4, 9.5, and 12.7 mm. Body options include natural PP and white PA, depending on size. The 12.7 mm version uses natural PP. F, D, V, and X barb profiles are available for different tubing hardness and assembly requirements.",
      "Route the branch tubing along the angled outlets and leave room for both lines to bend. When replacing a comparable international Y fitting, verify all three end sizes, the barb profiles, and the branch layout before checking fit.",
    ],
  },
  "BY:3通异径": {
    zh: [
      "BY 系列变径 Y 型宝塔接头用于连接一根较粗的主管和两根同规格的细支管，可用于分流或汇流。",
      "公共端适配 2.4 或 3.2 mm 内径软管时，两条支路均适配 1.6 mm。公共端适配 6.4 mm 时，两条支路均适配 3.2 mm。三端采用 D 型倒刺，主体按规格可选本色 PP 或白色 PA。装配时分别核对主管和支管的软管硬度及配合。",
      "先识别公共端，再装配两条斜向支管。用于替换国际厂商的同类型 Y 接头时，核对公共端与两个分支端的尺寸和轮廓，并用实际软管确认装配。",
    ],
    en: [
      "BY reducing barbed Y fittings connect one larger common line to two smaller branches of the same size. They can split or combine flow.",
      "Common ports for 2.4 or 3.2 mm ID tubing pair with two 1.6 mm branches. The 6.4 mm common port pairs with two 3.2 mm branches. All three ends use D-profile barbs, with natural PP or white PA bodies depending on size. Check the tubing hardness and fit at the common port and both branches.",
      "Identify the common port before fitting the two branch tubes. For replacement of a comparable international Y fitting, verify the size and profile of all three ends and confirm fit with the intended tubing.",
    ],
  },
  "BA:2通等径": {
    zh: [
      "BA 系列等径直通宝塔接头用于沿同一直线连接两段同规格软管，适合接长软管或更换仪器中的一段液路。",
      "两端适配相同内径的软管，可选 1.6、2.4、3.2、4.0 和 6.4 mm。主体按规格可选本色 PP 或白色 PA。提供 C、F、D 型倒刺，可结合软管硬度和装配需求选型。",
      "将切口平整的软管分别套到两端，检查接头处是否持续受拉。适配尺寸与倒刺轮廓匹配，并经试装确认后，可用于替换国际厂商的同类型直通接头。",
    ],
    en: [
      "BA equal-size barbed unions join two lengths of flexible tubing in line. They suit tubing extensions and replacement of sections of instrument fluid lines.",
      "Both ends fit the same tubing ID. Sizes are 1.6, 2.4, 3.2, 4.0, and 6.4 mm. Body options include natural PP and white PA, depending on size. C, F, and D barb profiles offer choices for different tubing hardness and assembly requirements.",
      "Seat both square-cut tube ends and check that neither line pulls on the union. The fitting can replace a comparable international union once the connection dimensions and barb profile match and fit has been verified.",
    ],
  },
  "BA:2通异径": {
    zh: [
      "BA 系列变径直通宝塔接头用于沿同一直线连接不同内径的软管，适合液路需要过渡管径的位置。",
      "小端适配 1.6、2.4、3.2 或 6.4 mm 内径软管，大端有 2.4 至 12.7 mm 范围内的多种规格。主体按规格可选本色 PP 或白色 PA，1.6 × 2.4 mm 组合另有本色 PVDF。提供 C、F、D、V、X 型倒刺，可按两侧软管硬度和装配需求选型。",
      "将粗细软管分别装到对应的宝塔端。替换国际厂商的同类型变径接头时，分别核对大小两端的适配尺寸、倒刺轮廓和安装尺寸，并验证实际配合。",
    ],
    en: [
      "BA reducing barbed unions join different tubing IDs along a straight run. They suit fluid lines that need a change in tubing size while keeping the same routing direction.",
      "The smaller end fits 1.6, 2.4, 3.2, or 6.4 mm ID tubing. The larger end is available in selected sizes from 2.4 to 12.7 mm. Body options include natural PP and white PA, depending on size. The 1.6 × 2.4 mm combination is also available in natural PVDF. C, F, D, V, and X barb profiles provide options for different tubing hardness and assembly requirements.",
      "Seat each tube on its corresponding barb. To replace a comparable international reducing union, verify the tubing ID, barb profile, and installation dimensions at both ends, then confirm fit.",
    ],
  },
  "BBL:单端堵头": {
    zh: [
      "BBL 系列宝塔堵头采用单端倒刺结构，用于封闭预留或暂时停用的软管末端。",
      "封堵端采用 D 型倒刺，可选规格适配 1.6、2.4 和 3.2 mm 内径软管。主体按规格可选本色 PP 或白色 PA。选型时结合软管硬度和壁厚确认封堵配合。",
      "将堵头插入平切的软管端部，确认装到位。替换国际厂商的同类型堵头时，核对封堵端尺寸和倒刺轮廓，并在实际使用条件下检查密封和固定效果。",
    ],
    en: [
      "BBL barbed tubing plugs close the end of a spare or temporarily unused flexible tubing line.",
      "The plug uses a single D-profile barb and is available for 1.6, 2.4, and 3.2 mm ID tubing. Body options include natural PP and white PA, depending on size. Check fit against the tubing hardness and wall thickness.",
      "Seat the plug in a square-cut tube end. To replace a comparable international plug, verify the end dimensions and barb profile, then check sealing and retention under the intended operating conditions.",
    ],
  },
};

export function getBarbedSeriesIntroduction(family: string, ports: string, locale: keyof BarbedSeriesIntro) {
  return introductions[`${family}:${ports}`]?.[locale];
}
