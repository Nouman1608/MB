// Plain Node test for the pure enquiry-validation module — run with
// `node --experimental-strip-types --test functions/api/__tests__/enquiry-validation.test.mjs`
// No Cloudflare runtime, no wrangler, no build step required.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  sanitizeField,
  isHoneypotTripped,
  validateEnquiry,
  renderEmailBody,
  renderTrialAcknowledgement,
  ALLOWED_FIELDS_BY_KIND,
  CORRECTION_ISSUE_TYPES,
  ACK_RESPONSE_SUMMARY,
} from '../../_lib/enquiry-validation.ts';

const trialBase = { name: 'Example', phone: '+971 50 123 4567', country: 'United Arab Emirates', subject: 'Biology' };
test('study trial: preserve a public study path and tier, never arbitrary URLs or scores', () => {
  const body = { ...trialBase, board: 'cambridge', qualification: 'igcse', course: 'cambridge/igcse/chemistry',
    subject: 'IGCSE Chemistry (0620)', tier: 'Core', studyPage: '/resources/cambridge-igcse-chemistry-0620-electrolysis-practice/',
    message: 'Topic: Electrolysis', source: 'resource' };
  const result = validateEnquiry('trial', body);
  assert.equal(result.ok, true);
  assert.equal(result.data.studyPage, body.studyPage);
  assert.match(renderEmailBody('trial', result.data), /electrolysis-practice/);
  assert.match(renderTrialAcknowledgement(result.data).text, /Exam tier: Core/);
  for (const studyPage of ['https://example.com/', '/resources/../test/', '/practice/0620/?score=6', '/unrelated/']) {
    const { data } = validateEnquiry('trial', { ...body, studyPage, tier: 'invalid', score: '6' });
    assert.equal(data.studyPage, undefined);
    assert.equal(data.tier, undefined);
    assert.equal(data.score, undefined);
  }
});

test('trial: individual courses cannot submit a group booking', () => {
  for (const selection of [
    { board: 'ib' }, { qualification: 'ib-myp' }, { qualification: 'ib-dp' },
    { qualification: 'ap' }, { board: 'college-board' }, { board: 'ocr' },
    { board: 'oxfordaqa', subject: 'IGCSE Pakistan Studies' }, { board: 'oxfordaqa', subject: 'Islamiyat' },
  ]) {
    const invalid = validateEnquiry('trial', { ...trialBase, ...selection, format: 'group' });
    assert.equal(invalid.ok, false);
    assert.ok(invalid.errors.format);
    const valid = validateEnquiry('trial', { ...trialBase, ...selection, format: 'help-me-decide' });
    assert.equal(valid.ok, true);
    assert.equal(valid.data.format, 'one-to-one');
  }
  const unsure = validateEnquiry('trial', { ...trialBase, board: 'ib' });
  assert.equal(unsure.data.qualification, undefined);
  const myp = validateEnquiry('trial', { ...trialBase, board: 'ib', qualification: 'ib-myp' });
  assert.match(renderTrialAcknowledgement(myp.data).text, /IB MYP/);
  assert.equal(validateEnquiry('trial', { ...trialBase, board: 'oxfordaqa', format: 'group' }).data.format, 'group');
});

test('trial: changing a board, IB level or exam drops conflicting course details', () => {
  const old = { ...trialBase, course: 'edexcel/igcse/biology', qualification: 'igcse', board: 'cambridge' };
  assert.equal(validateEnquiry('trial', old).data.course, undefined);
  assert.equal(validateEnquiry('trial', { ...old, board: 'ib', qualification: 'ib-myp', course: 'ib/ib-dp/biology' }).data.course, undefined);
  for (const programme of ['ielts', 'sat']) {
    const { data } = validateEnquiry('trial', { ...old, programme });
    assert.equal(data.qualification, programme);
    for (const field of ['course', 'subject', 'board']) assert.equal(data[field], undefined);
  }
});

test('sanitizeField strips CRLF and control chars (header-injection defence)', () => {
  const dirty = 'Real Name\r\nBcc: attacker@evil.example\nX-Injected: yes';
  const clean = sanitizeField(dirty);
  assert.ok(!clean.includes('\r'));
  assert.ok(!clean.includes('\n'));
  assert.ok(!clean.includes('Bcc:'.trim()) || clean.includes('Bcc:')); // Bcc text itself is fine once newlines are gone — no header can be injected
  assert.ok(!/\r|\n/.test(clean));
});

test('sanitizeField caps length', () => {
  const long = 'a'.repeat(5000);
  assert.equal(sanitizeField(long, 100).length, 100);
});

