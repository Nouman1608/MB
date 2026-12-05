// Cambridge IGCSE Biology 0610 14.2: the human eye with the Core structures labelled (lesson and notes agree).
import { C, svg, t, lab, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'sense-organs';
export const facts = ['cornea', 'iris', 'pupil', 'lens', 'retina', 'optic nerve', 'blind spot'];

function eye() {
  const cx = 480, cy = 300, r = 150;
  let s = '';
  // eyeball and cornea
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fdfdf8" stroke="${C.ink}" stroke-width="3"/>`;
  s += `<path d="M352,222 Q300,300 352,378" fill="none" stroke="${C.tealDark}" stroke-width="9" stroke-linecap="round"/>`;
  // iris (two segments) with the pupil between them
  s += `<path d="M366,228 L366,270 M366,330 L366,372" stroke="${C.olive}" stroke-width="12" stroke-linecap="round"/>`;
  // lens
  s += `<ellipse cx="398" cy="300" rx="22" ry="52" fill="#dce9e7" stroke="${C.ink}" stroke-width="2.5"/>`;
  // retina along the back of the eye
  s += `<path d="M576,185 A150,150 0 0 1 576,415" fill="none" stroke="${C.rust}" stroke-width="9" stroke-linecap="round"/>`;
  // optic nerve leaving at the back
  s += `<rect x="622" y="332" width="130" height="20" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>`;
  // light rays focused on the retina
  s += `<path d="M352,262 L398,288 L574,300 M352,338 L398,312 L574,300" fill="none" stroke="${C.blue}" stroke-width="3" stroke-dasharray="8 6"/>`;
  // labels
  s += lab(338, 250, 250, 196, 'cornea', { side: 'l', size: 20 });
  s += lab(366, 242, 420, 122, 'iris', { size: 20 });
  s += lab(366, 300, 235, 345, 'pupil', { side: 'l', size: 20 });
  s += lab(398, 352, 380, 478, 'lens', { side: 'l', size: 20 });
  s += lab(577, 212, 650, 150, 'retina', { size: 20, fill: C.rust });
  s += lab(700, 342, 790, 300, 'optic nerve', { size: 20 });
  s += lab(626, 349, 650, 478, 'blind spot', { size: 20 });
  s += t(550, 545, 'Light path: cornea → pupil → lens → retina → (impulses) optic nerve → brain', { size: 19, weight: 600, anchor: 'middle' });
  s += t(550, 575, 'Dashed lines: light rays focused on the retina by the lens', { size: 17, anchor: 'middle', fill: C.muted });
  return s;
}
export const figures = [{
  name: '01-eye', after: '## 14.2.2 and 14.2.3 The eye',
  svg: svg(1100, 600, 'The human eye', eye()),
  alt: 'A section through the eye. Light passes through the cornea at the front, then through the pupil, the opening in the iris, then the lens, which focuses it on the retina at the back. The retina contains the light receptors. The optic nerve leaves the back of the eye and carries impulses to the brain; where it leaves is the blind spot, which has no receptors.',
  caption: 'The eye: light passes through the cornea, pupil and lens to the retina; the optic nerve carries impulses to the brain.',
}];
