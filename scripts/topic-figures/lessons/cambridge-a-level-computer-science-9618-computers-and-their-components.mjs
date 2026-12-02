// Control system feedback loop (revision notes, "Monitoring vs control").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-computers-and-their-components';

const bw = 270, bh = 96;
const tl = [90, 140], tr = [540, 140], br = [540, 320], bl = [90, 320];
let body = '';
body += cell(...tl, bw, bh, ['1. Sensors measure', '(temperature, pressure,', 'infra-red, sound)'], { size: 17, weight: 700, fill: C.teal, edge: C.tealDark });
body += cell(...tr, bw, bh, ['2. Compare the reading', 'with the set value'], { size: 17, weight: 700, fill: C.cream, edge: C.olive });
body += cell(...br, bw, bh, ['3. Act: actuators change', 'the conditions'], { size: 17, weight: 700, fill: '#f6d9cc', edge: C.rust });
body += cell(...bl, bw, bh, ['4. The change is measured', 'at the next reading'], { size: 17, weight: 700, fill: '#ffffff', edge: C.ink });
body += arr(tl[0] + bw + 2, tl[1] + bh / 2, tr[0] - 2, tr[1] + bh / 2);
body += arr(tr[0] + bw / 2, tr[1] + bh + 2, br[0] + bw / 2, br[1] - 2);
body += arr(br[0] - 2, br[1] + bh / 2, bl[0] + bw + 2, bl[1] + bh / 2);
body += arr(bl[0] + bw / 2, bl[1] - 2, tl[0] + bw / 2, tl[1] + bh + 2);
body += ctext(W / 2, 266, ['Repeat'], { size: 20, weight: 700, fill: C.tealDark });
body += panel(30, 450, 840, 70, '#ffffff', C.panelEdge);
body += ctext(W / 2, 478, ['A monitoring system stops after step 1: readings are recorded, displayed', 'or raise alarms, but conditions are not changed.'], { size: 17, fill: C.muted, lh: 1.35 });

export const figures = [{
  name: '01-control-feedback-loop',
  after: '## Monitoring and control systems',
  svg: svg(W, 550, 'A control system feedback loop', body),
  alt: 'A four-step loop. Sensors measure; the reading is compared with the set value; actuators act to change the conditions; the change is measured at the next reading and the loop repeats. A note says a monitoring system stops after the measuring step, recording, displaying or raising alarms without changing conditions.',
  caption: 'Control systems measure, compare with a set value, act, and measure the change at the next reading.',
}];
