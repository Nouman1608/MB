import { test } from 'node:test';
import assert from 'node:assert/strict';
import { whatsappHref, whatsappMessage, tidy } from '../whatsapp.ts';

test('names the course and the page', () => {
  assert.equal(
    whatsappMessage({ interest: 'Cambridge O Level Chemistry', from: 'Ionic bonding revision notes' }),
    "Hi Marlbridge, I'm interested in Cambridge O Level Chemistry tuition (from: Ionic bonding revision notes)",
  );
});

test('falls back to the page title, then to a general line', () => {
  assert.equal(whatsappMessage({ from: 'Fees and pricing' }), "Hi Marlbridge, I'd like to ask about Marlbridge tuition (from: Fees and pricing)");
  assert.equal(whatsappMessage({ about: 'about a free trial class' }), "Hi Marlbridge, I'd like to ask about a free trial class");
  assert.equal(whatsappMessage(), "Hi Marlbridge, I'd like to ask about Marlbridge tuition");
});

test('a title that repeats the interest is not repeated', () => {
  assert.equal(whatsappMessage({ interest: 'IGCSE', from: 'IGCSE' }), "Hi Marlbridge, I'm interested in IGCSE tuition");
});

test('URL-encodes the whole message and keeps the number', () => {
  const href = whatsappHref('923239149918', { interest: 'A Level Maths & Further Maths', from: 'Vectors: 50% of Paper 3?' });
  assert.ok(href.startsWith('https://wa.me/923239149918?text='));
  const text = new URL(href).searchParams.get('text');
  assert.equal(text, "Hi Marlbridge, I'm interested in A Level Maths & Further Maths tuition (from: Vectors: 50% of Paper 3?)");
  assert.doesNotMatch(href.split('?text=')[1], /[ &?#%](?![0-9A-F]{2})/);
});

test('an authored full message is used as it is, blank still editable', () => {
  const text = 'Hi Marlbridge, I found the AQA A Level Chemistry revision checklist (7405) and would like a free trial. The topic I’d like help with is ___.';
  assert.equal(whatsappMessage({ text, interest: 'ignored' }), text);
  assert.equal(new URL(whatsappHref('923239149918', { text })).searchParams.get('text'), text);
  assert.equal(whatsappMessage({ text: '   ', about: 'about a free trial class' }), "Hi Marlbridge, I'd like to ask about a free trial class");
});

test('long titles are shortened on a word boundary', () => {
  const t = tidy('word '.repeat(40), 30);
  assert.ok(t.length <= 31 && t.endsWith('…'));
  assert.equal(tidy('  a \n b  '), 'a b');
});
