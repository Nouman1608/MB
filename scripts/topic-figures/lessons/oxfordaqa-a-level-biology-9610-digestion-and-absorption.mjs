// Figure for OxfordAQA A-level Biology 9610 Digestion and absorption (3.2.2): emulsification by bile salts.
// Values are the study guide's worked example 3 (1.0 mm droplet to 0.01 mm droplets).
import { C, svg, t, arrow } from '../style.mjs';
import { note } from '../shapes.mjs';
import { wbox } from './_oaqa-bio-helpers.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-digestion-and-absorption';
const W = 900;

function fig() {
  const o = [];
  o.push(`<circle cx="170" cy="250" r="95" fill="${C.sand}" stroke="${C.olive}" stroke-width="4"/>`);
  o.push(t(170, 245, 'Large lipid', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(170, 270, 'droplet', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(170, 396, 'diameter 1.0 mm', { size: 18, anchor: 'middle' }));
  o.push(arrow(290, 250, 470, 250, { w: 4 }));
  o.push(t(380, 225, 'bile salts', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(380, 285, 'emulsify', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) {
    o.push(`<circle cx="${520 + c * 44}" cy="${170 + r * 44}" r="14" fill="${C.sand}" stroke="${C.olive}" stroke-width="3"/>`);
  }
  o.push(t(690, 396, 'many small droplets, diameter 0.01 mm', { size: 18, anchor: 'middle' }));
  const y = 410, w = 262, h = 110;
  wbox(o, 40, y, w, h, 'Number of droplets', '(1.0 / 0.01)³ = 100³ = 10⁶ small droplets', 28, C.tealLight, C.tealDark);
  wbox(o, 319, y, w, h, 'Area of one droplet', 'Scales with diameter squared: 1/100² = 1/10⁴ of the original', 28, C.cream, C.olive);
  wbox(o, 598, y, w, h, 'Total surface area', '10⁶ x 1/10⁴ = 100 times the original', 28, '#dfe9f6', C.blue);
  const n = note(40, 550, 820, [
    'Why it matters',
    ['Lipid mass is unchanged, but the area for lipase is 100 times larger.', { fill: C.tealDark }],
    'Lipase is water-soluble and acts only at the droplet surface. Bile salts are not enzymes.',
  ]);
  o.push(n.svg);
  return svg(W, 550 + n.height + 40, 'Emulsification gives lipase more surface', o.join('\n'));
}

export const figures = [
  { name: '01-emulsification', after: '## Bile salts: why emulsification matters', svg: fig(),
    alt: 'A large lipid droplet of diameter 1.0 mm is emulsified by bile salts into many small droplets of diameter 0.01 mm. Three boxes work out the effect: (1.0 divided by 0.01) cubed gives 10 to the power 6 small droplets, each has one ten-thousandth of the original surface area, so the total surface area is 100 times the original. A panel says the mass of lipid is unchanged but lipase, which acts only at the droplet surface, has 100 times more area, and that bile salts are not enzymes.',
    caption: 'Emulsifying 1.0 mm droplets into 0.01 mm droplets multiplies the surface area for lipase by 100.' },
];

