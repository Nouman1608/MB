import { C, svg, t, arrow } from '../style.mjs';
import { box, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-cyber-security';

const rows = [
  ['Brute-force', 'Strong passwords, two-step verification, limited attempts'],
  ['Data interception', 'SSL (the intercepted data is unreadable)'],
  ['DDoS', 'Firewall, proxy server'],
  ['Hacking', 'Firewall, authentication, access levels, automatic updates'],
  ['Malware', 'Anti-malware, automatic updates'],
  ['Phishing', 'Check the URL of a link, check spelling and tone'],
  ['Pharming', 'Check the URL of a link'],
];
let b = '';
b += t(150, 128, 'Threat', { size: 19, weight: 700, fill: C.rust, anchor: 'middle' });
b += t(590, 128, 'Solutions that help', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' });
rows.forEach(([a, s], i) => {
  const y = 148 + i * 68;
  b += box(30, y, 240, 52, [a], { fill: '#f6d9cc', edge: C.rust, size: 19, head: false });
  b += arrow(272, y + 26, 308, y + 26, { w: 3 });
  b += box(310, y, 560, 52, [s], { fill: C.tealLight, edge: C.tealDark, size: 17, head: false });
});

export const figures = [{
  name: '01-threats-and-solutions',
  after: '## The solutions',
  svg: svg(W, 650, 'Matching solutions to threats', b, 'No single solution is enough, so several are used together'),
  alt: 'Seven threats each linked to solutions. Brute-force: strong passwords, two-step verification and limited attempts. Data interception: SSL. DDoS: firewall and proxy server. Hacking: firewall, authentication, access levels and automatic updates. Malware: anti-malware and automatic updates. Phishing: check the URL of a link and check spelling and tone. Pharming: check the URL of a link.',
  caption: 'Matching each cyber security threat to the solutions that help against it.',
}];
