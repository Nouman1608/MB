// Figures for IB DP Business 2.2 Organizational structure.
// Content is the lesson's own links between terms and the three Shamrock leaves; the two sketches are schematic.
import { C, t, arrow, fin, box, row, rect } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-2-2';

// Schematic org tree: counts per level, drawn inside a width w centred on cx, top at y.
function tree(cx, y, w, counts, gapY, col) {
  const o = []; const pos = [];
  counts.forEach((n, li) => {
    const row = [];
    for (let i = 0; i < n; i++) row.push([cx - w / 2 + (w * (i + 0.5)) / n, y + li * gapY]);
    pos.push(row);
  });
  for (let li = 1; li < counts.length; li++) {
    const per = counts[li] / counts[li - 1];
    pos[li].forEach(([x, yy], i) => {
      const [px, py] = pos[li - 1][Math.floor(i / per)];
      o.push(`<line x1="${px}" y1="${py}" x2="${x}" y2="${yy}" stroke="${C.muted}" stroke-width="2"/>`);
    });
  }
  pos.flat().forEach(([x, yy]) => o.push(`<circle cx="${x}" cy="${yy}" r="9" fill="${col}" stroke="${C.ink}" stroke-width="2"/>`));
  return o.join('');
}

function tallFlat() {
  const o = [];
  o.push(rect(50, 100, 395, 330, '#ffffff', C.panelEdge, 2.5, 14), rect(455, 100, 395, 330, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(247, 134, 'Tall (many levels)', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(652, 134, 'Flat (few levels)', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(tree(247, 170, 330, [1, 2, 4, 8], 56, C.rust));
  o.push(tree(652, 170, 330, [1, 2, 12], 84, C.tealDark));
  o.push(t(247, 370, 'Narrow spans of control, more levels,', { size: 15, anchor: 'middle' }), t(247, 392, 'longer chain of command', { size: 15, anchor: 'middle' }));
  o.push(t(652, 370, 'Wide spans of control, fewer levels,', { size: 15, anchor: 'middle' }), t(652, 392, 'shorter chain of command', { size: 15, anchor: 'middle' }));
  o.push(t(247, 418, 'Sketch only: not a real organization', { size: 13, anchor: 'middle', fill: C.muted }));
  o.push(t(652, 418, 'Sketch only: not a real organization', { size: 13, anchor: 'middle', fill: C.muted }));
  return fin('Tall and flat structures', o, 452, [
    'For the same workforce, wider spans of control need fewer levels.',
    'Delayering removes levels: spans widen and the chain of command shortens.',
    'Decentralization depends on delegation; bureaucracy often goes with centralization.',
    'A matrix structure adds a second reporting line across the hierarchy.',
  ]);
}

function shamrock() {
  const o = [];
  const r = row(50, 110, [250, 250, 250], [
    { title: 'Core', body: 'Permanent, highly skilled staff and managers, essential to the organization.', tone: 'teal', anchor: 'start' },
    { title: 'Contractual fringe', body: 'Outside firms and specialists paid for results, doing non-core work.', tone: 'cream', anchor: 'start' },
    { title: 'Flexible labour force', body: 'Part-time, temporary or seasonal workers brought in when demand rises.', tone: 'blue', anchor: 'start' },
  ], 25);
  o.push(r.svg);
  const y = 110 + r.h + 30;
  const b = row(50, y, [395, 395], [
    { title: 'Benefits', body: 'Lower fixed labour cost; quick changes in capacity.', tone: 'teal', anchor: 'start' },
    { title: 'Limits', body: 'Weaker loyalty outside the core; contracts to manage; job-security concerns.', tone: 'rust', anchor: 'start' },
  ], 10);
  o.push(b.svg);
  return fin('Handy\'s Shamrock Organization (HL)', o, y + b.h + 30, [
    'Three leaves: core, contractual fringe and flexible labour force.',
    'The model links to the gig economy factor in HR planning.',
  ]);
}

export const figures = [
  { name: '01-tall-and-flat-structures', after: '## How the terms connect', svg: tallFlat(),
    alt: 'Two schematic organization trees. A tall structure has many levels with narrow spans of control and a longer chain of command. A flat structure has few levels with wide spans of control and a shorter chain of command. Notes say delayering removes levels, decentralization depends on delegation, bureaucracy goes with centralization, and a matrix adds a second reporting line.',
    caption: 'Tall and flat structures: levels, span of control and chain of command move together.' },
  { name: '02-shamrock-organization', after: '### Handy\'s Shamrock Organization', svg: shamrock(),
    alt: 'Handy\'s Shamrock Organization with three leaves. The core is permanent, highly skilled staff and managers. The contractual fringe is outside firms and specialists paid for results. The flexible labour force is part-time, temporary or seasonal workers. Benefits are lower fixed labour cost and quick changes in capacity; limits are weaker loyalty outside the core, contracts to manage and job-security concerns.',
    caption: 'The Shamrock: core, contractual fringe and flexible labour force, with its benefits and limits.' },
];
