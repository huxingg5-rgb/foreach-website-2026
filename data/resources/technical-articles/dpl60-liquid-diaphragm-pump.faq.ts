import type { Dpl30FaqCopy } from "./dpl30-liquid-diaphragm-pump.types";

export const dpl60ArticleZhFaq = {
  title: "DPL60 选型常见问题",
  items: [
    {
      question: "DPL60 的 600 mL/min 是实际装机流量吗？",
      answer:
        "600 mL/min 是空载流量。接上过滤器、阀、软管和喷嘴后，按泵进出口压力查曲线，再在设备末端收集一个完整周期的出液，核对实际流量。",
    },
    {
      question: "DPL60 在 100 kPa 时还能达到 600 mL/min 吗？",
      answer:
        "不能按 600 mL/min 选型。100 kPa 是额定压力。按 DPL60 规格书正压侧曲线估读，100 kPa 处的流量约为 420 mL/min，具体装机流量还要实测。",
    },
    {
      question: "自吸高度 3 mH₂O，任何工况都能吸上 3 m 吗？",
      answer:
        "3 mH₂O 只适用于规定条件。长而细的吸入管、接头漏气和管路回空都可能使启动变慢或吸不上液。应在最低液位下分别测试首次吸液和停机后再启动。",
    },
    {
      question: "清洗回路流量越用越小，先查什么？",
      answer:
        "先检查储液瓶通气是否顺畅、吸入侧接头是否漏气，再比较过滤器前后的压差。若总流量正常，只有个别清洗针出液偏少，分别检查各支路的管长、弯折和喷嘴堵塞情况。",
    },
    {
      question: "DPL60 能直接输送试剂或清洗液吗？",
      answer:
        "规格书列出的工作介质为纯化水。使用试剂或清洗液前，按组成、浓度、温度和接触时间逐项核对泵头、膜片、阀片及其他接液部件，并用实际液体做样机验证。仅确认膜片耐受性还不够。",
    },
  ],
} as const satisfies Dpl30FaqCopy;
