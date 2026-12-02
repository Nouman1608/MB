// Figure for Edexcel IAL Maths YMA01 S1, Discrete random variables: the notes' mini example, F(x) = (x^2 + kx)/12 on 1, 2, 3.
import { C, W, fig, eq, t, arrow, line, rect, dot, halo, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-s1-discrete-random-variables';

function fromF() {
  const k = 1;
  eq((9 + 3 * k) / 12, 1);
  const F = (x) => (x * x + k * x) / 12;
  eq(F(1), 2 / 12); eq(F(2), 6 / 12); eq(F(3), 12 / 12);
  const p = [F(1), F(2) - F(1), F(3) - F(2)];
  eq(p[0], 2 / 12); eq(+p[1].toFixed(9), +(4 / 12).toFixed(9)); eq(+p[2].toFixed(9), +(6 / 12).toFixed(9));
  eq(+((2 + 8 + 18) / 12).toFixed(9), +(7 / 3).toFixed(9));
  const o = [];
  const panel = (x, title, vals, labels, kind) => {
    o.push(rect(x, 110, 400, 400, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(x + 200, 150, title, { size: 21, weight: 700, anchor: 'middle' }));
    const x0 = x + 60, y0 = 450, H = 240, bw = 70, gap = 30;
    o.push(line(x0 - 14, y0, x0 + 3 * (bw + gap) + 4, y0, C.ink, 3));
    o.push(line(x0 - 14, y0, x0 - 14, y0 - H - 28, C.ink, 3));
    vals.forEach((v, i) => {
      const bx = x0 + i * (bw + gap), h = v * H;
      if (kind === 'bars') {
        o.push(rect(bx, y0 - h, bw, h, C.cream, C.ink, 2.5, 0));
      } else {
        const c1 = bx + bw / 2, c2 = i < 2 ? c1 + bw + gap : c1 + 70;
        o.push(line(c1, y0 - h, c2, y0 - h, C.rust, 5));
        if (i < 2) o.push(`<circle cx="${c2}" cy="${y0 - h}" r="7" fill="#ffffff" stroke="${C.rust}" stroke-width="3"/>`);
        o.push(`<circle cx="${c1}" cy="${y0 - h}" r="7" fill="${C.rust}" stroke="${C.ink}" stroke-width="2"/>`);
      }
      o.push(t(bx + bw / 2 - (kind === 'steps' ? 0 : 0), y0 - h - 12, labels[i], { size: 19, weight: 700, anchor: 'middle' }));
      o.push(t(bx + bw / 2 - (kind === 'steps' ? 0 : 0), y0 + 30, String(i + 1), { size: 19, weight: 700, anchor: 'middle' }));
    });
    o.push(t(x0 + 3 * (bw + gap) + 4, y0 + 30, 'x', { size: 20, weight: 700, anchor: 'end' }));
  };
  panel(30, 'p(x)', p, ['2/12', '4/12', '6/12'], 'bars');
  panel(470, 'F(x) = P(X ≤ x)', [F(1), F(2), F(3)], ['2/12', '6/12', '12/12'], 'steps');
  o.push(t(60, 556, pw('F(x) = (x^2 + kx)/12:  F(3) = 1 gives (9 + 3k)/12 = 1, so k = 1.'), { size: 19 }));
  o.push(t(60, 590, 'p(1) = 2/12, p(2) = 6/12 − 2/12 = 4/12, p(3) = 12/12 − 6/12 = 6/12.', { size: 19 }));
  o.push(t(60, 628, 'E(X) = (2 + 8 + 18)/12 = 7/3', { size: 21, weight: 700, fill: C.tealDark }));
  return fig(670, 'From a formula for F to the probabilities p(x)', o.join('\n'));
}

export const figures = [
  { name: '01-from-f-to-p', after: '## Worked example 2: from a formula for F', svg: fromF(),
    alt: 'Two charts for a variable taking the values 1, 2 and 3 with F(x) = (x² + kx)/12. Setting F(3) = 1 gives k = 1. The cumulative values are F(1) = 2/12, F(2) = 6/12 and F(3) = 12/12, and the probabilities are p(1) = 2/12, p(2) = 4/12 and p(3) = 6/12, so E(X) = 7/3.',
    caption: 'F(x) = (x² + kx)/12 with F(3) = 1 gives k = 1; then p(1) = 2/12, p(2) = 4/12, p(3) = 6/12 and E(X) = 7/3.' },
];
