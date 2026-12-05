// Figures for AQA A-level Chemistry 7405, Catalysts: reaction profile and Maxwell-Boltzmann with a lower activation energy.
import { C, t, tc, rect, arrow, path, finish, bump, vdbl, ax, line, dash } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-catalysts';

function profile() {
  const o = [];
  o.push(rect(50, 110, 800, 490, '#ffffff', C.panelEdge, 2.5, 14));
  ax(o, 130, 500, 690, 340, 'Progress of reaction', 'Energy');
  const R = 300, P = 420;
  o.push(bump(150, 300, 460, 620, 790, R, 190, P, C.ink));
  o.push(bump(150, 300, 460, 620, 790, R, 245, P, C.rust));
  // Ea arrows with dashed guides to each peak
  o.push(dash(205, 190, 440, 190, C.ink, 2)); o.push(vdbl(205, R, 190, C.ink));
  o.push(dash(255, 245, 440, 245, C.rust, 2)); o.push(vdbl(255, R, 245, C.rust));
  o.push(t(215, 178, 'Eₐ uncatalysed', { size: 17, weight: 700 }));
  o.push(t(265, 232, 'Eₐ catalysed', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(150, R + 28, 'Reactants', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(630, P - 14, 'Products', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(dash(650, R, 740, R, C.muted, 2)); o.push(vdbl(740, R, P, C.tealDark));
  o.push(t(752, 366, 'ΔH', { size: 18, weight: 700, fill: C.tealDark })); o.push(t(752, 390, 'same', { size: 16 }));
  // key
  o.push(line(560, 150, 600, 150, C.ink, 4)); o.push(t(610, 156, 'without catalyst', { size: 16 }));
  o.push(line(560, 180, 600, 180, C.rust, 4)); o.push(t(610, 186, 'with catalyst', { size: 16 }));
  return finish(o, 600, 'Reaction profile with a catalyst', ['An exothermic reaction. The catalyst gives an alternative route with a lower peak, so Eₐ is lower. The reactants and products are at the same levels, so ΔH is unchanged.']);
}

function mb() {
  const o = [];
  o.push(rect(50, 110, 800, 440, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 130, y0 = 480, W = 660, H = 300;
  const f = (u) => Math.pow(u, 1.0) * Math.exp(-u / 0.18); // u in 0..1
  const fm = f(0.18);
  const X = (u) => x0 + u * W, Y = (u) => y0 - (f(u) / fm) * H * 0.9;
  const ec = 0.40, eu = 0.58; // catalysed Ea (left), uncatalysed Ea
  const poly = (u0) => { let d = `M${X(u0)},${y0}`; for (let u = u0; u <= 1.0001; u += 0.01) d += ` L${X(u).toFixed(1)},${Y(u).toFixed(1)}`; return d + ` L${X(1)},${y0} Z`; };
  o.push(`<path d="${poly(ec)}" fill="${C.rust}" fill-opacity="0.3"/>`);
  o.push(`<path d="${poly(eu)}" fill="${C.tealDark}" fill-opacity="0.55"/>`);
  let d = `M${X(0)},${y0}`; for (let u = 0; u <= 1.0001; u += 0.01) d += ` L${X(u).toFixed(1)},${Y(u).toFixed(1)}`;
  o.push(path(d, { w: 4 }));
  ax(o, x0, y0, W + 40, 330, 'Energy', 'Fraction of molecules');
  o.push(dash(X(ec), y0, X(ec), Y(ec), C.rust, 2.5)); o.push(dash(X(eu), y0, X(eu), Y(eu), C.ink, 2.5));
  o.push(t(X(ec) + 8, y0 + 30, 'Eₐ catalysed', { size: 16, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(eu) - 8, y0 + 30, 'Eₐ', { size: 16, weight: 700, anchor: 'start' }));
  // key
  o.push(rect(520, 150, 22, 18, 'rgba(0,0,0,0)', C.ink, 0)); 
  o.push(rect(560, 150, 24, 20, C.tealDark, C.ink, 1.5, 3)); o.push(t(594, 167, 'enough energy, uncatalysed', { size: 16 }));
  o.push(rect(560, 182, 24, 20, '#e2c3a8', C.ink, 1.5, 3)); o.push(t(594, 199, 'extra, with the lower Eₐ', { size: 16 }));
  return finish(o, 550, 'Maxwell–Boltzmann: a catalyst lowers Eₐ', ['There is one curve because the temperature has not changed. The lower Eₐ lies to the left, so the area to its right is larger: a greater proportion of molecules have at least that energy.']);
}
export const figures = [
  { name: '01-catalysed-profile', after: '### Reaction profile with and without a catalyst', svg: profile(),
    alt: 'Reaction profile for an exothermic reaction. Two curves start at the same reactants level and end at the same lower products level. The uncatalysed curve has a high peak, labelled activation energy uncatalysed. The catalysed curve has a lower peak, labelled activation energy catalysed. DeltaH is the same for both.',
    caption: 'A catalyst lowers the peak (Eₐ) but not the start and finish levels, so ΔH is unchanged.' },
  { name: '02-catalyst-maxwell-boltzmann', after: '## Maxwell–Boltzmann explanation', svg: mb(),
    alt: 'One Maxwell-Boltzmann curve with two vertical lines. The line for the catalysed activation energy is to the left of the line for the uncatalysed activation energy. The area under the curve to the right of each line is shaded; the area beyond the lower activation energy is larger.',
    caption: 'One curve: the lower Eₐ (catalysed) is to the left, so more molecules have at least that energy.' },
];
