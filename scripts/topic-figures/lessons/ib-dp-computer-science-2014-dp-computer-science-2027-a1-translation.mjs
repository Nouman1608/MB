// Figures for IB DP Computer Science A1.4 Translation (HL). Uses the lesson's own content only:
// the three levels table, compiler v interpreter comparison, bytecode/JVM/JIT, and the 1,000,000-iteration
// loop with four statements (4 x 1,000,000 = 4,000,000 translations).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note as note0 } from '../shapes.mjs';
const note = (x, y, w, lines, o) => { lines.forEach((l) => { const q = Array.isArray(l) ? l[0] : l; if (q.length > 92) console.warn('LONG', q.length, q); }); return note0(x, y, w, lines, o); };

export const slug = 'ib-dp-computer-science-2014-dp-computer-science-2027-a1-translation';
const W = 900;

const box = (x, y, w, h, lines, { fill = C.tealLight, edge = C.tealDark, size = 18, col = C.ink, bold = true } = {}) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  const lh = size * 1.3, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35;
  lines.forEach((l, i) => { s += t(x + w / 2, y0 + i * lh, l, { size: i === 0 && bold ? size : size - 2, weight: i === 0 && bold ? 700 : 400, fill: col, anchor: 'middle' }); });
  return s;
};
const TEAL = [C.tealLight, C.tealDark], MUST = [C.cream, C.olive], RUST = ['#f6e4dc', C.rust], BLUE = ['#dfe9f6', C.blue];

