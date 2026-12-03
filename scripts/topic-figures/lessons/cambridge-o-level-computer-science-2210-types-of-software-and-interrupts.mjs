import { C, svg, tx, pill, dline, elbow, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-types-of-software-and-interrupts';
export const figures = [];

{
  let b = '';
  const layers = [
    ['Applications', 'run on the operating system', C.cream, C.olive],
    ['Operating system', 'runs on the firmware', C.tealLight, C.tealDark],
    ['Firmware: the bootloader', 'runs on the hardware', '#f3d9c8', C.rust],
    ['Hardware', 'processor, memory and storage', '#ffffff', C.ink],
  ];
  layers.forEach(([a, s, f, e], i) => {
    b += pill(40, 115 + i * 90, 430, 76, [a, s], { fill: f, edge: e, size: 20 });
  });
  b += tx(255, 100, 'The software stack', { size: 18, weight: 700, anchor: 'middle', fill: C.muted });
  b += tx(530, 100, 'At start-up', { size: 18, weight: 700, fill: C.muted });
  const steps = [0, 1, 2];
  steps.forEach((s, i) => {
    b += pill(530, 115 + i * 100, 340, 70, [['1  The processor runs', 'the bootloader'], ['2  The bootloader loads the', 'OS into RAM'], ['3  Applications can then', 'be opened']][i], { fill: '#ffffff', edge: C.tealDark, size: 18 });
    if (i < 2) b += dline(700, 185 + i * 100, 700, 213 + i * 100, { w: 3 });
  });
  b += tx(450, 505, 'If any layer is missing, the stack fails.', { size: 18, anchor: 'middle', weight: 600 });
  figures.push({
    name: '01-software-stack',
    svg: svg(900, 535, 'Hardware, firmware, operating system, applications', b),
    alt: 'A stack of four layers: applications run on the operating system, the operating system runs on the firmware (the bootloader), and the bootloader runs on the hardware. At start-up the processor runs the bootloader, the bootloader loads the operating system into RAM, and then applications can be opened.',
    caption: 'Applications run on the operating system, which runs on the firmware, which runs on the hardware.',
    after: '## Part 3: hardware, firmware and the operating system',
  });
}
{
  let b = '';
  const steps = [
    ['1', 'An interrupt signal is generated', C.cream, C.olive],
    ['2', 'The processor checks for interrupts (normally after each fetch-decode-execute cycle) and compares the priority with its current task', C.tealLight, C.tealDark],
    ['3', 'If it must be handled now, the current state (register contents) is saved', C.tealLight, C.tealDark],
    ['4', 'The interrupt service routine (ISR) for that interrupt is run', C.teal, C.tealDark],
    ['5', 'The saved state is restored and the previous task resumes', '#f3d9c8', C.rust],
  ];
  steps.forEach(([n, s, f, e], i) => {
    const y = 110 + i * 84;
    b += pill(40, y, 70, 56, [n], { fill: C.mustard, edge: C.ink, size: 26, rx: 12 });
    const lines = i === 1 ? ['The processor checks for interrupts (normally after each fetch-decode-execute', 'cycle) and compares the priority with its current task'] : [s];
    b += pill(130, y, 730, 56, lines, { fill: f, edge: e, size: lines.length > 1 ? 16 : 19, weight: 600, rx: 12 });
    if (i < 4) b += dline(75, y + 56, 75, y + 84, { w: 3 });
  });
  figures.push({
    name: '02-interrupt-handling',
    svg: svg(900, 530, 'Steps in handling an interrupt', b),
    alt: 'Five steps. 1 An interrupt signal is generated. 2 The processor checks for interrupts, normally after each fetch-decode-execute cycle, and compares the priority with its current task. 3 If it must be handled now, the current state is saved. 4 The interrupt service routine for that interrupt is run. 5 The saved state is restored and the previous task resumes.',
    caption: 'How the processor handles an interrupt: signal, check priority, save state, run the ISR, restore and resume.',
    after: '## Part 4: interrupts',
  });
}