test('sanitizeField rejects non-string input safely', () => {
  assert.equal(sanitizeField(undefined), '');
  assert.equal(sanitizeField(null), '');
  assert.equal(sanitizeField(42), '');
  assert.equal(sanitizeField(['array']), '');
});

test('isHoneypotTripped detects a filled hidden field', () => {
  assert.equal(isHoneypotTripped(''), false);
  assert.equal(isHoneypotTripped(undefined), false);
  assert.equal(isHoneypotTripped('   '), false);
  assert.equal(isHoneypotTripped('http://spam.example'), true);
});

test('validateEnquiry: student — accepts a well-formed submission', () => {
  const result = validateEnquiry('student', {
    name: 'Aisha Khan', email: 'aisha@example.com', phoneCountry: 'PK', phone: '0300 1234567', country: 'Pakistan',
    message: 'Looking for IGCSE Chemistry support.',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.name, 'Aisha Khan');
  }
});

// v1.x CLOSURE WS4 -- program/subject/level/format were removed from the
// approved five-field set (name, email, phone, country, message). A
// submission that still sends them (e.g. a stale cached form, or a
// deliberate probe) must have them silently dropped, not accepted or
// echoed into the email body.
test('validateEnquiry: student — removed fields (program/subject) are dropped, not accepted', () => {
  const result = validateEnquiry('student', {
    name: 'Aisha Khan', email: 'aisha@example.com', phone: '+92 300 1234567', country: 'Pakistan',
    message: 'Looking for IGCSE Chemistry support.',
    program: 'IGCSE', subject: 'Chemistry',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal('program' in result.data, false);
    assert.equal('subject' in result.data, false);
  }
});

test('validateEnquiry: tutoring — removed fields (level/format) are dropped, not accepted', () => {
  const result = validateEnquiry('tutoring', {
    name: 'Bilal', email: 'bilal@example.com', country: 'Pakistan',
    message: 'Need help with A Level Physics.',
    level: 'A Level', format: 'Online',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal('level' in result.data, false);
    assert.equal('format' in result.data, false);
  }
});

test('validateEnquiry: rejects missing required fields', () => {
  const result = validateEnquiry('student', { name: 'Aisha Khan' });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.email);
    assert.ok(result.errors.country);
    assert.ok(result.errors.message);
    assert.ok(result.errors.phone);
  }
});

test('validateEnquiry: rejects an invalid email', () => {
  const result = validateEnquiry('student', {
    name: 'Aisha Khan', email: 'not-an-email', country: 'Pakistan', message: 'Hi',
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.errors.email);
});

test('validateEnquiry: school kind requires school + role', () => {
  const result = validateEnquiry('school', {
    name: 'Head Teacher', email: 'head@school.example', country: 'UAE', message: 'Partnership enquiry',
  });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.school);
    assert.ok(result.errors.role);
  }
});

test('validateEnquiry: unknown kind is rejected', () => {
  const result = validateEnquiry('bogus', { name: 'x' });
  assert.equal(result.ok, false);
});

