// Integration test for the actual Cloudflare Pages Function
// (functions/api/enquiry.ts), not just the pure validation module.
// Exercises the real onRequestPost handler end-to-end with a mocked
// global fetch (covers both the Turnstile siteverify call and the
// Resend API call), so the Resend wiring added in MARLBRIDGE v1.x WS1
// is proven correct without ever hitting a real network or a real key.
//
// Run with:
//   node --experimental-strip-types --test functions/api/__tests__/enquiry-resend-integration.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../enquiry.ts';

const ORIGIN = 'https://marlbridge.com';

function makeRequest(fields, headers = {}) {
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.set(k, v);
  return new Request('https://marlbridge.com/api/enquiry', {
    method: 'POST',
    body: form,
    headers: { Origin: ORIGIN, 'CF-Connecting-IP': '203.0.113.7', ...headers },
  });
}

function validStudentFields(extra = {}) {
  return {
    website: '', // honeypot, left empty by a real visitor
    enquiryKind: 'student',
    name: 'Amina Test',
    email: 'amina@example.com',
    // Audit round 3 (owner, 25 Nov 2026): the contact form's phone is required, with a country code.
    phoneCountry: 'PK',
    phone: '0300 1234567',
    country: 'Pakistan',
    message: 'Interested in IGCSE Chemistry tuition.',
    ...extra,
  };
}

// Installs a fetch mock for the duration of one test, then restores the
// original global.fetch — never leaks a mock into another test file.
function withMockFetch(handler, fn) {
  return async () => {
    const original = globalThis.fetch;
    const calls = [];
    globalThis.fetch = async (url, init) => {
      calls.push({ url: String(url), init });
      return handler(String(url), init);
    };
    try {
      await fn(calls);
    } finally {
      globalThis.fetch = original;
    }
  };
}

test(
  'onRequestPost sends via Resend with correct from/to/reply-to when RESEND_API_KEY is set',
  withMockFetch(
    (url) => {
      if (url === 'https://api.resend.com/emails') {
        return new Response(JSON.stringify({ id: 'mock-id' }), { status: 200 });
      }
      throw new Error(`Unexpected fetch to ${url}`);
    },
    async (calls) => {
      const request = makeRequest(validStudentFields());
      const env = { RESEND_API_KEY: 'test-key-not-real' };
      const response = await onRequestPost({ request, env });
      const json = await response.json();

      assert.equal(response.status, 200);
      assert.equal(json.ok, true);

      const resendCall = calls.find((c) => c.url === 'https://api.resend.com/emails');
      assert.ok(resendCall, 'expected a call to the Resend API');
      assert.equal(resendCall.init.headers.Authorization, 'Bearer test-key-not-real');
      const body = JSON.parse(resendCall.init.body);
      assert.equal(body.from, 'Marlbridge <hello@marlbridge.com>');
      assert.deepEqual(body.to, ['noumanahmed1989@gmail.com']);
      assert.equal(body.reply_to, 'amina@example.com');
      assert.match(body.subject, /Amina Test/);
      assert.match(body.text, /Interested in IGCSE Chemistry tuition/);
    },
  ),
);

test('onRequestPost returns an honest 503 when RESEND_API_KEY is missing (never a false success)', async () => {
  const request = makeRequest(validStudentFields());
  const response = await onRequestPost({ request, env: {} });
  const json = await response.json();
  assert.equal(response.status, 503);
  assert.equal(json.ok, false);
  assert.match(json.message, /not connected yet/);
});

test(
  'onRequestPost returns 502 (not a false success) when Resend responds with an error',
  withMockFetch(
    () => new Response('rate limited', { status: 429 }),
    async () => {
      const request = makeRequest(validStudentFields());
      const response = await onRequestPost({ request, env: { RESEND_API_KEY: 'test-key' } });
      const json = await response.json();
      assert.equal(response.status, 502);
      assert.equal(json.ok, false);
    },
  ),
);

test(
  'onRequestPost verifies Turnstile server-side before attempting Resend when TURNSTILE_SECRET_KEY is set',
  withMockFetch(
    (url) => {
      if (url === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
        return new Response(JSON.stringify({ success: false }), { status: 200 });
      }
      throw new Error(`Unexpected fetch to ${url} — Resend should not be called when Turnstile fails`);
    },
    async () => {
      const request = makeRequest(validStudentFields({ 'cf-turnstile-response': 'bad-token' }));
      const env = { RESEND_API_KEY: 'test-key', TURNSTILE_SECRET_KEY: 'test-secret' };
      const response = await onRequestPost({ request, env });
      const json = await response.json();
      assert.equal(response.status, 400);
      assert.equal(json.ok, false);
      assert.match(json.message, /Verification failed/);
    },
  ),
);

