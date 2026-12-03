// IB DP ESS 2.5 Zonation and succession: the psammosere and hydrosere stages (guide and notes agree).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-2-5';

const xs = (i) => 35 + i * 170;
function row(o, y, items, fills) {
  items.forEach((it, i) => {
    o.push(box(xs(i), y, 140, 96, it.map((s, k) => [s, k === 0 ? { weight: 700 } : { size: 15 }]), { fill: fills[i], size: 16, lh: 22 }));
    if (i < items.length - 1) o.push(arr(xs(i) + 142, y + 48, xs(i + 1) - 2, y + 48));
  });
}

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 235));
  o.push(head(450, 142, 'Psammosere: sand dune succession'));
  row(o, 160, [['Embryo dunes', 'sea couch grass'], ['Yellow dunes', 'marram'], ['Grey dunes', 'mosses, lichens,', 'flowering plants'], ['Dune slacks', 'wet hollows'], ['Heath or', 'woodland']], [F.rose, F.cream, '#e6e0cc', F.blue, F.green]);
  o.push(arr(40, 284, 860, 284, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(450, 314, 'Inland: pH falls (carbonate leached, organic acids added) and organic matter rises', { size: 16, anchor: 'middle' }));
  o.push(panel(20, 365, 860, 190));
  o.push(head(450, 397, 'Hydrosere: succession in fresh water'));
  row(o, 415, [['Open water'], ['Sediment', 'build-up'], ['Reed swamp'], ['Fen or marsh'], ['Carr woodland', 'alder, willow']], [F.blue, '#e6e0cc', F.cream, F.teal, F.green]);
  return svg(900, 580, 'Two seres', o.join('\n'), 'Succession over time on sand and in fresh water');
}

export const figures = [
  { name: '01-two-seres', after: '## Two seres in detail', svg: fig(),
    alt: 'Two rows of stages. Psammosere, sand dune succession: embryo dunes with sea couch grass, yellow dunes with marram, grey dunes with mosses, lichens and flowering plants, dune slacks in wet hollows, then heath or woodland; going inland the pH falls and organic matter rises. Hydrosere, succession in fresh water: open water, sediment build-up, reed swamp, fen or marsh, then carr woodland with alder and willow.',
    caption: 'A psammosere and a hydrosere each pass through a sequence of stages from pioneers towards woodland.' },
];