test('validateEnquiry: fields outside the allowlist are dropped, not smuggled through', () => {
  const result = validateEnquiry('student', {
    name: 'Aisha Khan', email: 'aisha@example.com', phone: '+92 300 1234567', country: 'Pakistan', message: 'Hi',
    injectedField: 'malicious payload', __proto__: 'polluted',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal('injectedField' in result.data, false);
  }
});

test('renderEmailBody produces a plain-text body with only present fields', () => {
  const body = renderEmailBody('tutoring', { name: 'Bilal', email: 'bilal@example.com', country: 'Pakistan', message: 'Need help with A Level Physics.' });
  assert.ok(body.includes('Name: Bilal'));
  assert.ok(body.includes('Message: Need help with A Level Physics.'));
  assert.ok(!body.includes('School:'));
});

// D-286 (2026-09-23) -- the trial kind is structured again, by owner
// decision (see functions/_lib/enquiry-validation.ts). These replace the
// v1.x CLOSURE WS1 tests that proved the five-field trial contract. The
// security property they protected is kept: every structured value is
// allow-listed, and anything outside the lists is dropped, never trusted.

test('validateEnquiry: trial accepts a structured request with no message', () => {
  const result = validateEnquiry('trial', {
    name: 'Zara Ali', email: 'zara@example.com', phone: '+971 50 123 4567', country: 'United Arab Emirates',
    qualification: 'a-level', board: 'cambridge', subject: 'Physics (9702)', course: 'cambridge/a-level/physics',
    format: 'help-me-decide', timezone: 'Asia/Dubai', availability: 'weekday-evening,weekend-morning', source: 'diagnostic',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.qualification, 'a-level');
    assert.equal(result.data.availability, 'weekday-evening,weekend-morning');
  }
});

test('validateEnquiry: trial still accepts the five-field form (translated pages): message instead of choices', () => {
  const result = validateEnquiry('trial', {
    name: 'Zara Ali', email: 'zara@example.com', phoneCountry: 'PK', phone: '0300 1234567', country: 'Pakistan',
    message: 'Would like a trial for the next exam series -- A Level Physics, Cambridge, weekday evenings.',
  });
  assert.equal(result.ok, true);
  // D-517: the translated form's phone is joined with its country code too.
  if (result.ok) assert.equal(result.data.phone, '+92 300 1234567');
});

// D-291 -- the shortened form: a typed subject alone is enough (no
// qualification dropdown, no time zone).
test('validateEnquiry: trial accepts the short form (typed subject, no qualification or time zone)', () => {
  const result = validateEnquiry('trial', {
    name: 'Zara Ali', email: 'zara@example.com', phoneCountry: 'PK', phone: '0323 9149918', country: 'Pakistan',
    subject: 'O Level Maths', board: 'not-sure', format: 'help-me-decide', source: 'trial-page',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.subject, 'O Level Maths');
    assert.equal('qualification' in result.data, false);
  }
});

test('validateEnquiry: trial needs either a subject or a message', () => {
  const result = validateEnquiry('trial', { name: 'Zara Ali', email: 'zara@example.com', country: 'Pakistan' });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.subject);
    assert.equal('qualification' in result.errors, false);
  }
  const tooLong = validateEnquiry('trial', { name: 'Z', email: 'z@example.com', country: 'PK', subject: 'x'.repeat(301) });
  assert.equal(tooLong.ok, false);
  if (!tooLong.ok) assert.ok(tooLong.errors.subject);
  const missing = validateEnquiry('trial', { name: 'Zara Ali', email: 'zara@example.com' });
  assert.equal(missing.ok, false);
  if (!missing.ok) assert.ok(missing.errors.country);
});

test('validateEnquiry: trial drops out-of-list values instead of trusting them', () => {
  const result = validateEnquiry('trial', {
    name: 'Zara Ali', email: 'zara@example.com', phone: '+92 300 1234567', country: 'Pakistan', message: 'Help please',
    board: 'made-up-board', availability: 'midnight', teacher: '<b>x</b>', source: 'ad-campaign', course: '../../etc',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    for (const f of ['board', 'availability', 'teacher', 'source', 'course']) assert.equal(f in result.data, false, f);
  }
  // qualification is now a hidden value: a tampered one is dropped, not shown as an error
  const badQual = validateEnquiry('trial', { name: 'Z', email: 'z@example.com', phone: '+92 300 1234567', country: 'PK', board: 'not-sure', format: 'group', qualification: 'phd', subject: 'x' });
  assert.equal(badQual.ok, true);
  if (badQual.ok) assert.equal('qualification' in badQual.data, false);
  const badFormat = validateEnquiry('trial', { name: 'Z', email: 'z@example.com', country: 'PK', subject: 'x', format: 'weekly' });
  assert.equal(badFormat.ok, false);
});

// D-438/D-439 (relaxing D-293) -- on the English form subjects, name, phone and
// country are compulsory; email is optional; board and format default.
test('validateEnquiry: trial with a typed subject needs name, phone and country, not email', () => {
  const base = { name: 'Z', phone: '+971 50 123 4567', country: 'AE', subject: 'A Level Maths' };
  const r = validateEnquiry('trial', base);
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.data.board, 'not-sure');
    assert.equal(r.data.format, 'help-me-decide');
    assert.equal('email' in r.data, false);
  }
  for (const missing of ['name', 'phone', 'country']) {
    const data = { ...base };
    delete data[missing];
    const m = validateEnquiry('trial', data);
    assert.equal(m.ok, false, missing);
    if (!m.ok) assert.ok(m.errors[missing], missing);
  }
  // An email that is given must still be valid.
  const badEmail = validateEnquiry('trial', { ...base, email: 'not-an-email' });
  assert.equal(badEmail.ok, false);
  if (!badEmail.ok) assert.ok(badEmail.errors.email);
  // A tampered board is dropped and treated as "Not sure", never trusted.
  const badBoard = validateEnquiry('trial', { ...base, board: 'made-up', format: 'group' });
  assert.equal(badBoard.ok, true);
  if (badBoard.ok) assert.equal(badBoard.data.board, 'not-sure');
  // A phone number must look like one.
  const shortPhone = validateEnquiry('trial', { ...base, phone: '12345' });
  assert.equal(shortPhone.ok, false);
  if (!shortPhone.ok) assert.ok(shortPhone.errors.phone);
  // Translated trials also accept a phone without email.
  const translated = validateEnquiry('trial', { name: 'Z', email: 'z@example.com', phoneCountry: 'PK', phone: '03001234567', country: 'PK', message: 'A Level Maths please' });
  assert.equal(translated.ok, true);
  const translatedNoEmail = validateEnquiry('trial', { name: 'Z', phoneCountry: 'PK', phone: '03001234567', country: 'PK', message: 'A Level Maths please' });
  assert.equal(translatedNoEmail.ok, true);
  const translatedNoPhone = validateEnquiry('trial', { name: 'Z', email: 'z@example.com', country: 'PK', message: 'A Level Maths please' });
  assert.equal(translatedNoPhone.ok, false);
  if (!translatedNoPhone.ok) assert.equal(translatedNoPhone.errors.phone, 'Please enter a phone or WhatsApp number.');
});

