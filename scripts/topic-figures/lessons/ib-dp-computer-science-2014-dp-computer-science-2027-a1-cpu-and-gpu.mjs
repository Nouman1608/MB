// Figures for IB DP Computer Science A1.1.3 CPU and GPU differences (HL).
// Numbers are the lesson's own: 1920 x 1080 = 2,073,600 pixels; 8-core CPU 259,200 steps;
// 2048-core GPU 1012.5 so 1013 steps; "roughly 256 times fewer steps".
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note as note0 } from '../shapes.mjs';
const note = (x, y, w, lines, o) => { lines.forEach((l) => { const q = Array.isArray(l) ? l[0] : l; if (q.length > 84) console.warn('LONG', q.length, q); }); return note0(x, y, w, lines, o); };

export const slug = 'ib-dp-computer-science-2014-dp-computer-science-2027-a1-cpu-and-gpu';
const W = 900;

const box = (x, y, w, h, lines, { fill = C.tealLight, edge = C.tealDark, size = 18, col = C.ink, bold = true } = {}) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  const lh = size * 1.3, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35;
  lines.forEach((l, i) => { s += t(x + w / 2, y0 + i * lh, l, { size: i === 0 && bold ? size : size - 2, weight: i === 0 && bold ? 700 : 400, fill: col, anchor: 'middle' }); });
  return s;
};

