// Figures for Edexcel IGCSE Biology 4BI1, Cloning (5.17B to 5.20B). Numbers are the lesson's own.
// Bars: shoots per 4-week cycle at 6 per shoot (6, 36, 216, 1296, 7776, 46 656) against the 10 000 target.
import { C, svg, t, arrow } from '../style.mjs';
import { line, rect, note, dash } from '../shapes.mjs';

export const slug = 'edexcel-igcse-biology-4bi1-cloning';
const W = 900;
const wrap = (s, n) => { const out = []; let ln = ''; s.split(' ').forEach((w) => { if ((ln + ' ' + w).trim().length > n) { out.push(ln.trim()); ln = w; } else ln += ' ' + w; }); out.push(ln.trim()); return out; };
const lines = (x, y, arr, o = {}, lh = 20) => arr.map((s, i) => t(x, y + i * lh, s, o)).join('');

// A card: heading + wrapped body, centred in a box.
function card(x, y, w, h, head, body, fill, edge, n = 28) {
  const b = wrap(body, n);
  return rect(x, y, w, h, fill, edge, 3.5, 14) + t(x + w / 2, y + 30, head, { size: 17, weight: 700, anchor: 'middle', fill: edge }) +
    lines(x + w / 2, y + 56, b, { size: 14, anchor: 'middle' }, 19);
}

// Snake flow of six steps, three per row; returns { s, bottom }.
function flow(steps, y0, fill, edge) {
  const o = [];
  const xs = [40, 335, 630], w = 230, h = 150, gap = 150;
  steps.forEach((st, i) => {
    const row = Math.floor(i / 3), col = i % 3;
    const x = xs[row % 2 === 0 ? col : 2 - col];
    const y = y0 + row * (h + 40);
    o.push(card(x, y, w, h, `${i + 1}. ${st[0]}`, st[1], fill, edge, 27));
    if (col < 2) {
      const nx = xs[row % 2 === 0 ? col + 1 : 1 - col];
      if (row % 2 === 0) o.push(arrow(x + w + 3, y + h / 2, nx - 3, y + h / 2, { w: 3 }));
      else o.push(arrow(x - 3, y + h / 2, nx + w + 3, y + h / 2, { w: 3 }));
    } else if (i < steps.length - 1) {
      o.push(arrow(x + w / 2, y + h + 3, x + w / 2, y + h + 37, { w: 3 }));
    }
  });
  return { s: o.join('\n'), bottom: y0 + Math.ceil(steps.length / 3) * (h + 40) - 40 };
}

// ---------- 1. Micropropagation stages ----------
function micro() {
  const f = flow([
    ['Choose the parent', 'Select a plant with the desired characteristics, for example high yield or disease resistance'],
    ['Take explants', 'Cut small pieces of tissue, often from a shoot tip, where cells are actively dividing'],
    ['Sterilise', 'No bacteria or fungi: aseptic technique for the explants, equipment and containers'],
    ['Culture in vitro', 'Place on sterile nutrient medium such as agar jelly with sugars, minerals and growth substances'],
    ['Growth', 'Cells divide by mitosis; changed growth substances give plantlets with shoots and roots'],
    ['Transfer', 'Move plantlets to compost, acclimatise them, then grow on to full size'],
  ], 110, C.tealLight, C.tealDark);
  const n = note(40, f.bottom + 30, 820, [
    'Every plant is made by mitosis, so every plant has the same genes as the parent.',
    'One explant, 4 shoots per 4-week cycle: 4⁵ = 1024 plantlets after 5 cycles (20 weeks).',
    ['Leave out aseptic technique and you lose a mark: microorganisms ruin the culture.', { fill: C.tealDark }],
  ]);
  return svg(W, f.bottom + 30 + n.height + 40, 'Micropropagation: from one explant to many plants', f.s + n.svg);
}

