// Figure for OCR A Level Biology A (H420) Use of apparatus and techniques (1.2.2): ten-fold and two-fold serial dilutions.
// Volumes and concentrations are the lesson's own (start 1.0 mol dm-3).
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-biology-h420-use-of-apparatus-and-techniques';
const W = 900;

function serial() {
  const o = [];
  const tube = (x, y, label, fill, edge) => {
    o.push(rect(x, y, 120, 80, fill, edge, 3.5, 14));
    o.push(t(x + 60, y + 38, label, { size: 26, weight: 700, anchor: 'middle' }));
    o.push(t(x + 60, y + 63, 'mol dm⁻³', { size: 15, anchor: 'middle', fill: C.muted }));
  };
  const row = (y, title, via, labels, fill, edge, ac, mk) => {
    o.push(t(40, y, title, { size: 22, weight: 700, fill: edge }));
    labels.forEach((l, i) => {
      const x = 40 + i * 215;
      tube(x, y + 20, l, i === 0 ? '#ffffff' : fill, edge);
      if (i < labels.length - 1) o.push(arrow(x + 128, y + 60, x + 207, y + 60, { color: ac, marker: mk, w: 3.5 }));
    });
    o.push(t(40, y + 128, via, { size: 17, fill: C.ink }));
  };
  row(120, 'Ten-fold', '1 cm³ of solution into 9 cm³ of distilled water at each step; each tube is one-tenth of the one before.', ['1.0', '0.1', '0.01', '0.001'], C.tealLight, C.tealDark, C.tealDark, 'ahT');
  row(305, 'Two-fold', '5 cm³ of solution plus 5 cm³ of distilled water at each step; the concentration is halved.', ['1.0', '0.5', '0.25', '0.125'], C.cream, C.olive, C.olive, 'ahO');
  const n = note(40, 480, 820, [
    'Use a clean pipette tip or rinse between tubes to avoid carry-over.',
    ['Measure volumes accurately: an error at one stage carries through every later tube.', { fill: C.rust }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Serial dilutions from 1.0 mol dm⁻³', o.join('\n'));
}

export const figures = [
  { name: '01-serial-dilutions', after: '## Serial dilutions (c)', svg: serial(),
    alt: 'Two rows of tubes. A ten-fold serial dilution starts at 1.0 mol dm⁻³ and moves 1 cm³ into 9 cm³ of water at each step to give 0.1, 0.01 and 0.001 mol dm⁻³. A two-fold serial dilution mixes 5 cm³ of solution with 5 cm³ of water at each step to give 0.5, 0.25 and 0.125 mol dm⁻³. A note says to use a clean pipette tip or rinse between tubes and that an error carries through every later tube.',
    caption: 'A ten-fold series divides by 10 at each step; a two-fold series halves the concentration.' },
];
