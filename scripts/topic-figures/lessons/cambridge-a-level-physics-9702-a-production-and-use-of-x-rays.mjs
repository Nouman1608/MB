import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, circ, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-production-and-use-of-x-rays');
export { slug, figures };
{
  let b = panel(30, 100, 840, 470);
  b += t(450, 138, 'The X-ray tube', { size: 19, weight: 700, anchor: 'middle' });
  b += `<rect x="110" y="200" width="560" height="260" rx="40" fill="#f7fbfa" stroke="${C.ink}" stroke-width="3"/>`;
  b += poly([[150, 330], [162, 312], [174, 348], [186, 312], [198, 348], [210, 330]], C.rust, 3.5);
  b += t(180, 392, 'heated cathode', { size: 15, weight: 700, anchor: 'middle' });
  b += ray(224, 330, 520, 330, C.blue, 4.5);
  b += t(370, 312, 'electrons', { size: 16, weight: 700, fill: C.blue, anchor: 'middle' });
  b += `<polygon points="560,280 600,300 600,380 560,360" fill="#8d8a7a" stroke="${C.ink}" stroke-width="3"/>`;
  b += t(580, 240, 'metal target', { size: 15, weight: 700, anchor: 'middle' }) + t(580, 262, '(e.g. tungsten)', { size: 14, anchor: 'middle' });
  b += ray(590, 345, 630, 500, C.mustard, 5) + t(650, 530, 'X-rays', { size: 17, weight: 700, anchor: 'middle' });
  // p.d.
    b += t(130, 236, 'high p.d. V accelerates the electrons', { size: 15, weight: 700, anchor: 'start' });
  b += t(250, 440, 'vacuum', { size: 15, fill: C.muted, anchor: 'middle' });
  b += rt(780, 330, 'λ_{min} = hc / eV', { size: 17, weight: 700, anchor: 'middle' });
  b += t(780, 358, 'depends only on V', { size: 14, fill: C.muted, anchor: 'middle' });
  add('01-xray-tube',
    svg(900, 600, 'Production of X-rays', b),
    'An evacuated X-ray tube: a heated cathode releases electrons that are accelerated by a high potential difference towards a metal target such as tungsten, where they decelerate and X-rays are emitted. The minimum wavelength is hc over eV, depending only on the accelerating potential difference.',
    'Electrons released by a heated cathode are accelerated across a high p.d. in a vacuum and decelerate in a metal target, which emits X-rays; the minimum wavelength is λ_min = hc/(eV).',
    '## The X-ray tube');
}
