// Figures for Cambridge O Level Statistics (4040), Interpretation of data (2.3).
// Data are the lesson's Worked example 2: comparative pie charts of housing in Town A and Town B.
import { C, svg, t } from '../style.mjs';
import { note } from '../shapes.mjs';
import { tc, fx } from '../o-level-statistics-helpers.mjs';

export const slug = 'cambridge-o-level-statistics-4040-interpretation-data-tabular-pictorial-diagrammatic';
const W = 900;
const A = { total: 4500, r: 6, ang: 100 }, B = { r: 4, ang: 144 };
B.total = A.total * (B.r / A.r) ** 2;
if (Math.round(B.total) !== 2000) throw new Error('B total');
const flatsA = (A.ang / 360) * A.total, flatsB = (B.ang / 360) * B.total;
if (Math.round(flatsA) !== 1250 || Math.round(flatsB) !== 800) throw new Error('flats');
if (fx((A.ang / 360) * 100, 1) !== '27.8') throw new Error('pctA');

const pt = (cx, cy, r, deg) => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];
function pie(cx, cy, r, ang, hi, lo) {
  const [x1, y1] = pt(cx, cy, r, 0), [x2, y2] = pt(cx, cy, r, ang);
  const large = ang > 180 ? 1 : 0;
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${lo}" stroke="${C.ink}" stroke-width="3"/>` +
    `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="${hi}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
}

function pies() {
  const o = [];
  const k = 25; // pixels per cm of radius
  const cA = [250, 320], cB = [650, 320];
  o.push(pie(cA[0], cA[1], A.r * k, A.ang, C.mustard, C.tealLight));
  o.push(pie(cB[0], cB[1], B.r * k, B.ang, C.mustard, C.tealLight));
  // sector labels
  const [lax, lay] = pt(cA[0], cA[1], A.r * k * 0.6, A.ang / 2);
  o.push(tc(lax, lay + 6, 'flats', { size: 17, weight: 700 }));
  const [lbx, lby] = pt(cB[0], cB[1], B.r * k * 0.58, B.ang / 2);
  o.push(tc(lbx, lby + 6, 'flats', { size: 17, weight: 700 }));
  o.push(tc(cA[0] - 60, cA[1] + 85, 'other homes', { size: 16, fill: C.muted }));
  o.push(tc(cB[0] - 36, cB[1] + 46, 'other homes', { size: 15, fill: C.muted }));
  o.push(tc(cA[0], 120, 'Town A: 4500 homes', { size: 20, weight: 700 }));
  o.push(tc(cA[0], 144, 'radius 6 cm, flats sector 100°', { size: 16, fill: C.muted }));
  o.push(tc(cB[0], 120, 'Town B: 2000 homes', { size: 20, weight: 700 }));
  o.push(tc(cB[0], 144, 'radius 4 cm, flats sector 144°', { size: 16, fill: C.muted }));
  o.push(tc(cA[0], 520, 'Flats: 100/360 × 4500 = 1250', { size: 18, weight: 700 }));
  o.push(tc(cA[0], 546, 'Share: 100/360 = 27.8%', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(tc(cB[0], 520, 'Flats: 144/360 × 2000 = 800', { size: 18, weight: 700 }));
  o.push(tc(cB[0], 546, 'Share: 144/360 = 40%', { size: 18, weight: 700, fill: C.tealDark }));
  const n = note(50, 580, 800, [
    'Total for B = 4500 × (4/6)² = 2000. Radii compare totals through area.',
    ['Town B has the higher proportion of flats (40%), but Town A has more flats (1250 against 800).', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 580 + n.height + 36, 'Comparative pie charts: shares and amounts', o.join('\n'));
}

export const figures = [
  { name: '01-comparative-pies', after: '## Reading comparative pie charts', svg: pies(),
    alt: 'Two comparative pie charts of housing. Town A has 4500 homes, a circle of radius 6 cm, with a flats sector of 100 degrees, which is 1250 flats or 27.8 percent. Town B has 2000 homes, a smaller circle of radius 4 cm, with a flats sector of 144 degrees, which is 800 flats or 40 percent. Town B has the higher proportion of flats but Town A has more flats.',
    caption: 'Angles compare shares; with the totals they compare amounts. Town B has the larger share of flats, Town A the larger number.' },
];
