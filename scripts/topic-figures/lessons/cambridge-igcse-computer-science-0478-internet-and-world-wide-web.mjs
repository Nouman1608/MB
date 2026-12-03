import { C, svg, t, arrow } from '../style.mjs';
import { box, circ, W } from './_cambridge-igcse-cs-helpers.mjs';

export const slug = 'cambridge-igcse-computer-science-0478-internet-and-world-wide-web';

const X = { b: 150, d: 450, s: 750 };
let b = '';
b += box(X.b - 100, 125, 200, 50, ['Web browser'], { fill: C.tealLight, edge: C.tealDark, size: 20, head: false });
b += box(X.d - 100, 125, 200, 50, ['DNS'], { fill: C.cream, edge: C.olive, size: 20, head: false });
b += box(X.s - 100, 125, 200, 50, ['Web server'], { fill: '#f6d9cc', edge: C.rust, size: 20, head: false });
Object.values(X).forEach((x) => { b += `<line x1="${x}" y1="177" x2="${x}" y2="525" stroke="${C.panelEdge}" stroke-width="3" stroke-dasharray="8 6"/>`; });
const label = (cx, y, w, text, color) => `<rect x="${cx - w / 2}" y="${y - 20}" width="${w}" height="26" rx="6" fill="${C.bg}"/>` + t(cx, y, text, { size: 16, anchor: 'middle', fill: color, weight: 700 });
// 1 enters URL (background rectangle hides the lifelines behind the text)
b += `<rect x="40" y="190" width="440" height="62" rx="8" fill="${C.bg}"/>`;
b += circ(66, 214, 15, '1', C.mustard, 16);
b += t(92, 220, 'User enters the URL', { size: 17 });
b += t(92, 242, 'https://www.example.org/science/atoms.html', { size: 14, fill: C.muted });
// 2 browser -> DNS
b += arrow(X.b + 2, 310, X.d - 4, 310, { color: C.tealDark, marker: 'ahT' });
b += circ(X.b + 25, 286, 15, '2', C.mustard, 16);
b += label((X.b + X.d) / 2 + 12, 298, 190, 'www.example.org', C.tealDark);
// 3 DNS -> browser
b += arrow(X.d - 2, 365, X.b + 4, 365, { color: C.olive, marker: 'ahO' });
b += circ(X.d - 25, 341, 15, '3', C.mustard, 16);
b += label((X.b + X.d) / 2 - 8, 353, 150, '203.0.113.25', C.olive);
b += `<rect x="${X.d + 8}" y="372" width="290" height="24" rx="6" fill="${C.bg}"/>`;
b += t(X.d + 14, 390, 'asks another DNS if it does not know', { size: 13, fill: C.muted });
// 4 browser -> server
b += arrow(X.b + 2, 455, X.s - 4, 455, { color: C.tealDark, marker: 'ahT' });
b += circ(X.b + 25, 431, 15, '4', C.mustard, 16);
b += label(600, 443, 290, 'request for /science/atoms.html', C.tealDark);
b += `<rect x="470" y="462" width="240" height="22" rx="6" fill="${C.bg}"/>`;
b += t(590, 478, 'sent to 203.0.113.25', { size: 14, fill: C.muted, anchor: 'middle' });
// 5 server -> browser
b += arrow(X.s - 2, 510, X.b + 4, 510, { color: C.rust, marker: 'ahR' });
b += circ(X.s - 25, 486, 15, '5', C.mustard, 16);
b += label(450, 500, 150, 'HTML sent back', C.rust);
// 6 renders
b += circ(66, 566, 15, '6', C.mustard, 16);
b += t(92, 572, 'Browser renders the HTML and shows the page', { size: 17 });

export const figures = [{
  name: '01-page-retrieval',
  after: '## How a web page is located, retrieved and displayed',
  svg: svg(W, 610, 'How a web page is retrieved', b, 'Browser, DNS and web server'),
  alt: 'A sequence diagram with a web browser, a DNS and a web server. 1: the user enters the URL https://www.example.org/science/atoms.html. 2: the browser sends the domain name www.example.org to the DNS. 3: the DNS returns the IP address 203.0.113.25, asking another DNS if it does not know it. 4: the browser sends a request for /science/atoms.html to 203.0.113.25. 5: the web server sends the HTML back. 6: the browser renders the HTML and shows the page.',
  caption: 'Retrieving a page: the DNS turns the domain name into an IP address, the web server returns HTML, and the browser renders it.',
}];
