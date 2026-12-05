// Hard disk against SSD (revision notes, "Hard disk against SSD").
import { C, svg } from '../style.mjs';
import { W, table } from '../_oxa-cs-helpers.mjs';

export const slug = 'oxfordaqa-a-level-computer-science-9645-secondary-storage';
const rows = [
  ['Access speed', 'Slower', 'Faster'],
  ['Cost per GB', 'Lower', 'Higher'],
  ['Moving parts', 'Yes', 'No'],
  ['Robust when moved', 'Less', 'More'],
  ['Noise and power', ['Noisier,', 'more power'], ['Silent,', 'less power']],
  ['Best for', ['Bulk storage, archives,', 'backups, large media', 'libraries'], ['Laptops, phones, system', 'drives, servers needing', 'fast random access']],
];
const body = table(40, 130, [240, 290, 290], [['Feature', 'Hard disk', 'SSD'], ...rows], { rh: 80, size: 19, aligns: ['l', 'c', 'c'], bold: (r, c) => c === 0 });
export const figures = [{
  name: '01-hard-disk-v-ssd',
  after: '## Comparing hard disks and SSDs',
  svg: svg(W, 130 + 80 * 7 + 40, 'Hard disk against SSD', body),
  alt: 'Comparison table. Access speed: hard disk slower, SSD faster. Cost per GB: hard disk lower, SSD higher. Moving parts: hard disk yes, SSD no. Robust when moved: hard disk less, SSD more. Noise and power: hard disk noisier and more power, SSD silent and less power. Best for: hard disk bulk storage, archives, backups and large media libraries; SSD laptops, phones, system drives and servers needing fast random access.',
  caption: 'A hard disk gives lower cost per GB and bulk capacity; an SSD is faster, has no moving parts and uses less power.',
}];
