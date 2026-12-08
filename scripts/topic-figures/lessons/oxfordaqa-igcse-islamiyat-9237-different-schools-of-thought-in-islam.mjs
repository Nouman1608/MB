import { C, svg, panel, t, ln, box, block, esc } from '../islamiyat-helpers.mjs';
export const slug = 'oxfordaqa-igcse-islamiyat-9237-different-schools-of-thought-in-islam';
const x0 = 60, x1 = 840, a = 70, b = 250;
const X = (y) => x0 + ((y - a) / (b - a)) * (x1 - x0);
const rows = [
  ['Ja\'fari', 'Ja\'far al-Sadiq', 83, 148, 'Madinah'],
  ['Hanafi', 'Abu Hanifa', 80, 150, 'Kufa'],
  ['Maliki', 'Malik ibn Anas', 93, 179, 'Madinah'],
  ['Shafi\'i', 'Al-Shafi\'i', 150, 204, 'Madinah, Iraq, Egypt'],
  ['Hanbali', 'Ahmad ibn Hanbal', 164, 241, 'Baghdad'],
];
let s = '';
const top = 118, rh = 92, axisY = top + rows.length * rh + 10;
for (let y = 80; y <= 240; y += 40) s += ln(X(y), top + 40, X(y), axisY, C.panelEdge, 2);
rows.forEach(([school, who, from, to, city], i) => {
  const y = top + i * rh;
  const label = `${school}: ${who}, ${city}`;
  s += box(40, y + 4, 820, 32, C.bg, C.bg, 0);
  s += t(50, y + 28, esc(label), { size: 21, weight: 700 });
  s += `<rect x="${X(from)}" y="${y + 42}" width="${X(to) - X(from)}" height="34" rx="8" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  s += t((X(from) + X(to)) / 2, y + 66, `${from}-${to} AH`, { size: 19, weight: 700, anchor: 'middle' });
});
s += ln(x0, axisY, x1, axisY, C.ink, 3);
for (let y = 80; y <= 240; y += 40) s += ln(X(y), axisY, X(y), axisY + 8, C.ink, 3) + t(X(y), axisY + 32, String(y), { size: 19, anchor: 'middle' });
s += t(450, axisY + 60, 'Years AH (approximate dates), drawn to scale', { size: 19, anchor: 'middle', fill: C.muted });
const ny = axisY + 80;
s += panel(30, ny, 840, 62, C.cream, C.olive) + t(450, ny + 38, 'Al-Shafi\'i studied under Malik; Ahmad studied under al-Shafi\'i.', { size: 20, anchor: 'middle' });
export const figures = [{
  name: '01-founders-timeline', after: '## The founders in order', notesAfter: '## Founders in time order',
  svg: svg(900, ny + 82, 'The five law schools: founders\' lifetimes', s),
  alt: 'Timeline to scale of the founders\' lifetimes in years AH: Ja\'far al-Sadiq 83-148, Abu Hanifa 80-150, Malik ibn Anas 93-179, al-Shafi\'i 150-204 and Ahmad ibn Hanbal 164-241, with their cities. Al-Shafi\'i studied under Malik and Ahmad under al-Shafi\'i.',
  caption: 'The lifetimes of the first three founders overlapped; al-Shafi\'i and Ahmad came later.',
}];