// ---------- 1. levels ----------
function levels() {
  const o = [];
  o.push(t(450, 100, 'A CPU can only execute machine code', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const rows = [
    ['High-level language', 'total = price * quantity', 'a compiler or interpreter', TEAL],
    ['Assembly language', 'LDA price  (mnemonics)', 'an assembler', MUST],
    ['Machine code', '10110100 ...', 'Executed directly', RUST],
  ];
  rows.forEach(([lvl, ex, by, [f, e]], i) => {
    const y = 130 + i * 110;
    o.push(box(40, y, 300, 76, [lvl, ex], { fill: f, edge: e, size: 19 }));
    o.push(t(50, y + 98, i < 2 ? 'Translated by: ' + by : 'Executed directly by the CPU', { size: 15, weight: 700, fill: e }));
  });
  o.push(panel(560, 130, 300, 296, '#ffffff', C.panelEdge));
  o.push(t(580, 168, 'High-level languages', { size: 17, weight: 700 }));
  ['English-like keywords,', 'variables, loops, functions', 'Easier to write, read, maintain', 'Largely independent of hardware'].forEach((l, i) => o.push(t(580, 196 + i * 26, l, { size: 15 })));
  o.push(t(580, 322, 'Machine code', { size: 17, weight: 700 }));
  ['Slow and error-prone to write', 'Will not run on another', 'processor family'].forEach((l, i) => o.push(t(580, 350 + i * 26, l, { size: 15 })));
  const n = note(60, 470, 780, [
    'A translator converts high-level (or assembly) code into a form the machine can execute.',
    'Python and Java are the two high-level languages used in the course.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Why translation is needed', o.join('\n'));
}

// ---------- 2. compiler v interpreter ----------
function compareFlow() {
  const o = [];
  o.push(panel(30, 110, 840, 190, '#ffffff', C.olive));
  o.push(t(50, 142, 'Compiler: translates the whole program once, before it runs', { size: 19, weight: 700, fill: C.olive }));
  o.push(box(50, 170, 170, 80, ['Source code'], { fill: C.panel, edge: C.ink }));
  o.push(arrow(224, 210, 276, 210));
  o.push(box(280, 170, 190, 80, ['Compiler', 'whole program, once'], { fill: MUST[0], edge: MUST[1], size: 18 }));
  o.push(arrow(474, 210, 526, 210));
  o.push(box(530, 170, 150, 80, ['Executable'], { fill: RUST[0], edge: RUST[1] }));
  o.push(arrow(684, 210, 716, 210));
  o.push(box(720, 170, 130, 80, ['Run', 'many times'], { fill: TEAL[0], edge: TEAL[1] }));
  o.push(panel(30, 320, 840, 190, '#ffffff', C.tealDark));
  o.push(t(50, 352, 'Interpreter: translates and runs one statement at a time, every run', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(box(50, 380, 170, 80, ['Source code'], { fill: C.panel, edge: C.ink }));
  o.push(arrow(224, 420, 276, 420));
  o.push(box(280, 380, 300, 80, ['Interpreter', 'one statement at a time'], { fill: TEAL[0], edge: TEAL[1], size: 18 }));
  o.push(arrow(584, 420, 636, 420));
  o.push(box(640, 380, 210, 80, ['Program runs', 'no executable produced'], { fill: BLUE[0], edge: BLUE[1], size: 18 }));
  o.push(path('M 560 466 C 560 492 300 492 300 466', { stroke: C.tealDark, w: 3 }).replace('/>', ' marker-end="url(#ahT)"/>'));
  o.push(t(430, 500, 'repeat for the next statement', { size: 14, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 540, 780, [
    'Compiler: fast to run; lists all errors; executable can be shared without the source code.',
    'Interpreter: slower; stops at the first error and shows the line; changes run immediately.',
    'A compiled executable is specific to one processor family and must be recompiled per platform.',
    'The user of an interpreted program needs the interpreter installed.',
  ]);
  o.push(n.svg);
  return svg(W, 540 + n.height + 40, 'Compiler and interpreter compared', o.join('\n'));
}

// ---------- 3. bytecode / VM / JIT ----------
function bytecode() {
  const o = [];
  o.push(t(450, 100, 'Modern languages combine the two approaches (for example Java)', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(box(30, 150, 170, 86, ['Source code'], { fill: C.panel, edge: C.ink }));
  o.push(arrow(204, 193, 246, 193));
  o.push(box(250, 150, 190, 86, ['Bytecode', 'compiled once'], { fill: MUST[0], edge: MUST[1] }));
  o.push(arrow(444, 193, 486, 193));
  o.push(box(490, 150, 190, 86, ['Virtual machine', 'runs the bytecode'], { fill: TEAL[0], edge: TEAL[1], size: 18 }));
  o.push(arrow(684, 193, 716, 193));
  o.push(box(720, 150, 150, 86, ['Hardware', 'real processor'], { fill: RUST[0], edge: RUST[1], size: 18 }));
  // JIT branch
  o.push(box(490, 300, 190, 86, ['JIT compiler', 'compiles busy parts'], { fill: BLUE[0], edge: BLUE[1], size: 18 }));
  o.push(arrow(560, 240, 560, 296, { color: C.blue, marker: 'ah' }));
  o.push(t(574, 274, 'hot loop found', { size: 14, weight: 700, fill: C.blue }));
  o.push(box(720, 300, 150, 86, ['Native code', 'fast later runs'], { fill: RUST[0], edge: RUST[1], size: 18 }));
  o.push(arrow(684, 343, 716, 343));
  // portability
  o.push(t(345, 300, 'Same bytecode runs on any', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(345, 322, 'platform that has a JVM', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  const n = note(60, 430, 780, [
    'Bytecode is not machine code: a virtual machine is needed to run it.',
    'Standard Python also compiles source to bytecode behind the scenes before interpreting it.',
    'JIT gives some of the speed of compilation with the portability of bytecode.',
    'The cost: a slower start and extra memory use.',
  ]);
  o.push(n.svg);
  return svg(W, 430 + n.height + 40, 'Bytecode, virtual machines and JIT compilation', o.join('\n'));
}

// ---------- 4. loop worked example ----------
function loopExample() {
  const o = [];
  o.push(t(450, 100, 'A loop runs 1,000,000 times with four statements in its body', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const cols = [
    ['Interpreter', RUST, ['Each statement is translated', 'every time it is reached', '4 × 1,000,000 =', '4,000,000 translations']],
    ['Compiler', MUST, ['The four statements are', 'translated once, before the run', 'The CPU runs machine code', 'with no translation at all']],
    ['JIT', TEAL, ['The loop is noticed as "hot"', 'and compiled after some', 'iterations', 'The rest run as native code']],
  ];
  cols.forEach(([head, [f, e], lines], i) => {
    const x = 30 + i * 288, y = 130, w = 270, h = 240;
    o.push(panel(x, y, w, h, '#ffffff', e));
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="52" rx="14" fill="${e}"/>`);
    o.push(t(x + w / 2, y + 34, head, { size: 22, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    lines.forEach((l, k) => o.push(t(x + 18, y + 94 + k * 32, l, { size: 16, weight: (i === 0 && k >= 2) ? 700 : 400, fill: (i === 0 && k >= 2) ? C.rust : C.ink })));
  });
  const n = note(60, 400, 780, [
    'A compute-heavy simulation is usually compiled or JIT-compiled.',
    'A short script that a teacher changes every lesson is comfortably interpreted.',
    'Translation cost depends on when and how often statements are translated.',
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'Worked example: why a loop exposes the difference', o.join('\n'));
}

export const figures = [
  { name: '01-translation-levels', after: '## Why translation is needed', svg: levels(),
    alt: 'Three levels of code: a high-level language statement (total = price * quantity) translated by a compiler or interpreter, assembly language (LDA price) translated by an assembler, and machine code (binary) executed directly by the CPU. Notes beside it describe the benefits of high-level languages and the drawbacks of writing machine code.',
    caption: 'High-level and assembly code must be translated into machine code the CPU can execute.' },
  { name: '02-compiler-v-interpreter', after: '## Compiler and interpreter compared', svg: compareFlow(),
    alt: 'Two flow diagrams. A compiler translates the whole source program once into an executable, which can then be run many times. An interpreter translates and executes the source one statement at a time on every run, repeating for the next statement, and produces no executable.',
    caption: 'A compiler translates once before running; an interpreter translates statement by statement every run.' },
  { name: '03-bytecode-jit', after: '## Bytecode, virtual machines and just-in-time compilation', svg: bytecode(),
    alt: 'Flow from source code, compiled once to bytecode, run by a virtual machine on the real hardware. The virtual machine passes busy parts of the program to a JIT compiler, which produces native code for fast later runs. The same bytecode runs on any platform with a JVM.',
    caption: 'Source is compiled to bytecode, run by a virtual machine, and hot parts are JIT-compiled to native code.' },
  { name: '04-loop-translations', after: '## Worked example: why a loop exposes the difference', svg: loopExample(),
    alt: 'Three cards for a loop of four statements run 1,000,000 times. An interpreter translates each statement every time, making 4,000,000 translations. A compiler translates the four statements once before the run. A JIT notices the loop is hot, compiles it, and the remaining iterations run as native code.',
    caption: 'An interpreter re-translates a loop body every iteration; a compiler translates it once.' },
];
