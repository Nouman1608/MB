// Figures for IB DP Business 1.2 Types of business entities.
// Content is the lesson's own definitions; no example numbers.
import { C, t, arrow, fin, box, row } from './_ibdp-business-helpers.mjs';

export const slug = 'ib-dp-business-1-2';

function liability() {
  const o = [];
  const top = box(150, 100, 600, { title: 'The money test', body: 'Debts − money raised from selling business assets = the shortfall', tone: 'cream', size: 18 });
  o.push(top.svg);
  const y = 100 + top.h + 50;
  o.push(arrow(300, 100 + top.h + 3, 255, y - 3, { color: C.rust, marker: 'ahR' }), arrow(600, 100 + top.h + 3, 645, y - 3, { color: C.tealDark, marker: 'ahT' }));
  const r = row(50, y, [395, 395], [
    { title: 'Unlimited liability (sole trader, in general)', body: ['The owner is personally responsible for the shortfall.', 'Savings, car or even home may be at risk.'], tone: 'rust', anchor: 'start' },
    { title: 'Limited liability (company)', body: ['The company is a separate legal entity and owes the debt.', 'The owner loses only the amount invested; creditors bear the rest of the shortfall.'], tone: 'teal', anchor: 'start' },
  ], 10);
  o.push(r.svg);
  return fin('Liability: who pays the shortfall?', o, y + r.h + 34, [
    'Limited liability is not "no risk": the owner can still lose the whole investment.',
    'Partnerships generally share unlimited liability between the partners.',
    'A company exists in law apart from its owners, so it owns assets and owes debts itself.',
  ]);
}

function social() {
  const o = [];
  o.push(t(450, 100, 'A social enterprise trades to meet a social or environmental aim', { size: 19, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(50, 146, 'For-profit social enterprises', { size: 20, weight: 700, fill: C.tealDark }));
  const r1 = row(50, 160, [260, 260, 260], [
    { title: 'Private sector company with a social purpose', body: ['Privately owned; profit is made and partly used for the mission.', 'Tension: investors may push profit over purpose (mission drift).'], tone: 'teal', anchor: 'start', size: 14 },
    { title: 'Public sector company', body: ['Government-owned, run commercially, serving the public interest.', 'Tension: political goals may conflict with efficiency.'], tone: 'cream', anchor: 'start', size: 14 },
    { title: 'Cooperative', body: ['Owned and run by members, often one member, one vote.', 'Tension: democratic decisions can be slow; raising large sums is hard.'], tone: 'blue', anchor: 'start', size: 14 },
  ], 10);
  o.push(r1.svg);
  const y2 = 160 + r1.h + 44;
  o.push(t(50, y2 - 14, 'Non-profit social enterprise', { size: 20, weight: 700, fill: C.rust }));
  const r2 = row(50, y2, [800], [
    { title: 'NGO', body: ['Independent of government; does not distribute profit to owners, so any surplus is kept for the mission.', 'Challenges: funding uncertainty, accountability to donors, and measuring impact.'], tone: 'rust', anchor: 'start' },
  ]);
  o.push(r2.svg);
  return fin('Social enterprises: types in the guide', o, y2 + r2.h + 34, [
    'Cooperatives and public sector companies are grouped by the guide as for-profit social enterprises.',
    'Do not confuse the public sector (government-owned) with a publicly held company (shares traded publicly).',
  ]);
}

export const figures = [
  { name: '01-liability-test', after: '## Liability in numbers', svg: liability(),
    alt: 'Diagram of the liability money test. Debts minus money raised from selling business assets gives the shortfall. With unlimited liability, as for a sole trader in general, the owner is personally responsible for the shortfall. With limited liability in a company, which is a separate legal entity, the owner loses only the amount invested and creditors bear the rest.',
    caption: 'The money test: unlimited liability leaves the shortfall with the owner, limited liability with the creditors.' },
  { name: '02-social-enterprise-groups', after: '## For-profit social enterprises', svg: social(),
    alt: 'Diagram of social enterprises. For-profit: private sector company with a social purpose, public sector company and cooperative, each with a typical tension. Non-profit: the NGO, independent of government, which keeps any surplus for its mission and faces funding uncertainty, accountability and impact measurement challenges.',
    caption: 'Social enterprises: three for-profit types and the non-profit NGO, with the typical tension of each.' },
];