test(
  'onRequestPost succeeds when Turnstile verification passes',
  withMockFetch(
    (url) => {
      if (url === 'https://challenges.cloudflare.com/turnstile/v0/siteverify') {
        return new Response(JSON.stringify({ success: true }), { status: 200 });
      }
      if (url === 'https://api.resend.com/emails') {
        return new Response(JSON.stringify({ id: 'mock-id' }), { status: 200 });
      }
      throw new Error(`Unexpected fetch to ${url}`);
    },
    async () => {
      const request = makeRequest(validStudentFields({ 'cf-turnstile-response': 'good-token' }));
      const env = { RESEND_API_KEY: 'test-key', TURNSTILE_SECRET_KEY: 'test-secret' };
      const response = await onRequestPost({ request, env });
      const json = await response.json();
      assert.equal(response.status, 200);
      assert.equal(json.ok, true);
    },
  ),
);

test('onRequestPost rejects cross-origin submissions before ever calling Resend', async () => {
  const request = makeRequest(validStudentFields(), { Origin: 'https://evil.example' });
  const response = await onRequestPost({ request, env: { RESEND_API_KEY: 'test-key' } });
  const json = await response.json();
  assert.equal(response.status, 403);
  assert.equal(json.ok, false);
});

test('onRequestPost honeypot trip returns fake success without calling Resend', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = async (url) => {
    throw new Error(`Should never call fetch (${url}) when honeypot is tripped`);
  };
  try {
    const request = makeRequest(validStudentFields({ website: 'http://spambot.example' }));
    const response = await onRequestPost({ request, env: { RESEND_API_KEY: 'test-key' } });
    const json = await response.json();
    assert.equal(response.status, 200);
    assert.equal(json.ok, true);
  } finally {
    globalThis.fetch = original;
  }
});

// D-295 -- security hardening regressions.

test('onRequestPost rejects a Referer whose host only starts with the site origin', async () => {
  const form = new FormData();
  for (const [k, v] of Object.entries(validStudentFields())) form.set(k, v);
  const req = new Request('https://marlbridge.com/api/enquiry', {
    method: 'POST',
    body: form,
    headers: { Referer: 'https://marlbridge.com.evil.example/page', 'CF-Connecting-IP': '203.0.113.7' },
  });
  const res = await onRequestPost({ request: req, env: {} });
  assert.equal(res.status, 403);
});

test('onRequestPost accepts a genuine same-site Referer when Origin is absent', async () => {
  const form = new FormData();
  for (const [k, v] of Object.entries(validStudentFields())) form.set(k, v);
  const req = new Request('https://marlbridge.com/api/enquiry', {
    method: 'POST',
    body: form,
    headers: { Referer: 'https://marlbridge.com/contact/', 'CF-Connecting-IP': '203.0.113.7' },
  });
  const res = await onRequestPost({ request: req, env: {} });
  // No RESEND_API_KEY in env -> the honest 503, which proves the origin check passed.
  assert.equal(res.status, 503);
});

test('onRequestPost rejects an oversized body even without a Content-Length header', async () => {
  const big = 'x'.repeat(25_000);
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(`enquiryKind=student&message=${big}`));
      controller.close();
    },
  });
  const req = new Request('https://marlbridge.com/api/enquiry', {
    method: 'POST',
    body: stream,
    duplex: 'half',
    headers: { Origin: ORIGIN, 'Content-Type': 'application/x-www-form-urlencoded' },
  });
  const res = await onRequestPost({ request: req, env: {} });
  assert.equal(res.status, 413);
});

test('onRequestPost answers 400, not a crash, for a prototype-named enquiryKind', async () => {
  for (const kind of ['__proto__', 'constructor', 'toString']) {
    const res = await onRequestPost({ request: makeRequest(validStudentFields({ enquiryKind: kind })), env: {} });
    assert.equal(res.status, 400);
  }
});

