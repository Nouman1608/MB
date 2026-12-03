// Cambridge A Level Economics 9708, 4.5 Unemployment: who is in the labour force and how the rate is calculated.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-unemployment-as';

function labourForce() {
  const o = [];
  o.push(cap(450, 128, 'Working-age population', C.tealDark, 19, 'middle'));
  o.push(panel(30, 140, 570, 190, C.tealLight, C.tealDark));
  o.push(cap(315, 168, 'Labour force = employed + unemployed', C.ink, 18, 'middle'));
  o.push(box(50, 188, 340, 120, ['Employed'], { fill: '#fff', size: 20 }));
  o.push(box(410, 188, 170, 120, ['Unemployed'], { fill: C.sand, size: 19 }));
  o.push(panel(620, 140, 250, 190, C.cream, C.olive));
  o.push(cap(745, 168, 'Economically inactive', C.ink, 17, 'middle'));
  ['Students, carers,', 'retired, long-term sick:', 'not working and not', 'seeking work'].forEach((s, i) => o.push(t(745, 200 + i * 26, s, { size: 15, anchor: 'middle' })));
  o.push(arr(495, 312, 495, 372, 'rust'));
  o.push(panel(30, 380, 840, 64, '#fff', C.panelEdge));
  o.push(t(450, 421, 'Unemployment rate = unemployed / labour force x 100', { size: 21, weight: 700, anchor: 'middle' }));
  o.push(panel(30, 464, 840, 118, '#fff', C.panelEdge));
  o.push(cap(50, 494, 'Unemployed: of working age, without a job, available for work and actively seeking it.', C.ink, 16));
  o.push(t(50, 524, 'If unemployed people give up looking they leave the labour force and become inactive:', { size: 16 }));
  o.push(t(50, 552, 'the rate falls even though no one has found a job. Always ask whether the labour force changed.', { size: 16, fill: C.rust, weight: 700 }));
  return svg(900, 610, 'Who counts as unemployed', o.join('\n'));
}

export const figures = [
  { name: '01-labour-force', after: '## The meaning of unemployment', svg: labourForce(),
    alt: 'Diagram of the working-age population split into the labour force, made up of employed and unemployed people, and the economically inactive (students, carers, retired, long-term sick). The unemployment rate is unemployed divided by the labour force times 100. If unemployed people give up looking they leave the labour force and the rate falls although no one found a job.',
    caption: 'The rate divides the unemployed by the labour force, not by the total population.' },
];
