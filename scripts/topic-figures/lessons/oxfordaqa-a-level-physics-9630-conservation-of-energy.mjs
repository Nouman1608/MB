import { C, svg, panel, t, line, poly, dim, dash, circ, rt, rect, shade, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-conservation-of-energy');
export { slug, figures };

{
  let b = panel(30, 100, 500, 400) + panel(550, 100, 320, 400);
  // slope: top (110,190) down to (440,420)
  b += shade([[110, 190], [440, 420], [110, 420]], C.sand, 0.9);
  b += poly([[110, 190], [440, 420]], C.ink, 4) + line(80, 420, 480, 420, C.ink, 4);
  b += dash(110, 190, 110, 420, C.muted, 2.5);
  b += dim(80, 190, 80, 420, '', { color: C.tealDark });
  b += rt(70, 312, 'Δh', { size: 20, weight: 700, anchor: 'end', fill: C.tealDark });
  b += dim(127, 165, 457, 395, '', { color: C.rust });
  b += t(345, 255, 's: path length', { size: 18, weight: 700, fill: C.rust });
  b += circ(120, 172, 13, C.mustard) + circ(430, 403, 13, C.mustard);
  b += t(150, 150, 'start', { size: 17, weight: 700 }) + t(400, 450, 'end', { size: 17, weight: 700 });
  b += t(130, 130, 'Slope length is not the height Δh', { size: 16, fill: C.muted, anchor: 'start' });
  // bars
  const base = 400, H = 200;
  b += rect(585, base - H, 60, H, C.mustard, C.ink, 2.5);
  b += rect(700, base - 130, 60, 130, C.tealDark, C.ink, 2.5) + rect(700, base - H, 60, 70, C.rust, C.ink, 2.5);
  b += line(570, base, 790, base, C.ink, 3);
  b += t(615, base + 28, 'Start', { size: 17, weight: 700, anchor: 'middle' }) + t(730, base + 28, 'End', { size: 17, weight: 700, anchor: 'middle' });
  b += rt(615, base - H - 12, 'mgΔh', { size: 18, weight: 700, anchor: 'middle' });
  b += t(730, base - H - 12, '½mv² + Fs', { size: 18, weight: 700, anchor: 'middle' });
  b += t(710, 150, 'Energy account', { size: 19, weight: 700, anchor: 'middle' });
  b += t(710, 475, '(bar heights illustrative)', { size: 15, fill: C.muted, anchor: 'middle' });
  b += rect(60, 520, 20, 20, C.tealDark, C.ink, 1.5) + t(90, 537, '½mv²: kinetic energy at the end', { size: 17 });
  b += rect(60, 552, 20, 20, C.rust, C.ink, 1.5) + t(90, 569, 'Fs: work against resistive forces (internal energy of the surroundings)', { size: 17 });
  b += t(450, 120, '', {});
  b += t(450, 603, 'Start energy = end energy + work against resistive forces', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  add('01-energy-account-slope',
    svg(900, 630, 'The energy account with resistive forces', b),
    'A slope with a start point at the top and an end point at the bottom. The vertical height Δh and the path length s along the slope are marked, and the notes warn that the slope length is not the height. Bars show the start energy mgΔh equal in total height to the end energy, which is made of kinetic energy half m v squared plus the work Fs done against resistive forces. Start energy equals end energy plus work against resistive forces.',
    'Energy conservation with resistive forces: the gravitational energy lost, mgΔh, equals the kinetic energy gained plus Fs, where s is the path length rather than the height.',
    '## The principle');
}
