// Figure for OCR A Level Biology A (H420) Communication and homeostasis (5.1.1): control system and feedback.
// Only the lesson's own content: the receptor-coordinator-effector chain and its negative/positive feedback table.
import { C, svg, t, arrow } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { para, card } from './_ocr-bio-helpers.mjs';

export const slug = 'ocr-a-level-biology-h420-communication-and-homeostasis';
const W = 900;

function feedback() {
  const o = [];
  const bw = 230, bh = 76;
  const box = (x, y, head, sub, fill, edge) => {
    o.push(rect(x, y, bw, bh, fill, edge, 3, 14));
    o.push(t(x + bw / 2, y + 34, head, { size: 21, weight: 700, anchor: 'middle' }));
    o.push(t(x + bw / 2, y + 58, sub, { size: 15, anchor: 'middle', fill: C.muted }));
  };
  box(40, 110, 'Stimulus', 'change from the set point', C.cream, C.olive);
  box(335, 110, 'Receptor', 'detects the change', C.tealLight, C.tealDark);
  box(630, 110, 'Communication', 'nerves or hormones', '#dfe9f6', C.blue);
  box(630, 235, 'Coordinator', 'for example the hypothalamus', C.tealLight, C.tealDark);
  box(335, 235, 'Effector', 'muscles or glands', '#dfe9f6', C.blue);
  box(40, 235, 'Response', 'brings about the change', C.cream, C.olive);
  o.push(arrow(270, 148, 330, 148, { w: 3.5 }));
  o.push(arrow(565, 148, 625, 148, { w: 3.5 }));
  o.push(arrow(745, 190, 745, 230, { w: 3.5 }));
  o.push(arrow(625, 273, 570, 273, { w: 3.5 }));
  o.push(arrow(330, 273, 275, 273, { w: 3.5 }));
  o.push(arrow(155, 230, 155, 195, { color: C.rust, marker: 'ahR', w: 3.5 }));
  o.push(t(172, 218, 'factor returns towards the set point', { size: 15, weight: 700, fill: C.rust }));
  const cols = [
    ['Negative feedback', ['Reverses the change.', 'Keeps a factor stable.', 'Examples: body temperature, blood glucose.'], C.tealLight, C.tealDark],
    ['Positive feedback', ['Amplifies the change.', 'Produces a rapid, large change.', 'Examples: blood clotting (platelets), oxytocin in childbirth.'], '#f3d9c8', C.rust],
  ];
  cols.forEach(([head, lines, fill, edge], i) => {
    const x = 40 + i * 420, y = 350, w = 400, h = 180;
    card(o, x, y, w, h, fill, edge);
    o.push(t(x + 20, y + 40, head, { size: 23, weight: 700, fill: edge }));
    let yy = y + 76;
    lines.forEach((l) => { yy = para(o, x + 20, yy, l, 44, { size: 17 }, 23) + 6; });
  });
  o.push(t(450, 566, 'Separate mechanisms for raising and for lowering a factor give finer control.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  return svg(W, 600, 'A control system and the two kinds of feedback', o.join('\n'));
}

export const figures = [
  { name: '01-control-system-feedback', after: '## Principles of homeostasis (c)', svg: feedback(),
    alt: 'Flow diagram of a control system: a stimulus, which is a change from the set point, is detected by a receptor, passed by nerves or hormones to a coordinator such as the hypothalamus, then to an effector, a muscle or gland, which produces a response so the factor returns towards the set point. Below, two cards compare negative feedback, which reverses the change and keeps a factor stable, with positive feedback, which amplifies the change.',
    caption: 'A control system links receptor, coordinator and effector; negative feedback reverses a change, positive feedback amplifies it.' },
];
