import { C, svg, panel, t, tl, line, dash, dot, rect, ray, box, dim, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-non-ionising-imaging');
export { slug, figures };

// 01 ultrasound pulse and echoes
{
  let s = panel(30, 110, 840, 420);
  const x0 = 150, w = 330;
  // transducer, gel, tissue layers
  s += rect(x0, 135, w, 28, C.mustard, C.ink, 2.5) + t(x0 + w / 2, 156, 'transducer', { size: 17, weight: 700, anchor: 'middle' });
  s += rect(x0, 163, w, 14, C.tealLight, C.tealDark, 1.5) + t(x0 + w + 12, 175, 'gel (replaces air)', { size: 16, weight: 700, fill: C.tealDark });
  s += rect(x0, 177, w, 100, C.cream, C.olive, 1.5) + t(x0 + w + 12, 232, 'soft tissue', { size: 16, weight: 700 });
  s += rect(x0, 277, w, 70, C.sand, C.olive, 1.5) + t(x0 + w + 12, 318, 'soft tissue', { size: 16, weight: 700 });
  s += rect(x0, 347, w, 105, C.rock, C.rockDark, 2) + t(x0 + w + 12, 405, 'bone or gas', { size: 16, weight: 700 });
  // pulse downwards (left), echoes upwards (right)
  s += ray(x0 + 80, 182, x0 + 80, 272, C.tealDark, 4) + ray(x0 + 80, 282, x0 + 80, 342, C.tealDark, 3);
  s += ray(x0 + 160, 272, x0 + 160, 186, C.rust, 2.5) + ray(x0 + 240, 342, x0 + 240, 186, C.rust, 4);
  s += tl(x0 + w + 12, 262, ['soft tissue boundary:', 'weak echo (about 1%)'], { size: 15, weight: 700, fill: C.rust }, 19);
  s += tl(x0 + w + 12, 345, ['strong echo: nothing', 'imaged beyond it'], { size: 15, weight: 700, fill: C.rust }, 19);
  s += t(x0, 490, 'teal arrows: the pulse going down', { size: 16, weight: 700, fill: C.tealDark }) + t(x0 + 330, 490, 'red arrows: the echoes coming back', { size: 16, weight: 700, fill: C.rust });
  s += dim(x0 - 36, 177, x0 - 36, 347, 'depth', { lx: x0 - 52, ly: 266, anchor: 'end' });
  s += box(30, 545, 840, 100, ['Pulse down, echo up: depth = ct/2, where t is the round-trip time.', 'A large impedance difference gives a strong echo; gel stops the strong reflection at an air–skin boundary.', 'Next pulse only after the deepest echo has returned.'], { size: 16, weight: 600, lh: 28 });
  add('01-ultrasound-echoes',
    svg(900, 670, 'Ultrasound: pulse and echoes', s),
    'Cross-section of an ultrasound scan. A transducer on a layer of gel sends a pulse down through two layers of soft tissue towards bone or gas. Each boundary sends an echo back up to the transducer. The soft tissue boundary gives a weak echo of about 1% and the boundary with bone or gas gives a strong echo, so nothing beyond it is imaged. Depth is ct/2 where t is the round-trip time.',
    'An ultrasound pulse goes down and a weak echo returns from each soft-tissue boundary; depth = ct/2, with t the round-trip time.',
    '## 3.10.4.1 Ultrasound imaging');
}
