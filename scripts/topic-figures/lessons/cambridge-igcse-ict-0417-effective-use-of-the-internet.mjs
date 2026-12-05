import { fig, C, T, TM, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-effective-use-of-the-internet';
const parts = [
  ['https://', 'Protocol', 1, C.tealLight],
  ['www', 'Domain host', 2, C.sand],
  ['.', null],
  ['example-library', 'Domain name', 1, C.tealLight],
  ['.', null],
  ['ac', 'Domain type', 2, C.sand, 'end'],
  ['.', null],
  ['uk', 'Country code', 2, C.tealLight, 'start'],
  ['/books/', 'Path', 1, C.sand],
  ['search.html', 'File name', 2, C.tealLight],
];
export const figures = [fig({
  name: '01-url-parts', after: '### Worked example: structure of a web address',
  title: 'The parts of a URL',
  alt: 'The address https://www.example-library.ac.uk/books/search.html split into parts: protocol https://, domain host www, domain name example-library, domain type .ac, country code .uk, path /books/ and file name search.html. Each part has a label joined to it by a line.',
  caption: 'The parts of a web address, using https://www.example-library.ac.uk/books/search.html.',
}, () => {
  const size = 27, cw = size * 0.602;
  const total = parts.reduce((n, p) => n + p[0].length, 0);
  const x0 = (900 - total * cw) / 2, ty = TOP + 50;
  let s = '', idx = 0;
  const levelY = { 1: ty + 70, 2: ty + 120, 3: ty + 170 };
  parts.forEach(([txt, label, lvl, fill, anc]) => {
    const xa = x0 + idx * cw, wd = txt.length * cw;
    if (label) {
      s += `<rect x="${xa}" y="${ty - 28}" width="${wd}" height="40" rx="4" fill="${fill}"/>`;
    }
    s += TM(xa, ty, txt, { size, weight: 700 });
    if (label) {
      const cx = xa + wd / 2, ly = levelY[lvl];
      s += `<line x1="${cx}" y1="${ty + 16}" x2="${cx}" y2="${ly - 22}" stroke="${C.muted}" stroke-width="2"/>`;
      s += T(anc === 'end' ? cx + 8 : anc === 'start' ? cx - 8 : cx, ly, label, { size: 18, weight: 700, anchor: anc || 'middle' });
    }
    idx += txt.length;
  });
  return { svg: s, h: ty + 146 };
})];
