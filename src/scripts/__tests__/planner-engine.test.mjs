// D-286 -- unit tests for the revision-plan scheduler.
// Run: node --experimental-strip-types --test src/scripts/__tests__/planner-engine.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generatePlan, sessionsPerDay, addDays, weekdayIndex, effectiveConfidence, carryOver } from '../planner-engine.ts';

const L = (t) => [{ t, u: `/resources/${t}/` }];
const topic = (slug, confidence = null, difficult = false) => ({
  slug, name: slug.toUpperCase(), confidence, difficult,
  learn: L(`${slug}-guide`), practice: L(`${slug}-practice`), review: L(`${slug}-notes`),
});
const subject = (id, examDate, topics) => ({ id, label: id, examDate, topics, practiceLinks: L(`${id}-mixed`), checklist: `/checklists/${id}/` });
const base = (over = {}) => ({
  start: '2026-10-05', // a Monday
  weekdayMinutes: [60, 60, 60, 60, 60, 120, 0],
  sessionMinutes: 45, breakMinutes: 10, horizonWeeks: 6,
  subjects: [subject('chem', null, [topic('a', 1), topic('b', 3), topic('c', 5)])],
  ...over,
});
const all = (plan) => plan.weeks.flatMap((w) => w.days.flatMap((d) => d.sessions.map((s) => ({ ...s, date: d.date }))));

test('sessionsPerDay applies breaks between sessions', () => {
  assert.equal(sessionsPerDay(60, 45, 10), 1);
  assert.equal(sessionsPerDay(100, 45, 10), 2);
  assert.equal(sessionsPerDay(120, 45, 10), 2);
  assert.equal(sessionsPerDay(0, 45, 10), 0);
  assert.equal(sessionsPerDay(30, 45, 10), 0);
});

test('date helpers', () => {
  assert.equal(addDays('2026-10-31', 1), '2026-11-01');
  assert.equal(weekdayIndex('2026-10-05'), 0); // Monday
  assert.equal(weekdayIndex('2026-10-11'), 6); // Sunday
});

test('difficult caps confidence at 2', () => {
  assert.equal(effectiveConfidence({ confidence: 5, difficult: true }), 2);
  assert.equal(effectiveConfidence({ confidence: null, difficult: false }), 3);
});

test('plan fits available time and never exceeds it', () => {
  const plan = generatePlan(base(), new Date('2026-10-05T08:00:00Z'));
  for (const w of plan.weeks) for (const d of w.days) {
    const cap = sessionsPerDay(base().weekdayMinutes[weekdayIndex(d.date)], 45, 10);
    assert.ok(d.sessions.length <= cap, `${d.date} has ${d.sessions.length} > ${cap}`);
  }
  assert.equal(plan.end, addDays('2026-10-05', 6 * 7 - 1));
  assert.ok(plan.fits);
});

test('weak topic gets learn -> practise -> revise in order, spaced', () => {
  const plan = generatePlan(base(), new Date('2026-10-05T08:00:00Z'));
  const a = all(plan).filter((s) => s.topicSlug === 'a' && !s.round);
  assert.deepEqual(a.slice(0, 4).map((s) => s.kind), ['learn', 'practice', 'review', 'practice']);
  assert.ok(a[1].date >= addDays(a[0].date, 2));
  assert.ok(a[2].date >= addDays(a[1].date, 3));
});

test('weakest topics are scheduled first', () => {
  const plan = generatePlan(base(), new Date('2026-10-05T08:00:00Z'));
  const first = all(plan).find((s) => s.subjectId);
  assert.equal(first.topicSlug, 'a');
});

test('each week with 3+ sessions keeps a catch-up slot', () => {
  const plan = generatePlan(base(), new Date('2026-10-05T08:00:00Z'));
  for (const w of plan.weeks) {
    const n = w.days.reduce((m, d) => m + d.sessions.length, 0);
    if (n >= 3) assert.ok(w.days.some((d) => d.sessions.some((s) => s.kind === 'catchup')), `week ${w.start}`);
  }
});

