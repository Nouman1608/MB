// Figure for AQA GCSE Economics 8136, Policies to correct externalities (3.2.3.x). Social cost/benefit and the policy matrix as in the lesson and notes; no numbers.
import { C, svg, t } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { card, label, W } from '../aqa-gcse-economics-helpers.mjs';

export const slug = 'aqa-gcse-economics-8136-policies-to-correct-positive-and-negative-externalities';

function matrix() {
  const o = [];
  const y0 = 100, hw = 425;
  o.push(rect(20, y0, hw, 64, '#f3d9c8', C.rust, 3, 12));
  o.push(label(20 + hw / 2, y0 + 26, 'Social cost = private cost + external cost', { size: 18, width: hw - 20, fill: C.rust }));
  o.push(rect(455, y0, hw, 64, C.tealLight, C.tealDark, 3, 12));
  o.push(label(455 + hw / 2, y0 + 26, 'Social benefit = private benefit + external benefit', { size: 18, width: hw - 20, fill: C.tealDark }));
  const cy = y0 + 64 + 28;
  const left = card(20, cy, hw, { title: 'Negative externality: over-production', body: ['Changes the price: indirect tax; charge for use; minimum price.', 'Changes the rules: ban; limits and standards, backed by fines.', 'Changes information: health warnings; campaigns.'], fill: '#ffffff', edge: C.rust, tsize: 20, bsize: 16, pgap: 12, tcol: C.rust });
  const right = card(455, cy, hw, { title: 'Positive externality: under-consumption', body: ['Changes the price: subsidy.', 'Changes the rules: state provision; compulsory use; minimum standards.', 'Changes information: campaigns that promote the benefits.'], fill: '#ffffff', edge: C.tealDark, tsize: 20, bsize: 16, pgap: 12, tcol: C.tealDark, h: left.h });
  o.push(left.svg, right.svg);
  const by = cy + left.h + 28;
  o.push(rect(20, by, 860, 72, C.cream, C.olive, 3, 14));
  o.push(t(450, by + 32, 'The logic of every policy', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(450, by + 58, 'make the decision-maker face the social value instead of the private one.', { size: 17, anchor: 'middle' }));
  return svg(W, by + 72 + 40, 'Policies for negative and positive externalities', o.join('\n'));
}

export const figures = [{
  name: '01-policy-matrix',
  after: '## Choosing the right policy',
  svg: matrix(),
  alt: 'Two columns: for a negative externality (over-production) policies change the price, the rules or the information, such as indirect tax, limits and bans, and warnings; for a positive externality (under-consumption) they include subsidy, state provision and promotion campaigns.',
  caption: 'Every policy makes the decision-maker face the social value: change the price, change the rules or change the information.',
}];
