import { svg } from '../style.mjs';
import { W, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-network-security';

const rows = [
  ['Brute force', 'Long varied password; lock-out after failed attempts; two-factor authentication'],
  ['DoS and botnet', 'Firewall filtering; extra capacity; patch devices; anti-malware'],
  ['Malware', 'Anti-malware; updates; do not open unknown attachments'],
  ['SQL injection', 'Validate input; parameterised queries; least privilege'],
  ['Insiders', 'Access rights; logs; physical security'],
  ['Poor policies', 'Written policy; training; audits'],
];
const t = table(20, 112, [230, 630], ['Threat', 'Defence'], rows, { size: 18 });

export const figures = [{
  name: '01-threat-to-defence',
  after: '## Matching threat to prevention',
  svg: svg(W, Math.ceil(112 + t.h + 30), 'Matching each threat to its defence', t.svg),
  alt: 'A table matching threats to defences. Brute force: long varied password, lock-out after failed attempts, two-factor authentication. DoS and botnet: firewall filtering, extra capacity, patching devices, anti-malware. Malware: anti-malware, updates, not opening unknown attachments. SQL injection: validate input, parameterised queries, least privilege. Insiders: access rights, logs, physical security. Poor policies: written policy, training, audits.',
  caption: 'Each network threat matched to its defences.',
}];
