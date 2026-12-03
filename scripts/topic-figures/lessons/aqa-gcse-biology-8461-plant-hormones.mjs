// AQA GCSE Biology 4.5.4.1: auxin and the three responses (notes table).
import { grid } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-plant-hormones';
export const figures = [{
  name: '01-auxin-responses', after: '## 4.5.4.1 Control and coordination',
  svg: grid('Auxin and the three responses', 'In shoots auxin stimulates growth; in roots it inhibits growth', ['Situation', 'Where auxin collects', 'Effect', 'Result'], [
    ['Shoot lit from one side', 'Shaded side', 'Shaded side elongates faster', 'Bends towards light'],
    ['Shoot on its side', 'Lower side', 'Lower side grows faster', 'Bends upwards'],
    ['Root on its side', 'Lower side', 'Lower side grows more slowly', 'Bends downwards'],
  ], [230, 190, 250, 190], { W: 900, size: 18 }),
  alt: 'A table of three situations. A shoot lit from one side: auxin collects on the shaded side, which elongates faster, so the shoot bends towards the light. A shoot on its side: auxin collects on the lower side, which grows faster, so the shoot bends upwards. A root on its side: auxin collects on the lower side, which grows more slowly, so the root bends downwards.',
  caption: 'Auxin collects on one side of a shoot or root and changes how fast that side grows.',
}];
