// Batch-00 helpers: call-stack winding/unwinding figure, simple flow boxes.
import { C, t } from './style.mjs';
import { cell, ctext, arr } from './_oxa-cs-helpers.mjs';
// frames: [{call, wait, ret}] top = first call. Returns {body, h} (frames from y0)
export function callStack(frames, { y0 = 130, x = 250, w = 360, fh = 80, gap = 40 } = {}) {
  let b = '';
  frames.forEach((f, i) => {
    const y = y0 + i * (fh + gap), last = i === frames.length - 1;
    b += cell(x, y, w, fh, [f.call, f.wait], { size: 19, weight: 700, fill: last ? C.cream : C.tealLight, edge: last ? C.olive : C.tealDark, sw: 3 });
    b += t(x + w + 24, y + fh / 2 + 6, 'returns ' + f.ret, { size: 18, weight: 700, fill: C.rust });
    b += t(x - 24, y + fh / 2 + 6, 'call ' + (i + 1), { size: 17, weight: 700, fill: C.muted, anchor: 'end' });
    if (!last) {
      b += arr(x + w * 0.3, y + fh + 2, x + w * 0.3, y + fh + gap - 2, { color: C.tealDark, marker: 'ahT' });
      b += arr(x + w * 0.7, y + fh + gap - 2, x + w * 0.7, y + fh + 2, { color: C.rust, marker: 'ahR' });
    }
  });
  return { body: b, bottom: y0 + frames.length * (fh + gap) - gap };
}

// 2x2 grid with row/column headers. rows: [[text,fill],[..]]
export function grid2(x, y, cw, rh, colHeads, rowHeads, cells, { size = 18, headW = 190 } = {}) {
  let b = '';
  colHeads.forEach((h, i) => { b += cell(x + headW + i * cw, y, cw, 56, h, { size: 17, weight: 700, fill: C.ink, edge: C.ink, color: '#ffffff', rx: 0 }); });
  rowHeads.forEach((h, r) => {
    b += cell(x, y + 56 + r * rh, headW, rh, h, { size: 17, weight: 700, fill: C.ink, edge: C.ink, color: '#ffffff', rx: 0 });
    cells[r].forEach(([txt, fill], c) => { b += cell(x + headW + c * cw, y + 56 + r * rh, cw, rh, txt, { size, weight: 700, fill, rx: 0 }); });
  });
  return b;
}
