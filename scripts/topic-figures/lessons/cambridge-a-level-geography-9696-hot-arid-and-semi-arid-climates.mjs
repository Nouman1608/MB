// Figure for Cambridge A Level Geography 9696, 10.1 Hot arid and semi-arid climates: rain shadow and the other causes of aridity.
import { C, svg, tx, card, rect, line } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-hot-arid-and-semi-arid-climates';
const W = 900;

function shadow() {
  const o = [];
  o.push(`<rect x="30" y="100" width="840" height="300" rx="14" fill="#e7f0f9"/>`);
  // land
  o.push(`<polygon points="30,360 300,360 450,215 600,360 870,360 870,400 30,400" fill="${C.rock}" stroke="${C.rockDark}" stroke-width="3" stroke-linejoin="round"/>`);
  // air path over the mountain
  o.push(`<path d="M60,330 C200,330 330,170 450,175 C570,180 700,330 840,330" fill="none" stroke="${C.blue}" stroke-width="4.5" marker-end="url(#ah)"/>`);
  // rain on windward side
  [[330, 262], [356, 244], [382, 226]].forEach(([x, y]) => o.push(line(x, y, x - 8, y + 24, C.blue, 3)));
  o.push(tx(60, 135, 'Windward side', { size: 19, weight: 700, fill: C.blue }));
  o.push(tx(60, 160, 'Moist air rises and cools;', { size: 16 }));
  o.push(tx(60, 181, 'rain falls on the windward slope', { size: 16 }));
  o.push(tx(840, 135, 'Lee side', { size: 19, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(tx(840, 160, 'Descending air warms and dries', { size: 16, anchor: 'end' }));
  o.push(tx(720, 386, 'Rain shadow desert', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(tx(450, 330, 'Mountains', { size: 16, anchor: 'middle', weight: 700 }));
  const w = 266, y = 425;
  const c1 = card(30, y, w, 'Pressure and winds', [['Sinking air warms and dries; an inversion caps convection.', { size: 16 }]], { fill: '#ffffff', edge: C.tealDark, tfill: C.tealDark, h: 124 });
  const c2 = card(317, y, w, 'Cold currents', [['Cool lower air is stable; moisture condenses as fog, not rain.', { size: 16 }]], { fill: '#ffffff', edge: C.blue, tfill: C.blue, h: 124 });
  const c3 = card(604, y, w, 'Continentality', [['Moisture is lost before air reaches the interior.', { size: 16 }]], { fill: '#ffffff', edge: C.olive, tfill: C.olive, h: 124 });
  o.push(c1.svg, c2.svg, c3.svg);
  o.push(tx(450, y + 124 + 30, 'Cross-section is schematic.', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, y + 124 + 48, 'Rain shadow and other causes of aridity', o.join('\n'));
}

export const figures = [
  { name: '01-rain-shadow-causes', after: '## Causes of aridity, examined more closely', svg: shadow(),
    alt: 'Cross-section of a rain shadow: moist air rises over mountains and rain falls on the windward side, then descending air warms and dries on the lee side, giving a rain shadow desert. Below, three other causes of aridity: pressure and winds, where sinking air warms and dries and an inversion caps convection; cold currents, where stable cool air gives fog not rain; and continentality, where moisture is lost before air reaches the interior.',
    caption: 'Rain shadow, plus the other causes of aridity in one line each.' },
];
