// URL parts and domain-name hierarchy (notes: "URLs and names").
import { C, svg, t } from '../style.mjs';
import { W, cell, ctext, arr, ln } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-internet';

let b = '';
b += ctext(450, 130, 'https://www.library.example.org/books/fiction.html?page=2', { size: 22, weight: 700 });
// segments: label, x, w, fill
const seg = [
  ['Protocol', 'https', 40, 130, C.cream],
  ['FQDN', 'www.library.example.org', 190, 300, C.tealLight],
  ['Path', '/books/fiction.html', 510, 220, C.sand],
  ['Query', 'page=2', 750, 110, C.cream],
];
seg.forEach(([lab, val, x, w, f]) => {
  b += cell(x, 160, w, 56, val, { size: 18, weight: 700, fill: f, edge: C.ink });
  b += ln(x + w / 2, 216, x + w / 2, 240, C.muted, 2);
  b += ctext(x + w / 2, 264, lab, { size: 19, weight: 700, fill: C.rust });
});
b += ctext(450, 330, 'Domain names are hierarchical, read right to left', { size: 20, weight: 700, fill: C.tealDark });
const lv = [['org', 'top-level domain'], ['example', 'second-level domain'], ['library', 'subdomain'], ['www', 'host name']];
lv.forEach(([v, l], i) => {
  const x = 60 + i * 210;
  b += cell(x, 360, 150, 52, v, { size: 22, weight: 700, fill: C.tealLight, edge: C.tealDark, sw: 3 });
  b += ctext(x + 75, 442, l, { size: 16 });
  if (i < 3) b += arr(x + 154, 386, x + 206 - 4, 386, { color: C.tealDark, marker: 'ahT' });
});
b += ctext(450, 490, 'Domain name: example.org     FQDN: www.library.example.org (includes the host name)', { size: 17, fill: C.muted });

export const figures = [{
  name: '01-url-and-domain-name',
  after: '## URLs, domain names and IP addresses',
  svg: svg(W, 520, 'Reading a URL and its domain name', b),
  alt: 'The URL https://www.library.example.org/books/fiction.html?page=2 split into protocol https, FQDN www.library.example.org, path /books/fiction.html and query page=2. Read right to left, the domain name hierarchy is top-level domain org, second-level domain example, subdomain library and host name www. The domain name is example.org.',
  caption: 'A URL split into protocol, FQDN, path and query, with the FQDN read right to left as org, example, library, www.',
}];
