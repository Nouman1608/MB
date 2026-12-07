// Figure for Cambridge A Level Chemistry 9701 (AS), Electrons, energy levels and orbitals: electrons-in-boxes (notes).
import { C, t, tc, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-electrons-energy-levels-and-atomic-orbitals';
function fig() {
  const o = [];
  const rows = [['N', '2p', ['u', 'u', 'u'], '3 unpaired'], ['O', '2p', ['ud', 'u', 'u'], '2 unpaired'], ['Fe', '3d', ['ud', 'u', 'u', 'u', 'u'], '4 unpaired'], ['Fe³⁺', '3d', ['u', 'u', 'u', 'u', 'u'], '5 unpaired']];
  const arr = (x, y, up) => { const y1 = up ? y + 42 : y + 8, y2 = up ? y + 8 : y + 42; return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${C.ink}" stroke-width="3.5" marker-end="url(#ah)"/>`; };
  rows.forEach(([sp, sub, boxes, un], i) => {
    const y = 120 + i * 92;
    o.push(t(60, y + 38, sp, { size: 24, weight: 700, fill: C.tealDark }));
    o.push(t(150, y + 38, sub, { size: 20, weight: 700 }));
    boxes.forEach((b, j) => {
      const x = 220 + j * 76;
      o.push(`<rect x="${x}" y="${y}" width="64" height="54" rx="4" fill="#fff" stroke="${C.ink}" stroke-width="2.5"/>`);
      if (b === 'ud') { o.push(arr(x + 22, y, true)); o.push(arr(x + 42, y, false)); } else o.push(arr(x + 32, y, true));
    });
    o.push(t(640, y + 38, un, { size: 20, weight: 700, fill: C.rust }));
  });
  return finish(o, 500, 'Electrons in boxes', ['One box per orbital. Orbitals of a sub-shell fill singly with parallel spins before pairing; paired arrows point in opposite directions. Count unpaired electrons from the singly filled boxes.']);
}
export const figures = [{ name: '01-boxes', after: '## Electrons-in-boxes notation', svg: fig(),
  alt: 'Orbital box diagrams. Nitrogen 2p: three singly filled boxes, 3 unpaired. Oxygen 2p: one paired box and two single, 2 unpaired. Iron 3d: one paired and four single, 4 unpaired. Fe3+ 3d: five single, 5 unpaired.',
  caption: 'Electrons-in-boxes for N, O, Fe and Fe³⁺, with the number of unpaired electrons.' }];
