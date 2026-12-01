// AQA GCSE Physics 8463, Solar system, orbits and satellites (4.8.1). Life cycle of a star.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, box } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-solar-system-orbital-motions-satellites';

function lifeCycle() {
  const o = [];
  const w = 108, h = 56, step = 140, x0 = 20;
  const cx = (i) => x0 + i * step;
  const node = (i, y, lines, fill) => {
    let s = box(cx(i), y, w, h, fill, C.ink, 2.5);
    lines.forEach((l, k) => { s += t(cx(i) + w / 2, y + (lines.length === 1 ? 34 : 26) + k * 20, l, { size: 15, weight: 700, anchor: 'middle' }); });
    return s;
  };
  const yc = 250, yTop = 130, yBot = 340;
  // common path
  o.push(node(0, yc, ['Nebula'], C.tealLight));
  o.push(node(1, yc, ['Protostar'], C.tealLight));
  o.push(node(2, yc, ['Main', 'sequence'], C.mustard));
  o.push(arrow(cx(0) + w + 3, yc + h / 2, cx(1) - 3, yc + h / 2, { w: 3 }));
  o.push(arrow(cx(1) + w + 3, yc + h / 2, cx(2) - 3, yc + h / 2, { w: 3 }));
  // Sun-sized chain
  o.push(t(cx(3), yTop - 14, 'Sun-sized star', { size: 17, weight: 700, fill: C.blue }));
  o.push(node(3, yTop, ['Red', 'giant'], '#e8b4a0'));
  o.push(node(4, yTop, ['White', 'dwarf'], '#f4f6f6'));
  o.push(node(5, yTop, ['Black', 'dwarf'], '#c9d0d8'));
  o.push(arrow(cx(3) + w + 3, yTop + h / 2, cx(4) - 3, yTop + h / 2, { w: 3 }));
  o.push(arrow(cx(4) + w + 3, yTop + h / 2, cx(5) - 3, yTop + h / 2, { w: 3 }));
  // Massive chain
  o.push(t(cx(3), yBot - 14, 'Massive star', { size: 17, weight: 700, fill: C.rust }));
  o.push(node(3, yBot, ['Red super', 'giant'], '#e8b4a0'));
  o.push(node(4, yBot, ['Super-', 'nova'], '#efe0a8'));
  o.push(node(5, yBot - 36, ['Neutron', 'star'], '#c9d0d8'));
  o.push(node(5, yBot + 56, ['Black', 'hole'], '#7a8494'));
  o.push(t(cx(5) + w / 2, yBot + 52, 'or', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(arrow(cx(3) + w + 3, yBot + h / 2, cx(4) - 3, yBot + h / 2, { w: 3 }));
  o.push(arrow(cx(4) + w + 3, yBot + h / 2 - 8, cx(5) - 3, yBot - 36 + h / 2, { w: 3 }));
  o.push(arrow(cx(4) + w + 3, yBot + h / 2 + 8, cx(5) - 3, yBot + 56 + h / 2, { w: 3 }));
  // elbows from the main sequence
  const mx = cx(2) + w;
  o.push(`<path d="M${mx + 3} ${yc + 18} H${mx + 16} V${yTop + h / 2} H${cx(3) - 4}" fill="none" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<path d="M${mx + 3} ${yc + 38} H${mx + 16} V${yBot + h / 2} H${cx(3) - 4}" fill="none" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(cx(2) + w, yc + h + 28, 'Mass decides the path', { size: 15, weight: 700, anchor: 'end', fill: C.muted }));
  o.push(panel(20, 470, 860, 120));
  o.push(t(40, 504, 'Every star starts: nebula → protostar → main sequence (hydrogen fuses to helium).', { size: 16, weight: 700 }));
  o.push(t(40, 534, 'A Sun-sized star never becomes a supernova, neutron star or black hole.', { size: 16 }));
  o.push(t(40, 562, 'Elements heavier than iron form only in a supernova, which distributes them through the universe.', { size: 16 }));
  return svg(900, 615, 'The life cycle of a star', o.join('\n'));
}

export const figures = [
  { name: '01-life-cycle-of-a-star', after: '## 4.8.1.2 The life cycle of a star', svg: lifeCycle(),
    alt: 'Flow chart of the life cycle of a star. Every star starts as a nebula, then a protostar, then the main sequence. A Sun-sized star becomes a red giant, then a white dwarf, then a black dwarf. A massive star becomes a red super giant, then a supernova, then a neutron star or a black hole. Elements heavier than iron form only in a supernova.',
    caption: 'Life cycle of a star: the mass decides the path after the main sequence.' },
];
