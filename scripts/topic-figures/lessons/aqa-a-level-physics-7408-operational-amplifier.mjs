import { C, svg, panel, t, tl, line, dot, circ, rect, poly, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-operational-amplifier');
export { slug, figures };

// 01 inverting amplifier
{
  let s = panel(30, 110, 840, 360);
  const yIn = 240, yTop = 160, yP = 340;
  // op-amp triangle
  s += poly([[430, 190], [430, 390], [640, 290], [430, 190]], C.ink, 4, C.cream);
  s += t(446, 246, '−', { size: 26, weight: 700 }) + t(446, 354, '+', { size: 24, weight: 700 });
  // input and R_in
  s += line(60, yIn, 140, yIn) + rect(140, yIn - 13, 90, 26, '#ffffff', C.ink, 3) + line(230, yIn, 430, yIn);
  s += dot(60, yIn, '#ffffff', 7) + t(60, yIn - 18, 'V<tspan baseline-shift="sub" font-size="0.7em">in</tspan>', { size: 18, weight: 700, anchor: 'middle' });
  s += t(185, yIn + 38, 'R<tspan baseline-shift="sub" font-size="0.7em">in</tspan>', { size: 18, weight: 700, anchor: 'middle' });
  s += ray(255, yIn - 20, 325, yIn - 20, C.rust, 3.5) + t(290, yIn - 30, 'I', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' });
  // feedback loop
  s += dot(350, yIn, C.ink, 6) + line(350, yIn, 350, yTop) + line(350, yTop, 460, yTop) + rect(460, yTop - 13, 90, 26, '#ffffff', C.ink, 3) + line(550, yTop, 720, yTop) + line(720, yTop, 720, 290);
  s += t(505, yTop - 24, 'R<tspan baseline-shift="sub" font-size="0.7em">f</tspan>', { size: 18, weight: 700, anchor: 'middle' });
  s += ray(575, yTop - 20, 690, yTop - 20, C.rust, 3.5) + t(632, yTop - 30, 'I', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' });
  // output
  s += line(640, 290, 780, 290) + dot(720, 290, C.ink, 6) + dot(780, 290, '#ffffff', 7) + t(790, 296, 'V<tspan baseline-shift="sub" font-size="0.7em">out</tspan>', { size: 18, weight: 700 });
  // + input to 0 V
  s += line(430, yP, 380, yP) + line(380, yP, 380, 420) + line(358, 420, 402, 420, C.ink, 4) + line(367, 430, 393, 430, C.ink, 4) + line(376, 440, 384, 440, C.ink, 4);
  s += t(300, 400, 'V<tspan baseline-shift="sub" font-size="0.7em">+</tspan> = 0 V', { size: 17, weight: 700, anchor: 'middle' });
  s += tl(350, 276, ['V<tspan baseline-shift="sub" font-size="0.7em">−</tspan> ≈ 0', 'virtual earth'], { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }, 20);
  s += box(30, 485, 840, 120, ['No current enters the op-amp, so the same current I flows through R<tspan baseline-shift="sub" font-size="0.7em">in</tspan> and R<tspan baseline-shift="sub" font-size="0.7em">f</tspan>.', 'I = V<tspan baseline-shift="sub" font-size="0.7em">in</tspan>/R<tspan baseline-shift="sub" font-size="0.7em">in</tspan> and I = (0 − V<tspan baseline-shift="sub" font-size="0.7em">out</tspan>)/R<tspan baseline-shift="sub" font-size="0.7em">f</tspan>, so V<tspan baseline-shift="sub" font-size="0.7em">out</tspan>/V<tspan baseline-shift="sub" font-size="0.7em">in</tspan> = −R<tspan baseline-shift="sub" font-size="0.7em">f</tspan>/R<tspan baseline-shift="sub" font-size="0.7em">in</tspan>.', 'The output is inverted.'], { size: 17, weight: 600, lh: 30 });
  add('01-inverting-amplifier',
    svg(900, 630, 'The inverting amplifier', s),
    'Circuit diagram of an inverting op-amp amplifier. The input voltage V_in passes through R_in to the inverting input, which is a virtual earth at about 0 V. The non-inverting input is connected to 0 V. The feedback resistor R_f runs from the inverting input to the output V_out. The same current I flows through R_in and R_f, so V_out/V_in = −R_f/R_in.',
    'In the inverting amplifier the inverting input is a virtual earth and the same current flows through R_in and R_f, giving V_out/V_in = −R_f/R_in.',
    '## Inverting amplifier');
}
