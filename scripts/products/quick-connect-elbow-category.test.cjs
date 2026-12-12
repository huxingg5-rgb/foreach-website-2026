/* eslint-disable @typescript-eslint/no-require-imports -- Check the production adapters against published product data. */
const test = require("node:test");
const assert = require("node:assert/strict");
require("tsx/cjs");

const {
  getQuickConnectCollection,
  getQuickConnectCollectionRows,
  quickConnectCollectionsZh,
} = require("../../data/products/selection/quick-connect-collections.zh.ts");
const {
  getQuickConnectCategoryPairing,
  getQuickConnectCategorySeriesChoice,
  resolveQuickConnectCategoryPair,
} = require("../../data/products/configurator/quick-connect-category-pairing.ts");

test("the elbow category contains published L-shaped ends from Q20, Q40 and Q60", () => {
  const rows = getQuickConnectCollectionRows(getQuickConnectCollection("elbow"));
  assert.ok(rows.length > 0);
  assert.ok(rows.every(row => row.shapeCode === "L"));
  assert.deepEqual([...new Set(rows.map(row => row.series))].sort(), ["Q20", "Q40", "Q60"]);
});

test("elbow defaults and series changes always resolve with at least one elbow", () => {
  const pairing = getQuickConnectCategoryPairing("elbow", "zh-CN");
  const defaultPair = resolveQuickConnectCategoryPair(pairing, pairing.defaultChoice);
  assert.ok(defaultPair);
  assert.equal(defaultPair.male.model, "Q4004-PNV-LPPE");
  assert.equal(defaultPair.female.model, "Q4004-SNX-SPPE");
  for (const series of pairing.series) {
    const choice = getQuickConnectCategorySeriesChoice(pairing, series);
    assert.ok(choice, series);
    const pair = resolveQuickConnectCategoryPair(pairing, choice);
    assert.ok(pair, series);
    assert.equal(pair.male.series, series);
    assert.equal(pair.female.series, series);
    assert.ok(pair.male.shapeCode === "L" || pair.female.shapeCode === "L", series);
  }
});

test("every category accepts the selected straight ends, including pairs without a shutoff valve", () => {
  const straightPairs = [
    { maleModel: "Q4006-PNV-SPPE", femaleModel: "Q4004-SNX-SPPE" },
    { maleModel: "Q4004-PNX-SPPE", femaleModel: "Q4004-SNX-SPPE" },
  ];
  for (const category of ["overview", ...Object.keys(quickConnectCollectionsZh)]) {
    const pairing = getQuickConnectCategoryPairing(category, "en");
    for (const choice of straightPairs) {
      const pair = resolveQuickConnectCategoryPair(pairing, choice);
      assert.ok(pair, `${category}: ${choice.maleModel} + ${choice.femaleModel}`);
      assert.equal(pair.male.model, choice.maleModel);
      assert.equal(pair.female.model, choice.femaleModel);
    }
  }
});

test("a pair still requires a published plug and socket of the same mating series", () => {
  const pairing = getQuickConnectCategoryPairing("elbow", "en");
  for (const choice of [
    { maleModel: "Q2002-PNV-LPPE", femaleModel: "Q4004-SNX-SPPE" },
    { maleModel: "Q4006-PNV-SPPE", femaleModel: "Q4004-PNX-SPPE" },
    { maleModel: "Q4004-SNX-SPPE", femaleModel: "Q4004-SNX-SPPE" },
    { maleModel: "missing", femaleModel: "Q4004-SNX-SPPE" },
    { maleModel: "Q4006-PNV-SPPE", femaleModel: "missing" },
  ]) {
    assert.equal(resolveQuickConnectCategoryPair(pairing, choice), null);
  }
});
