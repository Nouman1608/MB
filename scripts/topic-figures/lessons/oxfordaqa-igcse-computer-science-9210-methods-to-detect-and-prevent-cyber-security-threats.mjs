import { C, svg, T, lbox, ctext, box } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-methods-to-detect-and-prevent-cyber-security-threats';
export const figures = [];

// 01 The five measures: what each one does and the threat it addresses
{
  const rows = [
    { m: 'Biometric measures', job: 'Check who the person is', threat: 'Weak passwords; stolen devices', fill: C.cream },
    { m: 'Password systems', job: 'Check who the person is', threat: 'Unauthorised access', fill: C.teal },
    { m: 'CAPTCHA', job: 'Tell humans from bots', threat: 'Automated attacks, spam', fill: C.cream },
    { m: 'Email confirmation', job: 'Confirm identity and email address', threat: '', fill: C.teal },
    { m: 'Automatic software updates', job: 'Fix vulnerabilities', threat: 'Unpatched software', fill: C.cream },
  ];
  const y0 = 150, rh = 78, xs = [30, 330, 640];
  let b = '';
  b += `<rect x="30" y="${y0 - 44}" width="840" height="44" rx="10" fill="${C.ink}"/>`;
  [['Measure', 30, 260], ['What it does', 290, 300], ['Threat it addresses', 590, 280]].forEach(([h, x, w]) => { b += T(x + w / 2, y0 - 14, h, { size: 18, weight: 700, anchor: 'middle', fill: '#ffffff' }); });
  rows.forEach((r, i) => {
    const y = y0 + i * rh;
    b += `<rect x="30" y="${y}" width="840" height="${rh}" fill="${i % 2 ? C.panel : '#f8faf9'}" stroke="${C.panelEdge}" stroke-width="2"/>`;
    b += `<rect x="38" y="${y + 10}" width="244" height="${rh - 20}" rx="10" fill="${r.fill}" stroke="${r.fill === C.cream ? C.olive : C.tealDark}" stroke-width="2"/>`;
    b += T(160, y + rh / 2 + 6, r.m, { size: 17, weight: 700, anchor: 'middle' });
    b += T(440, y + rh / 2 + 6, r.job, { size: 17, anchor: 'middle' });
    b += r.threat ? T(730, y + rh / 2 + 6, r.threat, { size: 17, anchor: 'middle' }) : T(730, y + rh / 2 - 2, 'Confirms the user controls', { size: 15, anchor: 'middle', fill: C.muted }) + T(730, y + rh / 2 + 18, 'the address', { size: 15, anchor: 'middle', fill: C.muted });
  });
  b += lbox(30, y0 + 5 * rh + 24, 840, 110, [
    ['For each measure, say how it works and which threat it addresses,', { weight: 700, size: 17 }], ['then give an advantage and a disadvantage.', { weight: 700, size: 17 }],
    ['Each one has a drawback too, for example biometrics can reject a genuine user.', { fill: C.muted, size: 16 }],
  ], { size: 17 });
  figures.push({
    name: '01-five-security-measures',
    svg: svg(900, y0 + 5 * rh + 24 + 110 + 30, 'Five security measures', b),
    alt: 'A table of the five measures. Biometric measures check who the person is and address weak passwords and stolen devices. Password systems check who the person is and address unauthorised access. CAPTCHA tells humans from bots and addresses automated attacks and spam. Email confirmation confirms identity and the email address, showing the user controls the address. Automatic software updates fix vulnerabilities and address unpatched software.',
    caption: 'Match each measure to the job it does and the threat it addresses.',
    after: '## Comparing the measures',
  });
}