// ---------- 1. design aims ----------
function aims() {
  const o = [];
  // CPU
  o.push(panel(40, 110, 390, 330, '#ffffff', C.olive));
  o.push(t(235, 148, 'CPU: low latency', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(235, 174, 'finish one stream of instructions quickly', { size: 15, anchor: 'middle', fill: C.muted }));
  [[70, 194], [250, 194], [70, 304], [250, 304]].forEach(([x, y]) => {
    o.push(rect(x, y, 110, 92, C.cream, C.olive, 3, 10));
    o.push(rect(x + 8, y + 8, 94, 38, '#e6d48a', C.olive, 2, 6));
    o.push(t(x + 55, y + 33, 'control', { size: 14, weight: 700, anchor: 'middle' }));
    o.push(t(x + 55, y + 74, 'ALU', { size: 15, weight: 700, anchor: 'middle' }));
  });
  o.push(t(235, 428, 'few cores, each complex', { size: 15, weight: 700, anchor: 'middle' }));
  // GPU
  o.push(panel(470, 110, 390, 330, '#ffffff', C.tealDark));
  o.push(t(665, 148, 'GPU: high throughput', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(665, 174, 'a huge number of similar operations at once', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(rect(500, 192, 330, 34, '#cfe2df', C.tealDark, 2, 6));
  o.push(t(665, 215, 'one control unit drives the group', { size: 14, weight: 700, anchor: 'middle' }));
  for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) o.push(rect(502 + c * 33, 240 + r * 33, 26, 26, C.tealLight, C.tealDark, 2, 4));
  o.push(t(665, 428, 'many cores, each simple', { size: 15, weight: 700, anchor: 'middle' }));
  const n = note(60, 475, 780, [
    'Every other difference follows from these two design aims.',
    'CPU: few complex cores, higher clock speed; best at sequential, branching tasks.',
    'GPU: many simple cores, lower clock per core; best at one operation on many items.',
    'The CPU runs the OS and coordinates work; the GPU is an accelerator it feeds.',
  ]);
  o.push(n.svg);
  return svg(W, 475 + n.height + 40, 'CPU and GPU: two different design aims', o.join('\n'));
}

// ---------- 2. branch divergence ----------
function divergence() {
  const o = [];
  const lane = (x, y, fill, edge, label) => { o.push(rect(x, y, 70, 54, fill, edge, 3, 8)); o.push(t(x + 35, y + 33, label, { size: 15, weight: 700, anchor: 'middle' })); };
  o.push(t(450, 100, 'A group of GPU cores shares one instruction', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  // same instruction, all agree
  o.push(t(60, 150, 'Same instruction, different data', { size: 18, weight: 700, fill: C.tealDark }));
  for (let i = 0; i < 8; i++) lane(60 + i * 90, 168, C.tealLight, C.tealDark, 'op');
  o.push(t(60, 252, 'All cores work at once: ideal for independent pieces of data.', { size: 16, fill: C.ink }));
  // diverging
  o.push(t(60, 312, 'Cores need different branches', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(60, 350, 'Turn 1: IF branch', { size: 16, weight: 700 }));
  for (let i = 0; i < 8; i++) i < 4 ? lane(60 + i * 90, 362, '#f6e4dc', C.rust, 'IF') : lane(60 + i * 90, 362, '#e6e6e0', C.muted, 'wait');
  o.push(t(60, 450, 'Turn 2: ELSE branch', { size: 16, weight: 700 }));
  for (let i = 0; i < 8; i++) i >= 4 ? lane(60 + i * 90, 462, C.cream, C.olive, 'ELSE') : lane(60 + i * 90, 462, '#e6e6e0', C.muted, 'wait');
  const n = note(60, 548, 780, [
    'All the cores in a group carry out the same instruction on different data.',
    'If half the group must follow the IF branch and half the ELSE branch, the two halves take turns.',
    'The group then runs at half speed: wasteful when cores need to take different branches.',
  ]);
  o.push(n.svg);
  return svg(W, 548 + n.height + 40, 'Why branching slows a GPU group', o.join('\n'));
}

// ---------- 3. worked example: steps ----------
function steps() {
  const o = [];
  const x0 = 210, wMax = 620;
  o.push(t(450, 100, 'Brightness change on a 1920 × 1080 image: 2,073,600 pixels', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 128, 'Simplified model: every core processes one pixel per step', { size: 15, anchor: 'middle', fill: C.muted, italic: true }));
  o.push(t(x0 - 16, 190, '8-core CPU', { size: 18, weight: 700, anchor: 'end' }));
  o.push(rect(x0, 160, wMax, 50, C.cream, C.olive, 3, 4));
  o.push(t(x0 + wMax / 2, 193, '259,200 steps', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(x0 - 16, 272, '2048-core GPU', { size: 18, weight: 700, anchor: 'end' }));
  const gw = Math.max(4, Math.round((1013 / 259200) * wMax));
  o.push(rect(x0, 242, gw, 50, C.tealDark, C.tealDark, 3, 2));
  o.push(t(x0 + gw + 14, 275, '1013 steps (1012.5, rounded up)', { size: 19, weight: 700, anchor: 'start', fill: C.tealDark }));
  o.push(t(450, 340, 'Bars drawn to the same scale', { size: 15, anchor: 'middle', fill: C.muted, italic: true }));
  const n = note(60, 375, 780, [
    'CPU: 2,073,600 ÷ 8 = 259,200.   GPU: 2,073,600 ÷ 2048 = 1012.5, so 1013 steps.',
    'The GPU needs roughly 256 times fewer steps. The core counts are illustrative.',
    'Faster CPU steps narrow the gap; copying the image to and from the GPU adds a transfer cost.',
    ['If each pixel depends on its updated left neighbour, the CPU is the better choice.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 375 + n.height + 40, 'Worked example: why the image filter goes to the GPU', o.join('\n'));
}

// ---------- 4. offloading ----------
function offload() {
  const o = [];
  o.push(t(450, 100, 'The CPU stays in charge; the GPU is a co-processor', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  const rows = [
    ['1', 'CPU', 'Prepares data in main memory', C.cream, C.olive],
    ['2', 'CPU to GPU', 'Copies data to GPU memory (discrete GPU) and sends a kernel to run on every data item', C.cream, C.olive],
    ['3', 'GPU', 'Runs the kernel across its cores in parallel', C.tealLight, C.tealDark],
    ['4', 'GPU to CPU', 'Results are copied back; the CPU continues with the sequential parts', C.cream, C.olive],
  ];
  rows.forEach(([n, who, txt, fill, edge], i) => {
    const y = 140 + i * 92;
    o.push(rect(60, y, 780, 70, fill, edge, 3, 12));
    o.push(`<circle cx="100" cy="${y + 35}" r="20" fill="${edge}"/>`);
    o.push(t(100, y + 42, n, { size: 20, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    o.push(t(140, y + 30, who, { size: 18, weight: 700, fill: edge }));
    o.push(t(140, y + 55, txt, { size: 16 }));
    if (i < 3) o.push(arrow(450, y + 72, 450, y + 90, { w: 3 }));
  });
  const n = note(60, 520, 780, [
    'This is called offloading.',
    'An integrated GPU shares main memory with the CPU, which avoids the copy.',
    'A well-designed program keeps the CPU busy while the GPU draws the current frame.',
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'How the CPU and GPU work together', o.join('\n'));
}

export const figures = [
  { name: '01-design-aims', after: '## Two different design aims', svg: aims(),
    alt: 'Side-by-side comparison. A CPU is drawn as a few large, complex cores each with its own control logic, aiming for low latency by finishing one stream of instructions quickly. A GPU is drawn as a large grid of small simple cores driven by one control unit, aiming for high throughput by processing many similar operations at once.',
    caption: 'A CPU has few complex cores (low latency); a GPU has many simple cores (high throughput).' },
  { name: '02-branch-divergence', after: '### Cores and control', svg: divergence(),
    alt: 'Two rows of GPU cores. In the first, all eight cores perform the same instruction on different data at the same time. In the second, half the group follows the IF branch while the other half waits, then the other half follows the ELSE branch while the first half waits, so the group runs at half speed.',
    caption: 'When a group of GPU cores must take different branches, the halves take turns.' },
  { name: '03-image-filter-steps', after: '## Worked example: why the image filter goes to the GPU', svg: steps(),
    alt: 'Bar chart of simplified steps to process 2,073,600 pixels: an 8-core CPU needs 259,200 steps shown as a long bar, while a 2048-core GPU needs 1013 steps shown as a very short bar, roughly 256 times fewer.',
    caption: 'In the simplified model the GPU needs roughly 256 times fewer steps.' },
  { name: '04-offloading', after: '## How the CPU and GPU work together', svg: offload(),
    alt: 'Four-step sequence: the CPU prepares data in main memory; the CPU copies data to GPU memory and sends a kernel; the GPU runs the kernel across its cores in parallel; results are copied back and the CPU continues with the sequential parts.',
    caption: 'Offloading: the CPU hands data parallel work to the GPU and takes the results back.' },
];
