import { C, svg, panel, tx, pill, dline, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-computer-architecture';
export const figures = [];

{
  let b = '';
  b += panel(30, 100, 560, 290, '#ffffff', C.tealDark);
  b += tx(50, 130, 'CPU', { size: 22, weight: 700, fill: C.tealDark });
  b += pill(50, 150, 160, 90, ['CU', 'decodes, sends', 'control signals'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  b += pill(230, 150, 160, 90, ['ALU', 'arithmetic', 'and logic'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  b += pill(410, 150, 160, 90, ['ACC', 'result from', 'the ALU'], { fill: C.tealLight, edge: C.tealDark, size: 16 });
  const rx = [50, 183, 316, 449];
  const regs = [['PC', 'address of', 'next', 'instruction'], ['MAR', 'address', 'being', 'accessed'], ['MDR', 'contents read', 'or written'], ['CIR', 'instruction', 'being decoded']];
  regs.forEach((r, i) => { b += pill(rx[i], 265, 121, 100, r, { fill: C.cream, edge: C.olive, size: 15 }); });
  b += pill(770, 140, 110, 230, ['Main', 'memory', '(RAM)', 'holds', 'instructions', 'and data'], { fill: '#ffffff', edge: C.ink, size: 16 });
  const ay = [185, 270, 355];
  b += dline(590, ay[0], 770, ay[0], { color: C.blue });
  b += dline(590, ay[1], 770, ay[1], { color: C.tealDark, both: true, marker: 'ahT' });
  b += dline(590, ay[2], 770, ay[2], { color: C.rust, both: true, marker: 'ahR' });
  const lab = [['Address bus', C.blue, 'CPU → memory only', ''], ['Data bus', C.tealDark, 'data and instructions', '(both ways)'], ['Control bus', C.rust, 'read, write and clock', '(both ways)']];
  lab.forEach(([n, col, s1, s2], i) => {
    const k = s2 ? 3 : 2;
    b += tx(680, ay[i] - 14 - 22 * (k - 1), n, { size: 17, weight: 700, anchor: 'middle', fill: col });
    b += tx(680, ay[i] - 14 - 22 * (k - 2), s1, { size: 15, anchor: 'middle' });
    if (s2) b += tx(680, ay[i] - 14, s2, { size: 15, anchor: 'middle' });
  });
  const p = textPanel(30, 410, 840, [
    'Fetch: PC copied to MAR; the address goes on the address bus and a read signal on the control bus; the instruction returns on the data bus to the MDR, then is copied to the CIR; the PC is incremented.',
    'Decode: the CU decodes the instruction in the CIR. Execute: the instruction is carried out; the ALU calculates and the result goes to the ACC.',
  ], { size: 16, gap: 8 });
  b += p.svg;
  figures.push({
    name: '01-cpu-registers-and-buses',
    svg: svg(900, 410 + p.height + 30, 'Inside the CPU: registers and buses', b),
    alt: 'Block diagram of the CPU containing the control unit, the arithmetic logic unit, the accumulator and the program counter, memory address register, memory data register and current instruction register. Three buses join the CPU to main memory: the address bus carries addresses one way from the CPU to memory, and the data bus and control bus work in both directions.',
    caption: "The CPU's registers and the three buses that link it to main memory.",
    after: '## Components and their purposes',
  });
}
