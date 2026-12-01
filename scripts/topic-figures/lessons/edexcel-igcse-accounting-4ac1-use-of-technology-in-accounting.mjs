// Figure for Edexcel IGCSE Accounting 4AC1, Use of technology in accounting (1.3): the notes' protection methods matched to each security issue.
import { C, svg } from '../style.mjs';
import { table, ft, wrap } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-use-of-technology-in-accounting';
const W = 900;

function fig() {
  const o = [];
  const raw = [
    ['Data loss', 'Backup copies off the premises; uninterruptible power supply', 'Automatic scheduled backups, including online copies; antivirus and firewall programs'],
    ['Access', 'Locked rooms and cabinets, keycards, fingerprint scanners', 'Individual passwords and access levels; closing user accounts when staff leave; antivirus and firewall programs'],
    ['Confidentiality', 'Locked rooms and cabinets, keycards, fingerprint scanners; screens away from visitors, privacy filters', 'Individual passwords and access levels; encryption of files and emails; automatic screen locking'],
  ];
  const rows = [['Issue', 'Hardware protection', 'Software protection'], ...raw.map(([a, b, c]) => [a, wrap(b, 40), wrap(c, 40)])];
  const tb = table(40, 100, [{ w: 150 }, { w: 330 }, { w: 340 }], rows, { size: 15, rowH: 96, headH: 44, boldFirstCol: true });
  o.push(tb.svg);
  const y = 100 + tb.height + 34;
  o.push(ft(40, y, 'Layering: no method covers every risk, so combine hardware and software.', 820, { size: 17, weight: 700, fill: C.tealDark }));
  return svg(W, y + 30, 'Matching protection methods to security issues', o.join('\n'));
}

export const figures = [
  { name: '01-protection-matrix', after: '## 4. Protection methods: matching hardware and software to each issue', svg: fig(),
    alt: 'Matrix of security issues and protection methods. Data loss: hardware backup copies off the premises and an uninterruptible power supply; software automatic scheduled backups including online copies, antivirus and firewall programs. Access: hardware locked rooms and cabinets, keycards and fingerprint scanners; software individual passwords and access levels, closing user accounts when staff leave, antivirus and firewall programs. Confidentiality: hardware locked rooms and cabinets, keycards, fingerprint scanners, screens positioned away from visitors and privacy filters; software individual passwords and access levels, encryption of files and emails, automatic screen locking. No method covers every risk, so combine hardware and software.',
    caption: 'Each security issue is covered by a mix of hardware and software protection.' },
];
