import { C, svg, panel, t, tl, line, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-physics-of-the-ear');
export { slug, figures };

// 01 the transmission chain
{
  const bw = 184, bh = 140, gap = 24, x0 = 40, ys = [135, 335];
  const items = [
    ['1 Pinna', ['collects sound']],
    ['2 Auditory canal', ['guides the sound', 'to the eardrum']],
    ['3 Eardrum', ['vibrates at the', "sound's frequency"]],
    ['4 Ossicles', ['lever the vibration:', 'force up slightly,', 'amplitude down']],
    ['5 Oval window', ['much smaller area', 'than the eardrum:', 'pressure rises greatly']],
    ['6 Cochlear fluid', ['carries pressure', 'waves to the', 'basilar membrane']],
    ['7 Basilar membrane', ['vibrates most at a', 'position set by the', 'frequency']],
    ['8 Hair cells', ['send impulses along', 'the auditory nerve']],
  ];
  let s = panel(30, 110, 840, 400);
  const pos = items.map((_, i) => [x0 + (i % 4) * (bw + gap), ys[Math.floor(i / 4)]]);
  items.forEach(([h, ls], i) => {
    const [x, y] = pos[i];
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="${i === 3 || i === 4 ? C.cream : C.tealLight}" stroke="${i === 3 || i === 4 ? C.olive : C.tealDark}" stroke-width="2.5"/>`;
    s += t(x + bw / 2, y + 30, h, { size: 17, weight: 700, anchor: 'middle' }) + tl(x + bw / 2, y + 58, ls, { size: 15, anchor: 'middle' }, 22);
  });
  for (let i = 0; i < 7; i++) {
    if (i === 3) continue;
    const [x, y] = pos[i];
    s += ray(x + bw + 2, y + bh / 2, x + bw + gap - 2, y + bh / 2, C.ink, 3.5);
  }
  // elbow from box 4 to box 5
  const [x4, y4] = pos[3], [x5, y5] = pos[4];
  s += line(x4 + bw / 2, y4 + bh, x4 + bw / 2, 300, C.ink, 3.5) + line(x4 + bw / 2, 300, x5 + bw / 2, 300, C.ink, 3.5) + ray(x5 + bw / 2, 300, x5 + bw / 2, y5 - 2, C.ink, 3.5);
  s += box(30, 525, 840, 100, ['Pressure gain at the oval window ≈ lever ratio × area ratio.', 'Without it about 99.9% of the sound energy would be reflected at the fluid boundary.'], { size: 17, weight: 600, lh: 30 });
  add('01-ear-chain',
    svg(900, 650, 'The ear: from sound to nerve impulse', s),
    'Flow chart of eight boxes joined by arrows in two rows. The pinna collects sound, the auditory canal guides it to the eardrum, which vibrates at the sound frequency. The ossicles lever the vibration, so force rises slightly and amplitude falls. The oval window has a much smaller area than the eardrum, so pressure rises greatly. Pressure waves pass through the cochlear fluid to the basilar membrane, which vibrates most at a position set by the frequency. Hair cells there send impulses along the auditory nerve.',
    'Sound passes from the pinna to the eardrum, ossicles and oval window, where pressure rises greatly, then through the cochlear fluid to the basilar membrane and hair cells.',
    '## 3.10.2.1 The ear as a sound detection system');
}
