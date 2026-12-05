// Cambridge IGCSE Biology 0610 19.4: the sigmoid population growth curve and its four phases (qualitative).
import { C, svg, t, arr, wrap, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'populations';
export const facts = ['lag', 'exponential', 'stationary', 'death', 'births = deaths', 'deaths exceed births'];

function curve() {
  let s = '';
  const x0 = 120, y0 = 470;
  const bounds = [120, 290, 560, 740, 880];
  // dashed separators (start below the phase labels)
  [290, 560, 740].forEach((x) => { s += `<line x1="${x}" y1="140" x2="${x}" y2="${y0}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 6"/>`; });
  // axes
  s += arr(x0, y0, 910, y0) + arr(x0, y0, x0, 110);
  s += t(910, y0 + 34, 'Time', { size: 19, weight: 700, anchor: 'end' });
  s += `<text transform="rotate(-90 78 300)" x="78" y="300" font-size="19" font-weight="700" fill="${C.ink}" text-anchor="middle">Population size</text>`;
  // the curve
  s += `<path d="M120,448 C190,448 250,444 290,430 C380,420 420,300 470,240 C510,190 540,175 600,172 L740,172 C790,172 830,260 880,360" fill="none" stroke="${C.rust}" stroke-width="6" stroke-linecap="round"/>`;
  // phase labels above and births/deaths notes below
  const names = ['Lag', 'Exponential (log)', 'Stationary', 'Death'];
  const notes = ['births only slightly above deaths', 'births far exceed deaths', 'births = deaths', 'deaths exceed births'];
  for (let i = 0; i < 4; i++) {
    const mid = (bounds[i] + bounds[i + 1]) / 2, w = bounds[i + 1] - bounds[i] - 16;
    s += t(mid, 124, names[i], { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
    wrap(notes[i], w, 16).forEach((l, k) => { s += t(mid, y0 + 70 + k * 22, l, { size: 16, anchor: 'middle' }); });
  }
  s += t(x0, y0 + 40, 'Births and deaths (Extended):', { size: 16, weight: 700, fill: C.muted });
  return s;
}
export const figures = [{
  name: '01-sigmoid', after: '## 19.4.5 The sigmoid curve: identifying the phases',
  svg: svg(960, 600, 'The sigmoid growth curve', curve()),
  alt: 'A graph of population size against time for a population with limited resources, with no scale. The curve is nearly flat and rises slowly in the lag phase, rises steeply in the exponential phase, levels off in the stationary phase, and then falls in the death phase. Under the phases, for Extended: in the lag phase births are only slightly above deaths, in the exponential phase births far exceed deaths, in the stationary phase births equal deaths, and in the death phase deaths exceed births.',
  caption: 'Lag, exponential, stationary and death phases of population growth with limited resources.',
}];
