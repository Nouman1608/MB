// AQA A-level Biology 7402 3.3.1: surface area to volume ratio falls as size increases (sphere SA:V = 3 / r, from the notes).
import { C, svg, t, arrow } from '../style.mjs';
import { axes, dot, dash } from '../shapes.mjs';
import { footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-surface-area-to-volume-ratio';

function fig() {
  let b = '';
  const x0 = 110, y0 = 400, w = 640, h = 270;
  b += axes(x0, y0, w, h, 'Radius of sphere', 'SA:V ratio');
  const pts = [];
  for (let r = 1; r <= 10.01; r += 0.1) {
    const px = x0 + 30 + ((r - 1) / 9) * (w - 80);
    const py = y0 - (3 / r / 3) * (h - 30);
    pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
  }
  b += `<path d="M${pts.join(' L')}" fill="none" stroke="${C.rust}" stroke-width="5"/>`;
  b += t(x0 + 300, y0 - 190, 'SA:V = 3 ÷ r', { size: 24, weight: 700, fill: C.rust });
  const p1x = x0 + 30, p1y = y0 - (h - 30);
  const p2x = x0 + 30 + ((10 - 1) / 9) * (w - 80), p2y = y0 - ((3 / 10) / 3) * (h - 30);
  b += dot(p1x, p1y, C.mustard, 10) + dot(p2x, p2y, C.mustard, 10);
  b += t(p1x + 18, p1y + 8, 'small: high ratio', { size: 17, weight: 700 });
  b += t(p2x - 8, p2y - 22, 'large: low ratio', { size: 17, weight: 700, anchor: 'end' });
  const f = footer(470, [
    ['Ten times the radius gives one-tenth of the ratio.', { weight: 700, fill: C.tealDark }],
    'The need for exchange depends on volume (the amount of respiring tissue); the rate of exchange depends on surface area and diffusion distance.',
    'Larger organisms solve this with a flattened or long, thin body, specialised exchange surfaces and mass transport systems.',
  ]);
  b += f.svg;
  return svg(W, Math.round(470 + f.h + 30), 'Surface area to volume ratio falls as size rises', b);
}

export const figures = [
  { name: '01-sav-falls-with-size', after: '## Why the ratio falls as size increases', svg: fig(),
    alt: 'A graph of surface area to volume ratio against the radius of a sphere. A falling curve shows SA:V = 3 divided by r: small spheres have a high ratio and large spheres a low ratio, and ten times the radius gives one-tenth of the ratio. Notes say the need for exchange depends on volume while the rate of exchange depends on surface area and diffusion distance, and that larger organisms solve the problem with body shape, exchange surfaces and mass transport systems.',
    caption: 'As size increases the surface area to volume ratio decreases (for a sphere, SA:V = 3 ÷ r).' },
];
