// D-561 -- the admissions log through the real endpoints: the trial form
// writes a row, a failed staff email removes it, and the admin API confirms,
// reschedules, records WhatsApp enquiries, reports and exports.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost as enquiryPost } from '../enquiry.ts';
import { onRequestGet as admGet, onRequestPost as admPost } from '../admin/admissions.ts';
import { admissionsTestDb } from '../../_lib/__tests__/sqlite-d1.mjs';

const skip = (await admissionsTestDb()) ? false : 'node:sqlite is not available in this Node version';
const KEY = 'test-admin-key-0123456789abcdef';
const ORIGIN = 'https://marlbridge.com';

function trialRequest(extra = {}) {
  const form = new FormData();
  const fields = {
    website: '', enquiryKind: 'trial', programme: 'subjects', subject: 'A Level Chemistry (7405)', board: 'aqa', format: 'one-to-one',
    name: 'Sam Test', phone: '7700 900123', phoneCountry: 'GB', country: 'United Kingdom', course: 'aqa/a-level/chemistry',
    qualification: 'a-level', source: 'resource', resourceId: 'aqa-7405-checklist', placement: 'top', message: 'Buffers', ...extra,
  };
  for (const [k, v] of Object.entries(fields)) form.set(k, v);
  return new Request(`${ORIGIN}/api/enquiry`, { method: 'POST', headers: { Origin: ORIGIN }, body: form });
}
const adm = (method, { query = '', body, key = KEY } = {}) => new Request(`${ORIGIN}/api/admin/admissions${query}`, {
  method,
  headers: { ...(key ? { Authorization: `Bearer ${key}` } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) },
  body: body ? JSON.stringify(body) : undefined,
});

async function withFetch(handler, fn) {
  const original = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, init) => { calls.push({ url: String(url), init }); return handler(String(url), init); };
  try { return await fn(calls); } finally { globalThis.fetch = original; }
}
const ok = () => new Response('{}', { status: 200 });

test('admin API fails closed without the key and rejects a wrong one', async () => {
  assert.equal((await admGet({ request: adm('GET'), env: {} })).status, 503);
  assert.equal((await admGet({ request: adm('GET', { key: 'wrong-key-wrong-key-wrong' }), env: { ADMIN_API_KEY: KEY } })).status, 401);
  assert.equal((await admPost({ request: adm('POST', { body: { action: 'confirm' }, key: '' }), env: { ADMIN_API_KEY: KEY } })).status, 401);
});

test('a checklist trial request is saved to the log with its attribution and no personal data', { skip }, async () => {
  const { db, raw } = await admissionsTestDb();
  await withFetch(ok, async (calls) => {
    const res = await enquiryPost({ request: trialRequest(), env: { RESEND_API_KEY: 'k', DB: db } });
    const json = await res.json();
    assert.equal(res.status, 200);
    const row = raw.prepare('SELECT * FROM admissions_enquiries WHERE enquiry_id = ?').get(json.enquiryId);
    assert.equal(row.attribution, 'AQA 7405 checklist / top');
    assert.equal(row.placement, 'top');
    assert.equal(row.is_uk, 1);
    assert.equal(row.format, 'one-to-one');
    const stored = JSON.stringify({ ...row });
    assert.doesNotMatch(stored, /Sam Test|7700|Buffers/, 'no name, phone or topic in the log');
    const staff = JSON.parse(calls[0].init.body);
    assert.match(staff.text, new RegExp(`Admissions log: https://marlbridge.com/admin/admissions/\\?id=${json.enquiryId}`));
  });
});

test('a failed validation attempt saves nothing; the corrected resend is saved once', { skip }, async () => {
  const { db, raw } = await admissionsTestDb();
  await withFetch(ok, async () => {
    const bad = await enquiryPost({ request: trialRequest({ phone: '12', placement: 'bottom' }), env: { RESEND_API_KEY: 'k', DB: db } });
    assert.equal(bad.status, 400);
    assert.equal(raw.prepare('SELECT COUNT(*) AS n FROM admissions_enquiries').get().n, 0);
    const good = await enquiryPost({ request: trialRequest({ placement: 'bottom' }), env: { RESEND_API_KEY: 'k', DB: db } });
    assert.equal(good.status, 200);
    const rows = raw.prepare('SELECT placement FROM admissions_enquiries').all();
    assert.deepEqual(rows.map((r) => r.placement), ['bottom']);
  });
});

