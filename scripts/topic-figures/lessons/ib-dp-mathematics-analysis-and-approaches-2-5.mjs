// IB AA 2.5 composite functions: the notes' table example g(1)=4, g(4)=0, f(0)=3, f(4)=-2.
import { C, S, ibfig, t, panel, box, conn, ck, steps } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-5';
const g = { 1: 4, 4: 0 }, f = { 0: 3, 4: -2 };
const comp = (a) => f[g[a]];
ck(comp(1), -2); ck(comp(4), 3);
const ginv0 = Object.keys(g).find((a) => g[a] === 0); ck(Number(ginv0), 4);
const o = [];
o.push(panel(40, 100, 820, 56));
o.push(t(450, 135, 'Table: g(1) = 4,  g(4) = 0,  f(0) = 3,  f(4) = −2', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
const xs = [100, 270, 450, 630, 800];
const row = (y, cap, vals, fns, outerFill) => {
  let s = t(40, y - 38, cap, { size: 19, weight: 700, fill: C.ink });
  const nodes = [vals[0], fns[0], vals[1], fns[1], vals[2]];
  nodes.forEach((n, i) => {
    const isFn = i % 2 === 1;
    s += box(xs[i], y, isFn ? 100 : 80, 52, [n], { fill: isFn ? (i === 1 ? C.teal : C.cream) : '#ffffff', edge: C.ink, size: 22 });
  });
  for (let i = 0; i < 4; i++) s += conn([xs[i], y], [xs[i + 1], y], { r0: i % 2 === 1 ? 52 : 42, r1: i % 2 === 0 ? 56 : 46 });
  return s;
};
o.push(row(240, '(f ∘ g)(1) = f(g(1)) = f(4) = −2', ['1', '4', '−2'], ['g', 'f']));
o.push(row(350, '(f ∘ g)(4) = f(g(4)) = f(0) = 3', ['4', '0', '3'], ['g', 'f']));
// backwards reading
o.push(t(40, 422, 'g⁻¹(0): read the table backwards. g(4) = 0, so g⁻¹(0) = 4', { size: 19, weight: 700 }));
o.push(box(100, 470, 80, 52, ['0'], { edge: C.ink, size: 22 }), box(270, 470, 100, 52, ['g⁻¹'], { fill: C.teal, edge: C.ink, size: 22 }), box(450, 470, 80, 52, ['4'], { edge: C.ink, size: 22 }));
o.push(conn([100, 470], [270, 470], { r0: 42, r1: 56 }), conn([270, 470], [450, 470], { r0: 52, r1: 46 }));
o.push(t(560, 468, 'Composites: work from the inside out.', { size: 18, fill: C.muted }));
o.push(t(560, 494, 'Read g first, then look up f.', { size: 18, fill: C.muted }));
export const figures = [ibfig('01-composite-from-table', '## Composite functions',
  S(530, 'Composites from a table: inside out', o.join('\n')),
  'Mapping chains for a table with g(1) = 4, g(4) = 0, f(0) = 3 and f(4) = −2. The input 1 goes through g to 4 and then through f to −2. The input 4 goes through g to 0 and then through f to 3. Reading g backwards, g inverse of 0 is 4.',
  'Using the table: (f ∘ g)(1) = f(4) = −2, (f ∘ g)(4) = f(0) = 3 and g⁻¹(0) = 4.')];
