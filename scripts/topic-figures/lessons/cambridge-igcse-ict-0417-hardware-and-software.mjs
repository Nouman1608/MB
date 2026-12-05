import { fig, C, listPanel, TOP } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-hardware-and-software';
export const figures = [fig({
  name: '01-software-types', after: '## Software: programs that control the computer',
  title: 'Applications software or system software?',
  alt: "Two lists. Applications software solves the user's task: word processing, spreadsheet, database management system, control and measurement software, applets and apps, video, graphics and audio editing, computer aided design. System software lets the computer operate: compiler, linker, device driver, operating system, utilities.",
  caption: 'The named examples of applications software and of system software.',
}, () => {
  const a = listPanel(20, TOP, 420, "Applications software\n(solves the user's task)", ['Word processing', 'Spreadsheet', 'Database management system', 'Control and measurement software', 'Applets and apps', 'Video, graphics and audio editing', 'Computer aided design (CAD)'], { fill: C.tealLight, edge: C.tealDark, size: 18, h: 300 });
  const b = listPanel(460, TOP, 420, 'System software\n(lets the computer operate)', ['Compiler', 'Linker', 'Device driver', 'Operating system', 'Utilities'], { fill: C.cream, edge: C.olive, size: 18, h: 300 });
  return { svg: a.svg + b.svg, h: TOP + 300 };
})];