test('renderEmailBody: trial shows readable choices and says it is a request, not a booking', () => {
  const body = renderEmailBody('trial', {
    name: 'Zara Ali', email: 'zara@example.com', country: 'Pakistan',
    qualification: 'igcse', board: 'not-sure', subject: 'Chemistry (0620)', format: 'one-to-one', availability: 'weekend-morning',
  });
  assert.ok(body.includes('Qualification: IGCSE'));
  assert.ok(body.includes('Exam board: Not sure'));
  assert.ok(body.includes('Group or one-to-one: One-to-one'));
  assert.ok(body.includes('Preferred times: weekend morning'));
  assert.ok(body.includes('not a confirmed booking'));
});

test('ALLOWED_FIELDS_BY_KIND: student and tutoring keep five fields; the contact form adds a country code', () => {
  // Audit round 3: the contact form (student) sends a country code with its required phone.
  assert.deepEqual(ALLOWED_FIELDS_BY_KIND.student.required, ALLOWED_FIELDS_BY_KIND.tutoring.required);
  assert.deepEqual(ALLOWED_FIELDS_BY_KIND.student.optional, ['phone', 'phoneCountry']);
  assert.deepEqual(ALLOWED_FIELDS_BY_KIND.tutoring.optional, ['phone']);
  assert.deepEqual([...ALLOWED_FIELDS_BY_KIND.student.required].sort(), ['country', 'email', 'message', 'name']);
  // D-439: email moved to a conditional check (optional on the English form,
  // which requires a phone; still compulsory on the translated forms).
  assert.deepEqual(ALLOWED_FIELDS_BY_KIND.trial.required.sort(), ['country', 'name']);
  assert.ok(ALLOWED_FIELDS_BY_KIND.trial.optional.includes('email'));
});

// Flagship Dominance/Trust programme, Section 9 (2026-08-31, D-095) --
// `correction` is a deliberately different field set from every tuition
// enquiry kind above: no name/phone/country, since a correction report is
// not an enrolment enquiry.

test('validateEnquiry: correction — accepts a well-formed report with no name/phone/country', () => {
  const result = validateEnquiry('correction', {
    pageUrl: 'https://marlbridge.com/resources/some-resource/',
    issueType: CORRECTION_ISSUE_TYPES[0],
    description: 'The board shown says AQA but this is a Cambridge resource.',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal('name' in result.data, false);
    assert.equal('phone' in result.data, false);
    assert.equal('country' in result.data, false);
  }
});

test('validateEnquiry: correction — email is optional', () => {
  const result = validateEnquiry('correction', {
    pageUrl: 'https://marlbridge.com/resources/some-resource/',
    issueType: CORRECTION_ISSUE_TYPES[0],
    description: 'Broken link in the third paragraph.',
  });
  assert.equal(result.ok, true);
});

test('validateEnquiry: correction — rejects missing pageUrl/issueType/description', () => {
  const result = validateEnquiry('correction', { email: 'reporter@example.com' });
  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.pageUrl);
    assert.ok(result.errors.issueType);
    assert.ok(result.errors.description);
  }
});

test('validateEnquiry: correction — rejects an issueType outside the fixed list (not free text)', () => {
  const result = validateEnquiry('correction', {
    pageUrl: 'https://marlbridge.com/resources/some-resource/',
    issueType: 'Something I made up',
    description: 'x',
  });
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.errors.issueType);
});

test('validateEnquiry: correction — name/phone/country/message are not in its allowlist even if submitted', () => {
  const result = validateEnquiry('correction', {
    pageUrl: 'https://marlbridge.com/resources/some-resource/',
    issueType: CORRECTION_ISSUE_TYPES[0],
    description: 'x',
    name: 'Should not appear', phone: '000', country: 'PK', message: 'Should not appear either',
  });
  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal('name' in result.data, false);
    assert.equal('phone' in result.data, false);
    assert.equal('country' in result.data, false);
    assert.equal('message' in result.data, false);
  }
});

