/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS test loads TypeScript through tsx/cjs after setting preview flags. */
const test = require('node:test');
const assert = require('node:assert/strict');
require('tsx/cjs');

// Exercise all localized routes, including languages enabled in the local preview.
process.env.NODE_ENV = 'development';
const { degassingHero } = require('../../data/products/detail/degassing-hero.ts');
const { degassingModuleZh: product } = require('../../data/products/detail/degassing-module.zh.ts');
const { getDegassingModuleLanguageAlternates } = require('../../data/products/detail/degassing-module-locales.ts');
const { fittingCatalogueZh } = require('../../data/products/selection/fitting-catalogue.zh.ts');
const { getEnglishFittingCataloguePage } = require('../../data/products/selection/fitting-catalogue.en.ts');
const { degassingModuleSelectionProduct } = require('../../data/products/selection/degassing-module-selection.ts');
const { DEGASSING_TYPE_DETAIL_PATH: typePath } = require('../../data/products/selection/fitting-selection-paths.ts');
const { getByTypeFittingDetailBreadcrumbs } = require('../../lib/seo/by-type-fitting-detail-breadcrumbs.ts');
const { getLanguageHref } = require('../../lib/i18n/language-switch.ts');
/* eslint-enable @typescript-eslint/no-require-imports */

test('degassing catalogue cards lead to the type, while All Models keeps the EF-AG3-B permalink', () => {
  const en = getEnglishFittingCataloguePage(['fittings', 'selection']);
  for (const [prefix, catalogue] of [['', fittingCatalogueZh], ['/en', en.catalogue]]) {
    const group = catalogue.find(item => item.id === product.typeId).groups[0];
    assert.equal(group.href, prefix + typePath);
    const crumbs = getByTypeFittingDetailBreadcrumbs(group.href);
    assert.equal(crumbs.at(-2).href, prefix + product.selectionListHref);
    assert.equal(getByTypeFittingDetailBreadcrumbs(prefix + product.href), null);
  }
  assert.equal(degassingModuleSelectionProduct.detailHref, '/products/fittings/degassing-modules/ef-ag3-b/');
  assert.equal(degassingModuleSelectionProduct.detailHref, product.href);
  assert.notEqual(typePath, product.href);
});

test('every translation has distinct headings and introductions and stays on the same detail when switching language', () => {
  const locales = ['zh-CN', 'en', 'fr', 'es', 'ko', 'ru', 'de', 'it', 'hi'];
  const prefix = locale => locale === 'zh-CN' ? '' : '/' + locale;
  for (const source of locales) {
    const { type, model, modelLink } = degassingHero[source === 'zh-CN' ? 'zh' : source];
    assert.ok(type.title && !type.title.includes(product.model), source);
    assert.ok(model.title.includes(product.model) && modelLink.includes(product.model), source);
    assert.notEqual(type.paragraphs[0], model.paragraphs[0], source);
    assert.notEqual(type.description, model.description, source);
  }
  for (const path of [typePath, product.href]) {
    const alternates = getDegassingModuleLanguageAlternates(path);
    for (const target of locales) {
      assert.equal(alternates[target], prefix(target) + path);
      for (const source of locales) {
        assert.equal(getLanguageHref(prefix(source) + path, target), alternates[target], source + ' -> ' + target);
      }
    }
  }
});
