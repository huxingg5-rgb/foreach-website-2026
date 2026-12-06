type ThreadToBarbedIntro = {
  zh: readonly [string, string, string];
  en: readonly [string, string, string];
};

export const threadToBarbedDetailCopy: Record<
  "thread-seal" | "bottom-seal" | "elbow" | "swivel" | "female-thread",
  ThreadToBarbedIntro
> = {
  "thread-seal": {
    zh: [
      "SA 系列外螺纹转宝塔直通接头用于将泵、阀或歧管的内螺纹端口直线接入软管液路。设备端在螺牙配合处密封，软管端套接宝塔。",
      "1/4-28 UNF 款适配内径 1.6、2.4、3.2、4.0 或 4.8 mm 的软管，10-32 UNF 款适配 3.2 mm，X32（3.4 锥螺纹）款适配 2.4 或 3.2 mm。主体按规格可选本色 PP 或白色 PA，已发布规格含 F 型和 D 型倒刺。",
      "先核对设备端口图纸，再按型号的装配要求使用 PTFE 生料带或相容的螺纹密封胶。软管端应完全套过倒刺峰部，并在使用条件下确认两侧连接的密封。",
    ],
    en: [
      "SA straight male-thread-to-barb fittings connect a female-threaded port on a pump, valve, or manifold to flexible tubing. The device end seals at the threads and the tubing seats over the barb.",
      "The 1/4-28 UNF versions fit tubing IDs of 1.6, 2.4, 3.2, 4.0, or 4.8 mm. The 10-32 UNF versions fit 3.2 mm ID tubing, and the X32 tapered-thread versions fit 2.4 or 3.2 mm. The catalogue designates the X32 thread as 3.4. Depending on the model, the body is natural PP or white PA, with F or D barb profiles.",
      "Check the equipment port drawing first, then use PTFE thread seal tape or a compatible thread sealant as specified for the model. Seat the tubing past the barb crest and verify sealing at both ends under the intended operating conditions.",
    ],
  },
  "bottom-seal": {
    zh: [
      "SB 标准型和 SBS 短型接头将平底螺纹端口直连软管。旋紧螺纹后，接头底面与端口密封面压合。轴向安装空间有限时，可核对 SBS 短型的适配性。",
      "SB 的 M5×0.8 款采用本色 PP 或白色 PA，适配软管内径 1.6、2.4、3.2 或 4.0 mm。黑色 POM 的 SB 款中，M6×1 适配 2.4 或 4.0 mm，1/4-28 UNF 适配 1.6 或 4.0 mm。SBS 采用 M6×1 和 D 型倒刺，适配 2.4 或 3.2 mm，主体可选本色 PP 或白色 PA。",
      "对照图纸确认端口底面、螺纹深度和接头伸入长度，让两个密封面在正确位置接触。装配时清洁并保护配合底面，再核对软管是否装到位。",
    ],
    en: [
      "SB standard and SBS short-body fittings connect flat-bottom threaded ports directly to flexible tubing. Tightening the thread seats the face of the fitting against the port bottom. Check the short-body SBS dimensions where axial space is limited.",
      "SB M5×0.8 versions come in natural PP or white PA for 1.6, 2.4, 3.2, or 4.0 mm ID tubing. Black POM SB versions fit 2.4 or 4.0 mm ID tubing with M6×1 threads, and 1.6 or 4.0 mm with 1/4-28 UNF threads. SBS uses an M6×1 thread and a D-profile barb for 2.4 or 3.2 mm ID tubing, with natural PP or white PA bodies.",
      "Use the drawing to check the port bottom, thread depth, and fitting reach so the sealing faces meet at the correct depth. Keep both faces clean and check that the tubing seats fully during assembly.",
    ],
  },
  elbow: {
    zh: [
      "SAL 系列 90° 螺纹转宝塔弯头将软管从设备螺纹端口向侧面引出，适合液路在端口处改变方向。设备端在螺牙配合处密封。",
      "外螺纹可选 10-32 UNF 或 1/4-28 UNF，两种螺纹均有适配 1.6 或 3.2 mm 内径软管的规格。软管端采用 D 型倒刺，主体可选本色 PP 或白色 PA。",
      "装配前核对安装高度、侧向伸出和软管的弯曲空间。按对应螺纹密封要求安装，并在锁紧后确认实际出管朝向。",
    ],
    en: [
      "SAL 90° male-thread-to-barb elbows route flexible tubing to the side of a threaded equipment port. The device end seals at the threads.",
      "Both the 10-32 UNF and 1/4-28 UNF male-thread versions are available for 1.6 or 3.2 mm ID tubing. They use D-profile barbs with natural PP or white PA bodies.",
      "Check the required height, side clearance, and room for the tubing to bend. Follow the thread-sealing procedure for the selected fitting and confirm the tubing direction after tightening.",
    ],
  },
  swivel: {
    zh: [
      "SBR 系列是可旋转的外螺纹转宝塔直通接头。外部旋拧件与内部接管杆分开，便于安装时调整软管端的位置，设备端采用底面密封。",
      "外螺纹为 1/4-28 UNF，适配内径 1.6、2.4 或 3.2 mm 的软管，主体为本色 PP。",
      "装配前核对端口底面和螺纹深度，并留出操作旋拧件的空间。锁紧后检查底面密封和软管走向。",
    ],
    en: [
      "SBR swivel male-thread-to-barb fittings connect a threaded port directly to flexible tubing. A separate threaded outer part allows the tubing end to be adjusted during assembly. The device end seals against the flat port bottom.",
      "The fittings have 1/4-28 UNF male threads and natural PP bodies. Barb sizes fit 1.6, 2.4, or 3.2 mm ID tubing.",
      "Check the port bottom and thread depth and allow room to turn the outer part. Once tightened, verify the face seal and the tubing position.",
    ],
  },
  "female-thread": {
    zh: [
      "SC 系列内螺纹转宝塔接头用于将匹配的外螺纹端转接到软管，常用于硬管接头与软管液路之间的连接。",
      "1/4-28 UNF 内螺纹款采用 D 型倒刺，适配内径 1.6、2.4 或 3.2 mm 的软管。M6×1 内螺纹款适配 1.6 或 3.2 mm 内径软管。主体为本色 PP。",
      "同时核对外螺纹件的规格、配合密封面和密封组件。按外螺纹侧的实际装配要求连接，再将软管套入对应的倒刺接管端。",
    ],
    en: [
      "SC female-thread-to-barb fittings connect a mating male-threaded part to flexible tubing. They commonly join a rigid-tubing fitting to a flexible tubing line.",
      "The 1/4-28 UNF female-thread versions use D-profile barbs for 1.6, 2.4, or 3.2 mm ID tubing. The M6×1 female-thread versions fit 1.6 or 3.2 mm ID tubing. All versions have natural PP bodies.",
      "Check the mating part's thread, sealing face, and seal components. Assemble the threaded connection as specified for the mating part, then seat the flexible tubing over the barb.",
    ],
  },
};