import { C, svg, T, lbox, ctext, box } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-cyber-security-threats';
export const figures = [];

// 01 Overview of the threats named in the specification
{
  const cols = [
    { head: 'Social engineering', sub: 'manipulating people', fill: C.cream, edge: C.olive, items: [
      ['Blagging', 'invented scenario'], ['Phishing', 'fake email or SMS'], ['Pharming', 'traffic redirected to a fake site'], ['Shouldering', 'watching over a shoulder'],
    ] },
    { head: 'Malware', sub: 'hostile or intrusive software', fill: C.teal, edge: C.tealDark, items: [
      ['Virus', 'copies itself'], ['Trojan', 'disguised as genuine software'], ['Spyware', 'secretly records activity'], ['Adware', 'unwanted adverts'],
    ] },
    { head: 'Other weaknesses', sub: 'weaknesses a threat can use', fill: C.sand, edge: C.rockDark, items: [
      ['Weak passwords', ''], ['Default passwords', ''], ['Misconfigured access rights', ''], ['Removable media', ''], ['Unpatched or outdated software', ''],
    ] },
  ];
  const cw = 266, gap = 21, x0 = 30, y0 = 112;
  let b = '';
  cols.forEach((c, i) => {
    const x = x0 + i * (cw + gap);
    b += box(x, y0, cw, 470, { fill: '#ffffff' });
    b += `<rect x="${x}" y="${y0}" width="${cw}" height="78" rx="12" fill="${c.fill}" stroke="${c.edge}" stroke-width="2.5"/>`;
    b += T(x + cw / 2, y0 + 36, c.head, { size: 21, weight: 700, anchor: 'middle' });
    b += T(x + cw / 2, y0 + 62, c.sub, { size: 15, anchor: 'middle', fill: C.muted });
    const n = c.items.length, avail = 470 - 78 - 20, step = avail / n;
    c.items.forEach(([h, d], k) => {
      const cy = y0 + 78 + 14 + k * step + step / 2;
      if (d) {
        b += T(x + cw / 2, cy - 2, h, { size: 19, weight: 700, anchor: 'middle' });
        b += T(x + cw / 2, cy + 22, d, { size: 15, anchor: 'middle', fill: C.muted });
      } else {
        if (h.length > 24) { const i = h.lastIndexOf(' ', Math.floor(h.length / 2) + 4); b += T(x + cw / 2, cy - 4, h.slice(0, i), { size: 18, weight: 700, anchor: 'middle' }) + T(x + cw / 2, cy + 18, h.slice(i + 1), { size: 18, weight: 700, anchor: 'middle' }); } else b += T(x + cw / 2, cy + 6, h, { size: 18, weight: 700, anchor: 'middle' });
      }
      if (k < n - 1) b += `<line x1="${x + 24}" y1="${y0 + 78 + 14 + (k + 1) * step}" x2="${x + cw - 24}" y2="${y0 + 78 + 14 + (k + 1) * step}" stroke="${C.panelEdge}" stroke-width="1.5"/>`;
    });
  });
  b += lbox(30, 604, 840, 92, [
    ['Penetration testing: authorised attempts to find weaknesses before real attackers do', { weight: 700 }],
    ['Internal test: knows the system, may have basic credentials.   External test: no knowledge of credentials.', { fill: C.muted, size: 16 }],
  ], { size: 17, fill: C.tealLight, edge: C.tealDark });
  figures.push({
    name: '01-threat-overview',
    svg: svg(900, 726, 'Cyber security threats at a glance', b),
    alt: 'Three columns list the threats. Social engineering: blagging, phishing, pharming and shouldering. Malware: virus, which copies itself; trojan, disguised as genuine software; spyware, which secretly records activity; and adware, which shows unwanted adverts. Other weaknesses: weak passwords, default passwords, misconfigured access rights, removable media, and unpatched or outdated software. A band below explains that penetration testing is authorised attempts to find weaknesses, either internal (with knowledge of the system) or external (with no knowledge of credentials).',
    caption: 'The threats in section 3.6.1, and penetration testing as the authorised way to find weaknesses first.',
    after: '## What is cyber security?',
  });
}
