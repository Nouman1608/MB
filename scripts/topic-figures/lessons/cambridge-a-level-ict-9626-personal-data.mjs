import { svg } from '../style.mjs';
import { C, W, T, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-personal-data';

const rows = [
  ['Phishing', 'Fake email with a link to a false website', 'Do not click links; check the sender and address; spam filter'],
  ['Smishing', 'Fake SMS with a link or request', 'Ignore links in unexpected texts; contact the organisation directly'],
  ['Vishing', 'Phone call asking for details or codes', 'Never give PINs or codes by phone; hang up and call the official number'],
  ['Pharming', 'Code or DNS tampering redirects a correct address to a fake site', 'Anti-malware, updates, check the padlock and certificate'],
];
const t = table(20, 112, [140, 340, 380], ['Attack', 'How', 'Prevention'], rows, { size: 17 });
const y = 112 + t.h + 36;
const warn = T(20, y, 'Warning signs: generic greeting, urgency, spelling mistakes, an address that does not match, a request for codes.', { size: 16, fill: C.muted });

export const figures = [{
  name: '01-unauthorised-gathering',
  after: '## How personal data is gathered by unauthorised people',
  svg: svg(W, Math.ceil(y + 36), 'How personal data is gathered by attackers', t.svg + warn),
  alt: 'A table of four attacks. Phishing: a fake email with a link to a false website; prevent by not clicking links, checking the sender and address, and using a spam filter. Smishing: a fake SMS; ignore links in unexpected texts and contact the organisation directly. Vishing: a phone call asking for details or codes; never give PINs or codes by phone and call the official number. Pharming: code or DNS tampering redirects a correct address to a fake site; use anti-malware, updates and check the padlock and certificate.',
  caption: 'Phishing, smishing, vishing and pharming: how each attack works and how to prevent it.',
}];
