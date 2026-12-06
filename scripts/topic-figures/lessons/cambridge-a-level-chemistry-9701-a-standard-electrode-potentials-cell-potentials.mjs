// Figure for Cambridge A Level Chemistry 9701, Standard electrode potentials: the Al/Pb cell (example in the notes).
import { C, t, tc, arrow, finish, rect, path, circ, bx } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-standard-electrode-potentials-cell-potentials';
function beaker(o, x, y, w, h, liquid) {
  o.push(`<rect x="${x + 2}" y="${y + 70}" width="${w - 4}" height="${h - 72}" fill="${liquid}"/>`);
  o.push(path(`M${x},${y} L${x},${y + h} L${x + w},${y + h} L${x + w},${y}`, { w: 4 }));
}
function fig() {
  const o = [];
  beaker(o, 90, 290, 250, 190, '#e4ecf3'); beaker(o, 560, 290, 250, 190, '#e9e9e4');
  o.push(rect(195, 190, 30, 250, '#b8c2c9', C.ink, 3, 3)); o.push(rect(665, 190, 30, 250, '#7a7f86', C.ink, 3, 3));
  // salt bridge
  o.push('<path d="M300,410 L300,262 Q300,244 322,244 L578,244 Q600,244 600,262 L600,410" fill="none" stroke="#1e2a44" stroke-width="26" stroke-linejoin="round"/><path d="M300,410 L300,262 Q300,244 322,244 L578,244 Q600,244 600,262 L600,410" fill="none" stroke="#ffffff" stroke-width="18" stroke-linejoin="round"/>');
  o.push(tc(450, 219, 'salt bridge', { size: 16, fill: C.muted }));
  // wire with voltmeter
  o.push(`<path d="M210,190 L210,150 L410,150 M490,150 L680,150 L680,190" fill="none" stroke="${C.ink}" stroke-width="4"/>`);
  o.push(circ(450, 150, 40, '#ffffff', C.ink, 4)); o.push(tc(450, 160, 'V', { size: 30, weight: 700 }));
  o.push(arrow(250, 150, 340, 150, { color: C.rust, marker: 'ahR', w: 4 })); o.push(tc(300, 134, 'e⁻', { size: 18, weight: 700, fill: C.rust }));
  o.push(arrow(550, 150, 640, 150, { color: C.rust, marker: 'ahR', w: 4 })); o.push(tc(600, 134, 'e⁻', { size: 18, weight: 700, fill: C.rust }));
  o.push(tc(450, 96, 'E⦵cell = −0.13 − (−1.66) = +1.53 V', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(tc(215, 508, 'Al(s) in 1.00 mol dm⁻³ Al³⁺(aq)', { size: 15 }));
  o.push(tc(685, 508, 'Pb(s) in 1.00 mol dm⁻³ Pb²⁺(aq)', { size: 15 }));
  o.push(tc(215, 540, 'negative: oxidation', { size: 16.5, weight: 700, fill: C.blue })); o.push(tc(215, 564, 'E⦵ = −1.66 V', { size: 15.5 }));
  o.push(tc(685, 540, 'positive: reduction', { size: 16.5, weight: 700, fill: C.rust })); o.push(tc(685, 564, 'E⦵ = −0.13 V', { size: 15.5 }));
  return finish(o, 576, 'A cell made from Al³⁺/Al and Pb²⁺/Pb', ['Electrons flow in the external wire from the negative electrode (Al) to the positive electrode (Pb). Overall: 2Al + 3Pb²⁺ → 2Al³⁺ + 3Pb (n = 6).']);
}
export const figures = [{ name: '01-al-pb-cell', after: '## Polarity, electron flow and the cell reaction', svg: fig(),
  alt: 'Electrochemical cell with an aluminium electrode in 1.00 mol per dm3 Al3+ (negative, oxidation, E = -1.66 V) and a lead electrode in 1.00 mol per dm3 Pb2+ (positive, reduction, E = -0.13 V), joined by a salt bridge and a voltmeter. Electrons flow in the wire from Al to Pb. E cell = -0.13 - (-1.66) = +1.53 V. Overall 2Al + 3Pb2+ gives 2Al3+ + 3Pb.',
  caption: 'Al/Pb cell: Al is the negative electrode, electrons flow from Al to Pb through the wire, and E⦵cell = +1.53 V.' }];
