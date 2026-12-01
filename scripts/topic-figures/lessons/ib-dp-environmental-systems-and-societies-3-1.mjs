// IB DP ESS 3.1 Biodiversity and evolution: the five mass extinctions on a time line (dates and causes as in guide and notes).
import { C, svg, panel, t } from '../style.mjs';
import { box, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-3-1';

const X = (ma) => 60 + ((500 - ma) / 500) * 780;

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 480));
  const ay = 350;
  o.push(`<line x1="60" y1="${ay}" x2="850" y2="${ay}" stroke="${C.ink}" stroke-width="4"/>`);
  [500, 400, 300, 200, 100, 0].forEach((m) => {
    o.push(`<line x1="${X(m)}" y1="${ay - 8}" x2="${X(m)}" y2="${ay + 8}" stroke="${C.ink}" stroke-width="3"/>`);
    o.push(t(X(m), ay - 18, String(m), { size: 15, fill: C.muted, anchor: 'middle' }));
  });
  o.push(t(850, ay + 36, 'Millions of years ago (Ma)', { size: 16, weight: 700, anchor: 'end' }));
  const ev = [
    { ma: 444, name: 'End-Ordovician', why: ['glaciation,', 'sea-level fall'], up: true },
    { ma: 372, name: 'Late Devonian', why: ['ocean oxygen loss,', 'climate change'], up: false },
    { ma: 252, name: 'End-Permian', why: ['Siberian Traps volcanism;', 'largest known'], up: true },
    { ma: 201, name: 'End-Triassic', why: ['volcanism as', 'Pangaea split'], up: false },
    { ma: 66, name: 'End-Cretaceous', why: ['asteroid impact', '(plus volcanism)'], up: true },
  ];
  ev.forEach((e) => {
    const x = X(e.ma);
    const bx = Math.min(Math.max(x - 90, 32), 868 - 180);
    const y = e.up ? 140 : 420;
    o.push(`<line x1="${x}" y1="${e.up ? y + 100 : ay + 8}" x2="${x}" y2="${e.up ? ay - 8 : y}" stroke="${C.rust}" stroke-width="3"/>`);
    o.push(`<circle cx="${x}" cy="${ay}" r="9" fill="${C.rust}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(box(bx, y, 180, 100, [[e.name, { weight: 700 }], [`about ${e.ma} Ma`, { size: 15, fill: C.muted }], ...e.why.map((w) => [w, { size: 15 }])], { fill: e.name === 'End-Permian' ? F.rose : F.cream, size: 17, lh: 21 }));
  });
  o.push(t(450, 556, 'Present: caused by one species, over centuries; recovery after past events took millions of years.', { size: 15, fill: C.muted, anchor: 'middle' }));
  return svg(900, 620, 'The five mass extinctions', o.join('\n'), 'Approximate dates and main causes');
}

export const figures = [
  { name: '01-mass-extinctions', after: '## The five mass extinctions', svg: fig(),
    alt: 'A time line in millions of years ago. End-Ordovician about 444 Ma: glaciation and sea-level fall. Late Devonian about 372 Ma: ocean oxygen loss and climate change. End-Permian about 252 Ma: Siberian Traps volcanism, the largest known. End-Triassic about 201 Ma: volcanism as Pangaea split. End-Cretaceous about 66 Ma: asteroid impact plus volcanism.',
    caption: 'The five mass extinctions, with approximate dates and the main causes given in the notes.' },
];
