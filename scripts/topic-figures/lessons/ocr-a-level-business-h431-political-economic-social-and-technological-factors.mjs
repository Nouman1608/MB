// Figures for OCR A Level Business H431, Political, economic, social and technological factors: an at-a-glance grid.
import { C, svg, t, box, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-political-economic-social-and-technological-factors';

function grid() {
  const o = [];
  const w = 405, g = 20;
  const mk = (x, y, title, body, tone, h) => box(x, y, w, { title, body, tone, anchor: 'start', size: 15, tsize: 20, h }).svg;
  const specs = [
    ['Political', ['Three levels: local, national, international.', 'Uncertainty: rules may change, so firms delay investment and hiring.', 'Instability: the system itself is disrupted.', 'Stability helps long-term planning, cheaper borrowing and inward investment.'], 'blue'],
    ['Economic', ['Five key indicators: GDP growth, inflation, unemployment, interest rates, exchange rates.', 'Taxes: direct (income tax, National Insurance, corporation tax) and indirect (VAT, excise duties).', 'Policies: monetary, fiscal, supply-side.', 'Business cycle: boom, downturn, slump, recovery.'], 'teal'],
    ['Social', ['Population size and age, migration, household make-up, lifestyle, attitudes, fashion.', 'Usually slow and persistent.'], 'cream'],
    ['Technological', ['New products, automation and robotics, CAD/CAM, online selling, databases, cloud systems.', 'Advantages: speed, accuracy, lower unit labour cost, better information.', 'Disadvantages: purchase, training and upgrade costs, cyber risk, job losses, staff resistance.'], 'rust'],
  ];
  const hOf = (s) => box(0, 0, w, { title: s[0], body: s[1], anchor: 'start', size: 15, tsize: 20 }).need;
  const h1 = Math.max(hOf(specs[0]), hOf(specs[1])), h2 = Math.max(hOf(specs[2]), hOf(specs[3]));
  o.push(mk(40, 100, ...specs[0].slice(0, 2), specs[0][2], h1));
  o.push(mk(40 + w + g, 100, ...specs[1].slice(0, 2), specs[1][2], h1));
  o.push(mk(40, 100 + h1 + g, ...specs[2].slice(0, 2), specs[2][2], h2));
  o.push(mk(40 + w + g, 100 + h1 + g, ...specs[3].slice(0, 2), specs[3][2], h2));
  return fin('Political, economic, social and technological factors', o, 100 + h1 + h2 + 2 * g + 6, [
    'Name the indicator or policy, not just "the economy".',
    'Higher interest rates also cut customer demand and can strengthen the pound.',
  ]);
}

export const figures = [
  { name: '01-pest-glance', after: '## What the specification asks', svg: grid(),
    alt: 'Four panels. Political: three levels (local, national, international), uncertainty, instability and the benefits of stability. Economic: five key indicators (GDP growth, inflation, unemployment, interest rates, exchange rates), direct and indirect taxes, monetary, fiscal and supply-side policy, and the business cycle. Social: population size and age, migration, household make-up, lifestyle, attitudes and fashion, usually slow and persistent. Technological: new products, automation and robotics, CAD/CAM, online selling, databases and cloud systems, with advantages and disadvantages.',
    caption: 'Political, economic, social and technological factors at a glance.' },
];
