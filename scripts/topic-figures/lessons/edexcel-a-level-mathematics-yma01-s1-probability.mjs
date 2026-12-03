// Figure for Edexcel IAL Maths YMA01 S1, Probability: the notes' reversing-a-conditional mini example (machines A, B, C).
import { C, W, fig, eq, t, line, rect, halo } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-s1-probability';

function tree() {
  const share = [0.5, 0.3, 0.2], def = [0.02, 0.03, 0.05], names = ['A', 'B', 'C'];
  const paths = share.map((s, i) => +(s * def[i]).toFixed(6));
  eq(+paths[0].toFixed(3), 0.01); eq(+paths[1].toFixed(3), 0.009); eq(+paths[2].toFixed(3), 0.01);
  const tot = paths.reduce((a, b) => a + b, 0);
  eq(+tot.toFixed(3), 0.029);
  eq(+(paths[2] / tot).toFixed(3), 0.345);
  const root = [70, 360], n1x = 300, n2x = 540;
  const n1y = [170, 360, 550];
  const o = [];
  names.forEach((nm, i) => {
    const y = n1y[i];
    o.push(line(root[0], root[1], n1x - 22, y, C.ink, 3));
    o.push(halo((root[0] + n1x) / 2 - 10, (root[1] + y) / 2 + (i === 0 ? -14 : i === 2 ? 30 : -14), String(share[i]), { size: 19, weight: 700, anchor: 'middle' }));
    o.push(`<circle cx="${n1x}" cy="${y}" r="22" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(t(n1x, y + 8, nm, { size: 22, weight: 700, anchor: 'middle' }));
    [[-42, 'defective', def[i], true], [42, 'not defective', +(1 - def[i]).toFixed(2), false]].forEach(([dy, lab, pr, isD]) => {
      const ly = y + dy;
      o.push(line(n1x + 22, y, n2x - 8, ly, isD ? C.rust : C.muted, isD ? 3.5 : 2.5));
      o.push(halo((n1x + n2x) / 2 + 10, (y + ly) / 2 + (isD ? -8 : 20), String(pr), { size: 17, weight: 700, anchor: 'middle', fill: isD ? C.rust : C.muted }));
      o.push(t(n2x, ly + 6, lab, { size: 18, weight: isD ? 700 : 400, fill: isD ? C.rust : C.muted }));
    });
    o.push(t(790, y - 42 + 6, (share[i] + ' × ' + def[i] + ' = ' + paths[i].toFixed(3)).replace(/^/, ''), { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  });
  o.push(rect(30, 640, 840, 140, C.cream, C.panelEdge, 2.5, 14));
  o.push(t(60, 682, 'P(defective) = 0.5(0.02) + 0.3(0.03) + 0.2(0.05) = 0.029', { size: 20, weight: 700 }));
  o.push(t(60, 722, 'P(C | defective) = 0.010 / 0.029 = 0.345 (3 s.f.)', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(60, 760, 'Divide the C-and-defective path by the total of all defective paths.', { size: 18, fill: C.muted }));
  return fig(810, 'Reversing a conditional with a tree diagram', o.join('\n'));
}

export const figures = [
  { name: '01-machines-tree', after: '## Worked example 3: reversing a conditional', svg: tree(),
    alt: 'A tree diagram for machines A, B and C producing 50%, 30% and 20% of output with defect rates 2%, 3% and 5%. The defective paths have probabilities 0.010, 0.009 and 0.010, so P(defective) = 0.029 and P(C | defective) = 0.010 / 0.029 = 0.345.',
    caption: 'Machines A, B and C make 50%, 30% and 20% of output with defect rates 2%, 3% and 5%: P(defective) = 0.029 and P(C | defective) = 0.010 / 0.029 = 0.345.' },
];