test('renderEmailBody: correction kind body is labelled distinctly from a tuition enquiry', () => {
  const body = renderEmailBody('correction', {
    pageUrl: 'https://marlbridge.com/resources/some-resource/',
    issueType: CORRECTION_ISSUE_TYPES[0],
    description: 'Wrong board shown.',
  });
  assert.ok(body.includes('Correction report'));
  assert.ok(!body.includes('Student / parent enquiry'));
  assert.ok(!body.includes('Tutoring enquiry'));
  assert.ok(body.includes('Page: https://marlbridge.com/resources/some-resource/'));
});

// D-346 -- the acknowledgement email must promise the same reply window as the site.
test('ACK_RESPONSE_SUMMARY matches the site wording in PRICING_TERMS', async () => {
  const { PRICING_TERMS } = await import('../../../src/data/pricing.ts');
  assert.equal(ACK_RESPONSE_SUMMARY, PRICING_TERMS.enquiryResponse.summary);
});

// D-443 -- leads from the header trial buttons carry source=header; unknown sources are still dropped.
test('validateEnquiry: trial accepts source=header and drops an unknown source', () => {
  const base = { name: 'Z', phone: '+971 50 123 4567', country: 'AE', subject: 'A Level Maths' };
  const ok = validateEnquiry('trial', { ...base, source: 'header' });
  assert.equal(ok.ok, true);
  if (ok.ok) assert.equal(ok.data.source, 'header');
  const bad = validateEnquiry('trial', { ...base, source: 'made-up-source' });
  assert.equal(bad.ok, true);
  if (bad.ok) assert.equal('source' in bad.data, false);
});

// D-466 (owner, 15 Nov 2026) -- the trial form's country-code select is joined
// to the number on the server, so the team always gets an international number.
test('validateEnquiry: trial phone is joined with the selected country code', async () => {
  const base = { name: 'Z', country: 'Pakistan', subject: 'A Level Maths' };
  const pk = validateEnquiry('trial', { ...base, phoneCountry: 'PK', phone: '0300 1234567' });
  assert.equal(pk.ok, true);
  if (pk.ok) {
    assert.equal(pk.data.phone, '+92 300 1234567');
    assert.equal(pk.data.phoneCountry, undefined);
  }
  const uk = validateEnquiry('trial', { ...base, phoneCountry: 'GB', phone: '07700 900123' });
  if (uk.ok) assert.equal(uk.data.phone, '+44 7700 900123');
  // Italian numbers keep their leading 0.
  const it = validateEnquiry('trial', { ...base, phoneCountry: 'IT', phone: '06 1234 5678' });
  if (it.ok) assert.equal(it.data.phone, '+39 06 1234 5678');
  // A number typed with its own code wins over the select; 00 becomes +.
  const typed = validateEnquiry('trial', { ...base, phoneCountry: 'PK', phone: '+971 50 123 4567' });
  if (typed.ok) assert.equal(typed.data.phone, '+971 50 123 4567');
  const zeros = validateEnquiry('trial', { ...base, phoneCountry: 'PK', phone: '0044 7700 900123' });
  if (zeros.ok) assert.equal(zeros.data.phone, '+44 7700 900123');
  // "Other" needs the code typed in the number.
  const other = validateEnquiry('trial', { ...base, phoneCountry: 'other', phone: '300 1234567' });
  assert.equal(other.ok, false);
  if (!other.ok) assert.ok(other.errors.phone);
  const otherOk = validateEnquiry('trial', { ...base, phoneCountry: 'other', phone: '+1 415 555 0100' });
  if (otherOk.ok) assert.equal(otherOk.data.phone, '+1 415 555 0100');
  // A tampered code is dropped and the number kept as typed; no select (old page) works as before.
  // D-517: an unknown code is dropped, and a number with no country code is rejected.
  const bad = validateEnquiry('trial', { ...base, phoneCountry: 'ZZ', phone: '0300 1234567' });
  assert.equal(bad.ok, false);
  if (!bad.ok) assert.match(bad.errors.phone, /country code/);
  const noCode = validateEnquiry('trial', { ...base, phone: '0300 1234567' });
  assert.equal(noCode.ok, false);
  if (!noCode.ok) assert.match(noCode.errors.phone, /country code/);
  // Malformed: letters, or too few digits, whatever the code.
  for (const phone of ['call me maybe 1234567', '+92 abc', '12-34', '+']) {
    const r = validateEnquiry('trial', { ...base, phoneCountry: 'PK', phone });
    assert.equal(r.ok, false, phone);
    if (!r.ok) assert.match(r.errors.phone, /valid phone/, phone);
  }
  const none = validateEnquiry('trial', { ...base, phone: '+92 300 1234567' });
  if (none.ok) assert.equal(none.data.phone, '+92 300 1234567');
});

