// IB DP ESS 5.1 Soil: a soil texture triangle with the loam (40/40/20) and sandy loam (70/15/15) samples shared by guide and notes, plus clay (20/20/60) from the notes. Values are sand/silt/clay %.
import { C, svg, panel, t } from '../style.mjs';
import { F } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-5-1';

const T = [450, 170], BL = [190, 620], BR = [710, 620];
// point from fractions of clay (top), sand (bottom-left), silt (bottom-right)
const P = (clay, sand, silt) => [clay * T[0] + sand * BL[0] + silt * BR[0], clay * T[1] + sand * BL[1] + silt * BR[1]];
const L = (a, b, col, w, dash = '') => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const halo = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 16}" font-weight="${o.weight || 400}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}" stroke="#ffffff" stroke-width="5" paint-order="stroke">${s}</text>`;

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 640));
  // grid at 20% steps
  for (const v of [0.2, 0.4, 0.6, 0.8]) {
    o.push(L(P(v, 1 - v, 0), P(v, 0, 1 - v), '#d5dede', 1.5)); // clay lines (horizontal)
    o.push(L(P(0, v, 1 - v), P(1 - v, v, 0), '#d5dede', 1.5)); // sand lines
    o.push(L(P(0, 1 - v, v), P(1 - v, 0, v), '#d5dede', 1.5)); // silt lines
  }
  o.push(`<polygon points="${T.join(',')} ${BL.join(',')} ${BR.join(',')}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`);
  // tick labels
  for (const v of [0.2, 0.4, 0.6, 0.8]) {
    const pc = Math.round(v * 100);
    const a = P(v, 1 - v, 0); o.push(t(a[0] - 12, a[1] + 5, String(pc), { size: 14, fill: C.muted, anchor: 'end' }));
    const b = P(0, v, 1 - v); o.push(t(b[0], b[1] + 24, String(pc), { size: 14, fill: C.muted, anchor: 'middle' }));
    const c = P(1 - v, 0, v); o.push(t(c[0] + 12, c[1] + 5, String(pc), { size: 14, fill: C.muted, anchor: 'start' }));
  }
  o.push(t(T[0], T[1] - 16, '100% clay', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(BL[0] - 20, BL[1] + 28, '100% sand', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(BR[0] + 20, BR[1] + 28, '100% silt', { size: 16, weight: 700, anchor: 'start' }));
  o.push(t(150, 372, 'Clay %', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 674, 'Sand %', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(750, 372, 'Silt %', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const pts = [
    { n: 'Loam', v: '40 sand, 40 silt, 20 clay', c: P(0.2, 0.4, 0.4), fill: F.cream },
    { n: 'Sandy loam', v: '70 sand, 15 silt, 15 clay', c: P(0.15, 0.7, 0.15), fill: F.green },
    { n: 'Clay', v: '20 sand, 20 silt, 60 clay', c: P(0.6, 0.2, 0.2), fill: F.rose },
  ];
  pts.forEach((p) => {
    o.push(`<circle cx="${p.c[0].toFixed(1)}" cy="${p.c[1].toFixed(1)}" r="9" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`);
  });
  const lab = (c, nm, det, dyN, dyD) => {
    o.push(halo(c[0], c[1] + dyN, nm, { weight: 700, size: 18, anchor: 'middle' }));
    o.push(halo(c[0], c[1] + dyD, det, { size: 14, anchor: 'middle' }));
  };
  lab(P(0.6, 0.2, 0.2), 'Clay', '20 sand, 20 silt, 60 clay', -20, 32);
  lab(P(0.2, 0.4, 0.4), 'Loam', '40 sand, 40 silt, 20 clay', -20, 32);
  lab(P(0.15, 0.7, 0.15), 'Sandy loam', '70 sand, 15 silt, 15 clay', 34, 54);
  o.push(t(450, 716, 'Percentages of sand, silt and clay must add up to 100.', { size: 16, fill: C.muted, anchor: 'middle' }));
  o.push(t(450, 738, 'Follow the clay line (parallel to the base) and the silt line; where they meet gives the class.', { size: 14, fill: C.muted, anchor: 'middle' }));
  return svg(900, 780, 'Soil texture triangle', o.join('\n'), 'Three example samples, written as sand, silt and clay percentages');
}

export const figures = [
  { name: '01-texture-triangle', after: '## Reading a texture triangle', svg: fig(),
    alt: 'A triangle with 100 percent clay at the top, 100 percent sand at the bottom left and 100 percent silt at the bottom right, with grid lines every 20 percent. Three samples are plotted: loam with 40 sand, 40 silt and 20 clay; sandy loam with 70 sand, 15 silt and 15 clay; and clay with 20 sand, 20 silt and 60 clay. The percentages of sand, silt and clay must add up to 100.',
    caption: 'A soil texture triangle: the sand, silt and clay percentages (total 100) fix one point, which gives the texture class.' },
];
