// D-570 -- the copy of each enquiry sent to the school's portal.
//   node --experimental-strip-types --test functions/_lib/__tests__/portal-intake.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mbIntakeBody, sendToPortal, signIntakePass } from '../portal-intake.ts';
import { onRequestPost } from '../../api/enquiry.ts';

// The same secret, pass and body are in the portal's own test (scripts/test-lead-intake.cjs):
// what this site signs and sends, the portal must accept.
const SECRET = 'not-a-secret-only-for-the-signature-test-0123';
const PASS = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ3ZWItbWIiLCJhdWQiOiJsZWFkLWludGFrZSIsImp0aSI6Ik1CLTI2MTIxNC03S1E0WFAiLCJpYXQiOjE3OTcyMDY0MDAsImV4cCI6MTc5NzIwNjQ2MH0.OZ4ejWK5SzQKu4uFOkSV0l0KllDkEoghHtNd5AL1Wh8';
const BODY = '{"enquiryId":"MB-261214-7KQ4XP","site":"mb","kind":"trial","submittedAt":"2026-12-14T00:00:00.000Z","name":"Synthetic Student","phone":"+971501234567","phoneCodeMissing":false,"country":"United Arab Emirates","board":"ap","subjects":"Chemistry","format":"One-to-one","source":{"page":"trial/pricing"}}';
const env = { PORTAL_INTAKE_URL: 'https://portal.example.test/api/intake/leads', PORTAL_INTAKE_SECRET: SECRET };
const trial = { name: 'Synthetic Student', phone: '+971501234567', country: 'United Arab Emirates', subject: 'Chemistry', board: 'college-board', format: 'one-to-one', source: 'pricing' };

test('the pass and the body are exactly what the portal expects', async () => {
  assert.equal(await signIntakePass(SECRET, 'MB-261214-7KQ4XP', Date.parse('2026-12-14T00:00:00Z') / 1000), PASS);
  assert.equal(JSON.stringify(mbIntakeBody('trial', trial, 'MB-261214-7KQ4XP', false, new Date('2026-12-14T00:00:00Z'))), BODY);
});

async function withFetch(handler, run) {
  const original = globalThis.fetch;
  const originalError = console.error;
  const calls = [];
  console.error = () => {};
  globalThis.fetch = async (url, init) => { calls.push({ url: String(url), init }); return handler(String(url)); };
  try { await run(calls); } finally { globalThis.fetch = original; console.error = originalError; }
}

test('nothing is sent until both settings exist, and the address must be https', async () => {
  await withFetch(() => new Response('{}'), async (calls) => {
    const body = mbIntakeBody('trial', trial, 'MB-261214-7KQ4XP', false);
    for (const off of [{}, { PORTAL_INTAKE_URL: env.PORTAL_INTAKE_URL }, { PORTAL_INTAKE_SECRET: SECRET }, { ...env, PORTAL_INTAKE_URL: 'http://portal.example.test' }]) {
      await sendToPortal(off, body);
    }
    assert.equal(calls.length, 0);
  });
});

test('a portal that is down is tried twice and never throws; a refusal is not retried', async () => {
  for (const [handler, attempts] of [[() => { throw new Error('down'); }, 2], [() => new Response('', { status: 503 }), 2], [() => new Response('', { status: 400 }), 1]]) {
    await withFetch(handler, async (calls) => {
      await sendToPortal(env, mbIntakeBody('trial', trial, 'MB-261214-7KQ4XP', false));
      assert.equal(calls.length, attempts);
    });
  }
});

async function submit(fields, extraEnv, handler) {
  const data = new FormData();
  for (const [k, v] of Object.entries(fields)) data.set(k, v);
  const request = new Request('https://marlbridge.com/api/enquiry', { method: 'POST', body: data, headers: { Origin: 'https://marlbridge.com' } });
  const pending = [];
  let result;
  await withFetch(handler, async (calls) => {
    const response = await onRequestPost({ request, env: { RESEND_API_KEY: 'test-only', ...extraEnv }, waitUntil: (p) => pending.push(p) });
    await Promise.all(pending);
    result = { status: response.status, calls };
  });
  return result;
}
const student = { enquiryKind: 'student', name: 'Synthetic Student', email: 'family@example.test', phoneCountry: 'PK', phone: '0300 1234567', country: 'Pakistan', message: 'Chemistry' };

test('the staff email is unchanged, the portal copy follows it, and a dead portal changes nothing', async () => {
  const without = await submit(student, {}, () => new Response('{}'));
  const withPortal = await submit(student, env, (url) => { if (url === env.PORTAL_INTAKE_URL) throw new Error('down'); return new Response('{}'); });
  assert.deepEqual([without.status, without.calls.length, withPortal.status], [200, 1, 200]);
  assert.equal(withPortal.calls[0].url, 'https://api.resend.com/emails');
  const noId = (call) => call.init.body.replace(/MB-\d{6}-[A-Z0-9]{6}/g, 'ID');
  assert.equal(noId(withPortal.calls[0]), noId(without.calls[0]));
  const sent = JSON.parse(withPortal.calls[1].init.body);
  assert.ok(withPortal.calls[0].init.body.includes(sent.enquiryId), 'the portal copy carries the reference in the email');
  assert.deepEqual([sent.kind, sent.source.page, sent.phone, sent.message], ['enquiry', 'contact', '+92 300 1234567', 'Chemistry']);
});

test('a failed staff email still reaches the portal; corrections and spam never do', async () => {
  const failed = await submit(student, env, (url) => new Response('{}', { status: url.includes('resend') ? 500 : 201 }));
  assert.equal(failed.status, 502);
  assert.equal(JSON.parse(failed.calls[1].init.body).emailFailed, true);
  const correction = await submit({ enquiryKind: 'correction', pageUrl: 'https://marlbridge.com/x/', issueType: 'Something else', description: 'Typo' }, env, () => new Response('{}'));
  assert.deepEqual([correction.status, correction.calls.length], [200, 1]);
  const spam = await submit({ ...student, website: 'filled' }, env, () => new Response('{}'));
  assert.equal(spam.calls.length, 0);
});