// ---------- 2. Shoots per cycle against the target ----------
function growth() {
  const o = [];
  const x0 = 190, k = 112, rowH = 52, y0 = 158;
  o.push(t(450, 108, 'Shoots after each 4-week cycle (6 new shoots from each shoot)', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(450, 130, 'Bar length is on a log scale, so each step of ×10 is the same distance', { size: 14, anchor: 'middle', fill: C.muted }));
  const vals = [6, 36, 216, 1296, 7776, 46656];
  const lbl = ['6', '36', '216', '1296', '7776', '46 656'];
  const tx = x0 + 4 * k;
  vals.forEach((v, i) => {
    const y = y0 + 14 + i * rowH, len = Math.log10(v) * k + 20;
    const over = v >= 10000;
    o.push(t(x0 - 14, y + 26, `${i + 1} cycle${i ? 's' : ''}`, { size: 16, weight: 700, anchor: 'end' }));
    o.push(rect(x0, y, len, 36, over ? C.cream : C.tealLight, over ? C.olive : C.tealDark, 3, 5));
    o.push(i === 4 ? t(x0 + len - 12, y + 26, `6⁵ = 7776`, { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }) : t(x0 + len + 12, y + 26, `6${['¹', '²', '³', '⁴', '⁵', '⁶'][i]} = ${lbl[i]}`, { size: 16, weight: 700, fill: over ? C.olive : C.tealDark }));
  });
  const bottom = y0 + 14 + 6 * rowH;
  o.push(line(x0, y0 + 4, x0, bottom - 4, C.ink, 3));
  o.push(dash(tx + 20, y0 + 6, tx + 20, bottom, C.rust, 3));
  o.push(t(tx + 20, y0 - 2, 'target: 10 000', { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(40, bottom + 20, 820, [
    'The nursery needs 10 000 plantlets from one explant.',
    '5 cycles give 7776, which is not enough; 6 cycles give 46 656, which is.',
    ['6 cycles × 4 weeks = 24 weeks. Starting with more than one explant would shorten this.', { fill: C.tealDark }],
  ]);
  return svg(W, bottom + 20 + n.height + 40, 'How many cycles to reach 10 000 plantlets?', o.join('\n') + n.svg);
}

// ---------- 3. Dolly: nuclear transfer ----------
function dolly() {
  const o = [];
  o.push(card(40, 110, 230, 130, 'Donor cell', 'Udder cell of a Finn Dorset sheep. Its nucleus is diploid: the full set of genes', C.cream, C.olive, 26));
  o.push(card(40, 270, 230, 130, 'Egg cell', 'From a Scottish Blackface sheep. Its nucleus is removed (enucleated)', C.tealLight, C.tealDark, 26));
  o.push(card(335, 170, 230, 160, 'Fusion', 'Donor nucleus goes into the enucleated egg. A mild electric shock fuses them and starts division', '#ffffff', C.blue, 26));
  o.push(card(630, 110, 230, 130, 'Embryo', 'The cell divides by mitosis to form a ball of cells', '#ffffff', C.blue, 26));
  o.push(card(630, 270, 230, 130, 'Surrogate mother', 'Embryo placed in the uterus of a Scottish Blackface sheep', C.tealLight, C.tealDark, 26));
  o.push(arrow(273, 175, 332, 225, { w: 3 }));
  o.push(arrow(273, 335, 332, 275, { w: 3 }));
  o.push(arrow(568, 250, 627, 190, { w: 3 }));
  o.push(arrow(745, 243, 745, 267, { w: 3 }));
  o.push(arrow(745, 403, 745, 440, { w: 3, color: C.olive, marker: 'ahO' }));
  o.push(rect(300, 440, 560, 80, '#f7ecc4', C.olive, 3.5, 14));
  o.push(t(580, 474, 'Dolly is born', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(580, 502, 'Genetically identical to the donor: her nucleus came from the donor cell', { size: 15, anchor: 'middle' }));
  const n = note(40, 550, 820, [
    'All of Dolly’s genes came from the transferred nucleus.',
    'The egg donor supplied the cytoplasm; the surrogate supplied only the uterus.',
    ['Not haploid: the nucleus is diploid, taken from a body cell.', { fill: C.tealDark }],
  ]);
  return svg(W, 550 + n.height + 40, 'Cloning a mammal: the Dolly method', o.join('\n') + n.svg);
}

// ---------- 4. Transgenic clones ----------
function transgenic() {
  const f = flow([
    ['Insert the gene', 'The human gene for the protein is put into a sheep cell by genetic engineering'],
    ['Switch it on in milk', 'The gene is arranged to be active in the mammary gland, so the protein is made in the milk'],
    ['Nuclear transfer', 'Nucleus of the modified cell goes into an enucleated egg, as in the Dolly method; embryo to a surrogate'],
    ['Transgenic clone', 'The offspring is born: all of its cells carry the human gene'],
    ['Harvest', 'The animal makes the human protein in its milk, which is extracted and purified'],
    ['Make a herd', 'Cloning more animals from the same cells gives identical animals, each making the protein'],
  ], 110, C.cream, C.olive);
  const n = note(40, f.bottom + 30, 820, [
    'Genetic engineering is difficult and does not work every time.',
    'Once it works in one cell, cloning copies it: a whole flock makes the protein.',
    ['A clone has the same genes as its parent. A transgenic animal also carries a gene from another species.', { fill: C.tealDark }],
  ]);
  return svg(W, f.bottom + 30 + n.height + 40, 'Cloned transgenic animals making a human protein', f.s + n.svg);
}

export const figures = [
  { name: '01-micropropagation', after: '## 5.17B Micropropagation (tissue culture)', svg: micro(),
    alt: 'Six-step flow from choosing a parent plant to transferring plantlets to compost.',
    caption: 'The six stages of micropropagation, from parent plant to full-size plants.' },
  { name: '02-plantlet-numbers', after: '## 5.18B Why micropropagation is used commercially', svg: growth(),
    alt: 'Bars for 6, 36, 216, 1296, 7776 and 46 656 shoots after 1 to 6 cycles, with a line at the 10 000 target.',
    caption: 'Six cycles are needed to pass 10 000 plantlets when each shoot gives 6 new shoots per cycle.' },
  { name: '03-dolly', after: '## 5.19B Cloning mammals: Dolly the sheep', svg: dolly(),
    alt: 'Flow showing a donor cell nucleus placed in an enucleated egg, fused, grown to an embryo and carried by a surrogate to give Dolly.',
    caption: 'Nuclear transfer: Dolly is genetically identical to the donor of the nucleus.' },
  { name: '04-transgenic-clones', after: '## 5.20B Cloned transgenic animals and human proteins', svg: transgenic(),
    alt: 'Six-step flow from inserting a human gene into a sheep cell to a herd of cloned animals making the protein in milk.',
    caption: 'How cloned transgenic animals produce a human protein in their milk.' },
];
