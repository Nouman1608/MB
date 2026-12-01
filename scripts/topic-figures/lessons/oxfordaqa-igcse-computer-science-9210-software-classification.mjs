import { C, svg, T, lbox, ctext, box, plainline, elbow } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-software-classification';
export const figures = [];

// 01 Classes of software with examples
{
  let b = '';
  b += lbox(330, 118, 240, 54, [['Software', { weight: 700, size: 22 }]], { fill: C.ink, tfill: '#ffffff', edge: C.ink });
  b += elbow([[450, 172], [450, 198], [235, 198], [235, 222]], { w: 3.5 });
  b += elbow([[450, 172], [450, 198], [690, 198], [690, 222]], { w: 3.5 });
  // system
  b += box(30, 230, 410, 380, { fill: '#ffffff', edge: C.tealDark });
  b += `<rect x="30" y="230" width="410" height="78" rx="12" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  b += T(235, 262, 'System software', { size: 22, weight: 700, anchor: 'middle' });
  b += T(235, 288, 'looks after the computer', { size: 15, anchor: 'middle', fill: C.muted });
  b += lbox(52, 326, 366, 52, [['Operating system', { weight: 700 }], ['manages hardware and runs applications', { size: 14, fill: C.muted }]], { size: 17, fill: C.tealLight, edge: C.tealDark, lh: 22 });
  b += lbox(52, 392, 366, 150, [['Utility programs: maintenance tasks', { weight: 700 }], ['Anti-virus  ·  Backup', {}], ['Defragmenter  ·  File compression', {}], ['Encryption  ·  Firewall', {}]], { size: 16, fill: C.tealLight, edge: C.tealDark, lh: 28 });
  b += lbox(52, 556, 366, 40, [['Device drivers', { weight: 700 }]], { size: 17, fill: C.tealLight, edge: C.tealDark });
  // application
  b += box(460, 230, 410, 380, { fill: '#ffffff', edge: C.olive });
  b += `<rect x="460" y="230" width="410" height="78" rx="12" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5"/>`;
  b += T(665, 262, 'Application software', { size: 22, weight: 700, anchor: 'middle' });
  b += T(665, 288, 'does the end user\'s task', { size: 15, anchor: 'middle', fill: C.muted });
  const apps = ['Word processor', 'Spreadsheet', 'Web browser', 'Game', 'Media player', 'Photo editor / graphics'];
  apps.forEach((a, i) => { b += lbox(482, 326 + i * 46, 366, 38, [[a, { weight: 700 }]], { size: 17, fill: C.cream, edge: C.olive }); });
  b += lbox(30, 634, 840, 62, [['Quick test: is it for the user\'s task (application) or does it look after the computer (system)?', { weight: 700, size: 17 }]], { size: 17 });
  figures.push({
    name: '01-software-classes',
    svg: svg(900, 726, 'Classes of software', b),
    alt: 'Software splits into two classes. System software looks after the computer: the operating system, which manages hardware and runs applications; utility programs for maintenance tasks such as anti-virus, backup, defragmenter, file compression, encryption and firewall; and device drivers. Application software does the end user\'s task: word processor, spreadsheet, web browser, game, media player and photo editor. The quick test asks whether it is for the user\'s task or looks after the computer.',
    caption: 'Utility programs and device drivers are system software; browsers, spreadsheets and games are application software.',
    after: '## Two classes of software',
  });
}

// 02 The five areas the operating system manages
{
  let b = '';
  b += lbox(300, 118, 300, 56, [['Operating system', { weight: 700, size: 22 }]], { fill: C.ink, tfill: '#ffffff', edge: C.ink });
  const cards = [
    ['Processor', ['Shares processor', 'time between', 'programs', '(multitasking)']],
    ['Memory', ['Allocates RAM,', 'keeps each', 'program\'s memory', 'separate, frees it']],
    ['I/O devices', ['Controls devices', 'such as screen', 'and printer', 'using drivers']],
    ['Applications', ['Loads, runs and', 'closes programs;', 'provides services', 'to them']],
    ['Security', ['User accounts,', 'passwords, access', 'rights; programs', 'kept apart']],
  ];
  const w = 160, gap = 10, y = 262;
  cards.forEach(([h, lines], i) => {
    const x = 30 + i * (w + gap), cx = x + w / 2;
    b += plainline(450, 174, 450, 208, C.ink, 3) + plainline(450, 208, cx, 208, C.ink, 3) + plainline(cx, 208, cx, y - 4, C.ink, 3);
    b += box(x, y, w, 230, { fill: '#ffffff', edge: C.tealDark });
    b += `<rect x="${x}" y="${y}" width="${w}" height="52" rx="12" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
    b += T(cx, y + 33, h, { size: 18, weight: 700, anchor: 'middle' });
    b += lines.map((l, k) => T(cx, y + 88 + k * 28, l, { size: 15, anchor: 'middle', fill: C.muted })).join('');
    b += T(cx, y + 210, String(i + 1), { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  });
  b += lbox(30, 520, 840, 76, [
    ['The five areas named in the specification.', { weight: 700 }],
    ['Processor management is about processing time; memory management is about RAM.', { fill: C.muted }],
  ], { size: 17 });
  figures.push({
    name: '02-os-five-areas',
    svg: svg(900, 626, 'What the operating system manages', b),
    alt: 'The operating system manages five areas. Processor: shares processor time between programs, which is multitasking. Memory: allocates RAM, keeps each program\'s memory separate and frees it. I/O devices: controls devices such as the screen and printer using device drivers. Applications: loads, runs and closes programs and provides services to them. Security: user accounts, passwords and access rights, keeping programs apart.',
    caption: 'The operating system manages the processor, memory, I/O devices, applications and security.',
    after: '### What the OS manages',
  });
}
