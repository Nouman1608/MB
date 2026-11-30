// Figures for IB DP Psychology (2027) Neurotransmission. Facts are the lesson's own.
import { C, svg, t, tl, arrow, badge } from '../style.mjs';
import { rect, note, dot } from '../shapes.mjs';

export const slug = 'ib-dp-psychology-2027-neurotransmission';
const W = 900;
const wrap = (s, n) => { const out = []; let l = ''; for (const x of s.split(' ')) { if ((l + ' ' + x).trim().length > n) { out.push(l.trim()); l = x; } else l += ' ' + x; } if (l.trim()) out.push(l.trim()); return out; };
const cpl = (w, size) => Math.floor((w - 8) / (0.58 * size));

function synapse() {
  const o = [];
  // presynaptic neuron
  o.push(rect(30, 105, 440, 125, C.tealLight, C.tealDark, 3, 14));
  o.push(t(45, 132, 'Presynaptic neuron', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(arrow(45, 160, 200, 160, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  o.push(t(45, 188, 'action potential', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(badge(228, 160, 13, '1'));
  [290, 350, 410].forEach((x) => {
    o.push(`<circle cx="${x}" cy="190" r="22" fill="#ffffff" stroke="${C.tealDark}" stroke-width="2.5"/>`);
    [-7, 0, 7].forEach((d) => o.push(`<circle cx="${x + d}" cy="${190 + (d ? 4 : -4)}" r="3.5" fill="${C.rust}"/>`));
  });
  o.push(t(350, 132, 'vesicles', { size: 14, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(badge(420, 130, 13, '2'));
  // cleft
  o.push(rect(30, 232, 440, 50, '#f4f6f6', C.panelEdge, 1.5, 0));
  o.push(t(45, 262, 'Synaptic cleft', { size: 15, weight: 700, fill: C.muted }));
  [295, 325, 355].forEach((x) => {
    o.push(`<circle cx="${x}" cy="252" r="5.5" fill="${C.rust}"/>`);
    o.push(arrow(x, 259, x, 281, { color: C.rust, marker: 'ahR', w: 2 }));
  });
  o.push(arrow(190, 282, 190, 236, { color: C.blue, w: 3 }));
  o.push(t(204, 262, 'reuptake', { size: 14, weight: 700, fill: C.blue }));
  o.push(t(455, 252, 'enzymes', { size: 14, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(455, 272, 'break down', { size: 14, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(badge(486, 256, 13, '5', '#dfe9f6'));
  // postsynaptic
  o.push(rect(30, 282, 440, 110, C.cream, C.olive, 3, 14));
  [295, 325, 355].forEach((x) => o.push(rect(x - 14, 282, 28, 14, '#ffffff', C.olive, 2.5, 3)));
  o.push(t(45, 322, 'Postsynaptic neuron', { size: 16, weight: 700, fill: C.olive }));
  o.push(t(300, 350, 'receptors', { size: 14, weight: 700, fill: C.olive }));
  o.push(badge(410, 342, 13, '3'));
  o.push(t(45, 352, 'fires more or less often', { size: 14 }));
  o.push(badge(45 + 215, 378, 13, '4'));
  o.push(t(45, 382, 'excitatory or inhibitory', { size: 14 }));
  // step list
  const steps = [
    ['Action potential', 'An electrical impulse travels along the axon to the axon terminal.'],
    ['Release', 'Vesicles fuse with the membrane and release neurotransmitter into the cleft.'],
    ['Binding', 'Molecules bind to receptors on the postsynaptic neuron, like keys in locks.'],
    ['Effect', 'Excitatory (more likely to fire) or inhibitory (less likely to fire).'],
    ['Ending the signal', 'Reuptake through transporter proteins, or breakdown by enzymes.'],
  ];
  steps.forEach(([a, b], i) => {
    const y = 108 + i * 82;
    o.push(badge(545, y + 14, 13, String(i + 1)));
    o.push(t(570, y + 20, a, { size: 17, weight: 700 }));
    o.push(tl(570, y + 40, wrap(b, 38), { size: 14, fill: C.muted }, 18));
  });
  const n = note(20, 540, 860, [
    'Neurotransmission is the chemical stage of neuron-to-neuron communication',
    'A neurotransmitter crosses the synaptic cleft: it does not travel along the neuron.',
    'Whether the postsynaptic neuron fires depends on the sum of excitatory and inhibitory inputs.',
  ]);
  o.push(n.svg);
  return svg(W, 540 + n.height + 30, 'The five steps of neurotransmission', o.join('\n'));
}

function drugs() {
  const o = [];
  const rows = [
    ['Agonist', 'Mimics or boosts a neurotransmitter\'s effect', 'Nicotine acts on acetylcholine receptors', C.tealLight, C.tealDark],
    ['Antagonist', 'Blocks a receptor so the neurotransmitter cannot act', 'Some antipsychotic drugs block dopamine receptors', '#f3d9c8', C.rust],
    ['Reuptake inhibitor', 'Blocks removal from the cleft so the neurotransmitter acts for longer', 'SSRIs (serotonin); cocaine blocks dopamine reuptake', '#dfe9f6', C.blue],
    ['Precursor', 'Supplies the raw material for making the neurotransmitter', 'L-DOPA is converted to dopamine in Parkinson\'s disease treatment', C.cream, C.olive],
    ['Enhancer of inhibition', 'Increases the effect of an inhibitory transmitter', 'Benzodiazepines enhance GABA\'s effect', '#e6efd8', C.grass],
  ];
  o.push(t(40, 118, 'Type of action', { size: 14, weight: 700, fill: C.muted }));
  o.push(t(250, 118, 'What it does', { size: 14, weight: 700, fill: C.muted }));
  o.push(t(590, 118, 'Example', { size: 14, weight: 700, fill: C.muted }));
  rows.forEach(([a, b, c, f, e], i) => {
    const y = 128 + i * 66;
    o.push(rect(20, y, 860, 58, f, e, 2.5, 12));
    o.push(tl(36, a.length > 14 ? y + 24 : y + 35, a.length > 14 ? wrap(a, 14) : [a], { size: 16, weight: 700, fill: e }, 19));
    o.push(tl(250, b.length > 36 ? y + 25 : y + 35, wrap(b, 38), { size: 14.5 }, 19));
    o.push(tl(590, c.length > 36 ? y + 25 : y + 35, wrap(c, 36), { size: 14.5 }, 19));
  });
  const n = note(20, 475, 860, [
    'Worked example: SSRIs',
    'They block the transporters that return serotonin to the presynaptic neuron.',
    'More serotonin stays in the cleft, so postsynaptic receptors are stimulated more.',
    'Mood effects take weeks, so "low serotonin causes low mood" is too simple (Moncrieff et al., 2022).',
  ]);
  o.push(n.svg);
  return svg(W, 475 + n.height + 30, 'Where drugs act on the synapse', o.join('\n'));
}

function systems() {
  const o = [];
  const cols = [[20, 'Neurotransmitters', C.tealLight, C.tealDark], [460, 'Hormones', C.cream, C.olive]];
  const rows = [
    ['Released', ['By neurons, at synapses', 'By glands, into the blood']],
    ['Route', ['Cross a gap of a few nanometres', 'Act on distant targets']],
    ['Timing', ['Milliseconds, then reuptake or breakdown', 'Act over seconds to hours']],
  ];
  cols.forEach(([x, name, f, e], ci) => {
    o.push(rect(x, 105, 420, 42, f, e, 3, 10));
    o.push(t(x + 210, 134, name, { size: 20, weight: 700, anchor: 'middle', fill: e }));
    rows.forEach(([lab, vals], i) => {
      const y = 158 + i * 66;
      o.push(rect(x, y, 420, 58, '#ffffff', e, 2.5, 10));
      o.push(t(x + 14, y + 22, lab, { size: 13, weight: 700, fill: C.muted }));
      o.push(tl(x + 14, y + 42, wrap(vals[ci], 52), { size: 15 }, 18));
    });
  });
  o.push(rect(20, 365, 860, 92, '#dfe9f6', C.blue, 3, 14));
  o.push(t(450, 392, 'Where the systems overlap', { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(450, 420, 'Noradrenaline is a neurotransmitter in the brain and, as adrenaline, a hormone in the stress response.', { size: 15, anchor: 'middle' }));
  o.push(t(450, 444, 'Stress triggers the HPA axis to release cortisol, which changes the sensitivity of serotonin and dopamine systems.', { size: 15, anchor: 'middle' }));
  const n = note(20, 485, 860, [
    'Compare the two chemical messenger systems when you revise',
    'Hormones are carried in the blood; neurotransmitters are released at synapses.',
    'The overlap makes it hard to blame a single chemical for a behaviour.',
  ]);
  o.push(n.svg);
  return svg(W, 485 + n.height + 30, 'Neurotransmitters and hormones compared', o.join('\n'));
}

export const figures = [
  { name: '01-five-steps', after: '## The process of neurotransmission', svg: synapse(),
    alt: 'Diagram of a synapse with five numbered steps: an action potential reaches the presynaptic terminal, vesicles release neurotransmitter into the synaptic cleft, molecules bind to receptors on the postsynaptic neuron, the neuron becomes more or less likely to fire, and the signal ends by reuptake or enzyme breakdown.',
    caption: 'Neurotransmission in five steps.' },
  { name: '02-drug-actions', after: '## How drugs and treatments change neurotransmission', svg: drugs(),
    alt: 'Five types of drug action on neurotransmission with examples: agonist (nicotine), antagonist (some antipsychotic drugs), reuptake inhibitor (SSRIs, cocaine), precursor (L-DOPA) and enhancer of inhibition (benzodiazepines).',
    caption: 'Each type of drug action changes a different part of the process.' },
  { name: '03-neurotransmitters-and-hormones', after: '## Neurotransmitters, hormones and the wider system', svg: systems(),
    alt: 'Comparison of neurotransmitters (released by neurons at synapses, crossing a gap of a few nanometres, lasting milliseconds) and hormones (released by glands into the blood, acting on distant targets over seconds to hours), with noradrenaline and the HPA axis as examples of overlap.',
    caption: 'Neurotransmitters and hormones differ in route and timing but overlap.' },
];
