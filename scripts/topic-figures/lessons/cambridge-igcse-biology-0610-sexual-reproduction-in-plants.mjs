// Cambridge IGCSE Biology 0610 16.2: a flower in section with its parts labelled.
import { C, svg, t, lab, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'sexual-reproduction-in-plants';
export const facts = ['sepal', 'petal', 'anther', 'filament', 'stigma', 'style', 'ovary', 'ovule', 'stamen', 'carpel'];

function flower() {
  const cx = 450, G = '#6f9a52', P = '#f2c0cf';
  let s = '';
  // stem and receptacle
  s += `<path d="M${cx},500 L${cx},620" stroke="${G}" stroke-width="16" stroke-linecap="round"/>`;
  s += `<ellipse cx="${cx}" cy="490" rx="58" ry="22" fill="${G}" stroke="${C.ink}" stroke-width="2.5"/>`;
  // petals (behind the other parts)
  s += `<path d="M${cx - 26},470 C${cx - 140},450 ${cx - 190},330 ${cx - 150},220 C${cx - 90},270 ${cx - 50},370 ${cx - 20},455 Z" fill="${P}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<path d="M${cx + 26},470 C${cx + 140},450 ${cx + 190},330 ${cx + 150},220 C${cx + 90},270 ${cx + 50},370 ${cx + 20},455 Z" fill="${P}" stroke="${C.ink}" stroke-width="2.5"/>`;
  // sepals at the base
  s += `<path d="M${cx - 30},492 C${cx - 90},500 ${cx - 120},480 ${cx - 130},440 C${cx - 90},450 ${cx - 55},462 ${cx - 30},474 Z" fill="${G}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<path d="M${cx + 30},492 C${cx + 90},500 ${cx + 120},480 ${cx + 130},440 C${cx + 90},450 ${cx + 55},462 ${cx + 30},474 Z" fill="${G}" stroke="${C.ink}" stroke-width="2.5"/>`;
  // stamens: filament and anther
  [-1, 1].forEach((d) => {
    s += `<path d="M${cx + d * 40},470 Q${cx + d * 78},420 ${cx + d * 74},330" fill="none" stroke="${C.olive}" stroke-width="6" stroke-linecap="round"/>`;
    s += `<ellipse cx="${cx + d * 74}" cy="312" rx="15" ry="26" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
  });
  // carpel: ovary, style, stigma
  s += `<ellipse cx="${cx}" cy="415" rx="42" ry="58" fill="#d9ead3" stroke="${C.ink}" stroke-width="2.5"/>`;
  [[cx - 14, 392], [cx + 14, 392], [cx - 14, 428], [cx + 14, 428]].forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="9" fill="${C.cream}" stroke="${C.ink}" stroke-width="2"/>`; });
  s += `<path d="M${cx},358 L${cx},262" stroke="${C.tealDark}" stroke-width="8" stroke-linecap="round"/>`;
  s += `<ellipse cx="${cx}" cy="252" rx="24" ry="13" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`;
  // labels, left
  s += lab(cx - 160, 270, 190, 215, 'petal', { side: 'l', size: 20 });
  s += lab(cx - 80, 300, 190, 300, 'anther', { side: 'l', size: 20 });
  s += lab(cx - 72, 365, 190, 372, 'filament', { side: 'l', size: 20 });
  s += lab(cx - 100, 466, 190, 470, 'sepal', { side: 'l', size: 20 });
  // labels, right
  s += lab(cx + 22, 246, 700, 190, 'stigma', { size: 20 });
  s += lab(cx + 4, 290, 700, 238, 'style', { size: 20 });
  s += lab(cx + 36, 380, 700, 360, 'ovary', { size: 20 });
  s += lab(cx + 18, 428, 700, 440, 'ovule', { size: 20 });
  // groups
  s += t(780, 520, 'Stamen (male):', { size: 18, weight: 700, fill: C.olive }) + t(780, 546, 'anther + filament', { size: 18 });
  s += t(780, 584, 'Carpel (female):', { size: 18, weight: 700, fill: C.tealDark }) + t(780, 610, 'stigma + style + ovary', { size: 18 });
  return `<g transform="translate(0,-90)">${s}</g>`;
}
export const figures = [{
  name: '01-flower', after: '## The insect-pollinated flower',
  svg: svg(1100, 560, 'Parts of a flower', flower()),
  alt: 'A flower in section. Sepals at the base protect the flower in bud; petals attract insects. The stamens are male: each has a filament that holds up an anther. The carpel is female: the stigma at the top receives pollen, the style holds up the stigma, and the ovary at the base contains the ovules.',
  caption: 'A flower: sepals and petals, stamens (anther and filament) and a carpel (stigma, style and ovary containing ovules).',
}];