test('dial codes: ids are unique and every code is well formed', async () => {
  const { DIAL_CODES } = await import('../../_lib/dial-codes.ts');
  const ids = DIAL_CODES.map((d) => d.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const d of DIAL_CODES) assert.match(d.dial, /^\+\d{1,3}$/, d.id);
  assert.equal(DIAL_CODES[0].id, 'PK');
});

// Audit round 3 (owner, 25 Nov 2026) -- the contact form (kind student, English
// and translated) requires a phone with a country code, checked like the trial
// form's. Tutoring and school enquiries keep an optional phone.
test('validateEnquiry: student (contact form) requires a phone with a country code', () => {
  const base = { name: 'Aisha Khan', email: 'aisha@example.com', country: 'Pakistan', message: 'IGCSE Chemistry please.' };
  const none = validateEnquiry('student', base);
  assert.equal(none.ok, false);
  if (!none.ok) assert.equal(none.errors.phone, 'Please enter a phone or WhatsApp number.');
  const noCode = validateEnquiry('student', { ...base, phone: '0300 1234567' });
  assert.equal(noCode.ok, false);
  if (!noCode.ok) assert.match(noCode.errors.phone, /country code/);
  const other = validateEnquiry('student', { ...base, phoneCountry: 'other', phone: '300 1234567' });
  assert.equal(other.ok, false);
  if (!other.ok) assert.match(other.errors.phone, /country code/);
  const bad = validateEnquiry('student', { ...base, phoneCountry: 'PK', phone: 'call me' });
  assert.equal(bad.ok, false);
  if (!bad.ok) assert.match(bad.errors.phone, /valid phone/);
  const tampered = validateEnquiry('student', { ...base, phoneCountry: 'ZZ', phone: '0300 1234567' });
  assert.equal(tampered.ok, false);
  if (!tampered.ok) assert.match(tampered.errors.phone, /country code/);
  const ok = validateEnquiry('student', { ...base, phoneCountry: 'PK', phone: '0300 1234567' });
  assert.equal(ok.ok, true);
  if (ok.ok) {
    assert.equal(ok.data.phone, '+92 300 1234567');
    assert.equal('phoneCountry' in ok.data, false);
  }
  const typed = validateEnquiry('student', { ...base, phone: '+971 50 123 4567' });
  assert.equal(typed.ok, true);
  // The staff email shows the joined number.
  if (ok.ok) assert.ok(renderEmailBody('student', ok.data).includes('Phone: +92 300 1234567'));
  // Tutoring and school keep an optional phone.
  assert.equal(validateEnquiry('tutoring', base).ok, true);
  assert.equal(validateEnquiry('school', { ...base, school: 'S', role: 'Teacher' }).ok, true);
});

// Audit round 3, owner decision D2 -- "IELTS" is a programme choice on the
// trial form that skips the exam board and subject questions.
test('validateEnquiry: trial accepts IELTS with no board and no subject', () => {
  const base = { name: 'Z', phoneCountry: 'PK', phone: '0300 1234567', country: 'Pakistan' };
  const r = validateEnquiry('trial', { ...base, programme: 'ielts', format: 'one-to-one' });
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.data.qualification, 'ielts');
    assert.equal('board' in r.data, false);
    assert.equal('subject' in r.data, false);
    assert.equal('programme' in r.data, false);
    assert.equal(r.data.format, 'one-to-one');
    assert.equal('email' in r.data, false);
    const body = renderEmailBody('trial', r.data);
    assert.ok(body.includes('Qualification: IELTS'));
    assert.ok(!body.includes('Exam board'));
  }
  // A form posted without JavaScript still sends the board select: it is dropped for IELTS.
  const noJs = validateEnquiry('trial', { ...base, programme: 'ielts', board: 'not-sure', format: 'help-me-decide' });
  assert.equal(noJs.ok, true);
  if (noJs.ok) assert.equal('board' in noJs.data, false);
  // The hidden qualification from ?program=ielts alone is enough (a page cached before the choice existed).
  const hidden = validateEnquiry('trial', { ...base, qualification: 'ielts' });
  assert.equal(hidden.ok, true);
  if (hidden.ok) assert.equal(hidden.data.format, 'help-me-decide');
  // "School subjects" still needs the subjects, and overrides an IELTS value carried over from a link.
  const school = validateEnquiry('trial', { ...base, programme: 'subjects', qualification: 'ielts' });
  assert.equal(school.ok, false);
  if (!school.ok) assert.ok(school.errors.subject);
  const schoolOk = validateEnquiry('trial', { ...base, programme: 'subjects', qualification: 'ielts', subject: 'A Level Maths' });
  assert.equal(schoolOk.ok, true);
  if (schoolOk.ok) {
    assert.equal('qualification' in schoolOk.data, false);
    assert.equal(schoolOk.data.board, 'not-sure');
  }
  // An unknown programme value is dropped, and the request is treated as school subjects.
  const tampered = validateEnquiry('trial', { ...base, programme: 'unknown' });
  assert.equal(tampered.ok, false);
  if (!tampered.ok) assert.ok(tampered.errors.subject);
  const sat = validateEnquiry('trial', { ...base, programme: 'sat', board: 'aqa' });
  assert.equal(sat.ok, true);
  assert.equal(sat.data.qualification, 'sat');
  assert.equal('board' in sat.data, false);
  assert.ok(renderEmailBody('trial', sat.data).includes('Qualification: SAT'));
  // IELTS still needs name, phone and country.
  const noPhone = validateEnquiry('trial', { name: 'Z', country: 'PK', programme: 'ielts' });
  assert.equal(noPhone.ok, false);
  if (!noPhone.ok) assert.ok(noPhone.errors.phone);
});

