// Figure for OxfordAQA A-level Biology 9610 Living organisms vary (3.1.7): same mean, different spread.
// Values are the study guide's worked example 1 (samples A and B, mean 45.0 mm, SD about 1.8 and 5.8 mm).
import { C, svg, t } from '../style.mjs';
import { axes, dash, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-living-organisms-vary';
const W = 900;

function fig() {
  const o = [];
  const x0 = 100, y0 = 400, wd = 720, h = 260;
  const px = (mm) => x0 + 30 + (mm - 30) * 22;
  const curve = (sd) => {
    const pts = [];
    for (let mm = 30; mm <= 60; mm += 0.5) {
      const y = Math.exp(-0.5 * ((mm - 45) / sd) ** 2) / sd;
      pts.push(`${px(mm).toFixed(1)},${(y0 - 4 - y * 420).toFixed(1)}`);
    }
    return pts.join(' ');
  };
  o.push(axes(x0, y0, wd, h, '', 'Frequency'));
  o.push(t(x0 + wd / 2, y0 + 58, 'Leaf length / mm', { size: 18, weight: 700, anchor: 'middle' }));
  for (let mm = 30; mm <= 60; mm += 5) o.push(t(px(mm), y0 + 26, String(mm), { size: 16, anchor: 'middle' }));
  o.push(`<polyline points="${curve(5.8)}" fill="none" stroke="${C.blue}" stroke-width="4.5" stroke-linejoin="round"/>`);
  o.push(`<polyline points="${curve(1.8)}" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linejoin="round"/>`);
  o.push(dash(px(45), y0, px(45), y0 - h + 10, C.muted));
  o.push(t(px(45) - 14, y0 - h + 8, 'both means 45.0 mm', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(px(45) + 120, y0 - 190, 'Sample A: SD about 1.8 mm', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(px(45) + 120, y0 - 166, 'ranges 42 to 48 mm', { size: 16, fill: C.rust }));
  o.push(t(px(53), y0 - 90, 'Sample B: SD about 5.8 mm', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(px(53), y0 - 66, 'ranges 36 to 54 mm', { size: 16, fill: C.blue }));
  const n = note(40, 470, 820, [
    'Do not compare samples using the mean alone',
    ['A normal distribution: about 68 % of values lie within 1 SD of the mean and about 95 % within 2 SD.', { fill: C.tealDark }],
    'For B, mean ± 2 SD gives about 33 to 57 mm; for A the range is much narrower.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Same mean, different spread', o.join('\n'));
}

export const figures = [
  { name: '01-same-mean-different-spread', after: '## The normal distribution', svg: fig(),
    alt: 'Two bell-shaped normal distribution curves of leaf length in millimetres, both centred on a mean of 45.0 mm. Sample A is tall and narrow with a standard deviation of about 1.8 mm and a range of 42 to 48 mm. Sample B is low and wide with a standard deviation of about 5.8 mm and a range of 36 to 54 mm. A panel says to comment on spread as well as the mean, that about 68 percent of values lie within one standard deviation and about 95 percent within two, and that for B the mean plus or minus two standard deviations gives about 33 to 57 mm.',
    caption: 'Two samples with the same mean can have very different spread.' },
];

