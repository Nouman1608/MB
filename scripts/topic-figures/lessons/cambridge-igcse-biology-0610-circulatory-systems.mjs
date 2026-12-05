// Cambridge IGCSE Biology 0610 9.1: single circulation in a fish and double circulation in a mammal (Extended).
import { C, svg, t, box, arr, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'circulatory-systems';
export const facts = ['heart', 'gills', 'lungs', 'twice', 'once', 'deoxygenated', 'oxygenated'];

const node = (x, y, w, h, lines, fill) => box(x, y, w, h, fill) + lines.map((l, i) => t(x + w / 2, y + (lines.length === 1 ? h / 2 + 7 : 28 + i * 24), l, { size: i === 0 ? 20 : 17, weight: i === 0 ? 700 : 400, anchor: 'middle' })).join('');

function body() {
  let s = '';
  // left panel: fish
  s += box(30, 120, 450, 520, '#fff');
  s += t(255, 158, 'Fish: single circulation', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark });
  s += node(50, 333, 170, 100, ['Heart', 'pumps deoxygenated', 'blood only'], C.cream);
  s += node(300, 215, 150, 60, ['Gills'], C.tealLight);
  s += node(300, 475, 150, 60, ['Body'], C.tealLight);
  s += arr(222, 345, 300, 255) + arr(375, 277, 375, 473) + arr(300, 505, 205, 435);
  s += t(255, 585, 'Blood passes through the heart once', { size: 19, anchor: 'middle', weight: 600 });
  s += t(255, 612, 'per complete circuit', { size: 19, anchor: 'middle', weight: 600 });
  // right panel: mammal
  s += box(520, 120, 450, 520, '#fff');
  s += t(745, 158, 'Mammal: double circulation', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark });
  s += node(640, 190, 210, 56, ['Lungs'], C.tealLight);
  s += node(530, 330, 210, 86, ['Right side of heart', 'deoxygenated blood'], C.cream);
  s += node(750, 330, 210, 86, ['Left side of heart', 'oxygenated blood'], C.cream);
  s += node(640, 500, 210, 56, ['Body'], C.tealLight);
  s += arr(640, 328, 690, 250) + arr(800, 248, 850, 328) + arr(850, 420, 800, 498) + arr(690, 498, 640, 420);
  s += t(745, 585, 'Blood passes through the heart twice', { size: 19, anchor: 'middle', weight: 600 });
  s += t(745, 612, 'per complete circuit', { size: 19, anchor: 'middle', weight: 600 });
  return s;
}
export const figures = [{
  name: '01-single-and-double', after: '## 9.1.3 Double circulation in a mammal (Extended only)',
  svg: svg(1000, 670, 'Single and double circulation', body(), 'Extended only'),
  alt: 'Two circuits. In a fish, blood flows from the heart to the gills, then to the body, then back to the heart; the heart pumps deoxygenated blood only and the blood passes through the heart once per complete circuit. In a mammal, blood flows from the right side of the heart, which holds deoxygenated blood, to the lungs and back to the left side of the heart, which holds oxygenated blood; it then flows from the left side to the body and back to the right side. The blood passes through the heart twice per complete circuit.',
  caption: 'A fish has a single circulation; a mammal has a double circulation with a separate loop through the lungs.',
}];
