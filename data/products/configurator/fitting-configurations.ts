"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { normalizeDrawingTypes, type CadDrawingType } from "@/data/products/detail/drawing-requirements";
import type { LuerPairChoice } from "./luer-pairing";
import type { HardTubeSeriesChoice } from "./hard-tube-series-configuration";

export type FittingConfigurationChoice = { kind: "hard-tube"; choice: string }
  | { kind: "hard-tube-series"; choice: HardTubeSeriesChoice }
  | { kind: "quick-connect"; choice: string }
  | { kind: "barbed"; choice: string }
  | { kind: "standalone-fitting"; choice: string }
  | { kind: "luer"; choice: LuerPairChoice };
export function isStandaloneFittingChoice(value?: FittingConfigurationChoice): value is Extract<FittingConfigurationChoice, { kind: "barbed" | "standalone-fitting" }> {
  return value?.kind === "barbed" || value?.kind === "standalone-fitting";
}
export type SavedFittingConfiguration = { id: string; choice: FittingConfigurationChoice; drawingTypes?: CadDrawingType[] };
export type FittingConfigurations = { version: 1; configurations: SavedFittingConfiguration[]; activeId: string | null };
const empty: FittingConfigurations = { version: 1, configurations: [], activeId: null };
type Validator = (choice: FittingConfigurationChoice) => boolean;

function normalize(raw: unknown): FittingConfigurationChoice | null {
  if (!raw || typeof raw !== "object") return null;
  const { kind, choice } = raw as { kind?: unknown; choice?: unknown };
  if (kind === "hard-tube" || kind === "quick-connect" || kind === "barbed" || kind === "standalone-fitting") return typeof choice === "string" ? { kind, choice } : null;
  if (!choice || typeof choice !== "object") return null;
  const value = choice as Record<string, unknown>;
  if (kind === "hard-tube-series") {
    const { model, accessoryCode, tubeOuterDiameter, matingFittingModel } = value;
    if (typeof model !== "string" || !model.trim()
      || (accessoryCode !== null && (typeof accessoryCode !== "string" || !accessoryCode.trim()))) return null;
    if (matingFittingModel !== undefined && (typeof matingFittingModel !== "string" || !matingFittingModel.trim())) return null;
    if (tubeOuterDiameter !== undefined && (typeof tubeOuterDiameter !== "number" || !Number.isFinite(tubeOuterDiameter) || tubeOuterDiameter <= 0)) return null;
    return { kind, choice: { model, accessoryCode,
      ...(tubeOuterDiameter !== undefined && { tubeOuterDiameter }),
      ...(matingFittingModel !== undefined && { matingFittingModel }),
    } };
  }
  if (kind !== "luer") return null;
  const model = (key: string) => value[key] === null || typeof value[key] === "string";
  if (value.mode === "single") return { kind, choice: { mode: "single" } };
  if (value.mode === "core" && model("collarModel") && (value.maleModel === undefined || model("maleModel"))) {
    return { kind, choice: { mode: "core", maleModel: value.maleModel as string | null | undefined, collarModel: value.collarModel as string | null } };
  }
  if (value.mode === "pair" && ["maleModel", "femaleModel", "collarModel", "ringModel", "nutModel"].every(model)) {
    return { kind, choice: { mode: "pair", maleModel: value.maleModel as string | null, femaleModel: value.femaleModel as string | null,
      collarModel: value.collarModel as string | null, ringModel: value.ringModel as string | null, nutModel: value.nutModel as string | null } };
  }
  return null;
}

function identity(choice: FittingConfigurationChoice) {
  if (choice.kind === "hard-tube-series") {
    const { model, accessoryCode, tubeOuterDiameter, matingFittingModel } = choice.choice;
    const tubeSize = model.startsWith("HSF6-") ? { tubeOuterDiameter } : {};
    return JSON.stringify({ kind: choice.kind, choice: { model, accessoryCode, ...tubeSize, matingFittingModel } });
  }
  return JSON.stringify(normalize(choice));
}