test('renderTrialAcknowledgement: names IELTS and sets the time from the country given', async () => {
  const { renderTrialAcknowledgement } = await import('../../_lib/enquiry-validation.ts');
  const { text } = renderTrialAcknowledgement({ name: 'Zara Ali', qualification: 'ielts', format: 'one-to-one', country: 'Pakistan' });
  assert.ok(text.includes('- Programme: IELTS'));
  assert.ok(!text.includes('Exam board'));
  assert.ok(!text.includes('your own time zone'));
  assert.ok(text.includes('in the time zone of the country you gave'));
});

// D-551 (owner, 29 Nov 2026) -- the For Schools register-interest form.
const schoolsBase = { school: 'Example Grammar School', name: 'Sara Malik', email: 'sara@school.example', country: 'UAE' };

test('validateEnquiry: schools needs school, contact name, email and country', () => {
  const r = validateEnquiry('schools', { needs: 'other' });
  assert.equal(r.ok, false);
  if (!r.ok) for (const f of ['school', 'name', 'email', 'country']) assert.ok(r.errors[f], f);
  assert.deepEqual([...ALLOWED_FIELDS_BY_KIND.schools.required].sort(), ['country', 'email', 'name', 'school']);
});

test('validateEnquiry: schools accepts role, phone and message as optional', () => {
  const r = validateEnquiry('schools', { ...schoolsBase, needs: 'teacher-cover' });
  assert.equal(r.ok, true);
  if (r.ok) assert.equal('role' in r.data || 'phone' in r.data || 'message' in r.data, false);
});

test('validateEnquiry: schools needs a ticked need or a message', () => {
  const none = validateEnquiry('schools', schoolsBase);
  assert.equal(none.ok, false);
  if (!none.ok) assert.ok(none.errors.needs);
  assert.equal(validateEnquiry('schools', { ...schoolsBase, message: 'Chemistry cover for a term.' }).ok, true);
  // Only unknown values ticked counts as nothing ticked.
  const bogus = validateEnquiry('schools', { ...schoolsBase, needs: 'free-money,<script>' });
  assert.equal(bogus.ok, false);
});

test('validateEnquiry: schools keeps only allow-listed needs, de-duplicated, in form order', () => {
  const r = validateEnquiry('schools', { ...schoolsBase, needs: 'other,exam-year-revision,bogus,other,resources-licence' });
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.equal(r.data.needs, 'exam-year-revision,resources-licence,other');
    const body = renderEmailBody('schools', r.data);
    assert.ok(body.startsWith('School register-interest form via marlbridge.com'));
    assert.ok(body.includes('School: Example Grammar School'));
    assert.ok(body.includes('What the school needs: Revision classes for an exam year, Licence to adapt study resources, Other'));
  }
});

test('validateEnquiry: schools phone is optional but needs a country code when given', () => {
  const noCode = validateEnquiry('schools', { ...schoolsBase, needs: 'other', phone: '050 123 4567' });
  assert.equal(noCode.ok, false);
  if (!noCode.ok) assert.match(noCode.errors.phone, /country code/);
  const joined = validateEnquiry('schools', { ...schoolsBase, needs: 'other', phoneCountry: 'PK', phone: '0300 1234567' });
  assert.equal(joined.ok, true);
  if (joined.ok) {
    assert.equal(joined.data.phone, '+92 300 1234567');
    assert.equal('phoneCountry' in joined.data, false);
  }
  const typed = validateEnquiry('schools', { ...schoolsBase, needs: 'other', phone: '+971 50 123 4567' });
  assert.equal(typed.ok, true);
  // A code chosen with no number is simply dropped.
  const codeOnly = validateEnquiry('schools', { ...schoolsBase, needs: 'other', phoneCountry: 'AE' });
  assert.equal(codeOnly.ok, true);
  if (codeOnly.ok) assert.equal('phoneCountry' in codeOnly.data, false);
});

