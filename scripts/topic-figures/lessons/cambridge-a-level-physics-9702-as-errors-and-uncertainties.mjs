import { C, svg, panel, t, rt, ray, dash, dot, line, make, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-errors-and-uncertainties');
export { slug, figures };
{
  let b = panel(30, 100, 840, 430);
  b += t(450, 138, 'Repeated readings on a number line', { size: 19, weight: 700, anchor: 'middle' });
  b += dash(400, 200, 400, 480, C.tealDark, 3) + tag(400, 192, 'true value', { size: 16, fill: C.tealDark });
  const row = (y, title, l1, l2, xs, col) => {
    let s = t(60, y - 50, title, { size: 18, weight: 700 });
    s += line(80, y, 820, y, C.ink, 2.5);
    for (const x of xs) s += dot(x, y, col, 9);
    s += t(60, y + 40, l1, { size: 15 }) + t(60, y + 62, l2, { size: 15 });
    return s;
  };
  b += row(250, 'Precise but inaccurate', 'small scatter,', 'systematic error present', [566, 590, 612, 636, 660], C.rust);
  b += row(410, 'Accurate but imprecise', 'mean near the true value,', 'large scatter', [190, 320, 400, 470, 590], C.blue);
  add('01-precision-and-accuracy-readings',
    svg(900, 560, 'Precision and accuracy', b),
    'Two number lines with a dashed vertical line marking the true value. On the first, five readings are tightly grouped well to the right of the true value. On the second, five readings are widely spread around the true value.',
    'Precise but inaccurate: readings close together but shifted from the true value by a systematic error. Accurate but imprecise: the mean is near the true value but the scatter is large.',
    '## Precision and accuracy');
}
