// Cambridge A Level Economics 9708, 6.5 Policies to correct current account imbalances: fiscal and monetary routes.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-policies-to-correct-current-account-imbalances';

function routes() {
  const o = [];
  o.push(cap(30, 126, 'Fiscal policy: tax up or spending down', C.tealDark, 19));
  o.push(box(30, 146, 230, 66, ['Fall in', 'disposable income'], { fill: C.cream, size: 16 }));
  o.push(arr(264, 179, 326, 179, 'ink'));
  o.push(t(295, 166, 'x share', { size: 13, anchor: 'middle', weight: 700 }));
  o.push(t(295, 202, 'consumed', { size: 13, anchor: 'middle', weight: 700 }));
  o.push(box(330, 146, 230, 66, ['Fall in', 'consumption'], { fill: C.tealLight, size: 16 }));
  o.push(arr(564, 179, 626, 179, 'ink'));
  o.push(t(595, 166, 'x import', { size: 13, anchor: 'middle', weight: 700 }));
  o.push(t(595, 202, 'share', { size: 13, anchor: 'middle', weight: 700 }));
  o.push(box(630, 146, 240, 66, ['Fall in imports', '(deficit narrows)'], { fill: C.tealLight, size: 16 }));
  o.push(box(30, 232, 840, 54, 'Fall in spending on home output = fall in consumption - fall in imports: lower output and jobs', { fill: C.sand, size: 16 }));

  o.push(cap(30, 330, 'Monetary policy: interest rates up, two routes', C.tealDark, 19));
  o.push(box(30, 372, 150, 60, 'Rates up', { fill: C.cream, size: 18 }));
  o.push(arr(180, 392, 214, 372, 'teal'));
  o.push(arr(180, 412, 214, 450, 'rust'));
  const A = ['C and I down', 'Imports down', 'Account improves'];
  const B = ['Money flows in', 'Currency up', 'X down, M up', 'Account worsens'];
  A.forEach((s, i) => {
    const x = 220 + i * 218;
    o.push(box(x, 344, 190, 54, s, { fill: i === 2 ? C.teal : C.tealLight, size: 15 }));
    if (i < 2) o.push(arr(x + 192, 371, x + 216, 371, 'teal'));
  });
  B.forEach((s, i) => {
    const x = 220 + i * 164;
    o.push(box(x, 420, 140, 54, s, { fill: i === 3 ? C.sand : C.tealLight, size: 15, ink: i === 3 ? C.rust : C.ink }));
    if (i < 3) o.push(arr(x + 142, 447, x + 162, 447, 'rust'));
  });
  o.push(panel(30, 510, 840, 54, '#fff', C.panelEdge));
  o.push(t(450, 543, 'Net effect depends on the size of the appreciation: it can offset the gain from lower imports.', { size: 16, anchor: 'middle', weight: 700 }));
  return svg(900, 590, 'Fiscal and monetary policy and the current account', o.join('\n'));
}

export const figures = [
  { name: '01-fiscal-monetary-routes', after: '## 6.5.2 How each policy affects the current account', svg: routes(),
    alt: 'Two routes. Fiscal policy: a fall in disposable income times the share consumed gives a fall in consumption; times the import share gives a fall in imports; the fall in spending on home output equals the fall in consumption minus the fall in imports, so output and jobs fall. Monetary policy: higher rates cut consumption and investment so imports fall and the account improves, but money flowing in raises the currency, exports fall and imports rise, so the account worsens. The net effect depends on the size of the appreciation.',
    caption: 'Fiscal tightening cuts imports but also home output; higher rates work through two opposing routes.' },
];
