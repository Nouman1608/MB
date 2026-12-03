import { C, svg, tx, pill, dline } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-cyber-security';
export const figures = [];

{
  const rows = [
    ['Brute-force attack', 'Strong passwords, two-step verification'],
    ['Data interception', 'SSL and encryption'],
    ['DDoS attack', 'Firewall, proxy server'],
    ['Hacking', 'Firewall, authentication, access levels, updates'],
    ['Malware', 'Anti-malware, updates, firewall'],
    ['Pharming', 'Anti-malware, checking the URL'],
    ['Phishing', 'Checking spelling, tone and URL'],
    ['Social engineering', 'Training, privacy settings, access levels'],
  ];
  let b = tx(160, 112, 'Threat', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(600, 112, 'Solutions that help', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  rows.forEach(([t1, s], i) => {
    const y = 128 + i * 56;
    b += pill(40, y, 240, 44, [t1], { fill: '#f3d9c8', edge: C.rust, size: 18 });
    b += dline(282, y + 22, 338, y + 22, { w: 3 });
    b += pill(340, y, 520, 44, [s], { fill: C.tealLight, edge: C.tealDark, size: 18, weight: 600 });
  });
  figures.push({
    name: '01-threats-and-solutions',
    svg: svg(900, 128 + rows.length * 56 + 20, 'Which solution for which threat', b),
    alt: 'Eight threats each linked to the solutions that help. Brute-force: strong passwords and two-step verification. Data interception: SSL and encryption. DDoS: firewall and proxy server. Hacking: firewall, authentication, access levels and updates. Malware: anti-malware, updates and firewall. Pharming: anti-malware and checking the URL. Phishing: checking spelling, tone and URL. Social engineering: training, privacy settings and access levels.',
    caption: 'Match each threat to the solutions that block it.',
    after: '## Part 2: the solutions',
  });
}
