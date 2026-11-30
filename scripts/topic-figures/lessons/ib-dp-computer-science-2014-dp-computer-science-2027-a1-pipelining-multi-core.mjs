// Figures for IB DP Computer Science A1.1.6 pipelining in multi-core architectures (HL).
// Numbers are the lesson's own: six instructions A-F in a three-stage pipeline (8 cycles v 18),
// the branch example (9 cycles v 7), and the 20 s sequential + 80 s parallel core-count example.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note as note0 } from '../shapes.mjs';
const note = (x, y, w, lines, o) => { lines.forEach((l) => { const q = Array.isArray(l) ? l[0] : l; if (q.length > 92) console.warn('LONG', q.length, q); }); return note0(x, y, w, lines, o); };

export const slug = 'ib-dp-computer-science-2014-dp-computer-science-2027-a1-pipelining-multi-core';
const W = 900;

const PAL = { A: ['#dce9e7', '#2e6b62'], B: ['#f2e7b8', '#8a6d0d'], C: ['#f6e4dc', '#b5602e'], D: ['#dfe9f6', '#2b5a9a'], E: ['#e7dff0', '#5b3f8a'], F: ['#e3efd6', '#4f7a2f'], P: ['#e3efd6', '#4f7a2f'], Q: ['#f2e7b8', '#8a6d0d'], X: ['#e6e6e0', '#6b7280'] };

