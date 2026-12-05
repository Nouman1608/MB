// Cambridge IGCSE Biology 0610 7.3: structure of a tooth (lesson and notes agree).
import { C, svg, t, lab, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'physical-digestion';
export const facts = ['enamel', 'dentine', 'pulp', 'cement', 'nerves', 'blood vessels', 'gum', 'jaw bone'];

function tooth() {
  const cx = 330;
  let s = '';
  // jaw bone and gum around the root
  s += `<rect x="150" y="320" width="360" height="250" fill="${C.rock}" stroke="${C.rockDark}" stroke-width="2.5"/>`;
  s += `<rect x="150" y="250" width="360" height="72" fill="#e9b9b0" stroke="#b5857c" stroke-width="2.5"/>`;
  // tooth: dentine fill, enamel on the crown, cement on the root
  const P = 'M250,255 L250,175 Q250,140 285,140 L375,140 Q410,140 410,175 L410,255 L365,470 Q330,495 295,470 Z';
  s += `<path d="${P}" fill="${C.cream}" stroke="none"/>`;
  s += `<path d="M258,255 L258,177 Q258,148 287,148 L373,148 Q402,148 402,177 L402,255" fill="none" stroke="#ffffff" stroke-width="16"/>`;
  s += `<path d="M250,255 L295,470 Q330,495 365,470 L410,255" fill="none" stroke="${C.tealDark}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="${P}" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
  // pulp cavity with a blood vessel and a nerve
  s += `<path d="M300,190 Q300,170 318,168 L342,168 Q360,170 360,190 L360,255 L338,455 L322,455 L300,255 Z" fill="#f1d3c3" stroke="${C.ink}" stroke-width="2"/>`;
  s += `<path d="M322,205 L322,455 L318,515" fill="none" stroke="${C.rust}" stroke-width="4.5" stroke-linecap="round"/>`;
  s += `<path d="M340,205 L340,455 L346,515" fill="none" stroke="${C.olive}" stroke-width="4.5" stroke-linecap="round"/>`;
  // labels
  s += lab(404, 162, 560, 150, 'enamel (crown only)', { size: 19 });
  s += lab(377, 215, 560, 212, 'dentine', { size: 19 });
  s += lab(500, 285, 560, 268, 'gum', { size: 19 });
  s += lab(350, 305, 560, 322, 'pulp', { size: 19 });
  s += lab(384, 380, 560, 380, 'cement (covers the root)', { size: 19 });
  s += lab(341, 430, 560, 436, 'nerve', { size: 19, fill: C.olive });
  s += lab(480, 520, 560, 520, 'jaw bone', { size: 19 });
  s += lab(322, 420, 140, 420, 'blood vessel', { side: 'l', size: 19, fill: C.rust });
  return s;
}
export const figures = [{
  name: '01-tooth', after: '## Structure of a tooth',
  svg: svg(900, 620, 'Structure of a tooth', tooth()),
  alt: 'A section through a tooth in the jaw. Enamel covers the crown only, with dentine beneath it. The pulp is the soft centre and contains a nerve and a blood vessel. Cement covers the root, and the root sits in the jaw bone surrounded by the gum.',
  caption: 'A tooth: enamel on the crown, dentine, a pulp cavity with a nerve and blood vessel, and cement on the root.',
}];
