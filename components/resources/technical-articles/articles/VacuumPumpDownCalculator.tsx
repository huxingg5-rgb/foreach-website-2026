"use client";

import { useState, type ReactNode } from "react";
import {
  calculate, changePressure, convert, curveCsv, format as formatValue, initial, usesDecimalComma,
  numberOf, pressureAt, pressures, speeds, times, volumes,
  type Inputs, type PumpDownLocale, type PumpDownWords, type Result,
} from "./pumpDown";
import { getPumpDownText } from "./pumpDownText";
import styles from "./VacuumPumpDownCalculator.module.css";

type CalculatorProps = { locale: PumpDownLocale; words?: PumpDownWords };

function Units<T extends string>({ label, options, value, onChange }: {
  label: string; options: Record<T, number>; value: T; onChange: (unit: T) => void;
}) {
  return (
    <span className={styles.unitPicker}>
      <select aria-label={label} value={value} onChange={e => onChange(e.target.value as T)}>
        {Object.keys(options).map(unit => <option key={unit}>{unit}</option>)}
      </select>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </span>
  );
}

function Field({ locale, name, label, value, onChange, signLabel, children }: {
  locale: PumpDownLocale; name: string; label: string; value: string; onChange: (text: string) => void; signLabel?: string; children: ReactNode;
}) {
  const id = "pump-down-" + name;
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.input}>
        <input id={id} type="text" autoComplete="off" inputMode="decimal"
          value={usesDecimalComma(locale) ? value.replace(".", ",") : value}
          onChange={e => onChange(usesDecimalComma(locale) ? e.target.value.replace(",", ".") : e.target.value)} />
        {signLabel && <button type="button" aria-label={signLabel} onClick={() =>
          onChange(/^[−－-]/.test(value) ? value.slice(1) : "-" + value.replace(/^\+/, ""))
        }>±</button>}
        {children}
      </div>
    </div>
  );
}

function PressurePlot({ result, locale, words }: CalculatorProps & { result: Result }) {
  const ui = getPumpDownText(locale, words);
  const format = (n: number, digits = 2) => formatValue(n, digits, locale);
  const [position, setPosition] = useState(100);
  const point = (i: number) => {
    const p = pressureAt(result, i / 100);
    return { x: 6 + 2.88 * i, y: 8 + 92 * ((result.start - p) / (result.start - result.target)), p };
  };
  const trace = Array.from({ length: 101 }, (_, i) => {
    const { x, y } = point(i);
    return (i ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2);
  }).join(" ");
  const mark = point(position);
  return (
    <div className={styles.plot}>
      <div className={styles.spread}>
        <span>{ui.plot}</span>
        <strong>{format(mark.p)} kPa</strong>
      </div>
      <div className={styles.graph}>
        <svg viewBox="0 0 300 110" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="pump-down-area" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".18" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".02" />
            </linearGradient>
          </defs>
          <path d="M6 8H294 M6 54H294 M6 100H294" stroke="currentColor" opacity=".2" strokeDasharray="3 3" />
          <path d={trace + " L294 100 H6 Z"} fill="url(#pump-down-area)" />
          <path d={trace} fill="none" stroke="currentColor" strokeWidth="2.6" vectorEffect="non-scaling-stroke" />
          <path d={`M${mark.x} 8V100`} stroke="currentColor" opacity=".5" strokeDasharray="3 2" />
          <circle cx={mark.x} cy={mark.y} r="4.5" fill="currentColor" stroke="#fff" strokeWidth="1.5" />
        </svg>
        <input type="range" aria-label={ui.slider} min="0" max="100" step="1" value={position}
          aria-valuetext={ui.point(format(result.seconds * position / 100), format(mark.p))}
          onChange={e => setPosition(Number(e.target.value))}
          onPointerMove={e => {
            if (e.pointerType !== "mouse") return;
            const rect = e.currentTarget.getBoundingClientRect();
            setPosition(Math.min(100, Math.max(0, Math.round(((e.clientX - rect.left) / rect.width - 0.02) / 0.96 * 100))));
          }}
          onPointerLeave={e => { if (e.pointerType === "mouse") setPosition(100); }} />
      </div>
      <div className={styles.spread}>
        <span>0 s</span>
        <span>{position === 100 ? ui.drag : format(result.seconds * position / 100) + " s"}</span>
        <span>{format(result.seconds)} s</span>
      </div>
    </div>
  );
}

