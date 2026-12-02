// Threats matched to the methods that restrict them (revision notes, "Matching threats to restriction methods").
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-data-security';

const rows = [
  ['Virus', ['Anti-virus updated regularly; do not open unexpected', 'attachments; scan removable media']],
  ['Spyware', ['Anti-spyware; firewall blocking unknown outgoing connections;', 'on-screen keypads or two-step login']],
  ['Hacker', ['Firewall; strong passwords with lockout after failed attempts;', 'keep software updated; access rights; encryption']],
  ['Phishing', ['User training (check the sender, never follow login links);', 'email filtering; two-step authentication']],
  ['Pharming', ['Check for a secure connection and the correct address;', 'anti-virus to remove the redirecting code; trusted DNS service']],
];
let body = '';
body += t(60, 148, 'Threat', { size: 18, weight: 700, fill: C.muted });
body += t(380, 148, 'Methods that restrict it', { size: 18, weight: 700, fill: C.muted });
rows.forEach(([name, lines], i) => {
  const y = 162 + i * 92;
  body += cell(40, y, 200, 74, name, { size: 22, weight: 700, fill: '#f6d9cc', edge: C.rust });
  body += arr(246, y + 37, 306, y + 37);
  body += cell(312, y, 548, 74, lines, { size: 17, fill: C.tealLight, edge: C.tealDark });
});

export const figures = [{
  name: '01-threats-and-measures',
  after: '## Threats from networks and the internet',
  svg: svg(W, 660, 'Threats and the methods that restrict them', body),
  alt: 'Five threats and the methods that restrict each. Virus: anti-virus updated regularly, do not open unexpected attachments, scan removable media. Spyware: anti-spyware, a firewall blocking unknown outgoing connections, on-screen keypads or two-step login. Hacker: firewall, strong passwords with lockout after failed attempts, keep software updated, access rights, encryption. Phishing: user training, email filtering, two-step authentication. Pharming: check for a secure connection and the correct address, anti-virus to remove the redirecting code, a trusted DNS service.',
  caption: 'Each threat is restricted by a combination of methods, not one measure alone.',
}];
