import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-world-history-9245-origins-of-the-first-world-war';
export const figures = H.figure({
  name: '01-two-armed-camps', after: "### The alliance system",
  title: 'The alliance system by 1907', sub: 'Alliances and ententes, with their dates',
  alt: 'Diagram of the alliance system. Triple Alliance of 1882: Germany, Austria-Hungary and Italy. Linking France, Russia and Britain: Franco-Russian Alliance of 1894, Entente Cordiale of Britain and France in 1904 and the Anglo-Russian Agreement of 1907.',
  caption: 'Britain made understandings with France and Russia that were not binding military alliances.',
}, (add) => {
  add((y) => {
    const right = [
      ['1894: Franco-Russian Alliance', 'France and Russia', 'rust'],
      ['1904: Entente Cordiale', 'Britain and France', 'blue'],
      ['1907: Anglo-Russian Agreement', 'Britain and Russia', 'blue'],
    ];
    let yy = y, out = '';
    right.forEach(([title, text, tone]) => { const c = H.card(460, yy, 410, { title, items: [text], tone, center: true }); out += c.svg; yy += c.h + 12; });
    const h = yy - 12 - y;
    out += H.card(30, y, 390, { title: '1882: Triple Alliance', items: ['Germany', 'Austria-Hungary', 'Italy'], tone: 'rust', center: true, size: 22, tsize: 22, h }).svg;
    return { svg: out, h };
  });
  add((y) => H.legend(y, [['Alliance', 'rust'], ['Understanding, not binding', 'blue']]), 18);
  add(H.note('Germany feared encirclement and a war on two fronts. Italy stayed out in 1914 and joined the Allies in 1915.'));
});
