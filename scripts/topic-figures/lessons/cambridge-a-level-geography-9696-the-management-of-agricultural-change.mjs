// Figure for Cambridge A Level Geography 9696, 11.2 The management of agricultural change: China timeline (dates printed in both the guide and the notes).
import { C, svg, tx, timeline } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-the-management-of-agricultural-change';
const W = 900;

function china() {
  const o = [];
  o.push(timeline([
    { x: 110, date: '1958', text: 'Farming organised in large people’s communes.', fill: '#f3d9c8', edge: C.rust, side: 'up' },
    { x: 250, date: '1959–61', text: 'Famine.', fill: '#f3d9c8', edge: C.rust, side: 'down' },
    { x: 400, date: '1978', text: 'Local scale: eighteen households in Xiaogang divide collective land into household plots.', fill: C.cream, edge: C.olive, side: 'up' },
    { x: 530, date: 'Early 1980s', text: 'National scale: the Household Responsibility System spreads.', fill: C.tealLight, edge: C.tealDark, side: 'down' },
    { x: 690, date: '2006', text: 'National agricultural tax abolished.', fill: C.tealLight, edge: C.tealDark, side: 'up' },
    { x: 790, date: '2017', text: 'Further 30-year extension of contracts announced.', fill: C.tealLight, edge: C.tealDark, side: 'down' },
  ], { ay: 300, w: 190 }));
  o.push(tx(450, 560, 'China: from communes to household farming. Ticks are in date order, not to scale.', { size: 14, anchor: 'middle', fill: C.muted }));
  return svg(W, 585, 'China: key dates in agricultural change', o.join('\n'));
}

export const figures = [
  { name: '01-china-timeline', after: '### National scale: from communes to household farming', svg: china(),
    alt: 'Timeline for China. 1958: farming organised in large people’s communes. 1959 to 61: famine. 1978: eighteen households in Xiaogang divide collective land into household plots. Early 1980s: the Household Responsibility System spreads. 2006: national agricultural tax abolished. 2017: a further 30-year extension of contracts announced.',
    caption: 'China’s agricultural change: communes from 1958, Xiaogang in 1978 and national reform from the early 1980s. Ticks are in date order, not to scale.' },
];
