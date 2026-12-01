// Figure for Cambridge O Level Accounting 7707, Inter-business comparison: why two businesses' ratios differ.
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-inter-business-comparison';

export const figures = [
  { name: '01-factors-affecting-ratios', after: '## Factors that may affect the ratios of two businesses',
    svg: fig('Why two businesses’ ratios differ', [
      table({ cols: [250, 570], size: 16, rows: [
        ['Factor', 'How it changes the ratios'],
        ['Type of business', 'Different trades have different normal margins and inventory turnover'],
        ['Size', 'Bulk buying at lower prices can raise the gross profit margin'],
        ['Pricing policy', 'Low prices in large volumes mean a low margin and fast turnover'],
        ['Location', 'Rent, wages and the prices customers accept vary by area'],
        ['Owning or renting premises', 'Owning adds assets to capital employed and depreciation to expenses; renting adds rent to expenses only'],
        ['Method of finance', 'Loans add interest; owner’s capital pays none'],
        ['Accounting policies', 'Depreciation, inventory valuation and the allowance change profit and asset values'],
        ['Age of non-current assets', 'Old assets have a low book value, which raises ROCE'],
        ['Credit policy', 'Generous credit terms raise trade receivables days'],
        ['Year-end date', 'Inventory, receivables and cash differ at different points in a seasonal year'],
      ] }),
      note({ lines: ['A trend over years shows improvement; a comparison with a similar business shows whether the result is good.'], size: 16 }),
    ]),
    alt: 'Factors that make two businesses’ ratios differ. Type of business: different trades have different normal margins and inventory turnover. Size: bulk buying at lower prices can raise the gross profit margin. Pricing policy: low prices in large volumes mean a low margin and fast turnover. Location: rent, wages and the prices customers accept vary by area. Owning or renting premises: owning adds assets to capital employed and depreciation to expenses, while renting adds rent to expenses only. Method of finance: loans add interest and owner’s capital pays none. Accounting policies: depreciation, inventory valuation and the allowance change profit and asset values. Age of non-current assets: old assets have a low book value, which raises ROCE. Credit policy: generous credit terms raise trade receivables days. Year-end date: inventory, receivables and cash differ at different points in a seasonal year.',
    caption: 'Ten factors that make the ratios of two businesses differ even when their trading is similar.' },
];
