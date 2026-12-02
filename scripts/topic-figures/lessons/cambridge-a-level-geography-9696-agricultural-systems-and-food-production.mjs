// Figure for Cambridge A Level Geography 9696, 11.1 Agricultural systems and food production.
// Content: the notes' "Systems checklist" (inputs, throughputs, subsystem link, outputs, feedback).
import { C, svg, tx, card, arr } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-agricultural-systems-and-food-production';
const W = 900;

function system() {
  const o = [];
  const y = 110, h = 120;
  const mk = (x, title, body, fill, edge) => card(x, y, 240, title, body, { fill, edge, h, tfill: edge, size: 17 }).svg;
  o.push(mk(40, 'Inputs', ['Physical and human inputs to the farm'], '#dfe9f6', C.blue));
  o.push(mk(330, 'Throughputs', ['The processes that turn inputs into outputs'], C.tealLight, C.tealDark));
  o.push(mk(620, 'Outputs', ['Products, waste, income'], C.cream, C.olive));
  o.push(arr(282, y + h / 2, 328, y + h / 2));
  o.push(arr(572, y + h / 2, 618, y + h / 2));
  // subsystem link under throughputs (two-way)
  o.push(`<line x1="450" y1="${y + h + 4}" x2="450" y2="${y + h + 56}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)" marker-start="url(#ah)"/>`);
  const sub = card(300, y + h + 62, 300, 'Subsystem link', ['Crop residues feed livestock; manure returns to the fields'], { fill: '#ffffff', edge: C.tealDark, tfill: C.tealDark, size: 17 });
  o.push(sub.svg);
  // feedback loop
  const fy = 440;
  o.push(`<path d="M740,${y + h + 4} L740,${fy} L160,${fy} L160,${y + h + 6}" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ahR)"/>`);
  const fb = card(180, fy + 18, 540, 'Feedback', ['Income from sales buys next season’s inputs; a bad year depletes them'], { fill: '#f3d9c8', edge: C.rust, tfill: C.rust, size: 17 });
  o.push(fb.svg);
  const H = fy + 18 + fb.h + 30;
  return svg(W, H, 'A farm as an agricultural system', o.join('\n'));
}

export const figures = [
  { name: '01-farm-system', after: '## Agricultural systems: two more examples', svg: system(),
    alt: 'Systems diagram of a farm: inputs lead to throughputs, which lead to outputs of products, waste and income. A two-way subsystem link below the throughputs shows crop residues feeding livestock and manure returning to the fields. A feedback arrow runs from outputs back to inputs: income from sales buys next season’s inputs, and a bad year depletes them.',
    caption: 'A full system answer has inputs, throughputs, at least one subsystem link, outputs and feedback.' },
];
