// Figure for OxfordAQA A-level Biology 9610 Cells and cell structure (3.1.2): magnification worked examples.
// Values are the study guide's worked examples 1 and 2.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { para, card } from './_oaqa-bio-helpers.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-cells-and-cell-structure';
const W = 900;

function fig() {
  const o = [];
  o.push(rect(40, 90, 820, 60, C.cream, C.olive, 3, 14));
  o.push(t(450, 128, 'magnification = size of image / size of object', { size: 24, weight: 700, anchor: 'middle' }));
  const cols = [
    ['Example 1: find the real size', C.tealLight, C.tealDark, [
      'A cell in a photograph at x1,500 measures 45 mm across.',
      'Object size = image size / magnification',
      '45 mm / 1,500 = 0.03 mm',
      '0.03 mm x 1,000 = 30 µm',
    ], 'Real width = 30 µm'],
    ['Example 2: find the magnification', C.cream, C.olive, [
      'A scale bar on an electron micrograph is 20 mm long and labelled 2 µm.',
      'Convert to the same unit: 2 µm = 0.002 mm',
      'Magnification = 20 mm / 0.002 mm',
    ], 'Magnification = x10,000'],
  ];
  cols.forEach(([head, fill, edge, steps, ans], i) => {
    const x = 40 + i * 420, y = 180, w = 400, h = 310;
    card(o, x, y, w, h, fill, edge);
    o.push(t(x + 18, y + 38, head, { size: 20, weight: 700, fill: edge }));
    let yy = y + 78;
    steps.forEach((s) => { yy = para(o, x + 18, yy, s, 44, { size: 17 }, 24) + 6; });
    o.push(rect(x + 18, y + h - 62, w - 36, 44, '#ffffff', edge, 2.5, 10));
    o.push(t(x + w / 2, y + h - 33, ans, { size: 21, weight: 700, anchor: 'middle', fill: edge }));
  });
  const n = note(40, 520, 820, [
    'Always convert to the same unit first',
    ['1 mm = 1,000 µm, so a correct conversion usually earns its own mark.', { fill: C.tealDark }],
    'Resolution, not magnification, limits the detail you can see.',
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'Magnification calculations', o.join('\n'));
}

export const figures = [
  { name: '01-magnification-calculations', after: '## Magnification and resolution', svg: fig(),
    alt: 'Two worked examples of the magnification formula, magnification equals size of image divided by size of object. In the first, a cell at x1,500 measuring 45 mm in a photograph is 0.03 mm, which is 30 micrometres, across. In the second, a 20 mm scale bar labelled 2 micrometres, converted to 0.002 mm, gives a magnification of x10,000. A panel reminds you to convert to the same unit first, with 1 mm equal to 1,000 micrometres.',
    caption: 'Convert to the same unit, then apply magnification = size of image / size of object.' },
];
