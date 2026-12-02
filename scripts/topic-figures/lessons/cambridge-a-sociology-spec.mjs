// Data-driven figure builder for the Cambridge A Level Sociology (9699) revision-notes figures.
// Not a lesson script: it exports no slug or figures. Each lesson script calls build(slug, specs).
import { C, t, finish, table, flow, cardRow, card } from './cambridge-a-sociology-helpers.mjs';

const plain = (s) => String(s).replace(/<[^>]+>/g, '');
const join = (b) => (Array.isArray(b) ? b.join(' ') : b || '');

function drawBody(spec) {
  const y0 = 100;
  if (spec.kind === 'table') {
    const n = spec.head.length;
    const cols = spec.cols || (spec.firstCol ? [spec.firstCol, ...Array(n - 1).fill((800 - spec.firstCol) / (n - 1))] : Array(n).fill(800 / n));
    const tb = table(50, y0, cols, spec.head, spec.rows, { size: spec.size || 16, label: spec.label !== false });
    return { svg: tb.svg, y: y0 + tb.h };
  }
  if (spec.kind === 'flow') {
    const f = flow(50, y0, 800, spec.items, { size: spec.size || 15 });
    return { svg: f.svg, y: y0 + f.h };
  }
  // cards: grid in rows of perRow
  const per = spec.perRow || 3;
  let y = y0, out = '';
  for (let i = 0; i < spec.items.length; i += per) {
    const r = cardRow(50, y, 800, 24, spec.items.slice(i, i + per), { size: spec.size || 15 });
    out += r.svg; y += r.h + 24;
  }
  return { svg: out, y: y - 24 };
}

function altFor(spec) {
  let d = '';
  if (spec.kind === 'table') {
    d = `A table with columns ${spec.head.filter(Boolean).join(', ')}. ` + spec.rows.map((r) => r.join('; ') + '.').join(' ');
  } else {
    d = spec.items.map((i) => `${plain(i.title || '')}: ${plain(join(i.body))}`).join(' ');
  }
  const nl = spec.note.map((l) => plain(Array.isArray(l) ? l[0] : l)).join(' ');
  return `${spec.title}. ${d} ${nl}`.replace(/\s+/g, ' ').trim();
}

export function build(slug, specs) {
  return specs.map((spec, k) => {
    const b = drawBody(spec);
    const svg = finish(spec.title, b.svg, b.y + 26, spec.note);
    return {
      name: `${String(k + 1).padStart(2, '0')}-${spec.name}`,
      after: spec.after,
      svg,
      alt: spec.alt || altFor(spec),
      caption: spec.caption,
    };
  });
}
