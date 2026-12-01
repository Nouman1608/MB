import { C, svg, T, lbox, ctext, box, arrow, dbl, elbow, plainline } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-systems-architecture';
export const figures = [];

// 01 Von Neumann architecture: CPU, buses and main memory
{
  let b = '';
  // CPU
  b += box(30, 120, 340, 360, { fill: '#ffffff', edge: C.tealDark });
  b += `<rect x="30" y="120" width="340" height="52" rx="12" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  b += T(200, 154, 'CPU', { size: 22, weight: 700, anchor: 'middle' });
  const parts = [
    ['ALU', 'arithmetic and logic operations'],
    ['Control unit', 'decodes instructions, coordinates'],
    ['Clock', 'regular pulses that synchronise'],
  ];
  parts.forEach(([h, d], i) => { b += lbox(52, 192 + i * 76, 296, 62, [[h, { weight: 700, size: 18 }], [d, { size: 14.5, fill: C.muted }]], { size: 18, fill: C.tealLight, edge: C.tealDark, lh: 22 }); });
  b += lbox(52, 420, 296, 46, [['Cache: small, very fast memory', { size: 15 }]], { fill: '#ffffff', edge: C.tealDark, dash: true, size: 15 });
  // Main memory
  b += box(530, 120, 340, 360, { fill: '#ffffff', edge: C.olive });
  b += `<rect x="530" y="120" width="340" height="52" rx="12" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5"/>`;
  b += T(700, 154, 'Main memory', { size: 22, weight: 700, anchor: 'middle' });
  b += lbox(552, 192, 296, 150, [['Programs and data in use', { weight: 700 }], ['Instructions and data are held', { size: 15, fill: C.muted }], ['together, in binary, in the', { size: 15, fill: C.muted }], ['same memory (stored program)', { size: 15, fill: C.muted }]], { size: 18, fill: C.cream, edge: C.olive, lh: 28 });
  b += lbox(552, 360, 296, 106, [['RAM and ROM', { weight: 700 }], ['directly accessible by the CPU', { size: 15, fill: C.muted }]], { size: 18, fill: '#ffffff', edge: C.olive, lh: 28 });
  // Buses
  b += T(450, 200, 'Address bus', { size: 18, weight: 700, anchor: 'middle', fill: C.rust });
  b += arrow(382, 216, 518, 216, { w: 4, marker: 'ahR', color: C.rust });
  b += T(450, 242, 'memory address', { size: 13, anchor: 'middle', fill: C.muted });
  b += T(450, 296, 'Data bus', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += dbl(382, 312, 518, 312, { w: 4, marker: 'ahT', color: C.tealDark });
  b += T(450, 338, 'data and instructions', { size: 13, anchor: 'middle', fill: C.muted });
  b += T(450, 392, 'Control bus', { size: 18, weight: 700, anchor: 'middle', fill: C.olive });
  b += dbl(382, 408, 518, 408, { w: 4, marker: 'ahO', color: C.olive });
  b += T(450, 434, 'read / write signals', { size: 13, anchor: 'middle', fill: C.muted });
  // I/O
  b += lbox(30, 510, 840, 50, [['The system also has input devices and output devices.', { size: 16 }]], { fill: '#ffffff', edge: C.panelEdge, size: 16 });
  b += lbox(30, 576, 840, 70, [
    ['A bus is a collection of wires carrying data from one component to another.', { weight: 700 }],
    ['The CPU fetches and executes instructions from main memory one after another.', { fill: C.muted }],
  ], { size: 17 });
  figures.push({
    name: '01-von-neumann-architecture',
    svg: svg(900, 676, 'Von Neumann architecture', b),
    alt: 'Block diagram. The CPU contains the ALU (arithmetic and logic operations), the control unit (decodes instructions and coordinates the other parts) and the clock (regular pulses that synchronise), with cache, a small very fast memory, in or next to it. Main memory holds programs and data in use, with instructions and data held together in binary in the same memory. The address bus carries the memory address from the CPU to memory; the data bus carries data and instructions both ways; the control bus carries signals such as read and write. Input and output devices are also connected to the CPU.',
    caption: 'Instructions and data share one main memory; the CPU reaches it over the address, data and control buses.',
    after: '## Von Neumann architecture',
  });
}

// 02 Fetch-execute cycle
{
  let b = '';
  const steps = [
    ['1  Fetch', ['The next instruction is', 'fetched from main memory', 'to the CPU.', 'Address on the address bus;', 'instruction back on the', 'data bus.'], C.teal, C.tealDark],
    ['2  Decode', ['The control unit works', 'out what the instruction', 'means and what has to', 'be done.'], C.cream, C.olive],
    ['3  Execute', ['The instruction is carried', 'out. This may use the ALU', 'and may read or write', 'main memory.'], C.tealLight, C.tealDark],
  ];
  const w = 250, gap = 45, x0 = 30, y = 130;
  steps.forEach(([h, lines, fill, edge], i) => {
    const x = x0 + i * (w + gap);
    b += box(x, y, w, 250, { fill: '#ffffff', edge });
    b += `<rect x="${x}" y="${y}" width="${w}" height="58" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>`;
    b += T(x + w / 2, y + 38, h, { size: 22, weight: 700, anchor: 'middle' });
    b += lines.map((l, k) => T(x + w / 2, y + 96 + k * 27, l, { size: 16, anchor: 'middle' })).join('');
    if (i < 2) b += arrow(x + w + 6, y + 29, x + w + gap - 6, y + 29, { w: 4 });
  });
  // return arrow
  b += elbow([[x0 + 2 * (w + gap) + w / 2, y + 250], [x0 + 2 * (w + gap) + w / 2, 430], [x0 + w / 2, 430], [x0 + w / 2, y + 256]], { w: 4, marker: 'ahT', color: C.tealDark });
  b += T(450, 460, 'Repeat with the next instruction', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += lbox(30, 496, 840, 76, [
    ['The CPU continually reads instructions from main memory and executes them.', { weight: 700 }],
    ['The cycle repeats billions of times each second.', { fill: C.muted }],
  ], { size: 17 });
  figures.push({
    name: '02-fetch-decode-execute',
    svg: svg(900, 602, 'The fetch-execute cycle', b),
    alt: 'Three stages in a loop. Fetch: the next instruction is fetched from main memory to the CPU, with the address on the address bus and the instruction returning on the data bus. Decode: the control unit works out what the instruction means. Execute: the instruction is carried out, which may use the ALU and may read or write main memory. An arrow returns to Fetch for the next instruction.',
    caption: 'Fetch, decode, execute, then repeat for the next instruction.',
    after: '## The fetch-execute cycle',
  });
}
