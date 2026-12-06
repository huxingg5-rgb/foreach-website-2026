type FlangedFittingIntro = Record<"zh" | "en", readonly string[]>;

const introductions: Partial<Record<string, FlangedFittingIntro>> = {
  HF: {
    zh: [
      "HF 系列是标准型法兰翻边接头，采用纵向滚花头部，头部直径为 8.2 mm，接头总长为 20.5 mm。适用于分析仪器和自动化液路设备中泵、阀及液路模块的硬管连接。配套端口须具备与接头匹配的螺纹和平底密封面。",
      "接头主体可选 PEEK、PVDF 或 PPS，螺纹可选 M6×1 或 1/4-28 UNF，适配外径为 1.6、2.0、2.5、3.0 或 3.2 mm 的硬管。接头可单独选购，也可搭配支承垫片选购。根据螺纹规格和实际管外径，可选配不锈钢、PEEK 或 PTFE 垫片。",
      "接头、配套支承垫片和已翻边的硬管可装配成法兰翻边硬管组件。拧紧接头时，垫片支撑管端翻边，使其压紧在端口的平底密封面上。",
    ],
    en: [
      "The HF Series is a standard flanged tube end fitting with a straight-knurled head. Its head diameter is 8.2 mm and its overall length is 20.5 mm. It connects rigid tubing to pumps, valves, and fluidic modules in analytical instruments and automated fluid-handling equipment. The receiving port must have a matching thread and a flat sealing face at the bottom.",
      "Fitting bodies are available in PEEK, PVDF, or PPS, with M6×1 or 1/4-28 UNF threads. The series covers tubing outer diameters of 1.6, 2.0, 2.5, 3.0, and 3.2 mm. The fitting can be ordered on its own or with a matching stainless steel, PEEK, or PTFE backing washer. Washer availability depends on the thread and actual tubing outer diameter.",
      "The fitting, matching backing washer, and pre-flanged rigid tubing form a flanged tubing assembly. As the fitting is tightened, the washer supports the tube flange as it is pressed against the port’s sealing face.",
    ],
  },
  HFL: {
    zh: [
      "HFL 系列是短体法兰翻边接头，采用滚花头部，头部直径为 10 mm，接头总长为 16.5 mm。短接头本体适用于分析仪器和自动化液路设备中轴向安装空间有限的硬管连接。配套端口须具备与接头匹配的螺纹和平底密封面。",
      "接头主体为 PVDF，螺纹可选 M6×1 或 1/4-28 UNF，按实际管外径选择 1.6、2.0、2.5、3.0 或 3.2 mm 对应的型号。接头可单独选购，也可搭配支承垫片选购。垫片可按螺纹和管外径选配不锈钢、PEEK 或 PTFE。",
      "接头与配套支承垫片、已翻边的硬管装配后，可组成采用短体接头的法兰翻边硬管组件。",
    ],
    en: [
      "The HFL Series is a short-body flanged tube end fitting with a 10 mm knurled head and an overall length of 16.5 mm. Its short body suits rigid tubing connections with limited axial clearance in analytical instruments and automated fluid-handling equipment. The receiving port must have a matching thread and a flat sealing face at the bottom.",
      "The fitting has a PVDF body and is available with M6×1 or 1/4-28 UNF threads. Select the fitting for the actual tubing outer diameter of 1.6, 2.0, 2.5, 3.0, or 3.2 mm. The fitting can be ordered on its own or with a matching stainless steel, PEEK, or PTFE backing washer, depending on the thread and tubing size.",
      "The fitting combines with a matching backing washer and pre-flanged rigid tubing to form a flanged tubing assembly with a short fitting body.",
    ],
  },
  HF6: {
    zh: [
      "HF6 系列是紧凑型法兰翻边接头，头部直径为 6.4 mm，接头总长为 17.6 mm。较小的头部和较短的本体有助于减少安装占用，适用于分析仪器和自动化液路模块中端口间距较小的硬管连接。配套端口须具备与接头匹配的螺纹和平底密封面。",
      "接头主体可选 PEEK、PVDF 或 PPS，螺纹可选 M6×1 或 1/4-28 UNF，适配外径为 1.6、2.0、2.5、3.0 或 3.2 mm 的硬管。接头可单独选购，也可搭配支承垫片选购。垫片可按螺纹和实际管外径选配不锈钢、PEEK 或 PTFE。",
      "接头与配套支承垫片、已翻边的硬管装配后，可组成适合紧凑端口布置的法兰翻边硬管组件。",
    ],
    en: [
      "The HF6 Series is a compact flanged tube end fitting with a 6.4 mm head diameter and an overall length of 17.6 mm. Its small head and short body suit closely spaced ports in analytical instruments and automated fluidic modules. The receiving port must have a matching thread and a flat sealing face at the bottom.",
      "Fitting bodies are available in PEEK, PVDF, or PPS, with M6×1 or 1/4-28 UNF threads. The series covers tubing outer diameters of 1.6, 2.0, 2.5, 3.0, and 3.2 mm. The fitting can be ordered on its own or with a matching stainless steel, PEEK, or PTFE backing washer. Washer availability depends on the thread and actual tubing outer diameter.",
      "The fitting, matching backing washer, and pre-flanged rigid tubing form a compact flanged tubing assembly for closely spaced ports.",
    ],
  },
  HFL6: {
    zh: [
      "HFL6 系列是细头法兰翻边接头。M6×1 和 1/4-28 UNF 规格的头部直径为 6 mm，接头总长为 20 mm。6-40 UNF 微型规格的本体直径为 4.2 mm，总长为 9 mm。适用于分析仪器和自动化液路设备中端口周围空间有限的硬管连接。配套端口须具备与所选接头匹配的螺纹和平底密封面。",
      "M6×1 和 1/4-28 UNF 规格采用 PPS 主体。M6×1 适配外径为 1.6、2.0、3.0 或 3.2 mm 的硬管，1/4-28 UNF 适配 2.5、3.0 或 3.2 mm。6-40 UNF 微型款采用 PEEK 主体，适配 1.6 mm 外径硬管。接头可单独选购，也可搭配支承垫片选购。垫片按螺纹和实际管外径选配，6-40 UNF 微型款的翻边方案配用 WS-27 不锈钢支承垫片。",
      "选定接头和配套垫片后，与已翻边的硬管装配，可组成相应规格的法兰翻边硬管组件。",
    ],
    en: [
      "The HFL6 Series is a slim-head flanged tube end fitting. The M6×1 and 1/4-28 UNF versions have a 6 mm head diameter and an overall length of 20 mm. The miniature 6-40 UNF version has a 4.2 mm body diameter and is 9 mm long. The series suits rigid tubing connections with limited clearance around the port in analytical instruments and automated fluid-handling equipment. The receiving port must have a matching thread and a flat sealing face at the bottom.",
      "The M6×1 and 1/4-28 UNF versions have PPS bodies. M6×1 fits tubing with an outer diameter of 1.6, 2.0, 3.0, or 3.2 mm, and 1/4-28 UNF fits 2.5, 3.0, or 3.2 mm. The miniature 6-40 UNF version has a PEEK body and fits 1.6 mm OD tubing. The fitting can be ordered on its own or with a matching backing washer selected by thread and tubing outer diameter. The miniature 6-40 UNF version uses a WS-27 stainless steel backing washer in the flanged configuration.",
      "The selected fitting and matching backing washer combine with pre-flanged rigid tubing to form a flanged tubing assembly.",
    ],
  },
};

export function getFlangedFittingSeriesIntroduction(series: string, locale: keyof FlangedFittingIntro) {
  return introductions[series.toUpperCase()]?.[locale];
}
