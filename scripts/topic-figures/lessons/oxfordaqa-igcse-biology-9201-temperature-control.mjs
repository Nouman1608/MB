// Figures for OxfordAQA IGCSE Biology 9201, Temperature control. Numbers are the lesson's own (invented data in the lesson).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-biology-9201-temperature-control';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');
const cblock = (x, cy, s, n, o, lh) => { const a = wrap(s, n); return lines(x, cy + 5 - ((a.length - 1) * lh) / 2, a, { anchor: 'middle', ...o }, lh); };
const box = (x, y, w, h, fill, edge, s, n, o = {}, lh = 21) => rect(x, y, w, h, fill, edge, 3, 14) + cblock(x + w / 2, y + h / 2, s, n, { size: 16, ...o }, lh);
const fin = (o, y, nl, title) => { const n = note(40, y, 820, nl); o.push(n.svg); return svg(W, y + n.height + 40, title, o.join('\n')); };

// ---------- 1. Receptors, centre, effectors ----------
function chain() {
  const o = [];
  o.push(t(155, 112, 'Receptors', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(450, 112, 'Coordination', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(745, 112, 'Effectors', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(box(40, 130, 230, 100, C.tealLight, C.tealDark, 'In the brain: detect the temperature of the blood flowing through the brain (core)', 30, { size: 14 }, 19));
  o.push(box(40, 260, 230, 100, C.tealLight, C.tealDark, 'In the skin: detect skin temperature, send impulses to the centre', 30, { size: 14 }, 19));
  o.push(box(335, 190, 230, 110, '#dbe6f3', C.blue, 'Thermoregulatory centre in the brain', 22, { size: 17, weight: 700 }, 22));
  o.push(arrow(272, 190, 333, 230, { w: 2.5 }));
  o.push(arrow(272, 310, 333, 262, { w: 2.5 }));
  const eff = [['Sweat glands', 'more sweat if too hot'], ['Muscle in the walls of skin blood vessels', 'dilate if too hot, constrict if too cold'], ['Skeletal muscles', 'may shiver if too cold']];
  eff.forEach(([a, b], i) => {
    const y = 122 + i * 104;
    o.push(rect(630, y, 230, 92, '#f3d9c8', C.rust, 3, 14));
    o.push(cblock(745, y + 26, a, 28, { size: 15, weight: 700 }, 18));
    o.push(cblock(745, y + 70, b, 30, { size: 13 }, 17));
    o.push(arrow(567, 245, 628, y + 46, { w: 2.5 }));
  });
  return fin(o, 462, [
    'Skin temperature changes first; the brain receptors check the temperature of the blood.',
    'The thermoregulatory centre receives and processes the information, then coordinates the response.',
    ['The name “hypothalamus” is not required: call it the thermoregulatory centre.', { fill: C.tealDark }],
  ], 'Detecting and controlling temperature');
}

// ---------- 2. Core and skin ----------
function coreSkin() {
  const o = [];
  const x0 = 110, y0 = 380, S = 12, Y = (v) => y0 - (v - 20) * S;
  o.push(axes(x0, y0, 720, 290, '', 'Temperature / °C'));
  [20, 25, 30, 35, 40].forEach((v) => o.push(line(x0 - 6, Y(v), x0, Y(v), C.ink, 2) + t(x0 - 12, Y(v) + 5, String(v), { size: 14, anchor: 'end', fill: C.muted })));
  o.push(t(x0 + 720 - 4, y0 + 78, 'Room temperature / °C', { size: 18, weight: 700, anchor: 'end' }));
  const data = [[10, 36.9, 24.5, '12.4'], [20, 37.0, 31.0, '6.0'], [35, 37.2, 34.5, '2.7']];
  data.forEach(([room, core, skin, gap], i) => {
    const x = x0 + 60 + i * 220;
    o.push(rect(x, Y(core), 70, (core - 20) * S, C.rust, C.ink, 2.5, 3));
    o.push(rect(x + 80, Y(skin), 70, (skin - 20) * S, C.tealDark, C.ink, 2.5, 3));
    o.push(t(x + 35, Y(core) - 8, core.toFixed(1), { size: 15, weight: 700, anchor: 'middle' }));
    o.push(t(x + 115, Y(skin) - 8, skin.toFixed(1), { size: 15, weight: 700, anchor: 'middle' }));
    o.push(t(x + 75, y0 + 26, String(room), { size: 15, weight: 700, anchor: 'middle' }));
    o.push(t(x + 75, y0 + 46, 'gap ' + gap + ' °C', { size: 13, anchor: 'middle', fill: C.muted }));
  });
  o.push(rect(300, 104, 18, 18, C.rust, C.ink, 2, 3)); o.push(t(326, 119, 'Core', { size: 15 }));
  o.push(rect(400, 104, 18, 18, C.tealDark, C.ink, 2, 3)); o.push(t(426, 119, 'Skin', { size: 15 }));
  o.push(t(560, 119, 'Axis starts at 20 °C', { size: 13, fill: C.muted, italic: true }));
  return fin(o, 484, [
    'Room temperature changes by 25 °C; core changes by only 0.3 °C, skin by 10.0 °C.',
    'This shows control of the core temperature, keeping it relatively constant.',
    ['The gap is large in the cold (less warm blood to the skin) and small in the warm.', { fill: C.tealDark }],
  ], 'Core and skin temperature in three rooms');
}

// ---------- 3. Hot vs cold schematic ----------
function hotcold() {
  const o = [];
  const pan = (x, title, fill, edge, hot) => {
    o.push(rect(x, 112, 390, 340, fill, edge, 3.5, 14));
    o.push(t(x + 195, 144, title, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    o.push(rect(x + 40, 190, 310, 70, '#ffffff', edge, 2.5, 6));
    o.push(t(x + 195, 232, 'skin', { size: 16, anchor: 'middle', fill: C.muted }));
    const wv = hot ? 34 : 10, cx = x + 195;
    // capillary vessel running up under the skin
    o.push(rect(cx - wv / 2, 270, wv, 70, '#e6a79a', C.rust, 3, 6));
    o.push(t(cx, 360, hot ? 'vessels dilate' : 'vessels constrict', { size: 15, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(cx, 380, hot ? 'more blood through skin capillaries' : 'less blood through skin capillaries', { size: 14, anchor: 'middle' }));
    const n = hot ? 3 : 1;
    for (let i = 0; i < n; i++) {
      const ax = hot ? cx - 100 + i * 100 : cx;
      o.push(arrow(ax, 186, ax, hot ? 158 : 174, { w: hot ? 4 : 2.5, color: C.rust, marker: 'ahR' }));
    }
    o.push(t(x + 195, 410, hot ? 'More energy transferred to the environment;' : 'Less energy transferred to the surroundings;', { size: 14, anchor: 'middle', weight: 700 }));
    o.push(t(x + 195, 430, hot ? 'more sweat: evaporation cools the body' : 'muscles may shiver: respiration transfers energy', { size: 14, anchor: 'middle', weight: 700 }));
  };
  pan(40, 'Core temperature too high', '#f3d9c8', C.rust, true);
  pan(470, 'Core temperature too low', '#dbe6f3', C.blue, false);
  o.push(t(450, 474, 'Schematic drawings: vessels do not move, they widen or narrow', { size: 14, anchor: 'middle', fill: C.muted, italic: true }));
  return fin(o, 494, [
    'Too hot: vessels dilate, more energy goes from the skin to the environment.',
    'Too cold: vessels constrict, less energy is transferred; shivering warms the body.',
    ['Write “blood vessels dilate, so more blood flows through the skin capillaries”.', { fill: C.tealDark }],
  ], 'Skin blood vessels when hot and when cold');
}

// ---------- 4. Hand in cold water ----------
function hand() {
  const o = [];
  const x0 = 120, y0 = 380, X = (m) => x0 + 40 + m * 30, Y = (v) => y0 - (v - 18) * 20;
  o.push(axes(x0, y0, 620, 280, '', 'Skin temperature / °C'));
  o.push(t(x0 + 620 - 4, y0 + 56, 'Time / min', { size: 18, weight: 700, anchor: 'end' }));
  [20, 24, 28, 32].forEach((v) => o.push(line(x0 - 6, Y(v), x0, Y(v), C.ink, 2) + t(x0 - 12, Y(v) + 5, String(v), { size: 14, anchor: 'end', fill: C.muted })));
  const pts = [[0, 31.0], [5, 26.5], [10, 22.0], [15, 20.5]];
  pts.forEach(([m]) => o.push(line(X(m), y0, X(m), y0 + 6, C.ink, 2) + t(X(m), y0 + 26, String(m), { size: 14, anchor: 'middle', fill: C.muted })));
  o.push(path(pts.map(([m, v], i) => `${i ? 'L' : 'M'}${X(m)},${Y(v)}`).join(' '), { stroke: C.blue, w: 3.5 }));
  pts.forEach(([m, v]) => { o.push(dot(X(m), Y(v), C.mustard)); o.push(t(m === 15 ? X(m) - 4 : X(m) + 14, m === 15 ? Y(v) - 16 : Y(v) - 12, v.toFixed(1), { size: 14, weight: 700, anchor: m === 15 ? 'end' : 'start' })); });
  o.push(rect(630, 150, 230, 190, C.tealLight, C.tealDark, 3, 14));
  o.push(lines(745, 182, ['First 5 minutes', 'fall 4.5 °C', '0.90 °C per minute'], { size: 15, weight: 700, anchor: 'middle' }, 22));
  o.push(lines(745, 262, ['Last 5 minutes', 'fall 1.5 °C', '0.30 °C per minute'], { size: 15, weight: 700, anchor: 'middle', fill: C.rust }, 22));
  return fin(o, 470, [
    'Fall in 15 minutes = 31.0 − 20.5 = 10.5 °C; mean rate = 10.5 ÷ 15 = 0.70 °C per minute.',
    'The skin cools fastest at first and more slowly as it nears the temperature of the water.',
    ['Constricted skin vessels protect the core, but the hand gets cold: a trade-off.', { fill: C.tealDark }],
  ], 'Skin temperature of a hand in ice-cold water');
}

export const figures = [
  { name: '01-detecting-and-controlling', after: '## What 3.4.4 asks you to know', svg: chain(),
    alt: 'Receptors in the brain and skin send information to the thermoregulatory centre in the brain, which coordinates the effectors: sweat glands, muscle in skin blood vessel walls and skeletal muscles.',
    caption: 'Receptors, the thermoregulatory centre and the effectors.' },
  { name: '02-core-and-skin', after: '### Worked example 1: core and skin temperature in different surroundings', svg: coreSkin(),
    alt: 'Paired bar chart of core and skin temperature at room temperatures of 10, 20 and 35 degrees Celsius: core 36.9, 37.0 and 37.2; skin 24.5, 31.0 and 34.5.',
    caption: 'Core and skin temperature at three room temperatures (the lesson’s invented data).' },
  { name: '03-hot-and-cold-skin', after: '## Summary of the responses', svg: hotcold(),
    alt: 'Two schematic skin sections: wide skin blood vessels and much energy transferred when too hot, narrow vessels and little energy transferred when too cold.',
    caption: 'Skin blood vessels dilate when too hot and constrict when too cold (schematic).' },
  { name: '04-hand-in-cold-water', after: '### Worked example 3: skin temperature of a hand in cold water', svg: hand(),
    alt: 'Line graph of finger skin temperature falling from 31.0 to 20.5 degrees Celsius over 15 minutes in ice-cold water, fastest in the first 5 minutes.',
    caption: 'Skin temperature of a hand in ice-cold water (the lesson’s invented data).' },
];
