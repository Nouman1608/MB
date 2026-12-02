import { svg } from '../style.mjs';
import { W, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-mainframe-computers-and-supercomputers';

const rows = [
  ['Main job', 'A very large number of relatively simple tasks, processed reliably and securely, often for thousands of users at once', 'A small number of extremely complex calculations, completed as fast as possible using massive parallel processing'],
  ['Performance measured in', 'MIPS (millions of instructions per second)', 'FLOPS (floating-point operations per second)'],
  ['Longevity', 'Runs for many years and keeps old programs working', 'Usually replaced within about five years'],
  ['Operating system', 'Can run several at once in virtual machines', 'Usually a version of Linux'],
  ['Processors', 'Many, shared between tasks', 'Thousands to millions of cores working on one problem'],
  ['Input and output', 'Enormous volumes of input and output', 'Vast calculation on comparatively little input'],
  ['Heat', 'Needs cooling', 'Very large cooling systems, often liquid cooling'],
];
const t = table(20, 112, [180, 340, 340], ['Characteristic', 'Mainframe', 'Supercomputer'], rows, { size: 16 });

export const figures = [{
  name: '01-mainframe-vs-supercomputer',
  after: '## The nine characteristics compared',
  svg: svg(W, Math.ceil(112 + t.h + 30), 'Mainframe versus supercomputer', t.svg),
  alt: 'A table comparing mainframes and supercomputers. A mainframe handles a very large number of relatively simple tasks reliably and securely and is measured in MIPS; a supercomputer does a small number of extremely complex calculations as fast as possible with parallel processing and is measured in FLOPS. Mainframes last many years and run several operating systems in virtual machines; supercomputers are usually replaced within about five years and usually run Linux.',
  caption: 'A mainframe handles many simple tasks reliably (MIPS); a supercomputer runs few, extremely complex calculations as fast as possible (FLOPS).',
}];