function saveCurve(result: Result, locale: PumpDownLocale, file: string, words?: PumpDownWords) {
  const url = URL.createObjectURL(new Blob([curveCsv(result, locale, words)], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = file;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function Solution({ result, mode, locale, words }: CalculatorProps & { result: Result; mode: Inputs["mode"] }) {
  const ui = getPumpDownText(locale, words);
  const format = (n: number, digits = 2) => formatValue(n, digits, locale);
  const [copied, setCopied] = useState("");
  const [manual, setManual] = useState("");
  const findTime = mode === "time";
  const { start, target, seconds, speed } = result;
  const label = findTime ? ui.timeResult : ui.speedResult;
  const text = ui.summary(result, label);
  async function copyResult() {
    try {
      await navigator.clipboard.writeText(text);
      setManual("");
      setCopied(text);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setManual(text);
    }
  }
  return (
    <>
      <div className={styles.solution}>
        <div aria-live="polite" aria-atomic="true">
          <div>{label}</div>
          <div className={styles.value}>{format(findTime ? seconds / 60 : speed)} <span>{findTime ? "min" : "L/min"}</span></div>
          <div className={styles.sub}>{ui.approx}{findTime ? format(seconds) + " " + ui.seconds : format(speed * 0.06, 3) + " m³/h"}</div>
          <div className={styles.equation}>{findTime ? "t ≈ (V / S) × ln(p₀ / p₁)" : "S ≈ (V / t) × ln(p₀ / p₁)"}</div>
        </div>
        <PressurePlot result={result} locale={locale} words={words} />
      </div>
      <div className={styles.actions}>
        <span>{ui.range(start, target)}</span>
        <div>
          <button type="button" onClick={copyResult} aria-live="polite">{copied === text ? ui.copied : ui.copy}</button>
          <button type="button" onClick={() => saveCurve(result, locale, ui.csvFile, words)}>{ui.export}</button>
        </div>
      </div>
      {manual === text && <label>{ui.manual}
        <textarea readOnly value={text} rows={5} onFocus={e => e.target.select()} /></label>}
    </>
  );
}

export function VacuumPumpDownCalculator({ locale, words }: CalculatorProps) {
  const ui = getPumpDownText(locale, words);
  const [input, setInput] = useState(initial);
  const update = (patch: Partial<Inputs>) => setInput(previous => ({ ...previous, ...patch }));
  const result = calculate(input, locale, words);
  const { volumeUnit, speedUnit, timeUnit, pressureUnit, gauge } = input;
  const validAtmosphere = Number.isFinite(numberOf(input.atmosphere)) && numberOf(input.atmosphere) > 0;
  return (
    <div id="pump-down-calculator" role="region" aria-label={ui.title} className={styles.tool}>
      <div className={styles.spread}>
        <strong className={styles.title}>{ui.title}</strong>
        <button type="button" className={styles.reset} onClick={() => setInput(initial)}>{ui.reset}</button>
      </div>
      <div className={styles.tabs} role="group" aria-label={ui.mode}>
        <button type="button" aria-pressed={input.mode === "time"} onClick={() => update({ mode: "time" })}>{ui.findTime}</button>
        <button type="button" aria-pressed={input.mode === "speed"} onClick={() => update({ mode: "speed" })}>{ui.findSpeed}</button>
      </div>
      <div className={styles.pair}>
        <Field locale={locale} name="volume" label={ui.volume} value={input.volume} onChange={volume => update({ volume })}>
          <Units label={ui.volumeUnit} options={volumes} value={volumeUnit} onChange={unit =>
            update({ volume: convert(input.volume, volumes[volumeUnit], volumes[unit]), volumeUnit: unit })} />
        </Field>
        {input.mode === "time" ? (
          <Field locale={locale} name="speed" label={ui.speed} value={input.speed} onChange={speed => update({ speed })}>
            <Units label={ui.speedUnit} options={speeds} value={speedUnit} onChange={unit =>
              update({ speed: convert(input.speed, speeds[speedUnit], speeds[unit]), speedUnit: unit })} />
          </Field>
        ) : (
          <Field locale={locale} name="time" label={ui.time} value={input.time} onChange={time => update({ time })}>
            <Units label={ui.timeUnit} options={times} value={timeUnit} onChange={unit =>
              update({ time: convert(input.time, times[timeUnit], times[unit]), timeUnit: unit })} />
          </Field>
        )}
      </div>
      <div className={styles.pressure}>
        <div role="group" aria-label={ui.reference}>
          <button type="button" aria-pressed={!gauge} disabled={gauge && !validAtmosphere}
            onClick={() => setInput(changePressure(input, false, pressureUnit))}>{ui.absolute}</button>
          <button type="button" aria-pressed={gauge}
            onClick={() => setInput(changePressure(input, true, pressureUnit))}>{ui.gauge}</button>
        </div>
        <label>{ui.pressureUnit} <Units label={ui.pressureUnit} options={pressures} value={pressureUnit}
          onChange={unit => setInput(changePressure(input, gauge, unit))} /></label>
      </div>
      <div className={styles.pair}>
        <Field locale={locale} name="start" label={ui.start} value={input.start} signLabel={gauge ? ui.toggleSign(ui.start) : undefined} onChange={start => update({ start })}>
          <span>{pressureUnit}</span>
        </Field>
        <Field locale={locale} name="target" label={ui.target} value={input.target} signLabel={gauge ? ui.toggleSign(ui.target) : undefined} onChange={target => update({ target })}>
          <span>{pressureUnit}</span>
        </Field>
        {gauge && <>
          <Field locale={locale} name="atmosphere" label={ui.atmosphere} value={input.atmosphere} onChange={atmosphere => update({ atmosphere })}>
            <span>{pressureUnit}</span>
          </Field>
          <div className={styles.hint}>{ui.conversion}<br />{ui.autoConvert}</div>
        </>}
      </div>
      {typeof result === "string" ? <div className={styles.error} role="alert">{result}</div>
        : <Solution result={result} mode={input.mode} locale={locale} words={words} />}
      <div className={styles.note}>{ui.note}</div>
    </div>
  );
}

// Discrete readings from the 5 L test curve. Do not interpolate a pressure rating between points.
const readings = [
  { gauge: "−60", minutes: 1.1 },
  { gauge: "−80", minutes: 3.3 },
  { gauge: "−90", minutes: 9 },
];

export function PumpDownReadings({ locale, words }: CalculatorProps) {
  const ui = getPumpDownText(locale, words);
  const format = (n: number, digits = 2) => formatValue(n, digits, locale);
  const [budget, setBudget] = useState("5");
  const minutes = numberOf(budget);
  const valid = Number.isFinite(minutes) && minutes > 0;
  const index = readings.filter(row => row.minutes <= minutes).length;
  const reached = readings[index - 1];
  const next = readings[index];
  return (
    <div className={styles.readings} role="group" aria-label={ui.compare}>
      <strong>{ui.test}</strong>
      <div className={styles.note}>{ui.readings}</div>
      {readings.map(({ gauge, minutes: elapsed }) => (
        <div className={styles.reading} key={gauge}>
          <span>{gauge} kPa</span>
          <div aria-hidden="true"><i style={{ width: elapsed * 10 + "%" }} data-reached={valid && minutes >= elapsed}/></div>
          <span>{ui.approx}{format(elapsed)} min</span>
        </div>
      ))}
      <Field locale={locale} name="budget" label={ui.budget} value={budget} onChange={setBudget}><span>min</span></Field>
      <div className={styles.verdict} role="status">
        {!valid ? ui.invalidBudget : <>
          {reached ? ui.reached(format(minutes), reached.gauge) : ui.beforeFirst}
          {next ? ui.next(format(next.minutes - minutes), next.gauge) : ui.afterLast}
        </>}
      </div>
    </div>
  );
}
