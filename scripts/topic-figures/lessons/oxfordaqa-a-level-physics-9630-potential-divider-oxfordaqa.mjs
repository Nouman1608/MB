import { C, svg, panel, t, line, circ, dim, rt, resV, cellV, wire, jn, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-potential-divider-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 840, 470);
  const L = 220, M = 420, T = 170, Bt = 470, mid = 320;
  // wires
  b += wire([[L, mid - 30], [L, T], [M, T], [M, 205]]);
  b += wire([[M, 275], [M, mid]]) + wire([[M, mid], [M, 365]]);
  b += wire([[M, 435], [M, Bt], [L, Bt], [L, mid + 30]]);
  b += resV(M, 240, 70) + resV(M, 400, 70);
  b += cellV(L, mid);
  b += jn(M, mid);
  b += wire([[M, mid], [600, mid]]) + wire([[M, Bt], [600, Bt]]);
  b += circ(600, mid, 6, '#ffffff', C.ink, 3) + circ(600, Bt, 6, '#ffffff', C.ink, 3);
  b += dim(640, mid + 10, 640, Bt - 10, '', { color: C.rust });
  b += rt(660, (mid + Bt) / 2 + 7, 'V_{out}', { size: 22, weight: 700, fill: C.rust });
  b += rt(L - 20, mid + 8, 'V_{in}', { size: 22, weight: 700, anchor: 'end' });
  b += rt(M + 40, 245, 'R_{1}', { size: 22, weight: 700 }) + rt(M + 40, 405, 'R_{2}', { size: 22, weight: 700 });
  b += rt(450, 150, 'Output taken across R_{2}', { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
  b += rt(450, 520, 'V_{out} = V_{in} × R_{2} / (R_{1} + R_{2})', { size: 21, weight: 700, fill: C.tealDark, anchor: 'middle' });
  b += t(450, 549, 'The larger resistance takes the larger share of the pd.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-potential-divider',
    svg(900, 600, 'A potential divider', b),
    'A circuit with a cell supplying an input voltage across two resistors R1 and R2 in series, with the output voltage taken across R2. The output voltage equals the input voltage times R2 over R1 plus R2, and the larger resistance takes the larger share of the potential difference.',
    'A potential divider: two resistors in series across the input, with Vout taken across R2 so Vout = Vin × R2/(R1 + R2).',
    '## How a potential divider works');
}
