// AQA GCSE Physics 8463, Particle model and pressure (4.3.3). Gas compressed at constant temperature: pV = constant.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, sb } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-particle-model-and-pressure';

const mol = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`;

function cylinder(x0, len, label, pts, hits) {
  const o = [];
  const y0 = 170, h = 190;
  o.push(`<rect x="${x0}" y="${y0}" width="${len}" height="${h}" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<rect x="${x0 + len - 6}" y="${y0 + 4}" width="14" height="${h - 8}" fill="${C.rockDark}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<line x1="${x0 + len + 8}" y1="${y0 + h / 2}" x2="${x0 + len + 50}" y2="${y0 + h / 2}" stroke="${C.ink}" stroke-width="5"/>`);
  for (const [x, y] of pts) o.push(mol(x0 + x, y0 + y));
  // collision marks on the piston wall
  for (const y of hits) o.push(`<line x1="${x0 + len - 14}" y1="${y0 + y}" x2="${x0 + len - 6}" y2="${y0 + y}" stroke="${C.rust}" stroke-width="3.5" marker-end="url(#ahR)"/>`);
  o.push(t(x0 + len / 2, y0 + h + 34, label, { size: 18, weight: 700, anchor: 'middle' }));
  return o.join('');
}

function gas() {
  const o = [];
  // left: volume V (6 molecules), right: volume V/2 (same 6 molecules)
  o.push(cylinder(50, 340, 'Volume V', [[40, 40], [150, 120], [270, 50], [90, 150], [220, 160], [300, 100]], [60, 150]));
  o.push(cylinder(500, 170, 'Volume V ÷ 2', [[30, 40], [95, 120], [110, 50], [40, 150], [100, 168], [75, 85]], [40, 80, 120, 145, 175]));
  o.push(arrow(752, 265, 690, 265, { w: 4.5 }));
  o.push(t(722, 245, 'push', { size: 15, anchor: 'middle', weight: 700 }));
  o.push(t(722, 292, 'piston in', { size: 15, anchor: 'middle', weight: 700 }));
  o.push(t(220, 135, 'Fewer collisions per unit area', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(585, 135, 'More collisions per unit area', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(panel(40, 430, 820, 170));
  o.push(t(60, 466, 'Fixed mass of gas at constant temperature:   p' + sb('1') + 'V' + sb('1') + ' = p' + sb('2') + 'V' + sb('2') + '   (pV = constant)', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(60, 500, 'Same temperature, so the same average speed of molecules.', { size: 16 }));
  o.push(t(60, 526, 'Less volume: each unit area of wall is hit more often, so the force per unit area is larger.', { size: 16 }));
  o.push(t(60, 552, 'Pressure and volume are inversely proportional: volume halved, pressure doubles.', { size: 16, weight: 700 }));
  o.push(t(60, 582, 'Gas pressure acts at right angles to any surface.', { size: 15, fill: C.muted }));
  return svg(900, 625, 'Volume and pressure of a gas', o.join('\n'));
}

export const figures = [
  { name: '01-pv-constant', after: '## Volume and pressure at constant temperature', svg: gas(),
    alt: 'A fixed mass of gas in a cylinder with a piston, shown at volume V and again at volume V divided by 2 after the piston is pushed in. The same molecules at the same temperature hit each unit area of wall more often in the smaller volume, so the pressure is larger. Pressure and volume are inversely proportional, p1 V1 equals p2 V2, so halving the volume doubles the pressure.',
    caption: 'At constant temperature, halving the volume doubles the pressure: p₁V₁ = p₂V₂.' },
];