test('if the staff email fails, the log row is removed; a missing table never blocks the request', { skip }, async () => {
  const { db, raw } = await admissionsTestDb();
  await withFetch(() => new Response('fail', { status: 500 }), async () => {
    const res = await enquiryPost({ request: trialRequest(), env: { RESEND_API_KEY: 'k', DB: db } });
    assert.equal(res.status, 502);
    assert.equal(raw.prepare('SELECT COUNT(*) AS n FROM admissions_enquiries').get().n, 0);
  });
  const broken = { prepare() { throw new Error('D1_ERROR: no such table: admissions_enquiries'); } };
  await withFetch(ok, async (calls) => {
    const res = await enquiryPost({ request: trialRequest(), env: { RESEND_API_KEY: 'k', DB: broken } });
    assert.equal(res.status, 200);
    assert.match(JSON.parse(calls[0].init.body).text, /Admissions log: NOT saved/);
  });
});

test('confirm sends one GA4 trial_booked; reschedule keeps one booking and sends nothing', { skip }, async () => {
  const { db } = await admissionsTestDb();
  const env = { ADMIN_API_KEY: KEY, DB: db, GA4_API_SECRET: 'secret', RESEND_API_KEY: 'k' };
  let enquiryId;
  await withFetch(ok, async () => {
    enquiryId = (await (await enquiryPost({ request: trialRequest({ placement: 'bottom' }), env })).json()).enquiryId;
  });
  await withFetch(ok, async (calls) => {
    const c = await admPost({ request: adm('POST', { body: { action: 'confirm', enquiryId, trialAt: '2026-12-15T17:00:00.000Z' } }), env });
    const cj = await c.json();
    assert.equal(c.status, 200);
    assert.equal(cj.analytics, 'sent');
    const r = await admPost({ request: adm('POST', { body: { action: 'reschedule', enquiryId, trialAt: '2026-12-16T17:00:00.000Z' } }), env });
    assert.equal((await r.json()).analytics, 'not-applicable');
    const ga = calls.filter((x) => x.url.startsWith('https://www.google-analytics.com/mp/collect'));
    assert.equal(ga.length, 1);
    const ev = JSON.parse(ga[0].init.body).events[0];
    assert.equal(ev.name, 'trial_booked');
    assert.deepEqual({ ...ev.params, engagement_time_msec: undefined }, { booking_id: enquiryId, channel: 'form', resource_id: 'aqa-7405-checklist', placement: 'bottom', trial_source: 'resource', uk: 'yes', engagement_time_msec: undefined });
    assert.doesNotMatch(ga[0].init.body, /Sam|7700|Buffers/);
  });
  const rep = await (await admGet({ request: adm('GET', { query: `?view=report&from=${new Date().toISOString().slice(0, 7)}&uk=1&resource=aqa-7405-checklist` }), env })).json();
  assert.equal(rep.totals.confirmed.bottom, 1);
  assert.equal(rep.totals.confirmed.total, 1);
});

test('WhatsApp: checklist message and unknown source; adding one is not a booking', { skip }, async () => {
  const { db } = await admissionsTestDb();
  const env = { ADMIN_API_KEY: KEY, DB: db };
  const a = await (await admPost({ request: adm('POST', { body: { action: 'add_whatsapp', source: 'aqa-7405-checklist', country: 'England' } }), env })).json();
  assert.equal(a.ok, true);
  assert.equal(a.record.attribution, 'AQA 7405 checklist / WhatsApp');
  assert.equal(a.record.placement, 'whatsapp');
  assert.equal(a.record.channel, 'whatsapp');
  assert.equal(a.record.course, 'aqa/a-level/chemistry');
  assert.equal(a.record.status, 'requested');
  assert.equal(a.record.confirmed_at, null);
  const u = await (await admPost({ request: adm('POST', { body: { action: 'add_whatsapp', source: 'unknown', country: 'United Kingdom' } }), env })).json();
  assert.equal(u.record.attribution, 'unknown');
  assert.equal(u.record.resource_id, null);
  const missing = await admPost({ request: adm('POST', { body: { action: 'add_whatsapp', source: 'aqa-7405-checklist', country: '' } }), env });
  assert.equal(missing.status, 400);
  const month = new Date().toISOString().slice(0, 7);
  const rep = await (await admGet({ request: adm('GET', { query: `?view=report&from=${month}&uk=1&resource=aqa-7405-checklist` }), env })).json();
  assert.equal(rep.totals.enquiries.whatsapp, 1);
  assert.equal(rep.totals.confirmed.total, 0);
  const csv = await (await admGet({ request: adm('GET', { query: `?view=csv&from=${month}` }), env })).text();
  assert.equal(csv.trim().split('\r\n').length, 3, 'header + 2 rows');
  assert.match(csv, /AQA 7405 checklist \/ WhatsApp/);
});
