// Figure for OCR A Level Biology A (H420) Transport in plants (3.1.3): how water moves from soil to air.
// Only the lesson's own five stages and its apoplast/symplast definitions.
import { C, svg, t, arrow, badge } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { para } from './_ocr-bio-helpers.mjs';

export const slug = 'ocr-a-level-biology-h420-transport-in-plants';
const W = 900;

function water() {
  const o = [];
  const steps = [
    ['Into the root', 'Water enters root hair cells by osmosis: they have a lower water potential than the soil water.', '#dfe9f6', C.blue],
    ['Across the root cortex', 'Apoplast pathway: cell walls and spaces. Symplast pathway: cytoplasm, through plasmodesmata.', C.tealLight, C.tealDark],
    ['At the endodermis', 'A waterproof band blocks the apoplast, so water enters the cytoplasm. Ions moved into the xylem lower its water potential.', C.cream, C.olive],
    ['Up the xylem', 'Transpiration pull, cohesion and adhesion: a continuous water column is pulled up under tension.', '#dfe9f6', C.blue],
    ['Out of the leaf', 'Water evaporates from mesophyll cell walls into air spaces, then diffuses out through stomata.', C.tealLight, C.tealDark],
  ];
  steps.forEach(([head, body, fill, edge], i) => {
    const y = 110 + i * 104;
    o.push(rect(40, y, 820, 84, fill, edge, 3.5, 14));
    o.push(badge(82, y + 42, 18, String(i + 1), '#ffffff'));
    o.push(t(120, y + 29, head, { size: 20, weight: 700, fill: edge }));
    para(o, 120, y + 54, body, 92, { size: 16 }, 20);
    if (i < steps.length - 1) o.push(arrow(82, y + 86, 82, y + 102, { w: 3 }));
  });
  const n = note(40, 650, 820, [
    'Cohesion holds water molecules together; adhesion holds them to the lignified xylem walls.',
    ['Evaporation from the leaf creates the transpiration pull that draws the water column up.', { fill: C.tealDark }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 650 + n.height + 40, 'How water moves through a plant', o.join('\n'));
}

export const figures = [
  { name: '01-water-through-the-plant', after: '## How water moves through the plant (d)', svg: water(),
    alt: 'Five numbered stages. 1: water enters root hair cells by osmosis. 2: it crosses the root cortex by the apoplast pathway through cell walls or the symplast pathway through cytoplasm. 3: at the endodermis a waterproof band blocks the apoplast so water enters the cytoplasm, and ions moved into the xylem lower its water potential. 4: transpiration pull, cohesion and adhesion draw a continuous water column up the xylem. 5: water evaporates from mesophyll cell walls and diffuses out through stomata.',
    caption: 'Water moves from the soil through the root and xylem to the air, pulled up by transpiration.' },
];
