// Cambridge IGCSE Mathematics 0580 powers and roots: the notes' root estimates, sqrt90 between 9 and 10 and cbrt100 between 4 and 5.
import { C, S, fig, t, numline, nlDot, near, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-powers-and-roots';
export const needles = ['√90', '∛100'];
ck(9 ** 2, 81); ck(10 ** 2, 100); ck(4 ** 3, 64); ck(5 ** 3, 125);
const s90 = Math.sqrt(90), c100 = Math.cbrt(100);
ck(s90 > 9 && s90 < 10 ? 1 : 0, 1); ck(c100 > 4 && c100 < 5 ? 1 : 0, 1);
near(s90, 9.5, 0.06); near(c100, 4.6, 0.05);
const o = [];
const row = (y, a, b, loPow, hiPow, lo, hi, root, val, about, sym, mid) => {
  let s = t(450, y - 80, `${mid}`, { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
  const nl = numline(120, 780, y, a, b, 0.5, { size: 18, fmt: (v) => String(v) });
  s += nl.svg;
  s += t(nl.X(a), y + 62, loPow, { size: 17, anchor: 'middle', fill: C.muted }) + t(nl.X(b), y + 62, hiPow, { size: 17, anchor: 'middle', fill: C.muted });
  const x = nl.X(val);
  s += `<line x1="${x}" y1="${y - 24}" x2="${x}" y2="${y - 9}" stroke="${C.rust}" stroke-width="3"/>` + nlDot(x, y, true, C.rust);
  s += t(x, y - 34, `${sym} ≈ ${about}`, { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  return s;
};
o.push(row(230, 9, 10, '9² = 81', '10² = 100', 81, 100, 'sqrt', s90, '9.5', '√90', '81 &lt; 90 &lt; 100  so  9 &lt; √90 &lt; 10'));
o.push(row(430, 4, 5, '4³ = 64', '5³ = 125', 64, 125, 'cbrt', c100, '4.6', '∛100', '64 &lt; 100 &lt; 125  so  4 &lt; ∛100 &lt; 5'));
export const figures = [fig('01-estimating-roots', '## Estimating a root between integers',
  S(520, 'Estimating roots between whole numbers', o.join('\n')),
  'Two number lines. The first, from 9 to 10, shows that 81 < 90 < 100 so 9 < √90 < 10, with √90 marked at about 9.5. The second, from 4 to 5, shows that 64 < 100 < 125 so 4 < ∛100 < 5, with ∛100 marked at about 4.6.',
  'Estimating roots: 81 < 90 < 100 gives 9 < √90 < 10 (about 9.5); 64 < 100 < 125 gives 4 < ∛100 < 5 (about 4.6).')];
