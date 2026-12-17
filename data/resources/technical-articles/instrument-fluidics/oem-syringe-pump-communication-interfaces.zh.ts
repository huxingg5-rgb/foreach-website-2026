import { getSyringeModelPath } from "@/data/products/selection/syringe-pump-routes";
import type { DiaphragmPumpEngineeringArticleCopy } from "../diaphragm-pump-engineering-article.types";

export const syringePumpCommunicationModels = [
  "hmd3-30mm-solenoid-syringe-pump",
  "hmd6-60mm-solenoid-syringe-pump",
] as const;

export const syringePumpCommunicationAnchors = [
  "controller-and-pumps",
  "interface-and-protocol",
  "hmd-communication-settings",
  "pump-addresses-and-channels",
  "sample-request",
  "further-reading",
] as const;

const title = "OEM 注射泵通信控制指南：RS-232、RS-485 与 CAN 对比";
const [hmd3, hmd6] = syringePumpCommunicationModels;
const communicationDiagram = "/images/resources/technical-articles/oem-syringe-pump-communication-interfaces/foreach-hmd3-hmd6-rs232-rs485-can-zh-CN.webp";

export const syringePumpCommunicationCopy = {
  metadata: {
    title,
    seoTitle: title + " | FOREACH 恒永达",
    seoDescription: "OEM 注射泵如何选择 RS-232、RS-485 或 CAN？以恒永达 HMD3、HMD6 为例，比较单泵直连、双泵级联和 CAN 接入，结合 RS-485 查询报文说明如何识别泵的忙闲状态、核对错误码并联调加液与清洗时序。",
    coverImage: "/images/resources/technical-articles/oem-syringe-pump-communication-interfaces/foreach-hmd3-rs485-cover.webp",
    coverAlt: "四台恒永达 HMD3 注射泵通过 RS-485 总线连接至同一块主控板",
  },
  deck: "一台分析仪从单泵加液改成双泵加液，主板只留了一路串口，还能分别控制两台泵吗？结合 HMD3 和 HMD6 的通信参数，比较三种接入方案。",
  leadBlocks: [
    {
      type: "paragraph",
      text: "一台分析仪原来只用一台泵加试剂，现在要增加一台清洗泵。主板总共只有一路串口，还能分别控制两台泵吗？",
    },
    {
      type: "paragraph",
      text: "可以。以两台标准配置的 HMD3 为例，主板有 RS-485 时，两台泵可以共用总线，主控按地址分别控制。只有 RS-232 时，主控可先连接第一台泵，两台泵之间再用 RS-485 级联。整机已有 CAN 网络时，还要核对位速率、报文标识符和上电时的通信流程。",
      lead: "可以。",
    },
  ],
  sections: [
    {
      title: "注射泵接入仪器主控，RS-232、RS-485 和 CAN 怎么选？",
      tocLabel: "三种接口怎么选",
      blocks: [
        {
          type: "paragraph",
          text: "单泵加液时，用 RS-232 直连最简单。如果另有一路空闲的 RS-232，新增的清洗泵可以单独接入，原有的单泵控制程序也更容易复用。两台泵共用一个接口时，主控要能按地址区分试剂泵 A 和清洗泵 B。",
        },
        {
          type: "figure",
          src: communicationDiagram,
          alt: "仪器主控通过 RS-232 直连一台 HMD3。两台 HMD3 分别用于加试剂和清洗，共用一路 RS-485。一台四通道 HMD6 与已有模块共用 CAN 总线。",
          width: 2700,
          height: 2994,
          caption: "恒永达 HMD3、HMD6 注射泵通信连接示意图（查看大图）",
          captionHref: communicationDiagram,
          captionDescription: "黑线表示通信路径。主控和已有 CAN 模块为示意模型。",
        },
        {
          type: "table",
          headers: ["主控接口", "典型接法", "增加第二台泵时怎么处理"],
          rows: [
            ["RS-232", "主控与一台泵点对点直连", "另用一个串口，或选用支持泵间级联的配置"],
            ["RS-485", "多台泵共用总线", "核对线制，给每台泵分配不同地址，逐台查询状态"],
            ["CAN", "泵作为节点接入现有网络", "匹配位速率，检查新增节点的报文标识符是否冲突"],
          ],
        },
        {
          type: "subheading",
          title: "主板只有一路 RS-232，怎么再接一台泵？",
        },
        {
          type: "paragraph",
          text: "主控到试剂泵 A 走 RS-232，试剂泵 A 到清洗泵 B 走 RS-485。两台泵分别设址，不能并接在同一对 RS-232 收发线上。",
        },
        {
          type: "figure",
          src: "",
          width: 720,
          height: 300,
          hmdDiagram: "cascade",
          alt: "主控经 RS-232 连接试剂泵 A，A 经 RS-485 连接清洗泵 B。开关 0、1 分别对应字符 1、2。",
          caption: "两台泵分别设址。调整地址开关后，重启泵使新地址生效。",
        },
        {
          type: "notice",
          label: "主板只标了 UART，能直接接泵吗？",
          text: "先看原理图。如果引出的 TX、RX 是微控制器的逻辑电平信号，接到 RS-232 或 RS-485 前还需配套的收发器。仅凭插头外形或 TX、RX 标记无法判断电平是否匹配。",
        },
      ],
    },
    {
      title: "两台 HMD3 共用 RS-485，主控如何查询每台泵的状态？",
      tocLabel: "RS-485 寻址与状态查询",
      blocks: [
        {
          type: "links",
          items: [{
            prefix: "如果 PLC 已经能通过 RS-485 用 ",
            label: "Modbus RTU",
            href: "/resources/technical-articles/modbus-protocol-fluid-control/",
            suffix: " 读取传感器，接入注射泵后可以照用原来的寄存器读写指令吗？下面这两台 HMD3 采用数据终端（DT）协议，主控需要按 ASCII 字符组织指令。即使波特率一致，原来的 Modbus 报文也不能直接沿用。",
          }],
        },
        {
          type: "paragraph",
          text: "主控先向地址 1 的试剂泵 A 发出查询，收到完整应答后，再查询地址 2 的清洗泵 B。两台泵的应答中都用 30 表示主机地址，要靠前一条请求区分这次应答来自哪台泵。用组地址发送控制指令时，泵不返回应答，仍需逐台查询。",
        },
        {
          type: "subheading",
          title: "收到应答，清洗泵就能启动吗？",
        },
        {
          type: "figure",
          src: "",
          width: 720,
          height: 300,
          hmdDiagram: "dt",
          alt: "HMD 系列 RS-485、DT 模式查询示例。主控发送 2F 31 51 52 0D，泵返回 FF 2F 30 40 03 0D 0A。",
          caption: "RS-485 状态查询示例，地址开关为 0，模式为 N0。每格为一个字节，以十六进制显示。",
        },
        {
          type: "paragraph",
          text: "这时要等。请求中的 31 选中 A 泵，51 表示查询字符 Q。应答块从 2F 开始，主机地址 30 后面的 40 表示 A 泵仍忙，且没有报错。图中保留了这组示例的前置字节 FF 和执行字符 R（52）。单独查询 Q 时无需追加 R。",
        },
        {
          type: "paragraph",
          text: "A 泵返回不同状态字时，主控可以这样处理。",
        },
        {
          type: "table",
          headers: ["状态字", "A 泵的状态", "主控如何处理"],
          rows: [
            ["0x40", "忙，无错误", "等待并继续查询 A 泵"],
            ["0x60", "空闲，无错误", "核对本次加液指令和清洗条件"],
            ["0x67", "空闲，未初始化", "暂停流程，检查初始化结果"],
            ["0x69", "空闲，活塞驱动过载", "暂停流程，排查受阻或过载原因"],
          ],
        },
        {
          type: "paragraph",
          text: "判断动作是否结束，要读 Q 查询返回的忙闲位（bit 5）和错误码（bit 0–3）。只检查忙闲位，就会漏掉未初始化、过载等异常。",
        },
      ],
    },
    {
      title: "HMD3 和 HMD6 如何匹配串口参数与 CAN 位速率？",
      tocLabel: "HMD3 与 HMD6 参数",
      blocks: [
        {
          type: "links",
          items: [
            { prefix: "恒永达 ", label: "HMD3 电磁阀注射泵", href: getSyringeModelPath("zh-CN", hmd3)!, suffix: " 和 " },
            { label: "HMD6 电磁阀注射泵", href: getSyringeModelPath("zh-CN", hmd6)!, suffix: " 的标准配置均提供以下速率选项。样机实际启用的速率取决于出厂设置，专用型号的可选范围也可能不同。" },
          ],
        },
        {
          type: "table",
          headers: ["接口", "可选参数", "交付时确认"],
          rows: [
            ["RS-232、RS-485", "9600 或 38400 bit/s，格式为 8N1", "启用的接口、串口速率和各泵地址"],
            ["CAN", "100、125、250、500 kbit/s 或 1 Mbit/s", "位速率、帧格式、标识符和数据字段定义"],
          ],
        },
        {
          type: "paragraph",
          text: "8N1 表示 8 个数据位、无校验、1 个停止位。串口接通后，在 DT 模式下用 ?23 读取软硬件版本，用 ?76 读取当前配置。记下串口速率、CAN 位速率和阀型，换泵时逐项比对。",
        },
        {
          type: "subheading",
          title: "CAN 位速率匹配，为什么泵还在重复发报文？",
        },
        {
          type: "paragraph",
          text: "假设仪器与 HMD6 都设为 500 kbit/s，上电后却反复收到相同的报文。先看时间戳，再看帧 ID。下面这段记录来自地址开关设为 0 的 HMD，连续六帧的标识符都是 0x482。",
        },
        {
          type: "figure",
          src: "",
          width: 720,
          height: 300,
          hmdDiagram: "can",
          alt: "CAN 接收记录中第一帧为 332.771500 秒，第二帧为 332.871500 秒，两次启动请求间隔 100 毫秒。",
          caption: "地址开关为 0 时的启动请求示例。泵地址不同，帧 ID 也会变化。",
        },
        {
          type: "paragraph",
          text: "HMD6 首次通电或系统复位后，每隔 100 ms 发送一次启动请求，直到收到正确回应。若启动请求持续出现，先查主控是否按泵的协议应答，再核对 11 位标识符中的方向、组号、设备号和帧类型。已有 CANopen 主站的仪器也要核对应用层协议。",
        },
        {
          type: "paragraph",
          text: "接入后还要分清两次应答。例如，泵先用空数据帧确认收到动作指令，执行完成且无错误后再返回十六进制数据 20 60。若主控在第一次应答后就切换液路，泵可能仍在运动。",
        },
        {
          type: "subheading",
          title: "更换 HMD3 后，同一条阀指令接通哪条液路？",
        },
        {
          type: "paragraph",
          text: "执行 B 指令时，左侧的两端口阀将端口 1 和 2 接通，注射器与两个端口都断开。右侧的三端口阀则将端口 2 接到注射器。两种阀的 I 指令都接通端口 1 与注射器，O 指令接通的端口却不同。",
        },
        {
          type: "figure",
          src: "",
          width: 720,
          height: 300,
          hmdDiagram: "valves",
          alt: "HMD3-1EIFWU28 与 HMD3-1EIFTU28 在 B、I、O 三条指令下的液路对照图。",
          caption: "蓝线表示接通的液路，S 代表注射器。更换阀型后，先核对进液口和出液口。",
        },
      ],
    },
    {
      title: "一路 RS-485 能接 15 台注射泵，能让它们同时出液吗？",
      tocLabel: "多泵组网与 I/O 同步",
      blocks: [
        {
          type: "paragraph",
          text: "一路 RS-485 最多可接 15 台标准配置的 HMD3，或 15 台标准配置的 HMD6。组网台数无法说明两支针何时出液。要协调动作，两款泵还提供 2 路输入和 3 路输出，可用于设备之间的时序同步。",
        },
        {
          type: "paragraph",
          text: "例如，两支加液针要等样品盘到位后再开始分配。两台 HMD3 可先执行到同一个等待点。指令串中的 H1 会让泵暂停，直到外控输入 1 变低或收到继续执行指令 R。这样，样品盘到位信号就能触发后续动作。",
        },
        {
          type: "figure",
          src: "",
          width: 720,
          height: 300,
          hmdDiagram: "timing",
          alt: "两台泵同时收到触发信号，A 泵对应针尖先出液，B 泵对应针尖稍后出液。",
          caption: "双泵时序示意。横向间距只表示先后关系，未按实测时间绘制。",
        },
        {
          type: "paragraph",
          text: "若要求两支针同时出液，验收时就要记录两个针尖开始出液的时刻，比较时间差。即使电机同时启动，管路弹性、残余气泡和背压也会影响出液时间。",
        },
        {
          type: "links",
          items: [{
            prefix: "泵的地址数和液路通道数也要分开看。图中两台单通道 HMD3 各占一个地址。一台四通道 HMD6 虽然装有四支注射器，各通道能否独立设定行程和启动时间仍取决于驱动与阀的配置。",
            label: "《什么是可编程注射泵？》",
            href: "/resources/technical-articles/what-is-a-programmable-syringe-pump/",
            suffix: "介绍了驱动机构、注射器与阀的配合方式。",
          }],
        },
      ],
    },
    {
      title: "双泵订样和联调时，怎样验证先加液、后清洗？",
      tocLabel: "双泵订样与联调",
      blocks: [
        {
          type: "notice",
          label: "双泵订样需求示例",
          text: "我们的主板有一路两线制 RS-485，计划接两台 HMD3，拟用 DT 协议、38400 bit/s、8N1。A 泵加试剂，B 泵做清洗。主控要能分别查询两台泵的状态，确认加液完成后才允许清洗。请确认完整订货型号、阀位、出厂地址和速率，并提供接线图和适用于样机的状态查询示例。",
        },
        {
          type: "paragraph",
          text: "收到样机后，先单独接入每台泵，记录地址开关位置、通信参数和版本号。确认地址不同后再接入同一条总线，分别查询两台泵。完成初始化、液路预充和排气，核对阀位后再验证整机时序。",
        },
        {
          type: "figure",
          src: "",
          width: 1200,
          height: 300,
          alt: "两台 HMD3 顺序工作时，主控确认 A 泵接收指令，轮询至空闲无错，核对清洗条件后再启动 B 泵。",
          flowNodes: [
            { label: "A 泵加液", detail: "核对指令应答" },
            { label: "查询 A 泵", detail: "等待空闲且无错" },
            { label: "核对清洗条件", detail: "阀位正确、B 泵就绪" },
            { label: "启动 B 泵", detail: "记录清洗启动时间" },
          ],
          caption: "双泵顺序控制示例。若查询超时或泵报告故障，暂停流程，保留收发记录，暂不启动清洗泵。",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "看通信日志。按时间戳核对 A 泵本次加液指令、即时应答、后续 Q 查询结果和 B 泵启动指令。若 A 泵仍忙，主控就发出了清洗指令，应检查程序使用了哪条应答作为启动条件。",
            "看实际液路。核对试剂从哪个出口流出、何时完成分配，再检查清洗液何时进入。泵返回空闲且无错，只说明设备状态，实际加液量和出液时刻还要单独验证。",
          ],
        },
      ],
    },
    {
      title: "注射泵延伸阅读",
      blocks: [
        {
          type: "links",
          ordered: true,
          items: [
            {
              href: "/resources/technical-articles/what-is-a-programmable-syringe-pump/",
              label: "什么是可编程注射泵？工作原理、液路切换与自动化应用",
            },
            {
              href: "/resources/technical-articles/what-is-a-solenoid-valve/",
              label: "什么是电磁阀？工作原理、两通与三通液路控制",
            },
            {
              href: "/resources/technical-articles/modbus-protocol-fluid-control/",
              label: "Modbus 协议：RTU、ASCII 与 TCP 通信基础",
            },
            {
              href: "/resources/technical-articles/what-is-pipetting/",
              label: "什么是移液？手持与自动化移液的流程、优势与区别",
            },
          ],
        },
      ],
    },
  ],
  faqTitle: "",
  faqItems: [],
  cta: {
    title: "确认注射泵与主控的通信配置",
    description: "提供主控接口、泵台数和动作顺序，便于核对订货型号、接线方式和通信资料。",
    contactLabel: "咨询选型",
    productsLabel: "查看注射泵",
    productsHref: "/products/pumps/syringe-pumps/",
  },
} satisfies DiaphragmPumpEngineeringArticleCopy;
