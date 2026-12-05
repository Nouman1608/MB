import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-the-main-components-of-computer-systems';
export const figures = [fig({
  name: '01-rom-ram', after: '### Differences',
  title: 'ROM versus RAM',
  alt: 'A table comparing ROM and RAM. Volatility: ROM is non-volatile, RAM is volatile. Can contents change: ROM no, it is read only; RAM yes, read and write. Typical contents: ROM holds start-up (boot) instructions; RAM holds the operating system, programs and data in use. Capacity: ROM small, RAM larger. Contents over time: ROM fixed, RAM changes constantly.',
  caption: 'ROM compared with RAM on five points.',
}, () => tableBody([280, 290, 290], ['Point of comparison', 'ROM', 'RAM'], [
  ['Volatility', 'Non-volatile', 'Volatile'],
  ['Can contents change?', 'No (read only)', 'Yes (read and write)'],
  ['Typical contents', 'Start-up (boot) instructions', 'Operating system, programs and data in use'],
  ['Capacity', 'Small', 'Larger'],
  ['Contents over time', 'Fixed', 'Change constantly'],
], { size: 19 }))];
