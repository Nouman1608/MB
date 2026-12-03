// Figure for AQA GCSE Chemistry 8462, Exothermic and endothermic reactions: reaction profiles.
import { C, t, tc, line, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-exothermic-and-endothermic-reactions';
function panel(o, x, exo) {
  const y0 = 100, w = 390, h = 520;
  const [fill, edge] = exo ? ['#f3d9c8', C.rust] : ['#dfe9f6', C.blue];
  card(o, x, y0, w, h, exo ? 'Exothermic' : 'Endothermic', fill, edge);
  const ax = x + 50, bot = y0 + 300, top = y0 + 62;
  o.push(arrow(ax, bot, ax, top, { w: 3 })); o.push(line(ax, bot, x + w - 24, bot, C.ink, 3));
  o.push(t(ax + 12, top + 10, 'Energy', { size: 16, weight: 700 }));
  o.push(tc(x + w / 2 + 14, bot + 28, 'Progress of reaction', { size: 16, weight: 700 }));
  const yr = exo ? y0 + 150 : y0 + 240, yp = exo ? y0 + 240 : y0 + 150, yk = y0 + 95;
  const a0 = ax + 14, px = x + 170, ex = x + 250, end = x + 300;
  o.push(`<path d="M${a0},${yr} L${a0 + 30},${yr} C${a0 + 90},${yr} ${px - 45},${yk} ${px},${yk} C${px + 45},${yk} ${ex - 55},${yp} ${ex},${yp} L${end},${yp}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`);
  o.push(`<line x1="${a0 + 30}" y1="${yr}" x2="${x + 335}" y2="${yr}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(arrow(px, yr - 4, px, yk + 8, { color: C.olive, marker: 'ahO', w: 4 }));
  o.push(arrow(x + 335, yr + (exo ? 4 : -4), x + 335, yp + (exo ? -8 : 8), { color: edge, marker: exo ? 'ahR' : 'ah', w: 4 }));
  o.push(t(a0 + 4, yr + 24, 'Reactants', { size: 16, weight: 700 }));
  o.push(tc(x + 310, exo ? yp + 26 : yp - 16, 'Products', { size: 16, weight: 700 }));
  // key
  o.push(arrow(x + 24, y0 + 352, x + 64, y0 + 352, { color: C.olive, marker: 'ahO', w: 4 })); o.push(t(x + 74, y0 + 358, 'Activation energy', { size: 15 }));
  o.push(arrow(x + 24, y0 + 384, x + 64, y0 + 384, { color: edge, marker: exo ? 'ahR' : 'ah', w: 4 })); o.push(t(x + 74, y0 + 390, 'Overall energy change', { size: 15 }));
  const facts = exo
    ? ['Temperature of the surroundings rises.', 'Products are lower in energy.', 'Examples: combustion, oxidation, neutralisation.']
    : ['Temperature of the surroundings falls.', 'Products are higher in energy.', 'Examples: thermal decomposition, citric acid with sodium hydrogencarbonate.'];
  lines(o, x + 24, y0 + 428, facts, w - 48, { size: 15, lh: 1.3 });
}
function fig() {
  const o = []; panel(o, 50, true); panel(o, 460, false);
  return finish(o, 620, 'Reaction profiles', ['Draw a curved line from the reactant level, over a peak, to the product level. Activation energy always goes up to the peak.']);
}
export const figures = [{
  name: '01-reaction-profiles', after: '## 4.5.1.2 Reaction profiles', svg: fig(),
  alt: 'Two reaction profiles, each with energy on the vertical axis and progress of reaction on the horizontal axis. Exothermic: a curve rises from the reactants over a peak and falls to products at a lower energy, so the overall energy change arrow points downwards; the surroundings get hotter. Endothermic: a curve rises from the reactants over a peak to products at a higher energy, so the overall energy change arrow points upwards; the surroundings get colder. In both, the activation energy arrow goes from the reactant level up to the peak.',
  caption: 'Reaction profiles: exothermic products end lower, endothermic products end higher; activation energy goes up to the peak.' }];
