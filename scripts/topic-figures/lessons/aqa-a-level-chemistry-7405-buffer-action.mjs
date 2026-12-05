// Figure for AQA A-level Chemistry 7405, Buffer action: effect of adding HCl or NaOH to an ethanoic acid buffer (values from the notes).
import { C, t, tc, rect, finish, lines } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-buffer-action';
function fig() {
  const o = [];
  const rows = [
    { h: 'Start', a: 0.200, s: 0.200, ph: '4.76', f: 'CH₃COOH 0.200 mol   CH₃COO^−^ 0.200 mol' },
    { h: 'Add 0.0100 mol HCl', a: 0.210, s: 0.190, ph: '4.71', f: 'CH₃COOH 0.210 mol   CH₃COO^−^ 0.190 mol' },
    { h: 'Add 0.0100 mol NaOH', a: 0.190, s: 0.210, ph: '4.80', f: 'CH₃COOH 0.190 mol   CH₃COO^−^ 0.210 mol' },
  ];
  o.push(rect(50, 110, 800, 360, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Buffer: 0.200 mol each of CH₃COOH and CH₃COO^−^ (pH 4.76)', { size: 19, weight: 700, fill: C.tealDark }));
  rows.forEach((r, i) => {
    const y = 175 + i * 90;
    o.push(t(70, y + 20, r.h, { size: 18, weight: 700 }));
    const sc = 1000; // px per mol -> 0.2 mol = 200px
    o.push(rect(300, y, r.a * sc, 28, '#f3d9c8', C.rust, 2, 4)); o.push(rect(300 + r.a * sc, y, r.s * sc, 28, '#dfe9f6', C.blue, 2, 4));
    o.push(tc(300 + r.a * sc / 2, y + 20, 'acid', { size: 14, weight: 700, fill: C.rust })); o.push(tc(300 + r.a * sc + r.s * sc / 2, y + 20, 'salt', { size: 14, weight: 700, fill: C.blue }));
    o.push(t(70, y + 50, r.f, { size: 14.5, fill: C.muted }));
    o.push(t(730, y + 21, 'pH ' + r.ph, { size: 22, weight: 700, fill: C.tealDark }));
  });
  o.push(t(70, 440, 'For comparison: 0.0100 mol HCl in 1.00 dm³ of water gives pH 2.00.', { size: 17, weight: 700, fill: C.olive }));
  return finish(o, 470, 'An acidic buffer resists a change in pH', ['Added H^+^ converts salt (CH₃COO^−^) into acid; added OH^−^ converts acid into salt. The ratio [HA] ÷ [A^−^] changes only slightly, so the pH changes only slightly.']);
}
export const figures = [{ name: '01-buffer-addition', after: '### Worked example 4: the effect of adding acid', svg: fig(),
  alt: 'Bars for an ethanoic acid and ethanoate buffer. Start: 0.200 mol acid and 0.200 mol salt, pH 4.76. After adding 0.0100 mol HCl: acid 0.210 mol, salt 0.190 mol, pH 4.71. After adding 0.0100 mol NaOH: acid 0.190 mol, salt 0.210 mol, pH 4.80. For comparison, 0.0100 mol HCl in 1.00 dm3 of water gives pH 2.00.',
  caption: 'Adding 0.0100 mol HCl or NaOH to the buffer moves the pH only from 4.76 to 4.71 or 4.80; in water the pH would be 2.00.' }];
