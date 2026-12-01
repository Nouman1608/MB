import { C, compare2 } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-business-and-the-international-economy';
export const figures = [{
  name: '01-exchange-rate-effects',
  svg: compare2('How exchange rate changes affect a business',
    { head: 'Home currency depreciates', fill: '#f3d9c8', edge: C.rust, rows: [
      ['Exporter', 'Cheaper abroad, so more competitive: sales and profit may rise'],
      ['Importer', 'Imports dearer, so costs rise: higher prices or lower margins']] },
    { head: 'Home currency appreciates', fill: C.tealLight, edge: C.tealDark, rows: [
      ['Exporter', 'Dearer abroad, so less competitive: sales may fall'],
      ['Importer', 'Imports cheaper, so costs fall: lower prices or higher margins']] },
    { foot: 'A firm that both imports and exports feels both effects; the net result depends on which is bigger.' }),
  alt: 'Two columns compare a home currency depreciation with an appreciation. After depreciation, an exporter is cheaper abroad and more competitive, so sales and profit may rise, while an importer faces dearer imports, so costs rise. After appreciation, an exporter is dearer abroad and sales may fall, while an importer finds imports cheaper, so costs fall.',
  caption: 'Depreciation helps exporters and hurts importers; appreciation does the opposite.',
  after: '## Exchange rates: appreciation and depreciation',
}];
