// Figure for Cambridge O Level Chemistry 5070, Alkenes: the aqueous bromine test.
import { C, t, tc, rect, arrow, tube, finish, lines } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-alkenes';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 460, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(300, 136, 'Aqueous bromine added', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(510, 136, 'After shaking', { size: 16, weight: 700, fill: C.tealDark }));
  const ORANGE = '#f0a443', CLEAR = '#eef6f6';
  const rows = [
    { y: 160, name: 'Alkene', sub: 'contains C=C', after: CLEAR, res: 'colourless', why: 'Bromine adds across C=C.' },
    { y: 370, name: 'Alkane', sub: 'no C=C', after: ORANGE, res: 'orange (no change)', why: 'There is no C=C to react.' },
  ];
  rows.forEach((r) => {
    o.push(t(70, r.y + 70, r.name, { size: 22, weight: 700, fill: C.tealDark }));
    o.push(t(70, r.y + 96, r.sub, { size: 16 }));
    tube(o, 270, r.y, 60, 150, ORANGE, 60); o.push(tc(300, r.y + 176, 'orange', { size: 16, weight: 700 }));
    o.push(arrow(350, r.y + 85, 450, r.y + 85, { w: 3.5 })); o.push(tc(400, r.y + 70, 'shake', { size: 15, fill: C.muted }));
    tube(o, 480, r.y, 60, 150, r.after, 60); o.push(tc(510, r.y + 176, r.res.split(' (')[0], { size: 16, weight: 700 }));
    o.push(t(590, r.y + 70, r.res.includes('(') ? 'Stays orange' : 'Colourless', { size: 20, weight: 700, fill: r.res.includes('(') ? C.rust : C.tealDark }));
    lines(o, 590, r.y + 98, [r.why], 240, { size: 16 });
  });
  return finish(o, 560, 'The bromine test for unsaturation', ['Say "colourless", not "clear". An alkane does not decolourise aqueous bromine: that difference is the test for a saturated or unsaturated hydrocarbon.']);
}
export const figures = [{
  name: '01-bromine-test', after: '## The test for unsaturation', notesAfter: '## Bromine test',
  check: ['bromine', 'colourless', 'orange'], svg: fig(),
  alt: 'Two rows of test tubes show the aqueous bromine test. Top row: an alkene, which contains C=C. An orange aqueous bromine tube is shaken and becomes colourless, because bromine adds across the C=C bond. Bottom row: an alkane, which has no C=C. The orange tube stays orange after shaking, because there is no C=C to react.',
  caption: 'Aqueous bromine turns colourless with an alkene and stays orange with an alkane.' }];
