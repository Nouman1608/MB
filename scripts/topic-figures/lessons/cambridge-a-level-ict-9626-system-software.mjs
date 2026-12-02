import { svg, panel } from '../style.mjs';
import { C, W, T, wrap, card, arrow } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-system-software';

const bx = (x, y, w, h, label, o = {}) => card(x, y, w, '', label, { h, align: 'center', size: 16, fill: C.tealLight, edge: C.tealDark, ...o }).svg;
let b = panel(20, 112, 860, 214);
b += T(40, 148, 'Interpreters', { size: 22, weight: 700 });
b += bx(40, 190, 150, 70, 'Same source code', { fill: C.cream, edge: C.olive });
b += bx(320, 164, 270, 60, 'System A with its own interpreter');
b += bx(320, 242, 270, 60, 'System B with its own interpreter');
b += arrow(192, 214, 318, 194, { w: 3 }) + arrow(192, 238, 318, 270, { w: 3 });
wrap("Each interpreter turns the source into that system's machine code as the program runs.", 250, 16).forEach((l, i) => { b += T(615, 206 + i * 24, l, { size: 16 }); });

b += panel(20, 346, 860, 280);
b += T(40, 382, 'Cross compilers', { size: 22, weight: 700 });
b += bx(40, 452, 130, 64, 'One source', { fill: C.cream, edge: C.olive });
b += bx(210, 440, 200, 88, 'Host system: cross compiler');
b += arrow(172, 484, 208, 484, { w: 3 });
b += bx(470, 408, 200, 60, 'Executable for System A', { fill: C.panel });
b += bx(470, 500, 200, 60, 'Executable for System B', { fill: C.panel });
b += arrow(412, 470, 468, 438, { w: 3 }) + arrow(412, 498, 468, 530, { w: 3 });
b += bx(730, 408, 130, 60, 'System A', { fill: C.cream, edge: C.olive });
b += bx(730, 500, 130, 60, 'System B', { fill: C.cream, edge: C.olive });
b += arrow(672, 438, 728, 438, { w: 3 }) + arrow(672, 530, 728, 530, { w: 3 });
b += T(40, 596, 'One source is kept. On the host, a separate executable is compiled for each target, and the right one is distributed to each.', { size: 15, fill: C.muted });

export const figures = [{
  name: '01-one-program-different-systems',
  after: '## How a high-level program runs on different computer systems',
  svg: svg(W, 660, 'Running one program on different systems', b),
  alt: 'Two methods. Interpreters: the same source code is distributed, and each system has its own interpreter that turns the source into that system\'s machine code as the program runs. Cross compilers: one source is kept; on the host system a cross compiler produces a separate executable for each target system, and the right executable is distributed to each.',
  caption: 'Interpreters distribute the same source code; cross compilers build a separate executable for each target system.',
}];
