import { format, type PumpDownLocale, type PumpDownWords, type Result } from "./pumpDown";

const zh = {
  title: "真空泵抽空时间计算器", reset: "恢复示例", mode: "选择计算项目",
  findTime: "计算抽空时间", findSpeed: "反算所需抽速",
  volume: "气相容积 V", volumeUnit: "容积单位",
  speed: "腔体端有效抽速 S", speedUnit: "抽速单位",
  time: "允许抽气时间 t", timeUnit: "时间单位",
  reference: "压力基准", absolute: "绝压", gauge: "表压", pressureUnit: "压力单位",
  start: "起始压力 p₀", target: "目标压力 p₁", atmosphere: "当地大气压",
  toggleSign: (label: string) => label + "切换正负号",
  conversion: "绝压 = 表压 + 当地大气压。", autoConvert: "切换基准会自动换算读数。",
  timeResult: "预计抽空时间", speedResult: "所需有效抽速",
  approx: "约 ", seconds: "秒",
  range: (start: number, target: number) => `计算用绝压 ${format(start, 4)} 至 ${format(target, 4)} kPa`,
  plot: "理论曲线 · 绝压", slider: "查看曲线上各时刻的绝压", drag: "拖动读数",
  point: (t: string, p: string) => `${t} 秒，绝压 ${p} kPa`,
  copy: "复制结果", copied: "已复制", export: "导出 CSV",
  manual: "浏览器未允许自动复制，请选中以下内容复制",
  csvFile: "FOREACH-真空泵抽空时间-理论曲线.csv",
  summary: ({ litres, start, target, speed, seconds }: Result, label: string) => [
    "恒永达真空泵抽空时间计算器 · 恒定抽速理论估算",
    `气相容积 ${format(litres, 5)} L，绝压 ${format(start, 5)} 至 ${format(target, 5)} kPa`,
    `腔体端有效抽速 ${format(speed, 4)} L/min，抽空时间 ${format(seconds / 60)} min（${format(seconds)} s）`,
    `计算项为${label}。未计入漏气和放气，需核实目标压力是否可达。`,
  ].join("\n"),
  note: "假定有效抽速恒定、漏气和放气可忽略。接近泵的极限压力时，请以实测曲线为准。",
  compare: "对照 5 L 建压时间", test: "5 L 测试腔累计抽空时间",
  readings: "各表压点的累计时间为上图估读值。", budget: "可用于抽气的时间",
  invalidBudget: "请输入大于 0 的抽气时间。",
  reached: (time: string, gauge: string) => `按图中读数，${time} 分钟内达到的最深标记点为 ${gauge} kPa 表压。`,
  next: (time: string, gauge: string) => `到 ${gauge} kPa 表压还差约 ${time} 分钟。`,
  beforeFirst: "可用时间短于第一个标记点的估读时间。", afterLast: "图中没有更低压力的读数。",
};

export const pumpDownText = {
  "zh-CN": zh,
  en: {
    title: "Vacuum pump-down time calculator", reset: "Reset example", mode: "Calculate",
    findTime: "Pump-down time", findSpeed: "Required pumping speed",
    volume: "Gas volume V", volumeUnit: "Volume unit",
    speed: "Effective pumping speed S", speedUnit: "Pumping speed unit",
    time: "Available pump-down time t", timeUnit: "Time unit",
    reference: "Pressure reference", absolute: "Absolute", gauge: "Gauge", pressureUnit: "Pressure unit",
    start: "Initial pressure p₀", target: "Target pressure p₁", atmosphere: "Local atmospheric pressure",
    toggleSign: label => `Change the sign of ${label}`,
    conversion: "Absolute pressure = gauge pressure + local atmospheric pressure.",
    autoConvert: "Switching the reference converts both readings.",
    timeResult: "Estimated pump-down time", speedResult: "Required effective pumping speed",
    approx: "≈ ", seconds: "s",
    range: (start, target) => `Absolute pressure from ${format(start, 4)} to ${format(target, 4)} kPa`,
    plot: "Calculated absolute pressure", slider: "Read absolute pressure at any time on the curve", drag: "Drag to read",
    point: (t, p) => `${t} s, ${p} kPa absolute`,
    copy: "Copy result", copied: "Copied", export: "Export CSV",
    manual: "Select and copy the result below if your browser blocks automatic copying.",
    csvFile: "FOREACH-vacuum-pump-down-curve.csv",
    summary: ({ litres, start, target, speed, seconds }, label) => [
      `FOREACH vacuum pump-down calculator · ${label}`,
      `Gas volume ${format(litres, 5)} L, absolute pressure from ${format(start, 5)} to ${format(target, 5)} kPa`,
      `Effective pumping speed ${format(speed, 4)} L/min, pump-down time ${format(seconds / 60)} min (${format(seconds)} s)`,
      "Assumes constant pumping speed and negligible leakage and outgassing. Check that the pump can reach the target pressure.",
    ].join("\n"),
    note: "Assumes constant effective pumping speed and negligible leakage and outgassing. Near the pump’s ultimate pressure, use a measured curve.",
    compare: "Compare pump-down times in a 5 L chamber", test: "Elapsed pump-down time in the 5 L test chamber",
    readings: "The times at these gauge pressures are approximate readings from the chart above.",
    budget: "Available pump-down time", invalidBudget: "Enter a pump-down time greater than zero.",
    reached: (time, gauge) => `The lowest marked pressure reached within ${time} min was ${gauge} kPa gauge. `,
    next: (time, gauge) => `Reaching ${gauge} kPa gauge would take about ${time} min more.`,
    beforeFirst: "The time available is shorter than the time to the first marked pressure. ",
    afterLast: "The chart shows no lower pressure readings.",
  } satisfies typeof zh,
};

export function getPumpDownText(locale: PumpDownLocale, words?: PumpDownWords): typeof zh {
  if (locale === "zh-CN" || locale === "en") return pumpDownText[locale];
  if (!words) throw new Error("Missing calculator text for " + locale);
  const n = (value: number, digits = 2) => format(value, digits, locale);
  const point = (template: string, t: string, p: string) => template.replace("{t}", t).replace("{p}", p);
  const range = (start: number, target: number) =>
    words.range.replace("{start}", n(start, 4)).replace("{target}", n(target, 4));
  return {
    ...words,
    approx: "≈ ", seconds: "s", range,
    toggleSign: label => words.toggleSign.replace("{label}", label),
    point: (t, p) => point(words.point, t, p),
    reached: (t, p) => point(words.reached, t, p) + " ",
    next: (t, p) => point(words.next, t, p),
    csvFile: `FOREACH-vacuum-pump-down-curve-${locale}.csv`,
    summary: ({ litres, start, target, speed, seconds }, label) => [
      `FOREACH · ${words.title} · ${label}`,
      `${words.volume} = ${n(litres, 5)} L · ${range(start, target)}`,
      `${words.speed} = ${n(speed, 4)} L/min · t = ${n(seconds / 60)} min (${n(seconds)} s)`,
      words.note,
    ].join("\n"),
  };
}
