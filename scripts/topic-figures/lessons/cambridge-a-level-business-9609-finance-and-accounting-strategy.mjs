import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-finance-and-accounting-strategy');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-debt-or-equity',
  table({ title: 'Debt or equity: effects on the ratios', head: ['Effect on', 'Financed by loan', 'Financed by share issue'], widths: [210, 330, 300], size: 16,
    rows: [
      ['ROCE', 'Same as share issue', 'Same as loan'],
      ['Gearing', 'Rises', 'Falls'],
      ['Interest', 'Rises', 'Unchanged'],
      ['Profit for the year', 'Lower (more interest)', 'Higher'],
      ['EPS', 'Usually higher if the project earns more than the interest rate', 'Diluted by extra shares'],
      ['Control', 'Kept by existing owners', 'Diluted'],
    ],
    take: "Debt raises EPS when the project's return exceeds the interest rate, but it adds risk if profits fall.", takeHead: 'Rule' }),
  'A table comparing financing an investment by loan or by share issue. ROCE is the same either way. A loan raises gearing and interest, lowers profit for the year, usually raises earnings per share and keeps control; a share issue lowers gearing, leaves interest unchanged, raises profit for the year, dilutes earnings per share and dilutes control.',
  'A loan and a share issue move gearing, EPS and control in opposite directions.',
  '## 10.4.2 Debt or equity: a full comparison');