test('no session for a subject on or after its exam, and the plan ends before the last exam', () => {
  const input = base({ subjects: [subject('chem', '2026-10-20', [topic('a', 2)]), subject('phys', '2026-11-02', [topic('x', 2)])] });
  const plan = generatePlan(input, new Date('2026-10-05T08:00:00Z'));
  assert.equal(plan.end, '2026-11-01');
  for (const s of all(plan)) if (s.subjectId === 'chem') assert.ok(s.date < '2026-10-20');
});

test('final fortnight alternates mixed exam-style practice with topic work', () => {
  const input = base({ subjects: [subject('chem', '2026-10-16', [topic('a', 3), topic('b', 3)])] });
  const plan = generatePlan(input, new Date('2026-10-05T08:00:00Z'));
  const chem = all(plan).filter((s) => s.subjectId);
  assert.ok(chem.some((s) => s.kind === 'mixed'));
  // While topic work is due, mixed practice is every other session.
  const firstFree = chem.findIndex((s, i) => i > 0 && s.kind === 'mixed' && chem[i - 1].kind === 'mixed');
  const working = firstFree === -1 ? chem : chem.slice(0, firstFree);
  for (let i = 1; i < working.length; i++) assert.ok(!(working[i].kind === 'mixed' && working[i - 1].kind === 'mixed'), `${working[i].date}`);
  assert.ok(working.filter((s) => s.kind !== 'mixed').length >= 4, 'topic sessions come first');
  // Never two mixed sessions for one subject on one day.
  const mixedDays = chem.filter((s) => s.kind === 'mixed').map((s) => s.date);
  assert.equal(new Set(mixedDays).size, mixedDays.length);
});

test('final fortnight: with no topic work due, exam-style practice instead of a free slot', () => {
  const input = base({ weekdayMinutes: [60, 60, 60, 60, 60, 60, 60], subjects: [subject('chem', '2026-10-12', [topic('a', 5)])] });
  const plan = generatePlan(input, new Date('2026-10-05T08:00:00Z'));
  const days = new Set(all(plan).filter((s) => s.subjectId === 'chem').map((s) => s.date));
  for (let d = '2026-10-05'; d < '2026-10-12'; d = addDays(d, 1)) if (d !== '2026-10-11') assert.ok(days.has(d), `no session on ${d}`);
});

test('alternates subjects within a day when both have work', () => {
  const input = base({ weekdayMinutes: [110, 110, 110, 110, 110, 0, 0], subjects: [subject('chem', null, [topic('a', 1), topic('b', 1)]), subject('phys', null, [topic('x', 1), topic('y', 1)])] });
  const plan = generatePlan(input, new Date('2026-10-05T08:00:00Z'));
  const d0 = plan.weeks[0].days[0].sessions;
  assert.equal(d0.length, 2);
  assert.notEqual(d0[0].subjectId, d0[1].subjectId);
});

test('reports insufficient time and lists what did not fit', () => {
  const many = Array.from({ length: 30 }, (_, i) => topic(`t${i}`, 1));
  const input = base({ weekdayMinutes: [45, 0, 0, 0, 0, 0, 0], subjects: [subject('chem', '2026-10-30', many)] });
  const plan = generatePlan(input, new Date('2026-10-05T08:00:00Z'));
  assert.equal(plan.fits, false);
  assert.ok(plan.subjects[0].unscheduled.length > 0);
  assert.ok(plan.warnings.some((w) => w.includes('sessions it needs')));
});

test('exam date in the past is refused with a warning, not scheduled', () => {
  const input = base({ subjects: [subject('chem', '2026-09-01', [topic('a')])] });
  const plan = generatePlan(input, new Date('2026-10-05T08:00:00Z'));
  assert.equal(plan.totalSessions, 0);
  assert.ok(plan.warnings[0].includes('not after'));
  // D-332 -- a plan with no plannable subject must not claim to fit.
  assert.equal(plan.subjects.length, 0);
  assert.equal(plan.fits, false);
});