test('validateEnquiry: schools strips header-injection characters and drops unknown fields', () => {
  const r = validateEnquiry('schools', { ...schoolsBase, school: 'Evil\r\nBcc: x@evil.example', needs: 'other', injected: 'x' });
  assert.equal(r.ok, true);
  if (r.ok) {
    assert.ok(!/\r|\n/.test(r.data.school));
    assert.equal('injected' in r.data, false);
  }
});

test('validateEnquiry: the older school kind still validates (translated pages, cached forms)', () => {
  assert.equal(validateEnquiry('school', { ...schoolsBase, role: 'Teacher', message: 'Hello' }).ok, true);
});

// ---- Checklist invitations (owner brief, 11 Dec 2026) ----
const checklistTrial = (extra = {}) => ({
  name: 'Sam Test', phone: '7700 900123', phoneCountry: 'GB', country: 'United Kingdom',
  subject: 'A Level Chemistry (7405)', board: 'aqa', format: 'one-to-one', course: 'aqa/a-level/chemistry',
  source: 'resource', resourceId: 'aqa-7405-checklist', placement: 'top', ...extra,
});

test('trial: an allow-listed checklist resource id and placement are kept', () => {
  const r = validateEnquiry('trial', checklistTrial());
  assert.equal(r.ok, true);
  assert.equal(r.data.resourceId, 'aqa-7405-checklist');
  assert.equal(r.data.placement, 'top');
  assert.equal(r.data.source, 'resource');
  assert.equal(r.data.country, 'United Kingdom');
});

test('trial: unknown resource ids and placements are dropped, never rejected; a placement needs a resource', () => {
  const unknown = validateEnquiry('trial', checklistTrial({ resourceId: 'made-up', placement: 'middle' }));
  assert.equal(unknown.ok, true);
  assert.equal(unknown.data.resourceId, undefined);
  assert.equal(unknown.data.placement, undefined);
  const orphan = validateEnquiry('trial', checklistTrial({ resourceId: '', placement: 'bottom' }));
  assert.equal(orphan.ok, true);
  assert.equal(orphan.data.placement, undefined);
});

test('trial: a failed attempt keeps the attribution for the corrected resend', () => {
  const bad = validateEnquiry('trial', checklistTrial({ phone: '12' }));
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.phone);
  const fixed = validateEnquiry('trial', checklistTrial({ placement: 'bottom' }));
  assert.equal(fixed.ok, true);
  assert.equal(fixed.data.placement, 'bottom');
});

test('renderEmailBody: enquiry ID and attribution lead the trial email; unknown when not established', () => {
  const r = validateEnquiry('trial', checklistTrial({ placement: 'bottom' }));
  const body = renderEmailBody('trial', r.data, { enquiryId: 'MB-261211-ABCDEF' });
  assert.match(body, /^Free trial class request via marlbridge.com\n\nEnquiry ID: MB-261211-ABCDEF\nAttribution: AQA 7405 checklist \/ bottom\n/);
  const plain = validateEnquiry('trial', checklistTrial({ resourceId: '', placement: '' }));
  assert.match(renderEmailBody('trial', plain.data), /Attribution: unknown/);
  assert.doesNotMatch(renderEmailBody('tutoring', { name: 'A', email: 'a@b.co', country: 'UK', message: 'hi' }), /Attribution/);
});

test('validateEnquiry: name and country are capped at 100 characters, email at 254', () => {
  const result = validateEnquiry('trial', {
    name: 'N'.repeat(2000), country: 'C'.repeat(2000), email: `${'e'.repeat(300)}@example.com`,
    phoneCountry: 'PK', phone: '0300 1234567', subject: 'Chemistry',
  });
  // The long email is cut to 254 characters, which leaves no "@": it is refused, not sent on
  assert.equal(result.ok, false);
  if (!result.ok) assert.ok(result.errors.email);
  const ok = validateEnquiry('trial', { name: 'N'.repeat(2000), country: 'C'.repeat(2000), phoneCountry: 'PK', phone: '0300 1234567', subject: 'Chemistry' });
  if (ok.ok) {
    assert.equal(ok.data.name.length, 100);
    assert.equal(ok.data.country.length, 100);
  } else {
    assert.fail(`a long name should be cut, not refused: ${JSON.stringify(ok.errors)}`);
  }
});
