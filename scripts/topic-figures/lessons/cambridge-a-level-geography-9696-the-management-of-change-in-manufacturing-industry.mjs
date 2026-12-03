// Figure for Cambridge A Level Geography 9696, 11.4 The management of change in manufacturing industry: South Korea in three phases.
import { C, svg, tx, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-the-management-of-change-in-manufacturing-industry';
const W = 900;

function phases() {
  const o = [];
  const data = [
    ['1960s', C.blue, '#dfe9f6', [
      ['Policy', 'Five-year plans from 1962; export promotion; Masan Free Export Zone (1970)'],
      ['Character', 'Textiles, clothing, footwear, wigs, plywood'],
      ['Location', 'Seoul and Busan'],
      ['Organisation', 'Private firms; state-directed credit']]],
    ['1970s', C.rust, '#f3d9c8', [
      ['Policy', 'Heavy and Chemical Industry drive (1973)'],
      ['Character', 'Steel, ships, machinery, chemicals, electronics'],
      ['Location', 'South-east coast complexes at Pohang, Ulsan and Changwon; Gumi for electronics'],
      ['Organisation', 'Chaebol favoured with loans and licences']]],
    ['1980s onwards', C.tealDark, C.tealLight, [
      ['Policy', 'Research, education, high technology; gradual liberalisation'],
      ['Character', 'Semiconductors, displays, cars, ships'],
      ['Location', 'Seoul metropolitan region, especially Gyeonggi'],
      ['Organisation', 'Chaebol become global TNCs']]],
  ];
  data.forEach(([name, edge, fill, rows], i) => {
    const x = 30 + i * 285, w = 270;
    o.push(rect(x, 100, w, 470, '#ffffff', edge, 2.5, 12));
    o.push(rect(x, 100, w, 46, edge, edge, 2.5, 12));
    o.push(tx(x + w / 2, 131, name, { size: 21, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    let y = 176;
    rows.forEach(([k, v]) => {
      o.push(tx(x + 16, y, k, { size: 15, weight: 700, fill: edge }));
      const ls = wrap(v, w - 32, 16);
      o.push(lines(x + 16, y + 22, ls, { size: 16 }, 20));
      y += 22 + ls.length * 20 + 20;
    });
  });
  o.push(tx(450, 596, 'South Korea: policy, character, location and organisation of manufacturing.', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, 620, 'South Korea: manufacturing in three phases', o.join('\n'));
}

export const figures = [
  { name: '01-south-korea-phases', after: '### Phase 3: technology and upgrading (1980s onwards)', svg: phases(),
    alt: 'Three columns for South Korea. 1960s: five-year plans from 1962, export promotion and the Masan Free Export Zone in 1970; textiles, clothing, footwear, wigs and plywood; Seoul and Busan; private firms with state-directed credit. 1970s: the Heavy and Chemical Industry drive of 1973; steel, ships, machinery, chemicals and electronics; south-east coast complexes at Pohang, Ulsan and Changwon and Gumi for electronics; chaebol favoured with loans and licences. 1980s onwards: research, education, high technology and gradual liberalisation; semiconductors, displays, cars and ships; the Seoul metropolitan region, especially Gyeonggi; chaebol become global TNCs.',
    caption: 'South Korea’s manufacturing in three phases: policy, character, location and organisation.' },
];
