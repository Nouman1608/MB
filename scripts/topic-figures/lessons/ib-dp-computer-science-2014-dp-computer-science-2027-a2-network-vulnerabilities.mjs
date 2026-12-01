// Figures for IB DP Computer Science A2.4.2 / A2.4.3 network vulnerabilities and countermeasures (HL).
// Uses only the lesson's own content: the three terms, the countermeasures table, encryption paragraph
// and the SQL injection worked example (code reproduced exactly).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note as note0 } from '../shapes.mjs';
const note = (x, y, w, lines, o) => { lines.forEach((l) => { const q = Array.isArray(l) ? l[0] : l; if (q.length > 92) console.warn('LONG', q.length, q); }); return note0(x, y, w, lines, o); };

export const slug = 'ib-dp-computer-science-2014-dp-computer-science-2027-a2-network-vulnerabilities';
const W = 900;

const box = (x, y, w, h, lines, { fill = C.tealLight, edge = C.tealDark, size = 18, col = C.ink, bold = true } = {}) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  const lh = size * 1.3, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35;
  lines.forEach((l, i) => { s += t(x + w / 2, y0 + i * lh, l, { size: i === 0 && bold ? size : size - 2, weight: i === 0 && bold ? 700 : 400, fill: col, anchor: 'middle' }); });
  return s;
};
const TEAL = [C.tealLight, C.tealDark], MUST = [C.cream, C.olive], RUST = ['#f6e4dc', C.rust], BLUE = ['#dfe9f6', C.blue];
const mono = (x, y, s, { size = 16, fill = C.ink, weight = 400, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-family="'DejaVu Sans Mono', Consolas, monospace" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" xml:space="preserve">${s}</text>`;

// ---------- 1. three words ----------
function threeWords() {
  const o = [];
  o.push(t(450, 100, 'Keep these three words separate in an exam answer', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const cols = [
    ['Vulnerability', 'a weakness that could be exploited', 'Staff not trained to recognise phishing', RUST],
    ['Threat', 'something that could exploit it', 'A phishing email', MUST],
    ['Countermeasure', 'removes the weakness or reduces the harm', 'User training', TEAL],
  ];
  cols.forEach(([head, def, ex, [f, e]], i) => {
    const x = 30 + i * 300, y = 130, w = 240, h = 250;
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${e}" stroke-width="3"/>`);
    o.push(t(x + w / 2, y + 40, head, { size: 22, weight: 700, anchor: 'middle', fill: e }));
    // wrap def
    const words = def.split(' '); const ls = ['']; words.forEach((w2) => { if ((ls[ls.length - 1] + ' ' + w2).trim().length > 24) ls.push(w2); else ls[ls.length - 1] = (ls[ls.length - 1] + ' ' + w2).trim(); });
    ls.forEach((l, k) => o.push(t(x + w / 2, y + 78 + k * 24, l, { size: 16, anchor: 'middle' })));
    o.push(`<line x1="${x + 20}" y1="${y + 150}" x2="${x + w - 20}" y2="${y + 150}" stroke="${e}" stroke-width="2" stroke-dasharray="5 5"/>`);
    o.push(t(x + w / 2, y + 178, 'Example', { size: 14, weight: 700, anchor: 'middle', fill: C.muted }));
    const ws = ex.split(' '); const el = ['']; ws.forEach((w2) => { if ((el[el.length - 1] + ' ' + w2).trim().length > 24) el.push(w2); else el[el.length - 1] = (el[el.length - 1] + ' ' + w2).trim(); });
    el.forEach((l, k) => o.push(t(x + w / 2, y + 204 + k * 24, l, { size: 16, weight: 700, anchor: 'middle' })));
    if (i < 2) o.push(arrow(x + w + 4, y + h / 2, x + 296, y + h / 2, { w: 3 }));
  });
  const n = note(60, 410, 780, [
    'A threat exploits a vulnerability; a countermeasure removes or reduces it.',
    'Precise: untrained staff are a vulnerability that a phishing email exploits.',
    'Loose: "phishing is a vulnerability".',
  ]);
  o.push(n.svg);
  return svg(W, 410 + n.height + 40, 'Vulnerability, threat and countermeasure', o.join('\n'));
}

// ---------- 2. pairs ----------
function pairs() {
  const o = [];
  o.push(t(240, 112, 'Threat or weakness', { size: 17, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(680, 112, 'Main countermeasure', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const rows = [
    ['Interception, man-in-the-middle', 'Encryption (TLS/HTTPS, WPA2/WPA3)'],
    ['Brute force, phishing', 'Multi-factor authentication'],
    ['Worms, known flaws', 'Patching and updates'],
    ['SQL injection', 'Parameterised queries, validation'],
    ['Ransomware', 'Backups, one copy kept offline'],
    ['Insider threats', 'Access control (least privilege)'],
    ['Social engineering', 'User training'],
    ['Scanning, DoS', 'Intrusion detection / prevention'],
  ];
  rows.forEach(([a, b], i) => {
    const y = 130 + i * 56;
    o.push(box(30, y, 420, 44, [a], { fill: RUST[0], edge: RUST[1], size: 16 }));
    o.push(arrow(454, y + 22, 486, y + 22, { w: 3 }));
    o.push(box(490, y, 380, 44, [b], { fill: TEAL[0], edge: TEAL[1], size: 16 }));
  });
  const n = note(60, 592, 780, [
    'No single countermeasure is enough: combine technical, procedural and human controls.',
    'A firewall does not stop a user typing a password into a fake site.',
    'In a case study, link each countermeasure to the specific weakness described.',
  ]);
  o.push(n.svg);
  return svg(W, 592 + n.height + 40, 'Matching threats to countermeasures', o.join('\n'));
}

// ---------- 3. encryption ----------
function encryption() {
  const o = [];
  const key = (x, y, col, label) => { o.push(`<circle cx="${x}" cy="${y}" r="11" fill="${col}" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(t(x + 18, y + 6, label, { size: 15, weight: 700 })); };
  // symmetric
  o.push(panel(30, 110, 400, 216, '#ffffff', C.olive));
  o.push(t(230, 144, 'Symmetric', { size: 21, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(box(50, 180, 100, 50, ['plaintext'], { fill: C.panel, edge: C.ink, size: 15 }));
  o.push(arrow(152, 205, 208, 205, { w: 3 }));
  o.push(box(212, 180, 100, 50, ['ciphertext'], { fill: MUST[0], edge: MUST[1], size: 15 }));
  o.push(arrow(314, 205, 350, 205, { w: 3 }));
  o.push(box(352, 180, 64, 50, ['plain'], { fill: C.panel, edge: C.ink, size: 15 }));
  key(70, 256, C.mustard, 'same key to encrypt and decrypt');
  o.push(t(230, 314, 'fast; the key must be shared safely', { size: 15, anchor: 'middle', fill: C.muted }));
  // asymmetric
  o.push(panel(470, 110, 400, 216, '#ffffff', C.tealDark));
  o.push(t(670, 144, 'Asymmetric', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(box(490, 180, 100, 50, ['plaintext'], { fill: C.panel, edge: C.ink, size: 15 }));
  o.push(arrow(592, 205, 648, 205, { w: 3 }));
  o.push(box(652, 180, 100, 50, ['ciphertext'], { fill: MUST[0], edge: MUST[1], size: 15 }));
  o.push(arrow(754, 205, 790, 205, { w: 3 }));
  o.push(box(792, 180, 64, 50, ['plain'], { fill: C.panel, edge: C.ink, size: 15 }));
  key(560, 256, C.mustard, 'public key encrypts');
  key(560, 284, C.rust, 'private key decrypts');
  o.push(t(670, 314, 'the public key can be shared openly', { size: 15, anchor: 'middle', fill: C.muted }));
  // TLS
  o.push(t(450, 350, 'TLS (HTTPS) uses both', { size: 19, weight: 700, anchor: 'middle', fill: C.ink }));
  o.push(box(30, 372, 400, 66, ['1  Asymmetric encryption + certificates', 'authenticate the server, agree a shared key'], { fill: TEAL[0], edge: TEAL[1], size: 16 }));
  o.push(arrow(434, 405, 466, 405, { w: 3 }));
  o.push(box(470, 372, 400, 66, ['2  Fast symmetric encryption', 'protects the rest of the session'], { fill: MUST[0], edge: MUST[1], size: 16 }));
  const n = note(60, 470, 780, [
    'Encryption does not stop interception; it makes intercepted data unreadable.',
    'TLS underlies HTTPS; WPA2/WPA3 protect Wi-Fi.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'How encryption protects data in transit', o.join('\n'));
}

// ---------- 4. SQL injection ----------
function sql() {
  const o = [];
  o.push(t(450, 100, 'A login form builds its query by joining strings', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(panel(30, 125, 840, 74, '#ffffff', C.panelEdge));
  o.push(mono(50, 156, 'query &lt;- "SELECT * FROM Users WHERE name = \'" + inputName + "\'"', { size: 16 }));
  o.push(t(50, 184, 'The query is built directly from what the user types', { size: 14, fill: C.muted }));
  o.push(arrow(450, 202, 450, 232, { w: 3 }));
  o.push(box(30, 236, 400, 64, ['Normal name typed', 'treated as a value'], { fill: TEAL[0], edge: TEAL[1], size: 17 }));
  o.push(box(470, 236, 400, 64, ['User types:  \' OR \'1\'=\'1', 'treated as SQL code'], { fill: RUST[0], edge: RUST[1], size: 17 }));
  o.push(panel(470, 320, 400, 74, '#ffffff', C.rust));
  o.push(mono(484, 348, "SELECT * FROM Users", { size: 15 }));
  o.push(mono(484, 372, "WHERE name = '' OR '1'='1'", { size: 15, fill: C.rust, weight: 700 }));
  o.push(arrow(670, 396, 670, 420, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(box(470, 424, 400, 50, ['\'1\'=\'1\' is always true: every row returned'], { fill: RUST[0], edge: RUST[1], size: 15 }));
  o.push(panel(30, 320, 400, 154, '#ffffff', C.tealDark));
  o.push(t(230, 352, 'Countermeasure', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  ['Parameterised query: the structure and', 'the input are sent separately, so input', 'is only ever a value, never SQL.', 'Validate input as a second layer.'].forEach((l, i) => o.push(t(50, 382 + i * 24, l, { size: 15 })));
  const n = note(60, 510, 780, [
    'Treat user input as data, never as code.',
    'Validating input (rejecting unexpected characters or lengths) adds a second layer.',
  ]);
  o.push(n.svg);
  return svg(W, 510 + n.height + 40, 'Worked example: SQL injection and its fix', o.join('\n'));
}

export const figures = [
  { name: '01-three-terms', after: '## Three words to use precisely', svg: threeWords(),
    alt: 'Three linked cards: a vulnerability is a weakness that could be exploited (example: staff not trained to recognise phishing); a threat is something that could exploit it (example: a phishing email); a countermeasure removes the weakness or reduces the harm (example: user training).',
    caption: 'A threat exploits a vulnerability; a countermeasure removes or reduces it.' },
  { name: '02-threat-countermeasure', after: '## Countermeasures', svg: pairs(),
    alt: 'Eight threat and countermeasure pairs: interception and man-in-the-middle with encryption; brute force and phishing with multi-factor authentication; worms and known flaws with patching; SQL injection with parameterised queries and validation; ransomware with offline backups; insider threats with least privilege; social engineering with user training; scanning and DoS with intrusion detection and prevention.',
    caption: 'Each countermeasure answers specific threats; combine several in layers.' },
  { name: '03-encryption', after: '### How encryption protects data in transit', svg: encryption(),
    alt: 'Symmetric encryption uses one shared key to encrypt and decrypt, which is fast but the key must be shared safely. Asymmetric encryption uses a public key to encrypt and the matching private key to decrypt. TLS uses asymmetric encryption and certificates to authenticate the server and agree a shared key, then fast symmetric encryption for the rest of the session.',
    caption: 'TLS uses asymmetric encryption to set up the session, then symmetric encryption to protect it.' },
  { name: '04-sql-injection', after: '## Worked example: SQL injection and its fix', svg: sql(),
    alt: 'A login query is built by joining strings. Typing a normal name is treated as a value, but typing \' OR \'1\'=\'1 changes the query so the always-true condition returns every row. A parameterised query sends structure and input separately so input is only ever a value, and input validation adds a second layer.',
    caption: 'A parameterised query stops typed input from being treated as SQL.' },
];
