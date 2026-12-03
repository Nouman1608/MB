// Figures for IB DP Computer Science A.1 control systems (HL). Uses only the lesson's own content:
// parts table, closed-loop diagram, 21 C set point with 0.5 tolerance band, greenhouse example.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note as note0 } from '../shapes.mjs';
const note = (x, y, w, lines, o) => { lines.forEach((l) => { const q = Array.isArray(l) ? l[0] : l; if (q.length > 84) console.warn('LONG', q.length, q); }); return note0(x, y, w, lines, o); };

export const slug = 'ib-dp-computer-science-2014-dp-computer-science-2027-a1-control-systems';
const W = 900;

// centred multi-line box
const box = (x, y, w, h, lines, { fill = C.tealLight, edge = C.tealDark, size = 18, col = C.ink, bold = true } = {}) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  const lh = size * 1.3, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35;
  lines.forEach((l, i) => { s += t(x + w / 2, y0 + i * lh, l, { size: i === 0 && bold ? size : size - 2, weight: i === 0 && bold ? 700 : 400, fill: col, anchor: 'middle' }); });
  return s;
};
const pline = (d, col, marker) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linejoin="round"${marker ? ` marker-end="url(#${marker})"` : ''}/>`;

// ---------- 1. closed-loop block diagram ----------
function closedLoop() {
  const o = [];
  o.push(box(330, 120, 240, 56, ['Set point'], { fill: C.cream, edge: C.olive }));
  o.push(box(60, 250, 190, 90, ['Sensor', 'measures'], {}));
  o.push(box(355, 250, 190, 90, ['Controller', 'compares, decides'], { fill: C.cream, edge: C.olive }));
  o.push(box(650, 250, 190, 90, ['Actuator', 'acts'], { fill: '#f6e4dc', edge: C.rust }));
  o.push(arrow(450, 178, 450, 246, { color: C.olive, marker: 'ahO' }));
  o.push(arrow(252, 295, 351, 295));
  o.push(arrow(547, 295, 646, 295));
  o.push(rect(330, 384, 240, 40, C.panel, C.muted, 2, 10));
  o.push(t(450, 411, 'Physical process', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(pline('M745 342 L745 404 L574 404', C.rust, 'ahR'));
  o.push(pline('M326 404 L155 404 L155 344', C.tealDark, 'ahT'));
  o.push(t(450, 454, 'Feedback: the sensor measures the result of the output, and the loop repeats', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 490, 780, [
    'Closed-loop control: the output is measured again and adjusted.',
    'The sensor measures; the controller decides; the actuator acts.',
    'Open-loop control sends outputs without measuring their effect, so it cannot correct itself.',
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'A closed-loop control system', o.join('\n'));
}

// ---------- 2. signal path with ADC / DAC ----------
function signalPath() {
  const o = [];
  const y = 190, h = 80, w = 128, xs = [40, 220, 400, 580, 740];
  const labels = [['Sensor', 'analogue signal'], ['ADC', 'to binary'], ['Controller', 'processes binary'], ['DAC', 'to analogue'], ['Actuator', 'physical action']];
  const fills = [[C.tealLight, C.tealDark], [C.cream, C.olive], [C.cream, C.olive], [C.cream, C.olive], ['#f6e4dc', C.rust]];
  xs.forEach((x, i) => {
    const ww = i === 4 ? 120 : w;
    o.push(box(x, y, ww, h, labels[i], { fill: fills[i][0], edge: fills[i][1], size: 17 }));
    if (i < 4) o.push(arrow(x + ww + 4, y + h / 2, xs[i + 1] - 4, y + h / 2));
  });
  o.push(t(190, 140, 'Input side', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(720, 140, 'Output side', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(line(40, 160, 340, 160, C.tealDark, 3));
  o.push(line(580, 160, 860, 160, C.rust, 3));
  o.push(t(450, 330, 'A sensor reading is stored as a binary number: the number of bits limits how precisely it is recorded.', { size: 15, fill: C.muted, anchor: 'middle', italic: true }));
  const n = note(60, 360, 780, [
    'Many sensors produce an analogue signal.',
    'An ADC turns it into a binary value the processor can use.',
    'Some actuators need an analogue signal, so a DAC may be needed on the output side.',
  ]);
  o.push(n.svg);
  return svg(W, 360 + n.height + 40, 'From sensor to actuator: ADC and DAC', o.join('\n'));
}

// ---------- 3. tolerance band ----------
function band() {
  const o = [];
  const X = (v) => 90 + ((v - 20) / 2) * 720; // 20..22 -> 90..810
  const y = 200, h = 70;
  o.push(rect(X(20), y, X(20.5) - X(20), h, '#f6e4dc', C.ink, 2.5));
  o.push(rect(X(20.5), y, X(21.5) - X(20.5), h, '#f2f2ea', C.ink, 2.5));
  o.push(rect(X(21.5), y, X(22) - X(21.5), h, C.tealLight, C.ink, 2.5));
  o.push(t((X(20) + X(20.5)) / 2, y + 42, 'too cold', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t((X(20.5) + X(21.5)) / 2, y + 30, 'Inside the band:', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t((X(20.5) + X(21.5)) / 2, y + 52, 'no change made', { size: 17, anchor: 'middle' }));
  o.push(t((X(21.5) + X(22)) / 2, y + 42, 'too warm', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  [[20.5, '20.5 °C'], [21, '21 °C set point'], [21.5, '21.5 °C']].forEach(([v, l]) => {
    o.push(line(X(v), y + h, X(v), y + h + 14, C.ink, 3));
    o.push(t(X(v), y + h + 38, l, { size: 17, weight: 700, anchor: 'middle', fill: v === 21 ? C.olive : C.ink }));
  });
  o.push(dash(X(21), y - 20, X(21), y, C.olive, 3));
  o.push(arrow(X(20.25), y - 24, X(20.25), y - 2, { color: C.rust, marker: 'ahR' }));
  o.push(t(X(20.25) - 20, y - 40, 'SWITCH_ON(heater)', { size: 16, weight: 700, fill: C.rust, anchor: 'start' }));
  o.push(arrow(X(21.75), y - 24, X(21.75), y - 2, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(X(21.75) + 20, y - 40, 'SWITCH_OFF(heater)', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(450, 130, 'setPoint = 21, tolerance = 0.5, WAIT(5) seconds between readings', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(60, 360, 780, [
    'The tolerance band runs from 20.5 °C to 21.5 °C.',
    'Without it, the heater would switch on and off every few seconds as the temperature crossed 21 °C.',
    'The loop is infinite: a control system never "finishes", it runs for as long as it is powered.',
    'Reading every 5 seconds suits slowly changing room temperature.',
  ]);
  o.push(n.svg);
  return svg(W, 360 + n.height + 40, 'The thermostat algorithm and its tolerance band', o.join('\n'));
}

// ---------- 4. greenhouse ----------
function greenhouse() {
  const o = [];
  o.push(t(450, 100, 'Keep soil moist and the air below 30 °C', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(box(50, 150, 190, 60, ['Soil-moisture', 'sensor'], { size: 17 }));
  o.push(box(50, 250, 190, 60, ['Temperature', 'sensor'], { size: 17 }));
  o.push(box(360, 170, 180, 120, ['Controller', 'reads both sensors', 'in turn'], { fill: C.cream, edge: C.olive }));
  o.push(box(660, 150, 190, 60, ['Water pump', 'runs briefly'], { fill: '#f6e4dc', edge: C.rust, size: 17 }));
  o.push(box(660, 250, 190, 60, ['Vent motor', 'opens the roof vent'], { fill: '#f6e4dc', edge: C.rust, size: 17 }));
  o.push(arrow(242, 180, 356, 210));
  o.push(arrow(242, 280, 356, 250));
  o.push(arrow(542, 210, 656, 180));
  o.push(arrow(542, 250, 656, 280));
  o.push(pline('M755 314 L755 350 L145 350 L145 316', C.tealDark, 'ahT'));
  o.push(t(450, 342, 'feedback returns to the sensors, which read the result again', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }).replace('y="342"', 'y="376"'));
  const n = note(60, 410, 780, [
    'Moisture below the set point: the pump runs for a short time, then moisture is read again.',
    'Temperature above 30 °C: the vent motor opens the vent.',
    'When temperature falls below a lower threshold, the vent closes.',
    'The output continuously affects the next input, keeping moisture near the set point.',
  ]);
  o.push(n.svg);
  return svg(W, 410 + n.height + 40, 'Worked example: a greenhouse control system', o.join('\n'));
}

export const figures = [
  { name: '01-closed-loop', after: '## Open-loop and closed-loop control', svg: closedLoop(),
    alt: 'Block diagram of a closed-loop control system. A set point feeds a controller; the sensor sends its measurement to the controller, which decides and sends a signal to the actuator, which acts on the physical process. A feedback path returns from the process to the sensor so the result of the output is measured again.',
    caption: 'In closed-loop control the sensor measures the result of the output and the loop repeats.' },
  { name: '02-adc-dac-path', after: '## What is a control system?', svg: signalPath(),
    alt: 'Signal path from sensor to actuator: the sensor produces an analogue signal, an ADC converts it to binary, the controller processes it, a DAC converts it back to analogue where the actuator needs that, and the actuator produces physical action.',
    caption: 'An ADC sits between an analogue sensor and the processor; a DAC may be needed on the output side.' },
  { name: '03-tolerance-band', after: '## The control loop as an algorithm', svg: band(),
    alt: 'Number line of temperature with a set point of 21 degrees Celsius and a tolerance band from 20.5 to 21.5 degrees. Below 20.5 the heater is switched on, above 21.5 it is switched off, and inside the band no change is made.',
    caption: 'The tolerance band stops rapid switching of the heater around the set point.' },
  { name: '04-greenhouse', after: '## Worked example: a greenhouse', svg: greenhouse(),
    alt: 'Greenhouse control system: a soil-moisture sensor and a temperature sensor feed a controller, which drives a water pump and a vent motor. A feedback line returns from the outputs to the sensors so the result is measured again.',
    caption: 'The greenhouse controller reads both sensors, switches the pump or vent motor, and reads again.' },
];
