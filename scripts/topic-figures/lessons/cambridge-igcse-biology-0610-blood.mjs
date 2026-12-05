// Cambridge IGCSE Biology 0610 9.4: red blood cell, white blood cell and platelet compared (lesson and notes agree).
import { C, svg, t, wrap, box, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'blood';
export const facts = ['haemoglobin', 'antibody production', 'very many', 'scattered', 'fragment', 'phagocytosis', 'clotting'];

function body() {
  let s = '';
  const px = [30, 345, 660], pw = 270, py = 130, ph = 450;
  const cx = px.map((x) => x + pw / 2);
  const cy = 250;
  px.forEach((x) => { s += box(x, py, pw, ph, '#fff'); });
  // red blood cell: disc, paler in the centre
  s += `<circle cx="${cx[0]}" cy="${cy}" r="55" fill="#d9776b" stroke="${C.ink}" stroke-width="3"/><circle cx="${cx[0]}" cy="${cy}" r="24" fill="#eab1a8"/>`;
  // white blood cell: larger, with a stained nucleus
  s += `<circle cx="${cx[1]}" cy="${cy}" r="78" fill="#e7ecf3" stroke="${C.ink}" stroke-width="3"/><circle cx="${cx[1] - 6}" cy="${cy + 4}" r="42" fill="#7c8fbd" stroke="${C.ink}" stroke-width="2.5"/>`;
  // platelets: tiny fragments
  const frag = [[-30, -18, 9], [14, -30, 8], [34, 6, 10], [-8, 22, 8], [-36, 30, 7]];
  frag.forEach(([dx, dy, r]) => { s += `<path d="M${cx[2] + dx - r},${cy + dy} l${r * 0.8},${-r} l${r * 1.3},${r * 0.5} l${-r * 0.2},${r * 1.2} l${-r * 1.2},${r * 0.2} z" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2"/>`; });
  const info = [
    ['Red blood cell', ['No nucleus', 'Very many in a field of view', 'Transports oxygen; contains haemoglobin']],
    ['White blood cell', ['Has a nucleus', 'Few in a field of view', 'Phagocytosis and antibody production']],
    ['Platelets', ['No nucleus (a cell fragment)', 'Scattered small dots', 'Clotting']],
  ];
  info.forEach(([name, lines], i) => {
    let y = 378;
    s += t(cx[i], y, name, { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
    y += 14;
    lines.forEach((l) => { wrap(l, pw - 36, 18).forEach((w) => { y += 25; s += t(cx[i], y, w, { size: 18, anchor: 'middle' }); }); y += 6; });
  });
  s += t(480, 600, 'Relative sizes: white blood cell larger than a red blood cell; platelets much smaller than either', { size: 17, anchor: 'middle', fill: C.muted });
  return s;
}
export const figures = [{
  name: '01-blood-cells', after: '## 9.4.2 and 9.4.5 Identifying blood cells',
  svg: svg(960, 640, 'Red blood cell, white blood cell and platelets', body()),
  alt: 'Three panels. A red blood cell is a disc, paler in the centre, with no nucleus; there are very many in a field of view, and it transports oxygen using haemoglobin. A white blood cell is larger than a red blood cell and has a stained nucleus; there are few in a field of view, and it carries out phagocytosis and antibody production. Platelets are tiny irregular fragments with no nucleus, scattered in the blood, and they are involved in clotting.',
  caption: 'Red blood cells have no nucleus; white blood cells have one; platelets are tiny cell fragments.',
}];