// Draw a stage-by-cycle grid. rows: {Fetch:[..], Decode:[..], Execute:[..]} with '' for empty; flushed: set of letters.
function grid(x0, y0, cycles, rows, cw, flushed = new Set()) {
  const o = [], rh = 50, lw = 100;
  o.push(t(x0 + lw - 14, y0 + 22, 'Cycle', { size: 16, weight: 700, anchor: 'end', fill: C.muted }));
  for (let c = 0; c < cycles; c++) o.push(t(x0 + lw + c * cw + cw / 2, y0 + 22, String(c + 1), { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  Object.entries(rows).forEach(([stage, cells], r) => {
    const y = y0 + 38 + r * (rh + 8);
    o.push(t(x0 + lw - 14, y + rh / 2 + 6, stage, { size: 17, weight: 700, anchor: 'end' }));
    for (let c = 0; c < cycles; c++) {
      const ch = cells[c];
      if (!ch) { o.push(rect(x0 + lw + c * cw + 2, y, cw - 4, rh, 'none', '#c9d6d4', 1.5, 6)); continue; }
      const fl = flushed.has(ch);
      const [f, e] = fl ? PAL.X : (PAL[ch] || PAL.X);
      o.push(rect(x0 + lw + c * cw + 2, y, cw - 4, rh, f, e, 3, 6));
      o.push(t(x0 + lw + c * cw + cw / 2, y + rh / 2 + 7, ch, { size: 20, weight: 700, anchor: 'middle', fill: fl ? C.muted : C.ink }));
    }
  });
  return o.join('');
}

// ---------- 1. the pipeline ----------
function pipeline() {
  const o = [];
  o.push(t(450, 100, 'Three stages (Fetch, Decode, Execute), six instructions A to F', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(grid(30, 130, 8, { Fetch: ['A', 'B', 'C', 'D', 'E', 'F'], Decode: ['', 'A', 'B', 'C', 'D', 'E', 'F'], Execute: ['', '', 'A', 'B', 'C', 'D', 'E', 'F'] }, 90));
  const n = note(60, 360, 780, [
    'Unpipelined: 6 instructions × 3 cycles = 18 cycles.',
    'Pipelined: 3 + (6 − 1) = 8 cycles.',
    'In general, with k stages and n instructions, an ideal pipeline needs k + (n − 1) cycles.',
    'Latency of one instruction does not improve; more instructions finish per second.',
  ]);
  o.push(n.svg);
  return svg(W, 360 + n.height + 40, 'How a pipeline overlaps instructions', o.join('\n'));
}

// ---------- 2. hazards ----------
function hazards() {
  const o = [];
  const cards = [
    ['Data hazard', C.blue, ['An instruction needs a result', 'an earlier one has not yet', 'produced.', 'B: total &lt;- price * quantity', 'C: total &lt;- total + delivery'], 'Fix: stall or forwarding'],
    ['Control hazard', C.rust, ['A branch changes the PC, but', 'the next instructions are', 'already fetched. If the branch', 'is taken they are the wrong', 'ones and are flushed.'], 'Fix: branch prediction'],
    ['Structural hazard', C.olive, ['Two stages need the same', 'hardware in the same cycle,', 'for example fetching an', 'instruction and loading data', 'from memory at once.'], 'One must wait'],
  ];
  cards.forEach(([head, col, lines, fix], i) => {
    const x = 30 + i * 288, y = 120, w = 270, h = 320;
    o.push(panel(x, y, w, h, '#ffffff', col));
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="52" rx="14" fill="${col}"/>`);
    o.push(t(x + w / 2, y + 34, head, { size: 21, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    lines.forEach((l, k) => o.push(t(x + 16, y + 92 + k * 30, l, { size: 15, weight: l.includes('&lt;-') ? 700 : 400, fill: l.includes('&lt;-') ? col : C.ink })));
    o.push(`<rect x="${x + 12}" y="${y + h - 78}" width="${w - 24}" height="58" rx="10" fill="#f4f6f6" stroke="${col}" stroke-width="2"/>`);
    o.push(t(x + w / 2, y + h - 42, fix, { size: 15, weight: 700, anchor: 'middle', fill: col }));
  });
  o.push(t(450, 100, 'Three situations stop each instruction starting one cycle after the last', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(60, 470, 780, [
    'The ideal count k + (n − 1) assumes every instruction can start one cycle after the last.',
    'Always state the consequence of a hazard: a stall, or a flush of instructions already fetched.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Why real pipelines fall short: hazards', o.join('\n'));
}

// ---------- 3. branch cost ----------
function branch() {
  const o = [];
  o.push(t(450, 100, 'C is a taken branch to P; resolved in the execute stage', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(grid(20, 124, 9, { Fetch: ['A', 'B', 'C', 'D', 'E', 'P', 'Q'], Decode: ['', 'A', 'B', 'C', 'D', '', 'P', 'Q'], Execute: ['', '', 'A', 'B', 'C', '', '', 'P', 'Q'] }, 82, new Set(['D', 'E'])));
o.push(arrow(489, 356, 489, 334, { color: C.rust, marker: 'ahR', w: 3 }));  o.push(t(489, 380, 'C executes; the jump is taken', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));  o.push(t(450, 408, 'D and E (grey) were already in the pipeline and are flushed', { size: 16, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(60, 430, 780, [
    'Five useful instructions (A, B, C, P, Q) take 9 cycles.',
    'An ideal pipeline would take 3 + (5 − 1) = 7 cycles, so the branch cost 2 cycles.',
    'P is fetched in cycle 6; D and E, already in the pipeline, are discarded.',
    'The deeper the pipeline, the more instructions a mispredicted branch flushes.',
  ]);
  o.push(n.svg);
  return svg(W, 430 + n.height + 40, 'Worked example: counting the cost of a branch', o.join('\n'));
}

// ---------- 4. extra cores ----------
function cores() {
  const o = [];
  const x0 = 170, k = 6.4; // px per second
  o.push(t(450, 100, 'A 100-second program: 20 s must run in order, 80 s can be split evenly', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  [[1, 100], [2, 60], [4, 40], [8, 30]].forEach(([n, total], i) => {
    const y = 140 + i * 74;
    o.push(t(x0 - 16, y + 34, n + (n === 1 ? ' core' : ' cores'), { size: 18, weight: 700, anchor: 'end' }));
    o.push(rect(x0, y, 20 * k, 50, C.rust, C.ink, 2.5, 3));
    o.push(rect(x0 + 20 * k, y, (80 / n) * k, 50, C.tealLight, C.tealDark, 2.5, 3));
    o.push(t(x0 + total * k + 14, y + 33, `${total} s`, { size: 19, weight: 700 }));
  });
  o.push(rect(x0, 444, 20, 18, C.rust, C.ink, 2, 3));
  o.push(t(x0 + 30, 459, 'sequential 20 s', { size: 15 }));
  o.push(rect(x0 + 200, 444, 20, 18, C.tealLight, C.tealDark, 2, 3));
  o.push(t(x0 + 230, 459, '80 s ÷ number of cores', { size: 15 }));
  const n = note(60, 490, 780, [
    '1 core: 20 + 80 ÷ 1 = 100 s.   2 cores: 60 s.   4 cores: 40 s.   8 cores: 30 s.',
    'Doubling from 4 to 8 cores saves only 10 seconds.',
    'No number of cores can bring the time below 20 seconds: more cores has diminishing returns.',
    'The figures are illustrative.',
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Worked example: how far do extra cores help?', o.join('\n'));
}

export const figures = [
  { name: '01-pipeline-overlap', after: '## How a pipeline works', svg: pipeline(),
    alt: 'Pipeline diagram with three stages (Fetch, Decode, Execute) and eight clock cycles. Instructions A to F each enter one stage per cycle, so while A executes, B is decoded and C is fetched. Six instructions take 8 cycles instead of 18 unpipelined.',
    caption: 'A three-stage pipeline finishes six instructions in 8 cycles, against 18 unpipelined.' },
  { name: '02-hazards', after: '## Why real pipelines fall short: hazards', svg: hazards(),
    alt: 'Three cards describing pipeline hazards: a data hazard where an instruction needs a result not yet produced (fixed by stalling or forwarding), a control hazard where a branch changes the PC and fetched instructions must be flushed (reduced by branch prediction), and a structural hazard where two stages need the same hardware in the same cycle.',
    caption: 'Data, control and structural hazards stop a pipeline reaching its ideal count.' },
  { name: '03-branch-cost', after: '## Worked example: counting the cost of a branch', svg: branch(),
    alt: 'Pipeline grid over nine cycles. A, B and C pass through Fetch, Decode and Execute; C is a taken branch. D and E are flushed (shown grey), then P and Q follow, so five useful instructions take 9 cycles instead of an ideal 7.',
    caption: 'A taken branch flushes D and E and costs 2 cycles in a three-stage pipeline.' },
  { name: '04-extra-cores', after: '## Worked example: how far do extra cores help?', svg: cores(),
    alt: 'Bar chart of run time for a program with 20 seconds of sequential work and 80 seconds of parallel work: 100 seconds on 1 core, 60 on 2 cores, 40 on 4 cores and 30 on 8 cores. The sequential 20 seconds never shrinks.',
    caption: 'The sequential 20 seconds never shrinks, so extra cores give diminishing returns.' },
];
