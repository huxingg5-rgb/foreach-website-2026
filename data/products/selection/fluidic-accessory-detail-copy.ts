export const fluidicAccessoryDetailCopy = {
  pmb: {
    zh: [
      "PMB 系列用两端倒刺直通连接仪器面板两侧的软管。接头的挡肩和配套螺母夹持机箱外壳或隔板，中部螺纹用于穿板固定。",
      "现有规格采用 1/4-28 UNF 安装螺纹，两端 D 型倒刺适配相同内径的软管，可选 1.6、2.4 或 3.2 mm。本体可选本色 PP 或白色 PA，配合相应的 PMBSN-U28 螺母使用。",
      "按装配图确认 6.5–7.5 mm 范围内的开孔和不大于 3.5 mm 的板厚。先固定本体再插管，为螺母操作和两侧软管弯曲留出空间，并按实际工况检查软管连接处的密封。",
    ],
    en: [
      "PMB bulkhead hose barb unions connect tubing in a straight run through an instrument panel. The body shoulder and matching nut clamp the enclosure wall or partition, and the center thread serves as the panel mount.",
      "The published versions use a 1/4-28 UNF mounting thread and D-profile barbs at both ends. Choose matching tubing IDs of 1.6, 2.4, or 3.2 mm, with a natural PP or white PA body and a corresponding PMBSN-U28 nut.",
      "Use the assembly drawing to confirm the mounting hole within the 6.5–7.5 mm range and a panel thickness of up to 3.5 mm. Secure the body before seating the tubing. Leave room for the nut and tubing bends, then verify the tube seals under operating conditions.",
    ],
  },
  "inline-filter": {
    zh: [
      "F-PE 管路过滤器串接在仪器液路中，用于在液体进入泵、阀或小流道前拦截颗粒。根据下游部件允许通过的颗粒尺寸选择过滤规格。",
      "现有规格采用 HDPE 滤材和本色 PP 壳体，两端倒刺均适配 3.2 mm 内径软管。可选 40–60 μm 或 80–100 μm 过滤精度。",
      "按对应图纸和流向标识接管，为更换滤器预留空间。使用实际介质，在目标流量下检查初始压降，并结合颗粒负荷确定维护或更换条件。",
    ],
    en: [
      "F-PE inline filters capture particles in instrument fluid lines before they reach downstream pumps, valves, or small passages. Select the filtration range based on the particle size the downstream components can tolerate.",
      "The published versions use HDPE filter media in a natural PP housing. Both hose barbs fit 3.2 mm ID tubing. Filtration ranges of 40–60 μm and 80–100 μm are available.",
      "Follow the model drawing and flow markings when connecting the tubing, and leave space for filter replacement. Check the initial pressure drop using the intended fluid at the target flow rate, then set maintenance or replacement criteria based on particle loading.",
    ],
  },
  "diaphragm-check-valve": {
    zh: [
      "CV-BE 膜片式单向阀用于限制仪器液路中的液体回流。正向压差使膜片开启，反向压差使膜片回座。",
      "现有 CV-BE-32-PP-N 型号采用本色 PP 壳体与 EPDM 膜片，两端倒刺均适配 3.2 mm 内径软管。选型时一起核对壳体和膜片与工作液、清洗液的相容性。",
      "按阀体箭头所示的允许流向安装。在实际工况下分别验证开启压差、目标流量下的压降、反向密封及两端软管连接。",
    ],
    en: [
      "The CV-BE diaphragm check valve limits liquid backflow in instrument fluid lines. Forward differential pressure opens the diaphragm, while reverse differential pressure seats it.",
      "The published CV-BE-32-PP-N uses a natural PP housing and an EPDM diaphragm. Both barbed ends fit 3.2 mm ID tubing. Check both housing and diaphragm materials against the working and cleaning fluids.",
      "Install the valve with the body arrow pointing in the intended flow direction. Verify cracking pressure, pressure drop at the target flow rate, reverse sealing, and both tubing connections under actual operating conditions.",
    ],
  },
} as const;
