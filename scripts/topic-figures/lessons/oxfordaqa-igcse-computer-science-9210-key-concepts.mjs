import { C, svg, T, lbox, ctext, box, arrow } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-key-concepts';
export const figures = [];

// 01 Client and server: request, response, and where each kind of script runs
{
  let b = '';
  // client (left) and server (right)
  b += box(30, 120, 330, 330, { fill: '#ffffff', edge: C.tealDark });
  b += `<rect x="30" y="120" width="330" height="62" rx="12" fill="${C.teal}" stroke="${C.tealDark}" stroke-width="2.5"/>`;
  b += T(195, 150, 'Client', { size: 23, weight: 700, anchor: 'middle' }) + T(195, 172, 'the user\'s computer and browser', { size: 15, anchor: 'middle', fill: C.muted });
  b += lbox(52, 200, 286, 66, [['Browser displays the page', { weight: 700 }], ['HTML: structure  |  CSS: style', { fill: C.muted, size: 16 }]], { size: 18, fill: C.tealLight, edge: C.tealDark });
  b += lbox(52, 282, 286, 150, [['Client-side script', { weight: 700 }], ['runs in the browser', {}], ['adds extra functionality', {}], ['the user can see it', { fill: C.muted }]], { size: 17, fill: C.cream, edge: C.olive, lh: 27 });
  b += box(540, 120, 330, 330, { fill: '#ffffff', edge: C.olive });
  b += `<rect x="540" y="120" width="330" height="62" rx="12" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5"/>`;
  b += T(705, 150, 'Web server', { size: 23, weight: 700, anchor: 'middle' }) + T(705, 172, 'stores pages and answers requests', { size: 15, anchor: 'middle', fill: C.muted });
  b += lbox(562, 200, 286, 66, [['Finds or builds the page', { weight: 700 }], ['and sends it back', { fill: C.muted, size: 16 }]], { size: 18, fill: C.tealLight, edge: C.tealDark });
  b += lbox(562, 282, 286, 150, [['Server-side script', { weight: 700 }], ['runs on the web server', {}], ['generates the HTML', {}], ['the user cannot see it', { fill: C.muted }]], { size: 17, fill: C.cream, edge: C.olive, lh: 27 });
  // arrows
  b += arrow(372, 232, 528, 232, { w: 4 });
  b += T(450, 214, '1  Request', { size: 18, weight: 700, anchor: 'middle' });
  b += arrow(528, 346, 372, 346, { w: 4, marker: 'ahT', color: C.tealDark });
  b += T(450, 330, '2  Response', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += T(450, 378, '3  Browser', { size: 18, weight: 700, anchor: 'middle' });
  b += T(450, 400, 'displays the page', { size: 16, anchor: 'middle', fill: C.muted });
  b += lbox(30, 476, 840, 100, [
    ['HTML says what each part is; CSS says what it looks like.', { weight: 700 }],
    ['Server-side scripts generate the page; client-side scripts add functionality in the browser.', { fill: C.muted }],
    ['They are often used together.', { fill: C.muted }],
  ], { size: 17, lh: 30 });
  figures.push({
    name: '01-client-server-scripting',
    svg: svg(900, 606, 'How a web page reaches the user', b),
    alt: 'A client box (the user\'s computer and browser) on the left and a web server box on the right. Step 1: the browser sends a request to the server. Step 2: the server finds or builds the page and sends back a response. Step 3: the browser displays the page. A server-side script runs on the web server, generates the HTML and cannot be seen by the user. A client-side script runs in the browser, adds extra functionality and can be seen by the user. HTML gives the structure and CSS the style.',
    caption: 'A server-side script runs on the server and generates the page; a client-side script runs in the browser.',
    after: '## How a web page reaches the user',
  });
}
