import { C, svg, T, code, lbox, box, plainline, circ } from '../oxfordaqa-igcse-cs-helpers.mjs';

export const slug = 'oxfordaqa-igcse-computer-science-9210-representing-sound';
export const figures = [];

// 01 Sampling: 8 amplitudes stored as 3-bit numbers
{
  const amps = [3, 6, 7, 4, 1, 0, 2, 5];
  const stored = amps.map((a) => a.toString(2).padStart(3, '0'));
  if (stored.join(' ') !== '011 110 111 100 001 000 010 101') throw new Error('stored');
  const x0 = 120, step = 90, yBase = 380, unit = 28; // amplitude 0..7
  const px = (i) => x0 + i * step, py = (a) => yBase - a * unit;
  let b = '';
  // axes and gridlines
  b += plainline(x0 - 40, yBase, x0 + 7 * step + 50, yBase, C.ink, 3) + plainline(x0 - 40, yBase, x0 - 40, py(7) - 20, C.ink, 3);
  for (let a = 0; a <= 7; a++) {
    b += `<line x1="${x0 - 40}" y1="${py(a)}" x2="${x0 + 7 * step + 50}" y2="${py(a)}" stroke="${C.panelEdge}" stroke-width="1.5" stroke-dasharray="4 6"/>`;
    b += T(x0 - 52, py(a) + 6, String(a), { size: 15, anchor: 'end', fill: C.muted });
  }
  b += T(x0 - 40, py(7) - 32, 'Amplitude (0 to 7)', { size: 16, weight: 700 });
  // curve through the sampled points (smooth)
  const pts = amps.map((a, i) => [px(i), py(a)]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`;
  }
  b += `<path d="${d}" fill="none" stroke="${C.blue}" stroke-width="3" stroke-linecap="round" opacity="0.55"/>`;
  amps.forEach((a, i) => {
    b += plainline(px(i), yBase, px(i), py(a), C.tealDark, 3);
    b += circ(px(i), py(a), 9, C.mustard, C.ink, 2.5);
    b += T(px(i), py(a) - 18, String(a), { size: 18, weight: 700, anchor: 'middle' });
    b += T(px(i), yBase + 28, String(i + 1), { size: 16, anchor: 'middle', fill: C.muted });
    b += `<rect x="${px(i) - 33}" y="${yBase + 44}" width="66" height="38" rx="8" fill="${C.cream}" stroke="${C.olive}" stroke-width="2"/>`;
    b += code(px(i), yBase + 70, stored[i], { size: 20, weight: 700, anchor: 'middle' });
  });
  b += T(x0 - 52, yBase + 28, 'Sample', { size: 16, weight: 700, anchor: 'end', fill: C.muted });
  b += T(x0 - 52, yBase + 70, 'Stored', { size: 16, weight: 700, anchor: 'end', fill: C.muted });
  b += T(450, 112, '4 samples each second, 3 bits for each sample', { size: 18, weight: 700, anchor: 'middle' });
  b += lbox(30, 498, 840, 84, [
    ['Stored data: 011 110 111 100 001 000 010 101', { weight: 700 }],
    ['8 samples × 3 bits = 24 bits for two seconds of sound.   File size (bits) = rate × res × secs.', { fill: C.muted }],
  ], { size: 17 });
  figures.push({
    name: '01-sampling-example',
    svg: svg(900, 612, 'Sampling a sound wave', b),
    alt: 'A sound wave is sampled at regular intervals and eight amplitudes are recorded on a scale of 0 to 7: 3, 6, 7, 4, 1, 0, 2 and 5. Each is stored as a 3-bit binary number: 011, 110, 111, 100, 001, 000, 010 and 101. The stored data is 8 samples times 3 bits, which is 24 bits for two seconds of sound at 4 samples a second. File size in bits is the sampling rate times the sample resolution times the seconds.',
    caption: 'Each sample is the amplitude at one point in time, rounded and stored as a binary number.',
    after: '## Sampling',
  });
}