test('onRequestPost JSON responses carry nosniff and noindex headers', async () => {
  const res = await onRequestPost({ request: makeRequest(validStudentFields()), env: {} });
  assert.equal(res.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(res.headers.get('X-Robots-Tag'), 'noindex');
});

// ---- D-330: trial requests -- teacher preference, acknowledgement ----
function validTrialFields(extra = {}) {
  return {
    website: '',
    enquiryKind: 'trial',
    subject: 'IGCSE Chemistry (0620)',
    board: 'cambridge',
    format: 'group',
    name: 'Amina Test',
    email: 'amina@example.com',
    phone: '+92 300 1234567',
    country: 'Pakistan',
    course: 'cambridge/igcse/chemistry',
    qualification: 'igcse',
    teacher: 'nouman-ahmed',
    source: 'teacher',
    ...extra,
  };
}

test(
  'trial: staff email names the teacher as a preference, then the family gets an acknowledgement',
  withMockFetch(
    (url) => {
      if (url === 'https://api.resend.com/emails') return new Response(JSON.stringify({ id: 'mock-id' }), { status: 200 });
      throw new Error(`Unexpected fetch to ${url}`);
    },
    async (calls) => {
      const response = await onRequestPost({ request: makeRequest(validTrialFields()), env: { RESEND_API_KEY: 'k' } });
      const json = await response.json();
      assert.equal(response.status, 200);
      assert.match(json.enquiryId, /^MB-\d{6}-[2-9A-HJ-NP-Z]{6}$/);
      assert.deepEqual(json, { ok: true, acknowledged: true, enquiryId: json.enquiryId });
      const sends = calls.filter((c) => c.url === 'https://api.resend.com/emails').map((c) => JSON.parse(c.init.body));
      assert.equal(sends.length, 2, 'staff notification first, then one acknowledgement');
      const [staff, ack] = sends;
      assert.deepEqual(staff.to, ['noumanahmed1989@gmail.com']);
      assert.equal(staff.reply_to, 'amina@example.com');
      assert.match(staff.text, /Teacher asked for: Nouman Ahmed \(preference, not yet checked for availability\)/);
      assert.match(staff.text, /Came from: teacher/);
      assert.match(staff.text, /Course id: cambridge\/igcse\/chemistry/);
      assert.deepEqual(ack.to, ['amina@example.com']);
      assert.equal(ack.reply_to, 'hello@marlbridge.com');
      assert.match(ack.subject, /received your free trial request/);
      assert.match(ack.text, /confirm a time with you/);
      assert.match(ack.text, /Teacher preference: Nouman Ahmed/);
      assert.match(ack.text, /within an hour/);
      assert.doesNotMatch(ack.text, /noumanahmed1989/, 'the private staff inbox never appears in the family email');
      assert.doesNotMatch(ack.text, /Came from|Course id/, 'no internal attribution fields in the family email');
      assert.match(staff.text, new RegExp(`Enquiry ID: ${json.enquiryId}`));
      assert.match(staff.text, /Attribution: unknown/);
      assert.ok(staff.subject.endsWith(`(${json.enquiryId})`));
    },
  ),
);

test(
  'trial: checklist resource id and placement reach the staff email, subject and body; never the family email',
  withMockFetch(
    () => new Response('{}', { status: 200 }),
    async (calls) => {
      const fields = validTrialFields({ teacher: '', source: 'resource', course: 'aqa/a-level/chemistry', subject: 'A Level Chemistry (7405)', board: 'aqa', format: 'one-to-one', country: 'United Kingdom', resourceId: 'aqa-7405-checklist', placement: 'bottom' });
      const response = await onRequestPost({ request: makeRequest(fields), env: { RESEND_API_KEY: 'k' } });
      const json = await response.json();
      assert.equal(response.status, 200);
      const [staff, ack] = calls.map((c) => JSON.parse(c.init.body));
      assert.match(staff.subject, /\[AQA 7405 checklist \/ bottom\] \(MB-/);
      assert.match(staff.text, new RegExp(`Enquiry ID: ${json.enquiryId}\\nAttribution: AQA 7405 checklist / bottom`));
      assert.match(staff.text, /Resource: AQA A Level Chemistry revision checklist \(7405\)/);
      assert.match(staff.text, /Resource invitation: End of the checklist/);
      assert.match(staff.text, /Country: United Kingdom/);
      assert.doesNotMatch(ack.text, /checklist \/|Resource/);
    },
  ),
);

test(
  'trial: an unknown teacher slug is dropped server-side, not passed through',
  withMockFetch(
    () => new Response('{}', { status: 200 }),
    async (calls) => {
      const response = await onRequestPost({ request: makeRequest(validTrialFields({ teacher: 'not-a-teacher' })), env: { RESEND_API_KEY: 'k' } });
      assert.equal(response.status, 200);
      const [staff, ack] = calls.map((c) => JSON.parse(c.init.body));
      assert.doesNotMatch(staff.text, /Teacher asked for/);
      assert.doesNotMatch(ack.text, /Teacher preference/);
    },
  ),
);

test(
  'trial: if the acknowledgement fails after the staff email is accepted, the request still succeeds with acknowledged:false',
  withMockFetch(
    (() => { let n = 0; return () => (++n === 1 ? new Response('{}', { status: 200 }) : new Response('fail', { status: 500 })); })(),
    async () => {
      const response = await onRequestPost({ request: makeRequest(validTrialFields()), env: { RESEND_API_KEY: 'k' } });
      assert.equal(response.status, 200);
      const json = await response.json();
      assert.deepEqual(json, { ok: true, acknowledged: false, enquiryId: json.enquiryId });
    },
  ),
);

test(
  'trial: if the staff email fails, no acknowledgement is sent and the response is an honest 502',
  withMockFetch(
    () => new Response('fail', { status: 500 }),
    async (calls) => {
      const response = await onRequestPost({ request: makeRequest(validTrialFields()), env: { RESEND_API_KEY: 'k' } });
      assert.equal(response.status, 502);
      assert.equal(calls.length, 1, 'only the staff attempt; no acknowledgement for a request that was not accepted');
    },
  ),
);

test(
  'trial: a tripped honeypot gets the fake success and sends nothing at all',
  withMockFetch(
    () => { throw new Error('no network call expected'); },
    async (calls) => {
      const response = await onRequestPost({ request: makeRequest(validTrialFields({ website: 'spam' })), env: { RESEND_API_KEY: 'k' } });
      assert.equal(response.status, 200);
      assert.equal(calls.length, 0);
    },
  ),
);

// D-551 (owner, 29 Nov 2026) -- the For Schools register-interest form posts
// one `needs` value per ticked checkbox; the handler joins them, sends one
// staff email (no acknowledgement) with the school in the subject and the
// school's address as Reply-To.
test(
  'onRequestPost delivers a schools register-interest submission with every ticked need',
  withMockFetch(
    (url) => {
      if (url === 'https://api.resend.com/emails') return new Response(JSON.stringify({ id: 'mock-id' }), { status: 200 });
      throw new Error(`Unexpected fetch to ${url}`);
    },
    async (calls) => {
      const form = new FormData();
      for (const [k, v] of Object.entries({
        website: '', enquiryKind: 'schools', school: 'Example Grammar School', name: 'Sara Malik',
        email: 'sara@school.example', country: 'UAE', phoneCountry: 'AE', phone: '50 123 4567',
      })) form.set(k, v);
      form.append('needs', 'exam-year-revision');
      form.append('needs', 'teacher-cover');
      const request = new Request('https://marlbridge.com/api/enquiry', {
        method: 'POST', body: form, headers: { Origin: ORIGIN, 'CF-Connecting-IP': '203.0.113.9' },
      });
      const response = await onRequestPost({ request, env: { RESEND_API_KEY: 'test-key' } });
      const json = await response.json();
      assert.equal(response.status, 200);
      assert.deepEqual(json, { ok: true });
      const sends = calls.filter((c) => c.url === 'https://api.resend.com/emails');
      assert.equal(sends.length, 1, 'staff notification only; no acknowledgement for schools');
      const body = JSON.parse(sends[0].init.body);
      assert.equal(body.reply_to, 'sara@school.example');
      assert.match(body.subject, /schools interest — Example Grammar School \(UAE\)/);
      assert.match(body.text, /What the school needs: Revision classes for an exam year, Teacher cover for a subject/);
      assert.match(body.text, /Phone: \+971/);
    },
  ),
);

test('onRequestPost rejects a schools submission with nothing ticked and no message', async () => {
  const request = makeRequest({ website: '', enquiryKind: 'schools', school: 'S', name: 'N', email: 'n@school.example', country: 'UAE' });
  const response = await onRequestPost({ request, env: { RESEND_API_KEY: 'test-key' } });
  const json = await response.json();
  assert.equal(response.status, 400);
  assert.ok(json.errors.needs);
});

test('newEnquiryId: date plus six unambiguous characters', async () => {
  const { newEnquiryId } = await import('../enquiry.ts');
  assert.equal(newEnquiryId(new Date('2026-12-11T10:00:00Z'), () => new Uint8Array([0, 1, 31, 32, 255, 8])), 'MB-261211-23Z2ZA');
  const ids = new Set(Array.from({ length: 200 }, () => newEnquiryId()));
  assert.equal(ids.size, 200);
});
