// Cambridge IGCSE Biology 0610 6.2: a leaf in cross-section with its tissues labelled (lesson and notes agree).
import { C, svg, t, lab, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'leaf-structure';
export const facts = ['cuticle', 'upper epidermis', 'palisade mesophyll', 'spongy mesophyll', 'air spaces', 'guard cells', 'stomata', 'xylem', 'phloem', 'lower epidermis', 'chloroplasts'];

function leaf() {
  const x0 = 270, x1 = 790, G = '#4f8a3a';
  let s = '';
  const rect = (x, y, w, h, fill, rx = 0, sw = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${C.tealDark}" stroke-width="${sw}"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${G}"/>`;
  // cuticle (top and bottom)
  s += `<rect x="${x0}" y="148" width="${x1 - x0}" height="6" fill="#e3c25b" stroke="${C.olive}" stroke-width="1.5"/>`;
  s += `<rect x="${x0}" y="434" width="${606 - x0}" height="6" fill="#e3c25b" stroke="${C.olive}" stroke-width="1.5"/>`;
  s += `<rect x="624" y="434" width="${x1 - 624}" height="6" fill="#e3c25b" stroke="${C.olive}" stroke-width="1.5"/>`;
  // upper epidermis: 8 cells, no chloroplasts
  for (let i = 0; i < 8; i++) s += rect(x0 + i * 65, 154, 65, 36, '#eef5f3');
  // palisade mesophyll: upright cells with chloroplasts
  for (let i = 0; i < 13; i++) {
    const x = x0 + i * 40;
    s += rect(x + 2, 192, 36, 96, '#cfe5c4', 8);
    [18, 40, 62, 82].forEach((dy, k) => { s += dot(x + 12 + (k % 2) * 12, 192 + dy); });
  }
  // spongy mesophyll: loose rounded cells with air spaces between them
  const rows = [[315, 0], [347, 28], [379, 0]];
  rows.forEach(([y, off], r) => {
    for (let j = 0; j < 9; j++) {
      const x = 298 + off + j * 56;
      if (x > 766) continue;
      if (Math.abs(x - 336) < 70) continue; // room for the vascular bundle
      if (r === 1 && x > 690) continue; // a larger air space on the right
      s += `<ellipse cx="${x}" cy="${y}" rx="24" ry="14" fill="#cfe5c4" stroke="${C.tealDark}" stroke-width="2"/>` + dot(x - 6, y) + dot(x + 8, y + 3);
    }
  });
  // vascular bundle: xylem above, phloem below
  const bx = 336, by = 347, br = 36;
  s += `<path d="M${bx - br},${by} A${br},${br} 0 0 1 ${bx + br},${by} Z" fill="#d6e4f3" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<path d="M${bx - br},${by} A${br},${br} 0 0 0 ${bx + br},${by} Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/>`;
  // lower epidermis with a stoma and two guard cells
  [270, 335, 400, 465, 530].forEach((x) => { s += rect(x, 400, 65, 34, '#eef5f3'); });
  s += rect(635, 400, 77, 34, '#eef5f3') + rect(712, 400, 78, 34, '#eef5f3');
  s += `<ellipse cx="598" cy="417" rx="9" ry="17" fill="#cfe5c4" stroke="${C.tealDark}" stroke-width="2"/>` + dot(598, 410) + dot(598, 424);
  s += `<ellipse cx="632" cy="417" rx="9" ry="17" fill="#cfe5c4" stroke="${C.tealDark}" stroke-width="2"/>` + dot(632, 410) + dot(632, 424);
  // labels, right side
  s += lab(785, 151, 830, 118, 'cuticle', { size: 19 });
  s += lab(785, 172, 830, 172, 'upper epidermis', { size: 19 });
  s += lab(782, 240, 830, 240, 'palisade mesophyll', { size: 19 });
  s += lab(770, 315, 830, 303, 'spongy mesophyll', { size: 19 });
  s += lab(722, 347, 830, 352, 'air spaces', { size: 19 });
  s += lab(786, 417, 830, 417, 'lower epidermis', { size: 19 });
  // labels, left side
  s += lab(279, 210, 240, 210, 'chloroplasts', { side: 'l', size: 19, fill: G });
  s += lab(bx - 28, by - 10, 240, 318, 'xylem', { side: 'l', size: 19 });
  s += lab(bx - 28, by + 12, 240, 376, 'phloem', { side: 'l', size: 19 });
  // labels, below
  s += lab(615, 424, 672, 486, 'stoma (pore)', { size: 19 });
  s += lab(594, 430, 540, 486, 'guard cell', { side: 'l', size: 19 });
  s += t(550, 530, 'Top of the leaf is at the top of the diagram', { size: 17, anchor: 'middle', fill: C.muted });
  return s;
}
export const figures = [{
  name: '01-leaf-section', after: '## Recognising structures in an image (6.2.2)',
  svg: svg(1100, 560, 'A leaf in cross-section', leaf()),
  alt: 'A cross-section of a leaf, top to bottom. A thin cuticle, the upper epidermis with no chloroplasts, palisade mesophyll made of upright cells packed with chloroplasts, and spongy mesophyll made of loosely arranged rounded cells with air spaces between them. A vascular bundle in the spongy layer has xylem above and phloem below. The lower epidermis has a stoma, a pore between two guard cells that contain chloroplasts, and a cuticle below.',
  caption: 'A leaf in cross-section: palisade cells at the top, spongy mesophyll with air spaces below, and stomata in the lower epidermis.',
}];
