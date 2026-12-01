// Figures for IB DP Computer Science A2.2.2 / A2.2.3 servers, client-server and peer-to-peer.
// Uses only the lesson's own content: server types table, comparison table, five-person architecture
// office scenario, and the school proxy server model answer.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note as note0 } from '../shapes.mjs';
const note = (x, y, w, lines, o) => { lines.forEach((l) => { const q = Array.isArray(l) ? l[0] : l; if (q.length > 92) console.warn('LONG', q.length, q); }); return note0(x, y, w, lines, o); };

export const slug = 'ib-dp-computer-science-2014-dp-computer-science-2027-a2-client-server-peer-to-peer';
const W = 900;

const box = (x, y, w, h, lines, { fill = C.tealLight, edge = C.tealDark, size = 18, col = C.ink, bold = true } = {}) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  const lh = size * 1.3, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35;
  lines.forEach((l, i) => { s += t(x + w / 2, y0 + i * lh, l, { size: i === 0 && bold ? size : size - 2, weight: i === 0 && bold ? 700 : 400, fill: col, anchor: 'middle' }); });
  return s;
};
const TEAL = [C.tealLight, C.tealDark], MUST = [C.cream, C.olive], RUST = ['#f6e4dc', C.rust], BLUE = ['#dfe9f6', C.blue];
const biarrow = (x1, y1, x2, y2, col = C.ink, m = 'ah') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="3" marker-start="url(#${m})" marker-end="url(#${m})"/>`;

// ---------- 1. the two models ----------
function models() {
  const o = [];
  // client-server
  o.push(panel(30, 110, 400, 330, '#ffffff', C.olive));
  o.push(t(230, 148, 'Client-server', { size: 22, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(box(160, 260, 140, 80, ['Server', 'provides'], { fill: MUST[0], edge: MUST[1] }));
  [[50, 190, 122, 215, 158, 285], [50, 270, 122, 295, 158, 300], [50, 350, 122, 375, 158, 320], [340, 190, 340, 215, 302, 285], [340, 350, 340, 375, 302, 320]].forEach(([x, y, x1, y1, x2, y2]) => {
    o.push(box(x, y, 70, 50, ['client'], { fill: TEAL[0], edge: TEAL[1], size: 15 }));
    o.push(arrow(x1, y1, x2, y2, { w: 2.5 }));
  });
  o.push(t(230, 420, 'Clients request; the server provides', { size: 15, weight: 700, anchor: 'middle' }));
  // P2P
  o.push(panel(470, 110, 400, 330, '#ffffff', C.tealDark));
  o.push(t(670, 148, 'Peer-to-peer', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const cx = 670, cy = 285, r = 100;
  const pts = [0, 1, 2, 3, 4].map((i) => [cx + r * Math.sin((i * 2 * Math.PI) / 5), cy - r * Math.cos((i * 2 * Math.PI) / 5)]);
  [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [1, 3]].forEach(([a, b]) => o.push(`<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="${C.tealDark}" stroke-width="2.5" stroke-dasharray="7 5"/>`));
  pts.forEach(([x, y]) => o.push(box(x - 32, y - 20, 64, 40, ['peer'], { fill: TEAL[0], edge: TEAL[1], size: 15 })));
  o.push(t(670, 420, 'Each peer is both client and server', { size: 15, weight: 700, anchor: 'middle' }));
  const n = note(60, 470, 780, [
    'Client-server: dedicated servers; central management; a single point of failure if no backup.',
    'Peer-to-peer: no dedicated server; low cost; each peer managed and backed up separately.',
    'The roles are defined by what a computer does, not by its hardware.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Client-server and peer-to-peer networks', o.join('\n'));
}

// ---------- 2. server types ----------
function servers() {
  const o = [];
  o.push(t(450, 100, 'Each type of server provides one kind of service', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const items = [
    ['Web', 'sends web pages to browsers'],
    ['File', 'stores shared files, controls access'],
    ['Database', 'stores data, processes queries'],
    ['Email', 'receives, stores, forwards email'],
    ['DNS', 'domain name to IP address'],
    ['DHCP', 'gives joining devices an IP address'],
    ['Print', 'queues print jobs for printers'],
    ['Proxy', 'filters content, caches pages'],
    ['Application', 'runs application logic for many clients'],
  ];
  const fills = [TEAL, MUST, BLUE, RUST];
  items.forEach(([name, fn], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 30 + col * 288, y = 125 + row * 108, w = 270, h = 92;
    const [f, e] = fills[(col + row) % 4];
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${f}" stroke="${e}" stroke-width="3"/>`);
    o.push(t(x + 16, y + 36, name + ' server', { size: 19, weight: 700, fill: e }));
    // wrap description to two lines if long
    const words = fn.split(' '); let l1 = '', l2 = '';
    words.forEach((w2) => { if ((l1 + ' ' + w2).trim().length <= 30 && !l2) l1 = (l1 + ' ' + w2).trim(); else l2 = (l2 + ' ' + w2).trim(); });
    o.push(t(x + 16, y + 62, l1, { size: 15 }));
    if (l2) o.push(t(x + 16, y + 80, l2, { size: 15 }));
  });
  const n = note(60, 465, 780, [
    'Three ideas link all server types: centralisation, concurrency and availability.',
    'A server needs enough processing power, memory and bandwidth for many clients at once.',
    'If a server fails the service stops, so important services use backups or load balancing.',
  ]);
  o.push(n.svg);
  return svg(W, 465 + n.height + 40, 'HL: the function of servers', o.join('\n'));
}

