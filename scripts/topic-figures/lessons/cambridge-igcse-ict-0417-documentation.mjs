import { fig, C, T, listPanel, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-documentation';
const tech = ['Program listing', 'Program language', 'Program flowcharts/algorithms', 'System flowcharts', 'File structures', 'List of variables', 'Validation routines'];
const both = ['Purpose of the system', 'Limitations of the system', 'Hardware and software requirements', 'Input format', 'Output format', 'Sample runs'];
const user = ['How to load/run/install software', 'How to save a file', 'How to print data', 'How to add records', 'How to delete/edit records', 'Error messages', 'Error handling', 'Troubleshooting guide/helpline', 'Frequently asked questions', 'Glossary of terms'];
export const figures = [fig({
  name: '01-component-groups', after: '## Components of technical documentation',
  title: 'Which components go in which documentation',
  alt: 'Three columns of documentation components. Only in technical documentation: program listing, program language, program flowcharts or algorithms, system flowcharts, file structures, list of variables, validation routines. In both: purpose of the system, limitations of the system, hardware and software requirements, input format, output format, sample runs. Only in user documentation: how to load, run or install software, how to save a file, how to print data, how to add records, how to delete or edit records, error messages, error handling, troubleshooting guide or helpline, frequently asked questions, glossary of terms. Brackets show technical documentation has 13 components and user documentation has 16.',
  caption: 'Technical documentation has 13 components and user documentation has 16; six are in both, at different depths.',
}, () => {
  const w = 280, g = 10, x0 = 20;
  const xs = [x0, x0 + w + g, x0 + 2 * (w + g)];
  const py = TOP + 96;
  let s = '';
  // brackets
  const br = (xa, xb, y, label, col) => `<path d="M${xa},${y + 12} L${xa},${y} L${xb},${y} L${xb},${y + 12}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linejoin="round"/>` + T((xa + xb) / 2, y - 10, label, { size: 18, weight: 700, anchor: 'middle', fill: col });
  s += br(xs[0] + 4, xs[1] + w - 4, TOP + 28, 'Technical documentation: 13 components', C.tealDark);
  s += br(xs[1] + 4, xs[2] + w - 4, TOP + 78 - 8, 'User documentation: 16 components', C.olive);
  const h = 310;
  s += listPanel(xs[0], py, w, 'Only in technical', tech, { fill: C.tealLight, edge: C.tealDark, size: 15, h }).svg;
  s += listPanel(xs[1], py, w, 'In both (at different depths)', both, { fill: C.panel, edge: C.panelEdge, size: 15, h }).svg;
  s += listPanel(xs[2], py, w, 'Only in user', user, { fill: C.cream, edge: C.olive, size: 15, h }).svg;
  return { svg: s, h: py + h };
})];
