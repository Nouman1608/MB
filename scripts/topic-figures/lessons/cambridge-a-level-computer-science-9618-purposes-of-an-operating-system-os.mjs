// Process states and the transitions between them (revision notes, "Process states").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-purposes-of-an-operating-system-os';

let body = '';
const BODY_START = 0;
body += cell(60, 200, 160, 90, 'Ready', { size: 26, weight: 700, fill: C.cream, edge: C.olive, sw: 3 });
body += cell(680, 200, 160, 90, 'Running', { size: 26, weight: 700, fill: C.teal, edge: C.tealDark, sw: 3 });
body += cell(370, 470, 160, 90, 'Blocked', { size: 26, weight: 700, fill: '#f6d9cc', edge: C.rust, sw: 3 });
// Ready -> Running
body += arr(224, 228, 676, 228, { color: C.tealDark, marker: 'ahT' });
body += ctext(450, 204, 'Scheduler selects the process', { size: 17, weight: 700, fill: C.tealDark });
// Running -> Ready
body += arr(676, 266, 224, 266, { color: C.rust, marker: 'ahR' });
body += ctext(450, 300, ['Time slice ends (timer interrupt)', 'or pre-emption'], { size: 17, weight: 700, fill: C.rust });
// Running -> Blocked
body += arr(740, 294, 534, 476, { color: C.ink });
body += t(660, 408, 'requests I/O or', { size: 17, weight: 700 });
body += t(660, 432, 'waits for an event', { size: 17, weight: 700 });
// Blocked -> Ready
body += arr(366, 476, 160, 294, { color: C.ink });
body += t(230, 408, 'event completes', { size: 17, weight: 700, anchor: 'end' });
body += t(230, 432, '(interrupt)', { size: 17, weight: 700, anchor: 'end' });
body += panel(60, 600, 780, 50, '#ffffff', C.panelEdge);
body += ctext(W / 2, 632, 'Never Blocked → Running: a blocked process can only move to Ready.', { size: 18, weight: 700 });

body = `<g transform="translate(0,-90)">${body}</g>`;

export const figures = [{
  name: '01-process-states',
  after: '## Process management',
  svg: svg(W, 600, 'Process states', body),
  alt: 'Three process states. Ready moves to Running when the scheduler selects the process. Running moves back to Ready when the time slice ends (timer interrupt) or on pre-emption. Running moves to Blocked when the process requests I/O or waits for an event. Blocked moves to Ready when the event completes (interrupt). A process never moves from Blocked straight to Running.',
  caption: 'Ready, Running and Blocked: four transitions, and never Blocked to Running.',
}];