test('no time entered produces a clear warning', () => {
  const plan = generatePlan(base({ weekdayMinutes: [0, 0, 0, 0, 0, 0, 0] }), new Date('2026-10-05T08:00:00Z'));
  assert.equal(plan.totalSessions, 0);
  assert.equal(plan.fits, false);
  assert.ok(plan.warnings.some((w) => w.includes('No study time')));
});

test('course without a topic list gets checklist-based sessions, not invented topics', () => {
  const plan = generatePlan(base({ subjects: [subject('hist', null, [])] }), new Date('2026-10-05T08:00:00Z'));
  const s = all(plan).find((x) => x.subjectId === 'hist');
  assert.match(s.title, /syllabus checklist/i);
});

test('plans are capped at 30 weeks with a warning', () => {
  const plan = generatePlan(base({ subjects: [subject('chem', '2027-08-01', [topic('a')])] }), new Date('2026-10-05T08:00:00Z'));
  assert.equal(plan.weeks.length <= 31, true);
  assert.equal(plan.end, addDays('2026-10-05', 30 * 7 - 1));
  assert.ok(plan.warnings.some((w) => w.includes('30 weeks')));
});

test('a plan made in mid-December reaches a June exam', () => {
  const input = base({ start: '2026-12-16', subjects: [subject('chem', '2027-06-11', [topic('a', 2)]), subject('phys', '2027-05-12', [topic('x', 2)])] });
  const plan = generatePlan(input, new Date('2026-12-16T08:00:00Z'));
  assert.equal(plan.end, '2027-06-10');
  assert.ok(!plan.warnings.some((w) => w.includes('weeks')), plan.warnings.join(' | '));
  assert.ok(all(plan).some((s) => s.subjectId === 'chem' && s.date >= '2027-06-01'));
});

test('deterministic: same input, same plan', () => {
  const a = generatePlan(base(), new Date('2026-10-05T08:00:00Z'));
  const b = generatePlan(base(), new Date('2026-10-05T08:00:00Z'));
  assert.deepEqual(a, b);
});

test('every task links to a real resource or the checklist', () => {
  const plan = generatePlan(base(), new Date('2026-10-05T08:00:00Z'));
  for (const s of all(plan)) if (s.kind !== 'catchup') assert.ok(s.links.length > 0, s.title);
});

test('a subject with an exam date is prioritised over one without', () => {
  const t = Array.from({ length: 10 }, (_, i) => topic(`t${i}`, 2));
  const input = base({ horizonWeeks: 12, subjects: [subject('chem', '2026-10-30', t), subject('phys', null, t.map((x) => ({ ...x, slug: 'p' + x.slug })))] });
  const plan = generatePlan(input, new Date('2026-10-05T08:00:00Z'));
  const firstWeek = plan.weeks[0].days.flatMap((d) => d.sessions).filter((s) => s.subjectId);
  const chem = firstWeek.filter((s) => s.subjectId === 'chem').length;
  const phys = firstWeek.filter((s) => s.subjectId === 'phys').length;
  assert.ok(chem > phys, `chem ${chem} vs phys ${phys}`);
  // The undated subject keeps being planned after the dated exam.
  assert.ok(all(plan).some((s) => s.subjectId === 'phys' && s.date > '2026-10-30'));
});

// Rule 10 -- spare slots: another round of revision, shared evenly, never one topic over and over.
const three = () => {
  const t = (p, n) => Array.from({ length: n }, (_, i) => topic(`${p}${i + 1}`, (i % 5) + 1));
  return base({
    start: '2026-12-16', horizonWeeks: 8, weekdayMinutes: [60, 60, 60, 60, 60, 120, 90],
    subjects: [subject('chemistry', '2027-05-12', t('c', 10)), subject('physics', null, t('p', 8)), subject('biology', '2027-06-11', t('b', 12))],
  });
};