// ---------- 3. scenario ----------
function scenario() {
  const o = [];
  o.push(t(450, 100, 'Five staff want to share files and a printer; the owner fears losing work', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(panel(30, 130, 400, 230, '#ffffff', C.tealDark));
  o.push(t(230, 164, 'Peer-to-peer', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  [['+ Five computers is small enough', C.ink, 400], ['+ No server cost', C.ink, 400], ['− Each computer needs its own backup', C.rust, 700], ['− Drawing unavailable if its', C.rust, 700], ['  computer is off', C.rust, 700]].forEach(([l, col, w], i) => o.push(t(52 + (l.startsWith('  ') ? 16 : 0), 204 + i * 30, l.trim(), { size: 16, weight: w, fill: col })));
  o.push(panel(470, 130, 400, 230, '#ffffff', C.olive));
  o.push(t(670, 164, 'Client-server', { size: 21, weight: 700, anchor: 'middle', fill: C.olive }));
  [['+ A single file server', C.ink, 400], ['+ One authoritative copy of every', C.ink, 400], ['  drawing', C.ink, 400], ['+ Automatic, central backups', C.ink, 400], ['− Extra cost, affordable at this scale', C.rust, 700]].forEach(([l, col, w], i) => o.push(t(492 + (l.startsWith('  ') ? 16 : 0), 204 + i * 30, l.trim(), { size: 16, weight: w, fill: col })));
  o.push(arrow(450, 366, 450, 394, { w: 3 }));
  o.push(box(190, 398, 520, 56, ['Recommendation: client-server'], { fill: MUST[0], edge: MUST[1], size: 20 }));
  const n = note(60, 490, 780, [
    'Protecting the drawings matters more to this office than the extra cost.',
    'A strong answer weighs the scenario’s details, not the models in general.',
    'Decide which advantages and disadvantages actually matter to that user.',
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Worked example: choosing a model for a scenario', o.join('\n'));
}

// ---------- 4. proxy ----------
function proxy() {
  const o = [];
  o.push(t(450, 100, 'A proxy server sits between the school’s computers and the internet', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(box(30, 190, 190, 110, ['School computers', 'send requests'], { fill: TEAL[0], edge: TEAL[1] }));
  o.push(box(355, 170, 190, 150, ['Proxy server', 'filters and caches'], { fill: MUST[0], edge: MUST[1] }));
  o.push(box(680, 190, 190, 110, ['Internet', 'websites'], { fill: BLUE[0], edge: BLUE[1] }));
  o.push(biarrow(224, 245, 351, 245));
  o.push(biarrow(549, 245, 676, 245));
  o.push(t(450, 360, '1  Filtering', { size: 19, weight: 700, fill: C.rust, anchor: 'middle' }).replace('x="450"', 'x="230"'));
  o.push(t(230, 386, 'Each request is checked against a list of', { size: 15, anchor: 'middle' }));
  o.push(t(230, 406, 'blocked sites; unsuitable ones are refused', { size: 15, anchor: 'middle' }));
  o.push(t(670, 360, '2  Caching', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(670, 386, 'Copies of frequently requested pages are', { size: 15, anchor: 'middle' }));
  o.push(t(670, 406, 'stored and sent from the proxy', { size: 15, anchor: 'middle' }));
  const n = note(60, 440, 780, [
    'Filtering protects students and helps the school meet its safeguarding duties.',
    'Caching saves bandwidth and loads a page faster when many students open it in a lesson.',
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 40, 'HL worked example: two functions of a proxy server', o.join('\n'));
}

export const figures = [
  { name: '01-two-models', after: '## The peer-to-peer model', svg: models(),
    alt: 'Two network diagrams side by side. In client-server, several clients send requests to one server that provides the service. In peer-to-peer, five peers are all connected to each other and each acts as both client and server.',
    caption: 'In client-server a dedicated server provides; in peer-to-peer every peer is both client and server.' },
  { name: '02-server-types', after: '## HL: the function of servers', svg: servers(),
    alt: 'Nine cards, one for each server type: web, file, database, email, DNS, DHCP, print, proxy and application, each with a short description of the service it provides.',
    caption: 'Each server type provides one kind of service.' },
  { name: '03-office-scenario', after: '## Worked example: choosing a model for a scenario', svg: scenario(),
    alt: 'Decision diagram for a five-person architecture office. Peer-to-peer is small enough and cheap but each computer needs its own backup and a drawing is unavailable if its computer is off. Client-server gives one file server with one copy of every drawing and central backups at extra cost. The recommendation is client-server.',
    caption: 'For the office, protecting the drawings outweighs the extra cost of a file server.' },
  { name: '04-proxy-server', after: '## Worked example: an annotated model answer (HL)', svg: proxy(),
    alt: 'School computers send requests through a proxy server to the internet. The proxy filters requests against a list of blocked sites and caches frequently requested pages so they are sent from the proxy, saving bandwidth.',
    caption: 'A proxy filters requests and caches frequently requested pages.' },
];
