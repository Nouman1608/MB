// Figure for OxfordAQA A-level Chemistry 9620 3.1.10.4 Weak acids and Ka: change in pH on dilution, strong v weak (notes' patterns).
import { C, t, tc, rect, finish, arrow, line, dash } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-10-4';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 520, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 150, y0 = 540, H = 300, k = H / 2;
  o.push(arrow(x0, y0, x0 + 640, y0, { w: 3 })); o.push(arrow(x0, y0, x0, y0 - H - 40, { w: 3 }));
  o.push(`<text x="${x0 - 70}" y="${y0 - H / 2}" font-size="17" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x0 - 70} ${y0 - H / 2})">Rise in pH on dilution</text>`);
  [0, 0.5, 1, 1.5, 2].forEach((v) => { o.push(line(x0 - 8, y0 - v * k, x0, y0 - v * k, C.ink, 2.5)); o.push(t(x0 - 46, y0 - v * k + 6, v.toFixed(1), { size: 15 })); if (v) o.push(dash(x0, y0 - v * k, x0 + 620, y0 - v * k, '#e3e9e8', 1.5)); });
  const groups = [{ cx: 330, name: 'tenfold dilution', s: 1.0, w: 0.5, ws: 'about 0.5' }, { cx: 620, name: 'hundredfold dilution', s: 2.0, w: 1.0, ws: 'about 1.0' }];
  groups.forEach((g) => {
    o.push(rect(g.cx - 100, y0 - g.s * k, 90, g.s * k, C.ink, C.ink, 2, 3));
    o.push(rect(g.cx + 10, y0 - g.w * k, 90, g.w * k, C.rust, C.ink, 2, 3));
    o.push(tc(g.cx - 55, y0 - g.s * k - 12, g.s.toFixed(1), { size: 17, weight: 700 }));
    o.push(tc(g.cx + 55, y0 - g.w * k - 12, g.ws, { size: 16, weight: 700, fill: C.rust }));
    o.push(tc(g.cx, y0 + 34, g.name, { size: 17, weight: 700 }));
  });
  o.push(rect(190, 150, 30, 20, C.ink, C.ink, 1.5, 3)); o.push(t(230, 167, 'strong acid', { size: 16 }));
  o.push(rect(370, 150, 30, 20, C.rust, C.ink, 1.5, 3)); o.push(t(410, 167, 'weak acid (acid on its own)', { size: 16 }));
  return finish(o, 650, 'Diluting a weak acid', ['For a weak acid [H⁺] = √(Ka × [HA]), so [H⁺] is proportional to √c and the pH rises by about 0.5 per tenfold dilution, compared with 1.0 for a strong acid. Ka itself does not change.']);
}
export const figures = [{ name: '01-dilution-ph-rise', after: '## What dilution does to a weak acid', svg: fig(),
  alt: 'Bar chart of the rise in pH on dilution. For a tenfold dilution the pH of a strong acid rises by 1.0 and that of a weak acid by about 0.5. For a hundredfold dilution the strong acid pH rises by 2.0 and the weak acid by about 1.0.',
  caption: 'Weak acid: the pH rises by about 0.5 per tenfold dilution (strong acid: 1.0), because [H⁺] ∝ √c. Ka is unchanged.' }];
