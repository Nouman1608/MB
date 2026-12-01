// AQA A-level Biology 7402 3.1.2 Carbohydrates: the sugars to recall (from the notes' table).
import { C, svg, t, panel } from '../style.mjs';
import { footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-carbohydrates';

const col = { Glucose: C.teal, Galactose: C.cream, Fructose: '#f3d9c8' };
const chip = (x, y, name, w = 120) => `<rect x="${x}" y="${y}" width="${w}" height="40" rx="20" fill="${col[name]}" stroke="${C.ink}" stroke-width="2.5"/>` + t(x + w / 2, y + 27, name, { size: 18, anchor: 'middle', weight: 700 });

function fig() {
  let b = panel(40, 100, 820, 130);
  b += t(60, 134, 'Monosaccharides (C₆H₁₂O₆): all reducing sugars', { size: 19, weight: 700, fill: C.tealDark });
  b += chip(110, 160, 'Glucose') + chip(390, 160, 'Galactose') + chip(670, 160, 'Fructose');
  b += t(450, 262, 'Condensation joins two monosaccharides by a glycosidic bond and eliminates one water', { size: 17, anchor: 'middle', fill: C.muted });
  const rows = [
    ['Maltose', ['Glucose', 'Glucose'], 'Reducing', false],
    ['Lactose', ['Glucose', 'Galactose'], 'Reducing', false],
    ['Sucrose', ['Glucose', 'Fructose'], 'Non-reducing', true],
  ];
  rows.forEach(([name, parts, red, non], i) => {
    const x = 40 + i * 282;
    b += panel(x, 290, 258, 200, '#ffffff', non ? C.rust : C.panelEdge);
    b += t(x + 129, 328, name, { size: 22, weight: 700, anchor: 'middle' });
    b += chip(x + 14, 352, parts[0], 104) + t(x + 129, 380, '+', { size: 22, weight: 700, anchor: 'middle' }) + chip(x + 140, 352, parts[1], 104);
    b += t(x + 129, 428, 'Disaccharide (C₁₂H₂₂O₁₁)', { size: 16, anchor: 'middle', fill: C.muted });
    b += t(x + 129, 466, red, { size: 20, weight: 700, anchor: 'middle', fill: non ? C.rust : C.tealDark });
  });
  const f = footer(512, ["Sucrose is the only non-reducing sugar here: it gives no Benedict's result until hydrolysed."]);
  b += f.svg;
  return svg(W, Math.round(512 + f.h + 30), 'Sugars to recall: reducing and non-reducing', b);
}

export const figures = [
  { name: '01-sugars-to-recall', after: '## Reducing and non-reducing sugars: reading the results carefully', svg: fig(),
    alt: "Glucose, galactose and fructose are shown as monosaccharides, all reducing sugars. Three disaccharide panels follow: maltose is glucose plus glucose and is reducing; lactose is glucose plus galactose and is reducing; sucrose is glucose plus fructose and is non-reducing, giving no Benedict's result until hydrolysed.",
    caption: 'All monosaccharides, maltose and lactose are reducing sugars; sucrose is non-reducing.' },
];
