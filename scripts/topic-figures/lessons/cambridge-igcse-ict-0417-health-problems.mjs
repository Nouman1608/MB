import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-health-problems';
const Y = 'Yes';
export const figures = [fig({
  name: '01-prevention-matrix', after: '## Linking cause to prevention',
  title: 'One prevention, which problems?',
  alt: 'A table showing which preventions help with which of four health problems: RSI, back problems, eye problems and headaches. Regular breaks help all four. Ergonomic keyboard or mouse, wrist rest and voice recognition software help RSI. Adjustable chair and footrest help back problems. Screen at eye level helps back problems and headaches. Anti-glare screen or blinds, adjusting brightness, contrast and text size, and regular eye tests help eye problems and headaches.',
  caption: 'Which preventions help which problems. Use it to avoid repeating one prevention when two different ones are asked for.',
}, () => tableBody([400, 115, 115, 115, 115], ['Prevention', 'RSI', 'Back', 'Eyes', 'Headaches'], [
  ['Regular breaks', Y, Y, Y, Y],
  ['Ergonomic keyboard or mouse', Y, '', '', ''],
  ['Wrist rest', Y, '', '', ''],
  ['Voice recognition software', Y, '', '', ''],
  ['Adjustable chair, footrest', '', Y, '', ''],
  ['Screen at eye level', '', Y, '', Y],
  ['Anti-glare screen, blinds', '', '', Y, Y],
  ['Adjust brightness, contrast, text size', '', '', Y, Y],
  ['Regular eye tests', '', '', Y, Y],
], { size: 18 }))];
