// D-561 -- the admissions log, against real SQLite (node:sqlite) with the migration applied.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  insertEnquiry, applyAction, monthlyReport, listRecords, toCsv, isUkCountry,
  claimBookingSend, releaseBookingSend, getRecord,
} from '../admissions.ts';
import { admissionsTestDb } from './sqlite-d1.mjs';

const setup = await admissionsTestDb();
const skip = setup ? false : 'node:sqlite is not available in this Node version';

const form = (id, extra = {}) => ({
  enquiryId: id, createdAt: '2026-12-11T10:00:00.000Z', channel: 'form',
  course: 'aqa/a-level/chemistry', qualification: 'a-level', board: 'aqa', format: 'one-to-one',
  country: 'United Kingdom', source: 'resource', resourceId: 'aqa-7405-checklist', placement: 'top',
  attribution: 'AQA 7405 checklist / top', ...extra,
});

test('isUkCountry reads the country typed on the enquiry', () => {
  for (const c of ['United Kingdom', 'UK', 'u.k.', 'England', 'scotland', ' Wales ', 'Northern Ireland', 'Great Britain', 'GB']) assert.equal(isUkCountry(c), true, c);
  for (const c of ['Pakistan', 'United States', 'Ukraine', '', null, undefined, 'New England']) assert.equal(isUkCountry(c), false, String(c));
});

test('a form enquiry is saved once, with its attribution, and the attribution cannot be changed', { skip }, async () => {
  const { db, raw } = await admissionsTestDb();
  assert.equal(await insertEnquiry(db, form('MB-261211-AAAAAA')), true);
  assert.equal(await insertEnquiry(db, form('MB-261211-AAAAAA', { placement: 'bottom' })), false, 'same ID is not overwritten');
  const rec = await getRecord(db, 'MB-261211-AAAAAA');
  assert.equal(rec.is_uk, 1);
  assert.equal(rec.placement, 'top');
  assert.equal(rec.status, 'requested');
  assert.throws(() => raw.prepare("UPDATE admissions_enquiries SET placement = 'bottom' WHERE enquiry_id = 'MB-261211-AAAAAA'").run(), /cannot be changed/);
  assert.throws(() => raw.prepare("UPDATE admissions_enquiries SET attribution = 'x'").run(), /cannot be changed/);
  assert.equal((await getRecord(db, 'MB-261211-AAAAAA')).attribution, 'AQA 7405 checklist / top');
});

test('confirm, reschedule, attended: one booking, attribution kept, every step logged', { skip }, async () => {
  const { db, raw } = await admissionsTestDb();
  await insertEnquiry(db, form('MB-261211-BBBBBB', { placement: 'bottom', attribution: 'AQA 7405 checklist / bottom' }));
  const id = 'MB-261211-BBBBBB';

  const noTime = await applyAction(db, { enquiryId: id, action: 'confirm', now: '2026-12-12T09:00:00.000Z' });
  assert.equal(noTime.ok, false);
  const early = await applyAction(db, { enquiryId: id, action: 'attended', now: '2026-12-12T09:00:00.000Z' });
  assert.equal(early.ok, false, 'cannot attend before confirming');

  const c = await applyAction(db, { enquiryId: id, action: 'confirm', trialAt: '2026-12-15T17:00:00.000Z', bookingRef: 'CAL-1', now: '2026-12-12T09:00:00.000Z' });
  assert.equal(c.ok, true);
  assert.equal(c.bookingConfirmedNow, true);
  assert.equal(c.record.status, 'confirmed');

  const again = await applyAction(db, { enquiryId: id, action: 'confirm', trialAt: '2026-12-16T17:00:00.000Z', now: '2026-12-12T10:00:00.000Z' });
  assert.equal(again.ok, false);
  assert.equal(again.status, 409);

  const r = await applyAction(db, { enquiryId: id, action: 'reschedule', trialAt: '2026-12-17T18:00:00.000Z', now: '2026-12-13T09:00:00.000Z' });
  assert.equal(r.ok, true);
  assert.equal(r.bookingConfirmedNow, false);
  assert.equal(r.record.reschedule_count, 1);
  assert.equal(r.record.trial_at, '2026-12-17T18:00:00.000Z');
  assert.equal(r.record.confirmed_at, '2026-12-12T09:00:00.000Z', 'reschedule keeps the first confirmation');
  assert.equal(r.record.placement, 'bottom');

  const a = await applyAction(db, { enquiryId: id, action: 'attended', now: '2026-12-17T19:00:00.000Z' });
  assert.equal(a.ok, true);
  assert.equal(a.record.status, 'attended');
  assert.equal(a.record.attribution, 'AQA 7405 checklist / bottom');

  const events = raw.prepare('SELECT action FROM admissions_events WHERE enquiry_id = ? ORDER BY id').all(id).map((e) => e.action);
  assert.deepEqual(events, ['created', 'confirm', 'reschedule', 'attended']);

  const rep = await monthlyReport(db, { from: '2026-12', to: '2026-12', ukOnly: true, resourceId: 'aqa-7405-checklist' });
  assert.equal(rep.totals.enquiries.bottom, 1);
  assert.equal(rep.totals.confirmed.total, 1, 'rescheduled booking still counts once');
  assert.equal(rep.totals.attended.bottom, 1);
});

