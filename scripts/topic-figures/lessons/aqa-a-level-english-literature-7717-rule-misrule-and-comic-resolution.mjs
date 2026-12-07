import { C, svg, t, arrow, cardRow, cardsFig, tableFig, table, steps, chain, strip, box, para, heading, finish, top, esc } from './_english-literature-helpers.mjs';

export const slug = 'aqa-a-level-english-literature-7717-rule-misrule-and-comic-resolution';

let y = top(), s = '';
const c = chain(y, ['Obstacle or broken order', 'Misrule, confusion or competition', 'Discovery', 'New order, often marked by marriage'], { ag: 30, headSize: 19, fills: [C.tealLight, C.cream, C.tealLight, C.tealLight] });
s += c.svg; y += c.h + 10;
// brackets: boxes are (840 - 3*30) / 4 = 187.5 wide
const bw = 187.5, bx = (i) => 30 + i * (bw + 30);
const brace = (x1, x2, label) => `<path d="M${x1},${y} v10 H${x2} v-10" fill="none" stroke="${C.olive}" stroke-width="3"/>` + t((x1 + x2) / 2, y + 36, label, { size: 19, weight: 700, anchor: 'middle', fill: C.olive });
s += brace(bx(1), bx(1) + bw, 'release') + brace(bx(2), bx(3) + bw, 'clarification');
y += 52;
s += t(450, y + 14, 'Barber on Shakespeare’s festive comedies: “through release to clarification”', { size: 17, anchor: 'middle', fill: C.muted });
y += 36;
const tb = table(y, { head: ['Text', 'Misrule or confusion', 'Resolution device'], widths: [200, 312, 312], rows: [
  ['Twelfth Night', 'Sir Toby’s revels against Malvolio’s rule; Viola’s disguise', 'Sebastian’s arrival turns one figure into two'],
  ['She Stoops to Conquer', 'A house taken for an inn', 'Late-night discoveries; Tony learns he is of age'],
  ['The Importance of Being Earnest', 'Bunburying and double identities', 'The handbag, Miss Prism, and Jack’s real name'],
] });
s += tb.svg; y += tb.h;
export const figures = [{ name: '01-comic-pattern', after: '## Disorder to order: the reverse of tragedy', svg: finish('The comic pattern: disorder to order', s, y),
  alt: 'Comic pattern: obstacle or broken order, then misrule, confusion or competition (release), then discovery and a new order often marked by marriage (clarification). Examples of misrule and resolution: Twelfth Night, revels and disguise resolved by Sebastian’s arrival; She Stoops to Conquer, a house taken for an inn resolved by late-night discoveries; The Importance of Being Earnest, double identities resolved by the handbag.',
  caption: 'Place a passage in the pattern first, then ask whether the clarification is complete.' }];
