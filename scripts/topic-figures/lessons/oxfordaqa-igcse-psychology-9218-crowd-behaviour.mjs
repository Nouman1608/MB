// Figures for OxfordAQA IGCSE Psychology 9218, Crowd behaviour. Content is the lesson's own.
import { C, svg, t, panel, arrow } from '../style.mjs';
import { note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-psychology-9218-crowd-behaviour';
const W = 900;

function deind() {
  const o = [];
  // causes
  o.push(panel(50, 120, 250, 60, C.tealLight, C.tealDark));
  o.push(t(175, 146, 'Anonymity', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(175, 166, 'masks, uniforms, darkness, crowd', { size: 12, anchor: 'middle', fill: C.muted }));
  o.push(panel(50, 200, 250, 60, C.tealLight, C.tealDark));
  o.push(t(175, 226, 'High arousal', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(175, 246, 'noise, excitement, alcohol', { size: 12, anchor: 'middle', fill: C.muted }));
  // middle
  o.push(panel(350, 140, 200, 100, C.cream, C.olive));
  o.push(t(450, 175, 'Deindividuation', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(450, 197, 'loss of self-awareness', { size: 13, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 215, 'and personal responsibility', { size: 13, anchor: 'middle', fill: C.muted }));
  o.push(arrow(302, 150, 348, 175, { w: 3 }));
  o.push(arrow(302, 230, 348, 205, { w: 3 }));
  // outcomes
  o.push(panel(600, 120, 250, 70, '#f3d9c8', C.rust));
  o.push(t(725, 146, 'Antisocial norms', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(725, 168, 'Zimbardo: hooded students gave', { size: 12, anchor: 'middle', fill: C.muted }));
  o.push(t(725, 183, 'shocks for about twice as long', { size: 12, anchor: 'middle', fill: C.muted }));
  o.push(panel(600, 210, 250, 70, C.tealLight, C.tealDark));
  o.push(t(725, 236, 'Prosocial norms', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(725, 258, 'Johnson and Downing: nurse-like', { size: 12, anchor: 'middle', fill: C.muted }));
  o.push(t(725, 273, 'uniforms led to fewer shocks', { size: 12, anchor: 'middle', fill: C.muted }));
  o.push(arrow(552, 175, 598, 155, { w: 3, color: C.rust, marker: 'ahR' }));
  o.push(arrow(552, 205, 598, 245, { w: 3, color: C.tealDark, marker: 'ahT' }));
  const ny = 310;
  const n = note(50, ny, 800, [
    'Deindividuation makes people follow the norms of the situation or group.',
    'Diener et al. (1976): anonymous trick-or-treaters in groups most often took extra sweets.',
    ['Mann (1981): baiting was more likely when crowds were large, in the dark and far away.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 40, 'Deindividuation in a crowd', o.join('\n'));
}

export const figures = [
  {
    name: '01-deindividuation',
    after: '## Social factor 2: deindividuation',
    svg: deind(),
    alt: 'Diagram: anonymity and high arousal lead to deindividuation, a loss of self-awareness and personal responsibility. Following antisocial norms, as in Zimbardo’s hooded students, leads to antisocial behaviour; following prosocial norms, as in Johnson and Downing’s nurse-like uniforms, leads to fewer shocks.',
    caption: 'Anonymity and arousal produce deindividuation, which pushes people towards the norms of the situation.',
  },
];