test('spare slots are shared between subjects, not given to the first subject alphabetically', () => {
  const plan = generatePlan(three(), new Date('2026-12-16T08:00:00Z'));
  const extras = all(plan).filter((s) => s.round);
  assert.ok(extras.length > 0);
  const per = new Map();
  for (const s of extras) per.set(s.subjectId, (per.get(s.subjectId) ?? 0) + 1);
  assert.equal(per.size, 3, JSON.stringify([...per]));
  const counts = [...per.values()];
  assert.ok(Math.max(...counts) <= 2 * Math.min(...counts), JSON.stringify([...per]));
  // No topic is revised round after round while others wait.
  const perTopic = new Map();
  for (const s of extras) perTopic.set(`${s.subjectId}/${s.topicSlug}`, (perTopic.get(`${s.subjectId}/${s.topicSlug}`) ?? 0) + 1);
  const topicCounts = [...perTopic.values()];
  assert.ok(Math.max(...topicCounts) - Math.min(...topicCounts) <= 2, JSON.stringify([...perTopic]));
  assert.ok(extras.every((s) => !/\(extra\)/.test(s.title)));
});

test('another round comes only after a topic has all its sessions, and is spaced', () => {
  const plan = generatePlan(three(), new Date('2026-12-16T08:00:00Z'));
  const sessions = all(plan).filter((s) => s.subjectId && s.kind !== 'mixed');
  const byTopic = new Map();
  for (const s of sessions) byTopic.set(`${s.subjectId}/${s.topicSlug}`, [...(byTopic.get(`${s.subjectId}/${s.topicSlug}`) ?? []), s]);
  for (const [key, list] of byTopic) {
    const firstExtra = list.findIndex((s) => s.round);
    if (firstExtra === -1) continue;
    assert.ok(list.slice(firstExtra).every((s) => s.round), `${key}: a needed session after an extra round`);
    for (let i = firstExtra; i < list.length; i++) assert.ok(list[i].date >= addDays(list[i - 1].date, 3), `${key}: ${list[i - 1].date} then ${list[i].date}`);
  }
});

test('a slot with nothing due is left free', () => {
  const input = base({ weekdayMinutes: [60, 60, 60, 60, 60, 60, 60], horizonWeeks: 2, subjects: [subject('chem', null, [topic('a', 5)])] });
  const plan = generatePlan(input, new Date('2026-10-05T08:00:00Z'));
  const chem = all(plan).filter((s) => s.subjectId === 'chem');
  assert.equal(chem[0].date, '2026-10-05');
  assert.ok(!chem.some((s) => s.date === '2026-10-06' || s.date === '2026-10-07'));
  assert.ok(plan.totalSessions < 14);
});

test('making a plan again keeps ticks and edits on sessions that are still there', () => {
  const now = new Date('2026-10-05T08:00:00Z');
  const first = generatePlan(base(), now);
  const ticked = all(first).filter((s) => s.subjectId).slice(0, 6);
  const byId = new Map(first.weeks.flatMap((w) => w.days.flatMap((d) => d.sessions)).map((s) => [s.id, s]));
  ticked.forEach((s) => { byId.get(s.id).done = true; });
  byId.get(ticked[1].id).note = 'Did this one with my teacher';
  // Same inputs, made again two days later: the first two days' sessions are gone.
  const again = generatePlan(base({ start: '2026-10-07' }), now);
  const r = carryOver(first, again);
  const before = ticked.filter((s) => s.date < '2026-10-07').length;
  assert.ok(before > 0 && r.lostTicks >= before, `${r.lostTicks} lost, ${before} before the new start`);
  assert.equal(r.kept + r.lostTicks, 6);
  assert.equal(all(again).filter((s) => s.done).length, r.kept);
  // Made again with the same start: every tick and the edit survive.
  const same = generatePlan(base(), now);
  const r2 = carryOver(first, same);
  assert.deepEqual(r2, { kept: 6, lostTicks: 0, lostEdits: 0 });
  assert.equal(all(same).find((s) => s.id === ticked[1].id)?.note, 'Did this one with my teacher');
  assert.deepEqual(carryOver(null, same), { kept: 0, lostTicks: 0, lostEdits: 0 });
});
