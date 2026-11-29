import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dedupeResourceLinks, normaliseHref } from '../dedupe-links.ts';

// Shaped like the HTML Sätteri renders for a resource body.
const BODY = `<h2 id="answers">Answers</h2>
<p>See the <a href="/resources/notes/">notes</a> for the method.</p>
<h2 id="more-on-this-topic">More on this topic</h2>
<ul>
<li>Revise with the <a href="/resources/notes/">revision notes</a> and re-read the <a href="/resources/guide/">study guide</a>.</li>
<li>Go to the <a href="/boards/cambridge/igcse/biology/">course hub</a> and tick off the <a href="/checklists/cambridge/igcse/biology/">checklist</a>.</li>
<li>Try all the <a href="/diagnostics/">free 10-minute diagnostics</a>.</li>
<li><a href="/trial/">Book a free trial class</a>.</li>
</ul>
<h2 id="frequently-asked-questions">Frequently asked questions</h2>
<p><strong>Q?</strong> A <a href="/trial/">trial</a> mention in prose stays.</p>
`;
const CHROME = ['/resources/notes/', '/resources/guide/', '/boards/cambridge/igcse/biology/#topic-3', '/checklists/cambridge/igcse/biology/'];

test('removes items whose links the chrome already carries, keeps the rest', () => {
  const out = dedupeResourceLinks(BODY, CHROME);
  assert.match(out, /More on this topic/);
  assert.doesNotMatch(out, /re-read the/);
  assert.doesNotMatch(out, /tick off the/);
  assert.doesNotMatch(out, /<li><a href="\/trial\/">/);
  assert.match(out, /free 10-minute diagnostics/);
});

test('prose, other sections and the FAQ are untouched', () => {
  const out = dedupeResourceLinks(BODY, CHROME);
  assert.match(out, /See the <a href="\/resources\/notes\/">notes<\/a> for the method/);
  assert.match(out, /A <a href="\/trial\/">trial<\/a> mention in prose stays/);
});

test('a section left with no item loses its heading too', () => {
  const out = dedupeResourceLinks(BODY, [...CHROME, '/diagnostics/']);
  assert.doesNotMatch(out, /More on this topic/);
  assert.match(out, /<h2 id="answers">Answers<\/h2>/);
  assert.match(out, /<h2 id="frequently-asked-questions">/);
});

test('nothing covered, nothing changes (the test can fail)', () => {
  const plain = BODY.replace('<li><a href="/trial/">Book a free trial class</a>.</li>\n', '');
  assert.equal(dedupeResourceLinks(plain, []), plain);
  assert.notEqual(dedupeResourceLinks(BODY, []), BODY);
});

test('an earlier heading cannot swallow a later link section', () => {
  const html = `<h2 id="a">Intro</h2>\n<p>x</p>\n<h2 id="b">Where next</h2>\n<ul>\n<li><a href="/resources/guide/">Guide</a></li>\n<li><a href="/resources/other/">Other</a></li>\n</ul>\n`;
  const out = dedupeResourceLinks(html, ['/resources/guide/']);
  assert.doesNotMatch(out, /Guide/);
  assert.match(out, /Other/);
});

test('outside link sections, sales-only items go, but a list is never emptied', () => {
  const html = `<h2 id="how">How to use this page</h2>\n<ol>\n<li>Read it.</li>\n<li>Stuck? <a href="/trial/?source=x">Book a free trial class</a>.</li>\n</ol>\n<ul>\n<li><a href="/pricing/">Fees</a></li>\n</ul>\n`;
  const out = dedupeResourceLinks(html, []);
  assert.match(out, /Read it\./);
  assert.doesNotMatch(out, /Stuck\?/);
  assert.match(out, /Fees/);
});

test('nested lists are left alone', () => {
  const html = `<h2 id="m">More on this topic</h2>\n<ul>\n<li><a href="/resources/guide/">Guide</a>\n<ul>\n<li><a href="/resources/guide/">Again</a></li>\n</ul>\n</li>\n</ul>\n`;
  const out = dedupeResourceLinks(html, ['/resources/guide/']);
  assert.match(out, /More on this topic/);
  assert.match(out, />Guide</);
});

test('normaliseHref', () => {
  assert.equal(normaliseHref('/trial/?course=a%2Fb&amp;source=resource'), '/trial/');
  assert.equal(normaliseHref('/boards/x/#topics'), '/boards/x/');
  assert.equal(normaliseHref('https://marlbridge.com/pricing'), '/pricing/');
  assert.equal(normaliseHref('https://wa.me/923239149918?text=hi'), 'whatsapp');
  assert.equal(normaliseHref('https://www.cambridgeinternational.org/x'), 'https://www.cambridgeinternational.org/x');
});
