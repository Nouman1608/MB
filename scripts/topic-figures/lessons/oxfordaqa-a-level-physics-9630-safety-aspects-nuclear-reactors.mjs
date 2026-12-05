import { C, svg, panel, t, rect, ray, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-safety-aspects-nuclear-reactors');
export { slug, figures };

const wrap = (s, n) => { const out = []; let cur = ''; for (const w of s.split(' ')) { if ((cur + ' ' + w).trim().length > n) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); } out.push(cur); return out; };

{
  const rows = [
    ['Intense γ from spent fuel', 'Remote handling at a distance', 'γ intensity ∝ 1/r²'],
    ['Neutrons and γ from the core', 'Steel vessel and concrete shield', 'Dense material absorbs γ; light nuclei slow neutrons for absorption'],
    ['Runaway chain reaction', 'Rods that drop under gravity', 'Absorbing neutrons makes fewer than one per fission cause another'],
    ['Decay heat after shut-down', 'Continued cooling', 'Fission products keep decaying'],
    ['Long-lived waste', 'Deep, isolated storage', 'Activity falls only over many half-lives'],
  ];
  const x = [60, 340, 620], w = 220, rh = 80, y0 = 180;
  let b = panel(30, 100, 840, 570);
  ['Hazard', 'Measure', 'Physics reason'].forEach((h, i) => { b += t(x[i] + w / 2, 150, h, { size: 20, weight: 700, anchor: 'middle', fill: [C.rust, C.tealDark, C.olive][i] }); });
  rows.forEach((r, k) => {
    const y = y0 + k * (rh + 6);
    r.forEach((s, i) => {
      b += rect(x[i], y, w, rh, [C.sand, C.tealLight, C.cream][i], [C.rust, C.tealDark, C.olive][i], 2.5, 10);
      const ls = wrap(s, 24), top = y + rh / 2 - ((ls.length - 1) * 19) / 2 + 5;
      ls.forEach((l, j) => { b += t(x[i] + w / 2, top + j * 19, l, { size: 15, weight: 700, anchor: 'middle' }); });
    });
    b += ray(x[0] + w + 4, y + rh / 2, x[1] - 4, y + rh / 2, C.ink, 3) + ray(x[1] + w + 4, y + rh / 2, x[2] - 4, y + rh / 2, C.ink, 3);
  });
  b += t(450, 640, 'For a long answer link each point: hazard, then measure, then physics reason.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-hazard-measure-reason',
    svg(900, 700, 'Reactor safety: hazard, measure, physics reason', b),
    'A table of five rows linking each hazard in a nuclear reactor to a safety measure and the physics reason for it: intense gamma from spent fuel is handled remotely at a distance because intensity falls as one over r squared; neutrons and gamma from the core are shielded by a steel vessel and concrete; a runaway chain reaction is stopped by rods that drop under gravity; decay heat after shut-down needs continued cooling; long-lived waste needs deep isolated storage.',
    'Reactor safety as a chain: hazard, measure, physics reason, for five hazards from spent fuel to long-lived waste.',
    '## Where the hazards come from');
}
