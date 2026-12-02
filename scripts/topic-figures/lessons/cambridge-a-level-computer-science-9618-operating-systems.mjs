// The five OS management tasks and key points for each (revision notes, "The five management tasks").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-operating-systems';

const rows = [
  ['Memory management', ['Allocates and frees memory for processes', 'Protects each process\'s memory; tracks free and used locations']],
  ['File management', ['Directory structure; create, open, save, copy,', 'move, rename, delete; access rights; naming']],
  ['Security management', ['User accounts and authentication; access rights;', 'security updates; firewall; logs of access']],
  ['Hardware management', ['Device drivers; handles interrupts;', 'buffers and queues (e.g. print queue); detects new devices']],
  ['Process management', ['Schedules processes for multitasking; allocates resources;', 'stops one process monopolising the processor']],
];
let body = '';
body += cell(30, 130, 840, 56, 'Operating system: manages the hardware and provides services and an interface', { size: 19, weight: 700, fill: C.teal, edge: C.tealDark, sw: 3 });
rows.forEach(([name, lines], i) => {
  const y = 214 + i * 92;
  body += cell(30, y, 250, 76, name, { size: 20, weight: 700, fill: C.cream, edge: C.olive });
  body += cell(296, y, 574, 76, lines, { size: 16.5, fill: '#ffffff', edge: C.tealDark });
});

export const figures = [{
  name: '01-five-management-tasks',
  after: '## The five management tasks',
  svg: svg(W, 700, 'The five management tasks of an OS', body),
  alt: 'The operating system manages the hardware and provides services and an interface through five tasks. Memory management allocates and frees memory, protects each process\'s memory and tracks free and used locations. File management covers the directory structure, create, open, save, copy, move, rename and delete, access rights and naming. Security management covers user accounts and authentication, access rights, security updates, a firewall and logs of access. Hardware management covers device drivers, interrupts, buffers and queues and detecting new devices. Process management schedules processes for multitasking, allocates resources and stops one process monopolising the processor.',
  caption: 'An operating system carries out memory, file, security, hardware and process management.',
}];
