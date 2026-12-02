import { C, svg, panel, t, tl, line, dash, dot, rect, ray, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-radionuclide-imaging-and-therapy');
export { slug, figures };

// 01 gamma camera
{
  let s = panel(30, 110, 840, 420);
  const x0 = 150, w = 360;
  // patient with the tracer
  s += rect(x0, 130, w, 60, C.cream, C.olive, 2.5) + t(x0 + 14, 156, 'patient: tracer in the organ', { size: 16, weight: 700 });
  const sx = x0 + 180;
  s += dot(sx, 172, C.mustard, 9);
  // collimator: lead with parallel holes
  const holes = [0, 1, 2, 3, 4, 5];
  const hw = 24, pitch = 60;
  for (let i = 0; i <= holes.length; i++) {
    const x = x0 + 30 + i * pitch - 6;
    s += rect(x, 235, 12, 60, C.muted, C.ink, 1.5);
  }
  s += t(x0 + w + 50, 270, 'collimator', { size: 17, weight: 700 }) + t(x0 + w + 50, 290, 'only rays along the holes pass', { size: 14, fill: C.muted });
  // gamma rays from the source: one along a hole, two blocked
  s += ray(sx, 181, sx, 330, C.rust, 3);
  s += line(sx, 181, sx - 95, 232, C.rust, 3) + line(sx, 181, sx + 95, 232, C.rust, 3);
  // crystal
  s += rect(x0, 330, w, 36, C.tealLight, C.tealDark, 2.5) + t(x0 + w + 50, 354, 'scintillator crystal: flash of light', { size: 17, weight: 700 });
  s += dot(sx, 348, C.mustard, 6);
  // photomultiplier tubes
  for (let i = 0; i < 3; i++) {
    const x = x0 + 30 + i * 125;
    s += rect(x, 372, 90, 56, '#d9dfe6', C.ink, 2.5);
  }
  s += t(x0 + w + 50, 405, 'photomultiplier tubes', { size: 17, weight: 700 }) + t(x0 + w + 50, 425, 'photocathode, dynodes, anode', { size: 14, fill: C.muted });
  s += rect(x0, 452, w, 44, C.cream, C.olive, 2.5) + t(x0 + w / 2, 480, 'position logic and computer', { size: 17, weight: 700, anchor: 'middle' });
  s += t(x0 + w + 50, 480, '→ image', { size: 17, weight: 700 });
  s += box(30, 545, 840, 70, ['Gamma camera order: collimator → scintillator crystal → photomultiplier tubes →', 'position logic and computer → image.'], { size: 17, weight: 600, lh: 28 });
  add('01-gamma-camera',
    svg(900, 640, 'The gamma camera', s),
    'Cross-section of a gamma camera below a patient. Gamma rays from the tracer spread in all directions. A collimator with parallel holes lets only rays travelling along a hole through; the others are blocked. The surviving ray strikes a scintillator crystal and makes a flash of light. Photomultiplier tubes detect the flash and position logic with a computer builds the image.',
    'In a gamma camera the collimator passes only rays along its holes, the crystal turns each photon into a flash, photomultiplier tubes detect it and a computer builds the image.',
    '## 3.10.6.3 The gamma camera and photomultiplier tube');
}