export function parseFittingConfigurations(raw: unknown, valid: Validator): FittingConfigurations {
  if (!raw || typeof raw !== "object") return empty;
  const value = raw as Partial<FittingConfigurations>;
  if (value.version !== 1 || !Array.isArray(value.configurations)) return empty;
  const configurations: SavedFittingConfiguration[] = [];
  let activeId: string | null = null;
  for (const item of value.configurations) {
    const choice = normalize(item?.choice);
    if (!choice || !valid(choice)) continue;
    const id = identity(choice);
    if (value.activeId && (value.activeId === item.id || value.activeId === id)) activeId = id;
    const existing = configurations.find(saved => saved.id === id);
    const drawingTypes = item.drawingTypes ? normalizeDrawingTypes(item.drawingTypes) : undefined;
    if (!existing) {
      configurations.push({ id, choice, ...(drawingTypes ? { drawingTypes } : {}) });
    } else if (drawingTypes && choice.kind === "hard-tube-series" && choice.choice.model.startsWith("HSF6-")) {
      // Older HSF6 selections could describe the same parts and OD with different tube IDs.
      existing.drawingTypes = normalizeDrawingTypes([...(existing.drawingTypes ?? []), ...drawingTypes]);
    }
  }
  return { version: 1, configurations, activeId: activeId ?? configurations[0]?.id ?? null };
}

export function saveFittingConfiguration(current: FittingConfigurations, choice: FittingConfigurationChoice, editingId: string | null, drawings?: CadDrawingType[]): FittingConfigurations {
  const id = identity(choice), previous = current.configurations.find(item => item.id === id || item.id === editingId);
  const drawingTypes = normalizeDrawingTypes(drawings ?? previous?.drawingTypes);
  const configurations = current.configurations.filter(item => item.id !== editingId || item.id === id)
    .map(item => item.id === id ? { ...item, choice, drawingTypes } : item);
  if (!configurations.some(item => item.id === id)) configurations.splice(editingId ? Math.max(0, current.configurations.findIndex(item => item.id === editingId)) : configurations.length, 0, { id, choice, drawingTypes });
  return { version: 1, configurations, activeId: id };
}

export function removeFittingConfiguration(current: FittingConfigurations, id: string): FittingConfigurations {
  const configurations = current.configurations.filter(item => item.id !== id);
  return { ...current, configurations, activeId: current.activeId === id ? configurations[0]?.id ?? null : current.activeId };
}

const snapshots = new Map<string, FittingConfigurations>();
const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };

const configurationStorageKey = (scope: string) => `foreach_fitting_configurations_v1:${scope}`;

export function useFittingConfigurations(scope: string | null, valid: Validator, legacyScope: string | null = null) {
  const read = useCallback(() => {
    if (!scope) return empty;
    const cached = snapshots.get(scope);
    if (cached) return cached;
    let value = empty;
    try {
      const current = window.sessionStorage.getItem(configurationStorageKey(scope));
      const previous = current === null && legacyScope ? window.sessionStorage.getItem(configurationStorageKey(legacyScope)) : null;
      value = parseFittingConfigurations(JSON.parse(current ?? previous ?? "null"), valid);
    } catch { /* Storage is optional. */ }
    snapshots.set(scope, value);
    return value;
  }, [scope, valid, legacyScope]);
  const collection = useSyncExternalStore(subscribe, read, () => empty);
  useEffect(() => {
    if (!scope || !legacyScope) return;
    try {
      const key = configurationStorageKey(scope);
      // Store the filtered legacy snapshot once so future edits on model pages stay independent.
      if (window.sessionStorage.getItem(key) === null) window.sessionStorage.setItem(key, JSON.stringify(read()));
    } catch { /* Storage is optional. */ }
  }, [scope, legacyScope, read]);
  const update = useCallback((change: (current: FittingConfigurations) => FittingConfigurations) => {
    if (!scope) return;
    const next = parseFittingConfigurations(change(read()), valid);
    snapshots.set(scope, next);
    try { window.sessionStorage.setItem(configurationStorageKey(scope), JSON.stringify(next)); } catch { /* In-memory selections still work. */ }
    listeners.forEach(listener => listener());
  }, [scope, valid, read]);
  return [collection, update] as const;
}
