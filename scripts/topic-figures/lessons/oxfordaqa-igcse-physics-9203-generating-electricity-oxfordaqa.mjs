import { C, svg, panel, t, tl, line, path, ray, dim, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-generating-electricity-oxfordaqa');
export { slug, figures };

// 01 alternator vs dynamo output
{
  const x0 = 70, per = 140, am = 70;
  const axis = (ymid, ytop, ybot) => ray(x0, ybot, x0, ytop, C.ink, 3) + ray(x0, ymid, x0 + 340, ymid, C.ink, 3) + t(x0 - 10, ytop - 8, 'pd', { size: 17, weight: 700, anchor: 'start' }) + t(x0 + 340, ymid + 26, 'time', { size: 17, weight: 700, anchor: 'end' });
  let a = axis(290, 195, 380) + path(((() => { let d = ''; for (let x = 0; x <= 2 * per; x += 2) d += (d ? 'L' : 'M') + (x0 + x) + ',' + (290 - am * Math.sin((2 * Math.PI * x) / per)).toFixed(1); return d; })()), { stroke: C.rust, w: 4 });
  a += dim(x0, 408, x0 + per, 408, '', { color: C.tealDark }) + t(x0 + per / 2, 432, 'one turn = one cycle', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark });
  let b = axis(360, 195, 380).replace(/x1="70" y1="380"/, 'x1="70" y1="380"') + path(((() => { let d = ''; for (let x = 0; x <= 2 * per; x += 2) d += (d ? 'L' : 'M') + (x0 + x) + ',' + (360 - am * Math.abs(Math.sin((Math.PI * x) / (per / 2)))).toFixed(1); return d; })()), { stroke: C.rust, w: 4 });
  b += dim(x0, 408, x0 + per, 408, '', { color: C.tealDark }) + t(x0 + per / 2, 432, 'one turn = two humps', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark });
  const shift = (s, dx) => `<g transform="translate(${dx} 0)">${s}</g>`;
  add('01-alternator-dynamo',
    svg(900, 560, 'Alternator and dynamo output',
      panel(30, 110, 410, 340) + t(235, 145, 'Alternator: ac', { size: 20, weight: 700, anchor: 'middle' }) + t(235, 168, 'wave above and below zero', { size: 16, anchor: 'middle', fill: C.muted }) + a +
      panel(460, 110, 410, 340) + t(665, 145, 'Dynamo: dc', { size: 20, weight: 700, anchor: 'middle' }) + t(665, 168, 'humps all on one side of zero', { size: 16, anchor: 'middle', fill: C.muted }) + shift(b, 430) +
      box(30, 465, 840, 70, ['Faster rotation: taller peaks and a shorter period.', 'The pd is a maximum when the coil sides cut field lines fastest.'], { size: 17, lh: 28 })),
    'Two pd-time graphs. The alternator gives an alternating wave that crosses zero, one full cycle for one turn of the coil. The dynamo gives humps that all lie on one side of zero, two humps for one turn of the coil.',
    'An alternator gives ac that crosses zero; a dynamo gives dc humps that never cross zero.',
    '## Alternators and dynamos (statement e)');
}
