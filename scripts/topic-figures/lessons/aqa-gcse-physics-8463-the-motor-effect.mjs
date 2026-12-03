// AQA GCSE Physics 8463, The motor effect (4.7.2). Electromagnet field; Fleming's left-hand rule and F = B I l.
import { svg, panel, t, arrow, path } from '../style.mjs';
import { C, sb } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-the-motor-effect';

function solenoid() {
  const o = [];
  const cy = 270, x1 = 270, x2 = 630;
  // iron core
  o.push(`<rect x="${x1 - 20}" y="${cy - 28}" width="${x2 - x1 + 40}" height="56" fill="#b8c4cb" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(40, 345, 'iron core', { size: 16, weight: 700 }));
  o.push(arrow(120, 338, 250, 296, { w: 2.5 }));
  // coil turns
  for (let k = 0; k < 8; k++) {
    const x = x1 + 12 + k * 48;
    o.push(`<ellipse cx="${x}" cy="${cy}" rx="10" ry="46" fill="none" stroke="${C.blue}" stroke-width="4"/>`);
  }
  // field lines: straight inside (through the core), loops outside (no direction arrows)
  for (const dy of [-18, 18]) o.push(`<line x1="${x1 - 20}" y1="${cy + dy}" x2="${x2 + 20}" y2="${cy + dy}" stroke="${C.tealDark}" stroke-width="2.5"/>`);
  for (let i = 1; i <= 2; i++) for (const sg of [-1, 1]) {
    const yy = cy + sg * 18, cc = yy + sg * 65 * i;
    o.push(`<path d="M${x2 + 20} ${yy} C ${x2 + 20 + 70 * i} ${cc}, ${x1 - 20 - 70 * i} ${cc}, ${x1 - 20} ${yy}" fill="none" stroke="${C.tealDark}" stroke-width="2.5"/>`);
  }
  o.push(t(40, 255, 'Inside the coil:', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(40, 277, 'strong and uniform', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(870, 255, 'Outside: shaped like', { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(870, 277, 'a bar magnet’s field', { size: 16, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(panel(40, 410, 820, 120));
  o.push(t(60, 444, 'Electromagnet = solenoid + iron core. The core becomes an induced magnet, so the field is stronger.', { size: 16, weight: 700 }));
  o.push(t(60, 474, 'More current or more turns per length: stronger electromagnet.', { size: 16 }));
  o.push(t(60, 502, 'It can be switched off: soft iron loses its magnetism quickly.', { size: 16, fill: C.muted }));
  return svg(900, 555, 'Solenoid and electromagnet', o.join('\n'));
}

function fleming() {
  const o = [];
  // magnet poles: N on the left, S on the right, field to the right (N -> S)
  o.push(`<rect x="60" y="150" width="130" height="200" fill="${C.rust}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<rect x="570" y="150" width="130" height="200" fill="${C.blue}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(125, 265, 'N', { size: 48, weight: 700, anchor: 'middle', fill: '#ffffff' }));
  o.push(t(635, 265, 'S', { size: 48, weight: 700, anchor: 'middle', fill: '#ffffff' }));
  for (const y of [185, 315]) o.push(arrow(200, y, 560, y, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(200, 250, 340, 250, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(420, 250, 560, 250, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(380, 170, 'Field: N → S (first finger)', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // wire cross-section: current into the page
  o.push(`<circle cx="380" cy="250" r="26" fill="#ffffff" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(`<line x1="366" y1="236" x2="394" y2="264" stroke="${C.ink}" stroke-width="3.5"/><line x1="394" y1="236" x2="366" y2="264" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(t(380, 211, 'Current into the page (second finger)', { size: 14, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(arrow(380, 282, 380, 365, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(t(396, 340, 'Force (thumb)', { size: 15, weight: 700, fill: C.rust }));
  // panel
  o.push(panel(730, 130, 150, 240));
  o.push(t(805, 160, 'Left hand', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(742, 192, 'First finger', { size: 13 })); o.push(t(742, 208, 'Field', { size: 13, weight: 700, fill: C.tealDark }));
  o.push(t(742, 240, 'seCond finger', { size: 13 })); o.push(t(742, 256, 'Current', { size: 13, weight: 700, fill: C.olive }));
  o.push(t(742, 288, 'thuMb', { size: 13 })); o.push(t(742, 304, 'Motion (force)', { size: 13, weight: 700, fill: C.rust }));
  o.push(t(742, 340, 'at right angles', { size: 13, fill: C.muted }));
  o.push(panel(40, 400, 820, 160));
  o.push(t(60, 436, 'F = B I l', { size: 24, weight: 700, fill: C.tealDark }));
  o.push(t(210, 436, 'force (N) = flux density (T) × current (A) × length in the field (m)', { size: 16 }));
  o.push(t(60, 474, 'Reverse the current or the field: the force reverses. Reverse both: unchanged.', { size: 16, weight: 700 }));
  o.push(t(60, 502, 'Wire parallel to the field: no force. The conventional current runs from + to −.', { size: 16 }));
  o.push(t(60, 532, 'Higher tier only.', { size: 14, fill: C.muted }));
  return svg(900, 585, 'The motor effect', o.join('\n'));
}

export const figures = [
  { name: '01-solenoid-electromagnet', after: '## 4.7.2.1 Electromagnetism (both tiers)', svg: solenoid(),
    alt: 'A solenoid: a coil of wire wound round an iron core. Inside the coil the field is strong and uniform; outside it is shaped like the field of a bar magnet. An electromagnet is a solenoid with an iron core; more current or more turns per length makes it stronger, and it can be switched off.',
    caption: 'Electromagnet: a solenoid with an iron core; strong, uniform field inside, bar-magnet field outside.' },
  { name: '02-fleming-left-hand-rule', after: '## 4.7.2.2 The motor effect and Fleming’s left-hand rule (Higher tier only)'.replace('’', "'"), svg: fleming(),
    alt: 'Fleming’s left-hand rule for a wire carrying current into the page between a north pole on the left and a south pole on the right. The field runs from N to S, to the right; the current is into the page; the force on the wire is downwards. First finger is field, second finger is current, thumb is motion (force). F equals B I l; reversing the current or the field reverses the force, reversing both leaves it unchanged, and a wire parallel to the field feels no force.',
    caption: 'Fleming’s left-hand rule: first finger = field (N to S), second finger = current, thumb = force; F = B I l.' },
];