test('GA4 send is claimed once per booking and can be released after a failed send', { skip }, async () => {
  const { db } = await admissionsTestDb();
  await insertEnquiry(db, form('MB-261211-CCCCCC'));
  assert.equal(await claimBookingSend(db, 'MB-261211-CCCCCC', 'x'), false, 'not before confirmation');
  await applyAction(db, { enquiryId: 'MB-261211-CCCCCC', action: 'confirm', trialAt: '2026-12-15T17:00:00Z', now: '2026-12-12T09:00:00.000Z' });
  assert.equal(await claimBookingSend(db, 'MB-261211-CCCCCC', 't1'), true);
  assert.equal(await claimBookingSend(db, 'MB-261211-CCCCCC', 't2'), false);
  await releaseBookingSend(db, 'MB-261211-CCCCCC');
  assert.equal(await claimBookingSend(db, 'MB-261211-CCCCCC', 't3'), true);
});

test('monthly report: UK only, split top / bottom / WhatsApp / other, each measure in its own month', { skip }, async () => {
  const { db } = await admissionsTestDb();
  await insertEnquiry(db, form('MB-261120-TTTTTT', { createdAt: '2026-11-20T10:00:00.000Z' }));
  await insertEnquiry(db, form('MB-261201-BBBBB2', { createdAt: '2026-12-01T10:00:00.000Z', placement: 'bottom', attribution: 'AQA 7405 checklist / bottom' }));
  await insertEnquiry(db, form('MB-261202-WWWWWW', { createdAt: '2026-12-02T10:00:00.000Z', channel: 'whatsapp', placement: 'whatsapp', attribution: 'AQA 7405 checklist / WhatsApp' }));
  await insertEnquiry(db, form('MB-261203-PKPKPK', { createdAt: '2026-12-03T10:00:00.000Z', country: 'Pakistan' }));
  await insertEnquiry(db, form('MB-261204-NNNNNN', { createdAt: '2026-12-04T10:00:00.000Z', resourceId: undefined, placement: undefined, source: 'hub', attribution: 'unknown' }));
  // November enquiry confirmed in December: the booking counts in December.
  await applyAction(db, { enquiryId: 'MB-261120-TTTTTT', action: 'confirm', trialAt: '2026-12-05T17:00:00Z', now: '2026-12-01T09:00:00.000Z' });

  const rep = await monthlyReport(db, { from: '2026-11', to: '2026-12', ukOnly: true, resourceId: 'aqa-7405-checklist' });
  const [nov, dec] = rep.months;
  assert.equal(nov.month, '2026-11');
  assert.deepEqual(nov.enquiries, { top: 1, bottom: 0, whatsapp: 0, other: 0, total: 1 });
  assert.equal(nov.confirmed.total, 0);
  assert.deepEqual(dec.enquiries, { top: 0, bottom: 1, whatsapp: 1, other: 0, total: 2 }, 'Pakistan and non-checklist excluded');
  assert.deepEqual(dec.confirmed, { top: 1, bottom: 0, whatsapp: 0, other: 0, total: 1 });

  const all = await monthlyReport(db, { from: '2026-12', to: '2026-12', ukOnly: false });
  assert.equal(all.totals.enquiries.total, 4);
  assert.equal(all.totals.enquiries.other, 1);

  const list = await listRecords(db, { from: '2026-12', to: '2026-12', ukOnly: true });
  assert.equal(list.length, 3);
});

test('CSV export: header, quoting and no spreadsheet formulas', () => {
  const csv = toCsv([{ enquiry_id: 'MB-261211-AAAAAA', created_at: '2026-12-11T10:00:00.000Z', channel: 'form', attribution: 'AQA 7405 checklist / top', country: '=HYPERLINK("x")', booking_ref: 'a,b', is_uk: 1, status: 'requested', reschedule_count: 0 }]);
  const [head, row] = csv.trim().split('\r\n');
  assert.ok(head.startsWith('enquiry_id,created_at,channel,attribution,'));
  assert.match(row, /"'=HYPERLINK\(""x""\)"/);
  assert.match(row, /"a,b"/);
});
