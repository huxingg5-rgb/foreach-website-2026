// Quantities used by the model are litres, L/min, absolute kPa and seconds.
export const volumes = { L: 1, mL: 0.001, "m³": 1000 };
export const speeds = { "L/min": 1, "L/s": 60, "m³/h": 1000 / 60 };
export const times = { s: 1, min: 60, h: 3600 };
export const pressures = { kPa: 1, mbar: 0.1, Pa: 0.001, bar: 100, Torr: 101.325 / 760 };

export type Inputs = {
  mode: "time" | "speed";
  volume: string;
  speed: string;
  time: string;
  start: string;
  target: string;
  atmosphere: string;
  gauge: boolean;
  volumeUnit: keyof typeof volumes;
  speedUnit: keyof typeof speeds;
  timeUnit: keyof typeof times;
  pressureUnit: keyof typeof pressures;
};

export const initial: Inputs = {
  mode: "time", volume: "5", speed: "2", time: "90",
  start: "100", target: "20", atmosphere: "101.3", gauge: false,
  volumeUnit: "L", speedUnit: "L/min", timeUnit: "s", pressureUnit: "kPa",
};

export function numberOf(text: string) {
  const value = text.trim().replace(/[−－]/g, "-").replace("。", ".");
  return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value) ? Number(value) : NaN;
}

export function usesDecimalComma(locale: PumpDownLocale) {
  return locale === "de" || locale === "es" || locale === "fr" || locale === "it" || locale === "ru";
}

export function format(n: number, places = 2, locale: PumpDownLocale = "en") {
  if (n === 0) return "0";
  const text = Math.abs(n) < 10 ** -places || Math.abs(n) >= 1e7
    ? n.toExponential(2) : String(Number(n.toFixed(places)));
  return usesDecimalComma(locale) ? text.replace(".", ",") : text;
}

// Preserve the same physical quantities when the display units change.
export function convert(text: string, from: number, to: number, offset = 0) {
  const value = numberOf(text);
  if (!Number.isFinite(value)) return "";
  return String(Number(((value * from + offset) / to).toPrecision(13)));
}

export function changePressure(input: Inputs, gauge: boolean, unit: Inputs["pressureUnit"]): Inputs {
  const from = pressures[input.pressureUnit];
  const to = pressures[unit];
  const offset = input.gauge === gauge ? 0 : (input.gauge ? 1 : -1) * numberOf(input.atmosphere) * from;
  return {
    ...input, gauge, pressureUnit: unit,
    start: convert(input.start, from, to, offset),
    target: convert(input.target, from, to, offset),
    atmosphere: convert(input.atmosphere, from, to),
  };
}

export type Result = {
  litres: number;
  start: number;
  target: number;
  speed: number;
  seconds: number;
  logRatio: number;
};

type PumpDownTranslations = typeof import("@/data/resources/technical-articles/instrument-fluidics/pump-down-locales").pumpDownTranslations;
export type PumpDownLocale = "zh-CN" | "en" | keyof PumpDownTranslations;
export type PumpDownWords = PumpDownTranslations["es"]["ui"];

export function calculate(input: Inputs, locale: PumpDownLocale = "zh-CN", words?: PumpDownWords): Result | string {
  const en = locale === "en";
  const litres = numberOf(input.volume) * volumes[input.volumeUnit];
  const factor = pressures[input.pressureUnit];
  const offset = input.gauge ? numberOf(input.atmosphere) * factor : 0;
  const start = numberOf(input.start) * factor + offset;
  const target = numberOf(input.target) * factor + offset;
  const known = input.mode === "time"
    ? numberOf(input.speed) * speeds[input.speedUnit]
    : numberOf(input.time) * times[input.timeUnit];
  const positive = (n: number) => Number.isFinite(n) && n > 0;

  if (!positive(litres)) return words?.badVolume ?? (en ? "Enter a gas volume greater than zero." : "请输入大于 0 的气相容积。");
  if (!positive(known)) {
    if (input.mode === "time") return words?.badSpeed ?? (en ? "Enter a pumping speed greater than zero." : "请输入大于 0 的有效抽速。");
    return words?.badTime ?? (en ? "Enter an available pump-down time greater than zero." : "请输入大于 0 的允许抽气时间。");
  }
  if (input.gauge && !positive(offset)) return words?.badAtmosphere ?? (en ? "Enter a local atmospheric pressure greater than zero." : "请输入大于 0 的当地大气压。");
  if (!Number.isFinite(start) || !Number.isFinite(target)) {
    return words?.missing ?? (en ? "Enter both the initial and target pressures." : "请完整填写起始压力和目标压力。");
  }
  if (start <= 0 || target <= 0) {
    if (input.gauge) return words?.badGauge ?? (en ? "Absolute pressure must be positive. Check the gauge readings and local atmospheric pressure."
      : "换算后的绝压必须大于 0，请核对表压和当地大气压。");
    return words?.badAbsolute ?? (en ? "Absolute pressure must be positive. Select Gauge to use vacuum gauge readings."
      : "绝压必须大于 0。若使用真空表读数，请先切换到表压。");
  }
  if (target >= start) return words?.order ?? (en ? "Target pressure must be lower than initial pressure." : "目标压力必须低于起始压力。");

  const logRatio = Math.log(start / target);
  const solved = 60 * litres * logRatio / known;
  if (!positive(solved)) return words?.overflow ?? (en ? "Values are out of range. Check the numbers and units." : "输入值超出可计算的范围，请核对数值和单位。");
  return { litres, start, target, logRatio,
    seconds: input.mode === "time" ? solved : known,
    speed: input.mode === "speed" ? solved : known };
}

export function pressureAt(result: Result, fraction: number) {
  return fraction === 1 ? result.target : result.start * Math.exp(-result.logRatio * fraction);
}

export function curveCsv(result: Result, locale: PumpDownLocale = "zh-CN", words?: PumpDownWords) {
  const rows = [words
    ? [words.csvTime + " (s)", words.csvPressure + " (kPa)", words.csvVolume + " (L)", words.csvSpeed + " (L/min)"].join(",")
    : locale === "en"
    ? "Time (s),Absolute pressure (kPa),Gas volume (L),Constant effective pumping speed (L/min)"
    : "时间 (s),绝压 (kPa),气相容积 (L),恒定有效抽速 (L/min)"];
  for (let i = 0; i <= 100; i++) {
    const values = [result.seconds * (i / 100), pressureAt(result, i / 100), result.litres, result.speed];
    rows.push(values.map(n => Number(n.toPrecision(12))).join(","));
  }
  return "\uFEFF" + rows.join("\r\n");
}
