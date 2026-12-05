import { fig, C, T, card, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-development-and-testing';
export const figures = [fig({
  name: '01-test-data-range', after: '## Test data: normal, abnormal and extreme',
  title: 'Test data for a field that accepts 1 to 10',
  alt: 'A number line from 0 to 11. Values 1 to 10 are in the accepted band. Normal test data, 5, is accepted. Extreme test data, 1 and 10, is accepted. Abnormal test data, 0 and 11, is rejected with an error message; the text "five" and a blank are also abnormal. A key colours each kind of test data.',
  caption: 'Normal, extreme and abnormal test data for a field that accepts 1 to 10.',
}, () => {
  const x0 = 58, step = 70, ly = TOP + 96;
  const X = (v) => x0 + v * step;
  let s = '';
  s += `<rect x="${X(1) - 36}" y="${ly - 52}" width="${X(10) - X(1) + 72}" height="112" rx="10" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  s += T((X(1) + X(10)) / 2, ly - 64, 'Accepted: 1 to 10', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  s += `<line x1="${X(0) - 34}" y1="${ly}" x2="${X(11) + 34}" y2="${ly}" stroke="${C.ink}" stroke-width="3"/>`;
  for (let v = 0; v <= 11; v++) {
    s += `<line x1="${X(v)}" y1="${ly - 8}" x2="${X(v)}" y2="${ly + 8}" stroke="${C.ink}" stroke-width="2.5"/>`;
    s += T(X(v), ly + 42, String(v), { size: 19, anchor: 'middle' });
  }
  const dot = (v, fill) => `<circle cx="${X(v)}" cy="${ly}" r="13" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += dot(0, C.rust) + dot(11, C.rust) + dot(1, C.mustard) + dot(10, C.mustard) + dot(5, C.tealDark);
  const cy = ly + 96, cw = 270, g = 25, ch = 152;
  const cards = [
    ['Normal: accept', 'Example: 5', C.tealLight, C.tealDark, C.tealDark],
    ['Extreme: accept', 'Examples: 1 and 10', C.cream, C.olive, C.mustard],
    ['Abnormal: reject', 'With an error message. Examples: 0, 11, "five", blank', C.panel, C.rust, C.rust],
  ];
  cards.forEach(([a, b, f, e, d], i) => {
    const x = 20 + i * (cw + g);
    s += card(x, cy, cw, a, b, { h: ch, size: 17, fill: f, edge: e, align: 'center', padTop: 38 }).svg;
    s += `<circle cx="${x + cw / 2}" cy="${cy + 20}" r="9" fill="${d}" stroke="${C.ink}" stroke-width="2"/>`;
  });
  return { svg: s, h: cy + ch };
})];
