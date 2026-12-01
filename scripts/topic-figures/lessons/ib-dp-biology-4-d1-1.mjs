// IB DP Biology D1.1 DNA replication: predicted and observed DNA bands in the Meselson-Stahl experiment. Facts from the lesson's hypotheses table and worked example.
import { C, svg, panel, t } from '../style.mjs';

export const slug = 'ib-dp-biology-4-d1-1';
const W = 900;

// band: [position 'light'|'mid'|'heavy'|'between|intermediate|and light', thickness]
const Y = { light: 24, between: 44, mid: 66, heavy: 108 };
const tube = (cx, y0, bands, col) => {
  let s = `<rect x="${cx - 34}" y="${y0}" width="68" height="140" rx="10" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`;
  for (const [pos, th, label] of bands) {
    const by = y0 + Y[pos];
    s += `<rect x="${cx - 28}" y="${by - th / 2}" width="56" height="${th}" rx="3" fill="${col}"/>`;
    label.split('|').forEach((ln, k, a) => { s += t(cx + 40, by + 5 + (k - (a.length - 1) / 2) * 17, ln, { size: 14, anchor: 'start', fill: C.muted }); });
  }
  return s;
};

function ms() {
  const o = [];
  o.push(t(30, 214, 'After 1', { size: 18, weight: 700 }), t(30, 238, 'round', { size: 18, weight: 700 }));
  o.push(t(30, 394, 'After 2', { size: 18, weight: 700 }), t(30, 418, 'rounds', { size: 18, weight: 700 }));
  const colX = [215, 400, 585, 770];
  const heads = [['Conservative', C.rust], ['Semi-conservative', C.tealDark], ['Dispersive', C.olive], ['Observed result', C.blue]];
  heads.forEach(([h, col], i) => {
    o.push(`<rect x="${colX[i] - 88}" y="120" width="176" height="44" rx="10" fill="${col}"/>`);
    o.push(t(colX[i], 149, h, { size: 18, weight: 700, fill: '#ffffff', anchor: 'middle' }));
  });
  const cells = [
    // round 1
    [[['light', 12, 'light'], ['heavy', 12, 'heavy']], [['mid', 12, 'intermediate']], [['mid', 12, 'intermediate']], [['mid', 12, 'intermediate']]],
    // round 2
    [[['light', 20, 'light (3)'], ['heavy', 7, 'heavy (1)']], [['light', 12, 'light (1)'], ['mid', 12, 'intermediate (1)']], [['between', 12, 'between|intermediate|and light']], [['light', 12, 'light (1)'], ['mid', 12, 'intermediate (1)']]],
  ];
  const cols = [C.rust, C.tealDark, C.olive, C.blue];
  cells.forEach((row, r) => {
    const y0 = r === 0 ? 190 : 370;
    row.forEach((bands, i) => {
      o.push(`<rect x="${colX[i] - 90}" y="${y0 - 14}" width="180" height="170" rx="12" fill="${i === 3 ? '#e8eef7' : '#ffffff'}" stroke="${C.panelEdge}" stroke-width="2"/>`);
      o.push(tube(colX[i] - 52, y0, bands, cols[i]));
    });
  });
  const verdict = [['Ruled out by round 1', C.rust, C.rust], ['Fits both results', C.tealDark, C.tealDark], ['Ruled out by round 2', C.olive, C.olive], ['DNA grown in ¹⁵N,', C.blue, C.blue]];
  verdict.forEach(([v, col], i) => {
    o.push(`<rect x="${colX[i] - 90}" y="566" width="180" height="62" rx="10" fill="#ffffff" stroke="${col}" stroke-width="2.5"/>`);
    if (i < 3) o.push(t(colX[i], 604, v, { size: 16, weight: 700, fill: col, anchor: 'middle' }));
    else { o.push(t(colX[i], 592, 'DNA grown in ¹⁵N,', { size: 16, weight: 700, fill: col, anchor: 'middle' }), t(colX[i], 614, 'then copied in ¹⁴N', { size: 16, weight: 700, fill: col, anchor: 'middle' })); }
  });
  o.push(t(450, 664, 'Heavier DNA settles lower in the caesium chloride gradient. Brackets: relative amount of each band.', { size: 15, fill: C.muted, anchor: 'middle' }));
  return svg(W, 700, 'Meselson–Stahl: which model fits?', o.join('\n'), 'Predicted bands for each model compared with the observed bands');
}

export const figures = [
  { name: '01-meselson-stahl-bands', after: '## Semi-conservative replication and its evidence (D1.1.2)', svg: ms(),
    alt: 'Centrifuge tubes show DNA bands for three models and the observed result. After one round: conservative predicts a heavy and a light band; semi-conservative and dispersive both predict one intermediate band; the observed result is one intermediate band, which rules out conservative. After two rounds: conservative predicts heavy and light bands in the ratio 1 to 3; semi-conservative predicts intermediate and light bands in the ratio 1 to 1; dispersive predicts one band between intermediate and light; the observed result is intermediate and light bands of equal intensity, which rules out dispersive and fits only semi-conservative.',
    caption: 'One round rules out conservative replication and two rounds rule out dispersive replication, leaving semi-conservative.' },
];
