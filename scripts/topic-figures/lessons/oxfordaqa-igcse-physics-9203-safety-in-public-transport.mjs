import { C, svg, panel, t, tl, rect, dim, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-safety-in-public-transport');
export { slug, figures };

// 01 stopping distance at speed v and 2v (relative lengths: thinking x2, braking x4)
{
  const u = 90, x0 = 190;
  const row = (y, name, th, br) => {
    let s = t(x0 - 18, y + 33, name, { size: 20, weight: 700, anchor: 'end' });
    s += rect(x0, y, th * u, 50, '#dce9e7', C.tealDark, 3) + t(x0 + (th * u) / 2, y + 31, th === 1 ? 'thinking' : 'thinking ×' + th, { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark });
    s += rect(x0 + th * u, y, br * u, 50, '#f0d2bf', C.rust, 3) + t(x0 + th * u + (br * u) / 2, y + 31, br === 1 ? 'braking' : 'braking ×' + br, { size: 16, weight: 700, anchor: 'middle', fill: C.rust });
    s += dim(x0, y + 72, x0 + (th + br) * u, y + 72, '', { color: C.ink }) + t(x0 + ((th + br) * u) / 2, y + 100, 'stopping distance', { size: 16, weight: 700, anchor: 'middle' });
    return s;
  };
  let a = row(150, 'speed v', 1, 1) + row(290, 'speed 2v', 2, 4);
  add('01-stopping-distance',
    svg(900, 620, 'Stopping distance and speed', panel(20, 110, 860, 330) + a +
      box(20, 455, 860, 145, ['Stopping distance = thinking distance + braking distance.', 'Doubling the speed doubles the thinking distance (speed × reaction time).', 'Kinetic energy is ×4, so with the same braking force the braking distance is ×4.', 'Braking distance = kinetic energy ÷ braking force.'], { size: 17, lh: 30 })),
    'Two bars compared. At speed v the thinking distance and the braking distance are each one unit long. At twice the speed the thinking distance is twice as long and the braking distance four times as long. The total of the two is the stopping distance.',
    'Doubling the speed doubles the thinking distance but makes the braking distance four times longer.',
    '## Why braking distance depends on speed squared');
}
