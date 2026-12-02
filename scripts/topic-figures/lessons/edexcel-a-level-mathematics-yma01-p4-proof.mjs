// Figure for Edexcel IAL Maths YMA01 P4, Proof: the notes' skeleton for "root 2 is irrational".
import { C, W, fig, eq, t, arrow, rect, pw } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p4-proof';

function skeleton() {
  // 2 = a^2/b^2 -> 2b^2 = a^2; a = 2c -> 4c^2 = 2b^2 -> b^2 = 2c^2
  for (const c of [1, 2, 3, 5]) { eq(4 * c * c, 2 * (2 * c * c)); }
  const steps = [
    ['1', 'Assume the opposite', pw('Assume √2 = a/b, in lowest terms.')],
    ['2', 'Argue correctly from it', pw('2b^2 = a^2, so a^2 is even, so a is even: a = 2c.')],
    ['3', 'Keep going', pw('4c^2 = 2b^2, so b^2 = 2c^2, so b^2 is even and b is even.')],
    ['4', 'Reach something impossible', 'a and b share the factor 2: this contradicts lowest terms.'],
  ];
  const o = [];
  const h = 112, gap = 32, top = 120;
  steps.forEach((s, i) => {
    const y = top + i * (h + gap);
    o.push(rect(40, y, 820, h, i === 3 ? C.cream : '#ffffff', C.panelEdge, 2.5, 14));
    o.push(`<circle cx="86" cy="${y + h / 2}" r="26" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(t(86, y + h / 2 + 9, s[0], { size: 26, weight: 700, anchor: 'middle' }));
    o.push(t(140, y + 40, s[1], { size: 18, weight: 700, fill: C.muted }));
    o.push(t(140, y + 82, s[2], { size: 22, weight: 700 }));
    if (i < 3) o.push(arrow(450, y + h + 3, 450, y + h + gap - 3, { w: 4 }));
  });
  const yEnd = top + 4 * h + 3 * gap;
  o.push(t(450, yEnd + 50, pw('So the assumption is false: √2 is irrational.'), { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return fig(yEnd + 80, 'Proof by contradiction: √2 is irrational', o.join('\n'));
}

export const figures = [
  { name: '01-root-2-skeleton', after: '## The logic of the method', svg: skeleton(),
    alt: 'Four steps of the proof that √2 is irrational: assume √2 = a/b in lowest terms; 2b² = a² so a is even, a = 2c; 4c² = 2b² so b² = 2c² and b is even; a and b share the factor 2, a contradiction, so √2 is irrational.',
    caption: 'The skeleton of the proof that √2 is irrational: assume √2 = a/b in lowest terms and reach a contradiction.' },
];
