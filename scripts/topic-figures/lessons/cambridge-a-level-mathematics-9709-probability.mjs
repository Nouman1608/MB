// Figure for Cambridge A Level Mathematics 9709, 5.3 Probability: exclusive versus independent events (the notes' comparison table).
import { svg, panel, t, C } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { W } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-probability';

function venn() {
  const o = [];
  const circ = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" fill-opacity="0.6" stroke="${C.ink}" stroke-width="3"/>`;
  const side = (x0, title, col) => {
    o.push(panel(x0, 112, 400, 400, '#ffffff'));
    o.push(t(x0 + 200, 148, title, { size: 23, weight: 700, anchor: 'middle', fill: col }));
    o.push(rect(x0 + 30, 170, 340, 170, '#f7faf9', C.ink, 2.5, 8));
    o.push(t(x0 + 44, 194, 'S', { size: 17, weight: 700 }));
  };
  // left: mutually exclusive, circles do not touch
  side(40, 'Exclusive', C.rust);
  o.push(circ(40 + 115, 255, 62, C.teal), circ(40 + 285, 255, 62, C.sand));
  o.push(t(40 + 115, 262, 'A', { size: 24, weight: 700, anchor: 'middle' }), t(40 + 285, 262, 'B', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(40 + 200, 334, 'no overlap', { size: 14, anchor: 'middle', fill: C.muted }));
  // right: independent events can overlap; the overlap is P(A) x P(B)
  side(460, 'Independent', C.tealDark);
  const ax = 460 + 150, bx = 460 + 250, cy = 255, r = 62;
  o.push(`<defs><clipPath id="clipA"><circle cx="${ax}" cy="${cy}" r="${r}"/></clipPath></defs>`);
  o.push(circ(ax, cy, r, C.teal), circ(bx, cy, r, C.sand));
  o.push(`<circle cx="${bx}" cy="${cy}" r="${r}" fill="${C.mustard}" fill-opacity="0.85" clip-path="url(#clipA)"/>`);
  o.push(`<circle cx="${ax}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="3"/>`, `<circle cx="${bx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(ax - 28, 262, 'A', { size: 24, weight: 700, anchor: 'middle' }), t(bx + 28, 262, 'B', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(t(460 + 200, 334, 'they can overlap', { size: 14, anchor: 'middle', fill: C.muted }));
  // comparison rows from the notes
  const rows = [
    ['Can both happen?', 'no', 'yes (unless one has probability 0)'],
    ['P(A ∩ B)', '0', 'P(A) × P(B)'],
    ['Effect of knowing B', 'A becomes impossible', 'P(A) unchanged'],
  ];
  rows.forEach(([q, a, b], i) => {
    const y = 372 + i * 52;
    o.push(t(70, y, q, { size: 15, weight: 700, fill: C.muted }));
    o.push(t(70, y + 24, a, { size: 17, weight: 700, fill: C.rust }));
    o.push(t(490, y, q, { size: 15, weight: 700, fill: C.muted }));
    o.push(t(490, y + 24, b, { size: 17, weight: 700, fill: C.tealDark }));
  });
  o.push(rect(40, 540, 820, 70, C.tealLight, C.tealDark, 3, 14));
  o.push(t(450, 572, 'Two events with non-zero probabilities cannot be both exclusive and independent.', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(450, 596, 'To test independence, compare P(A ∩ B) with P(A) × P(B), then write a conclusion.', { size: 15, anchor: 'middle', fill: C.ink }));
  return svg(W, 650, 'Exclusive versus independent events', o.join('\n'));
}

export const figures = [
  { name: '01-exclusive-vs-independent', after: '## Exclusive and independent events', svg: venn(),
    alt: 'Two Venn diagrams side by side. For exclusive events, circles A and B do not overlap: both cannot happen, P(A and B) is 0, and knowing B makes A impossible. For independent events the circles can overlap: both can happen unless one has probability 0, P(A and B) equals P(A) times P(B), and knowing B leaves P(A) unchanged. Two events with non-zero probabilities cannot be both exclusive and independent.',
    caption: 'Exclusive events cannot both happen; independent events leave each other’s probability unchanged.' },
];
