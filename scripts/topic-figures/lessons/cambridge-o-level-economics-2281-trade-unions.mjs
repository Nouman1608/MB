// Figure for Cambridge O Level Economics 2281, Trade unions (3.4): the bargaining sequence and real versus money pay.
// Numbers (4% inflation, 5% and 3% pay rises) are printed in both the study guide and the revision notes.
import { C, svg, t, arrow, rect, note, lbox, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-trade-unions';

function bargaining() {
  const o = [];
  o.push(t(450, 108, 'Collective bargaining: wages, working hours, working conditions', { size: 19, weight: 700, anchor: 'middle' }));
  const steps = [['Claim', C.tealLight, C.tealDark], ['Offer', C.cream, C.olive], ['Negotiation', BLUE, C.blue], ['Settlement', '#ffffff', C.ink]];
  steps.forEach(([s, fill, edge], i) => {
    const x = 40 + i * 215;
    o.push(rect(x, 126, 170, 56, fill, edge, 3.5, 28), t(x + 85, 162, s, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    if (i < 3) o.push(arrow(x + 172, 154, x + 211, 154, { w: 3.5 }));
  });
  o.push(rect(215 * 2 + 40 - 0, 214, 170, 40, ORANGE, C.rust, 3, 20), t(215 * 2 + 40 + 85, 241, 'Industrial action', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(arrow(515, 186, 515, 210, { w: 3, color: C.rust, marker: 'ahR' }));
  o.push(t(40, 244, 'If bargaining fails:', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(40, 268, 'overtime ban, work-to-rule, go-slow, strike', { size: 15, fill: C.rust }));
  o.push(t(450, 318, 'Compare a pay rise with price rises before calling it a gain (prices rising 4%)', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(lbox(40, 334, 400, 130, 'Pay rise of 5%', ['1.05 ÷ 1.04 = about 1.0096', 'A real rise of about 1%'], { fill: C.tealLight, edge: C.tealDark, size: 18, hsize: 21, lh: 28 }));
  o.push(lbox(460, 334, 400, 130, 'Pay rise of 3%', ['1.03 ÷ 1.04 = about 0.990', 'A real cut of about 1%'], { fill: ORANGE, edge: C.rust, size: 18, hsize: 21, lh: 28 }));
  const n = note(40, 488, 820, [
    'The threat of industrial action often matters more than the action itself.',
  ]);
  o.push(n.svg);
  return svg(W, 488 + n.height + 36, 'Trade unions: bargaining, and real versus money pay', o.join('\n'));
}

export const figures = [
  { name: '01-bargaining-and-real-pay', after: '### Worked example 1: a pay negotiation', svg: bargaining(),
    alt: 'Collective bargaining runs from claim to offer to negotiation to settlement; if bargaining fails the union may use industrial action such as an overtime ban, work-to-rule, go-slow or strike. With prices rising 4 percent, a 5 percent pay rise is 1.05 divided by 1.04, about 1.0096, a real rise of about 1 percent. A 3 percent rise is 1.03 divided by 1.04, about 0.990, a real cut of about 1 percent.',
    caption: 'With 4% inflation, a 5% rise is a small real gain and a 3% rise is a real cut.' },
];
