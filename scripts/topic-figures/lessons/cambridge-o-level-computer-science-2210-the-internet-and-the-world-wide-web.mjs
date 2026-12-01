import { C, svg, tx, pill, dline, rect, textPanel } from './_o-level-cs-2210-helpers.mjs';

export const slug = 'cambridge-o-level-computer-science-2210-the-internet-and-the-world-wide-web';
export const figures = [];

{
  let b = '';
  b += rect(40, 110, 230, 360, { fill: C.cream, edge: C.olive, rx: 14 });
  b += tx(155, 142, 'Web browser', { size: 21, weight: 700, anchor: 'middle' });
  b += tx(60, 188, '1  The user enters', { size: 17 });
  b += tx(60, 212, '    the URL', { size: 17 });
  b += tx(60, 392, '6  The browser renders', { size: 17, weight: 700, fill: C.rust });
  b += tx(60, 416, '    the HTML and', { size: 17, weight: 700, fill: C.rust });
  b += tx(60, 440, '    displays the page', { size: 17, weight: 700, fill: C.rust });
  b += pill(650, 110, 210, 120, ['DNS', 'domain name server', 'looks up the', 'domain name'], { fill: C.tealLight, edge: C.tealDark, size: 17 });
  b += pill(650, 350, 210, 120, ['Web server', 'stores the', 'web pages'], { fill: C.teal, edge: C.tealDark, size: 17 });
  b += dline(272, 165, 648, 165);
  b += tx(460, 152, '2  sends the domain name', { size: 17, anchor: 'middle', weight: 700 });
  b += dline(648, 205, 272, 205, { color: C.tealDark, marker: 'ahT' });
  b += tx(460, 232, '3  returns the IP address', { size: 17, anchor: 'middle', weight: 700, fill: C.tealDark });
  b += dline(272, 385, 648, 385);
  b += tx(460, 372, '4  sends a request to that IP address', { size: 17, anchor: 'middle', weight: 700 });
  b += dline(648, 440, 272, 440, { color: C.tealDark, marker: 'ahT' });
  b += tx(460, 465, '5  sends the page back as HTML', { size: 17, anchor: 'middle', weight: 700, fill: C.tealDark });
  b += tx(450, 505, 'URL, DNS, IP address, request, web server, HTML, display', { size: 18, anchor: 'middle', fill: C.muted, weight: 600 });
  figures.push({
    name: '01-locating-a-web-page',
    svg: svg(900, 535, 'How a web page is located and displayed', b),
    alt: 'Six numbered steps between a web browser, a DNS and a web server. 1 The user enters the URL. 2 The browser sends the domain name to the DNS. 3 The DNS returns the IP address. 4 The browser sends a request to that IP address. 5 The web server sends the page back as HTML. 6 The browser renders the HTML and displays the page.',
    caption: 'URL, DNS, IP address, request, web server, HTML, display.',
    after: '## Part 5: how a web page is located, retrieved and displayed',
  });
}
