// Cambridge A Level Economics 9708, 1.4 Resource allocation in different economic systems: how a change in wants is transmitted.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-resource-allocation-in-different-economic-systems';

function systems() {
  const o = [];
  const row = (y, head, boxes, col, fills, arrCol) => {
    o.push(cap(30, y - 14, head, col, 18));
    boxes.forEach((b, i) => {
      const x = 30 + i * 172;
      o.push(box(x, y, 150, 66, b, { fill: fills[i] || C.tealLight, size: 15 }));
      if (i < boxes.length - 1) o.push(arr(x + 152, y + 33, x + 170, y + 33, arrCol));
    });
  };
  row(150, 'Market economy: prices and profit carry the signal',
    [['Wants', 'rise'], ['Price', 'rises'], ['Profit', 'rises'], ['Firms expand and', 'bid for resources'], ['Resources', 'move']], C.tealDark, [C.cream], 'teal');
  o.push(t(450, 244, 'No central decision is needed.', { size: 16, anchor: 'middle', weight: 700, fill: C.tealDark }));
  row(320, 'Planned economy: planners must notice and revise the plan',
    [['Wants', 'rise'], ['Shortage', 'and queues'], ['Planners', 'must notice'], ['Plan revised', 'next period'], ['Resources', 'reallocated']], C.rust, [C.cream], 'rust');
  o.push(t(450, 414, 'Slow, and it depends on information reaching the planners.', { size: 16, anchor: 'middle', weight: 700, fill: C.rust }));
  o.push(panel(30, 446, 840, 130, '#fff', C.panelEdge));
  o.push(t(50, 478, 'Market: consumers and firms decide; co-ordination by prices and profit.', { size: 16 }));
  o.push(t(50, 508, 'Planned: planners decide; co-ordination by the plan and targets.', { size: 16 }));
  o.push(t(50, 538, 'Mixed: both decide; prices plus taxes, subsidies, regulation and state provision.', { size: 16 }));
  o.push(t(50, 564, 'Every real economy is mixed: discuss the degree of intervention.', { size: 15, fill: C.muted }));
  return svg(900, 600, 'How a change in wants reaches resources', o.join('\n'));
}

export const figures = [
  { name: '01-market-vs-planned', after: '## 1.4.2 How resources are allocated: a worked comparison', svg: systems(),
    alt: 'Two chains. In a market economy rising wants raise the price, profit rises, firms expand and bid for resources, and resources move with no central decision. In a planned economy rising wants cause a shortage and queues, planners must notice, the plan is revised next period and resources are reallocated, which is slow. A summary compares who decides and how each system co-ordinates.',
    caption: 'In a market, prices carry the signal; in a planned economy, planners must notice and revise the plan.' },
];
