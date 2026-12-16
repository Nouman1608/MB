import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSatteriMarkdownProcessor } from '@astrojs/markdown-satteri';
import { responsivePhotosPlugin, addPhotoSrcsets, photoSrcset, PHOTO_SIZES } from '../hast-responsive-photos.mjs';

const render = async (md, hastPlugins = [responsivePhotosPlugin]) => {
  const processor = await createSatteriMarkdownProcessor({ syntaxHighlight: false, hastPlugins });
  return (await processor.render(md, { fileURL: new URL('file:///test.md'), frontmatter: {} })).code;
};

// The real files in public/: the gas-exchange micrograph has 800 and 1200 px copies.
const SEM = '/images/learning/biology/bio-open-135-alveoli-sem-wellcome.jpg';
const FIGURE = `<figure class="my-8"><img src="${SEM}" alt="Alveoli" width="3956" height="2902" loading="lazy" decoding="async" /><figcaption>Cap</figcaption></figure>`;

test('a photograph with copies gets a srcset and sizes; everything else is kept', async () => {
  const html = await render(`Intro.\n\n${FIGURE}\n`);
  assert.match(html, /srcset="\/images\/learning\/biology\/bio-open-135-alveoli-sem-wellcome-800\.jpg 800w, [^"]*-1200\.jpg 1200w, [^"]*wellcome\.jpg 1600w"/);
  assert.ok(html.includes(`sizes="${PHOTO_SIZES}"`));
  assert.ok(html.includes(`src="${SEM}"`), 'the original stays the src');
  assert.ok(html.includes('width="3956" height="2902"'), 'width and height are kept');
  assert.ok(html.includes('<figcaption>Cap</figcaption>'));
});

test('without the plugin there is no srcset (the test can fail)', async () => {
  assert.doesNotMatch(await render(`${FIGURE}\n`, []), /srcset=/);
});

test('a markdown image gets the same srcset', async () => {
  assert.match(await render(`![Alveoli](${SEM})\n`), /srcset="[^"]*-800\.jpg 800w/);
});

test('diagrams, photographs without copies and images with their own srcset are left alone', async () => {
  const svg = '<img src="/images/learning/biology/x.svg" alt="" width="10" height="10" />';
  const own = `<img src="${SEM}" srcset="/a.jpg 1x" alt="" />`;
  const none = '<img src="/images/learning/biology/bio-open-243-lymphocyte-neutrophil-cdc-phil18906.jpg" alt="" />';
  for (const tag of [svg, own, none]) assert.equal(await addPhotoSrcsets(tag), tag);
});

test('only copies that exist and are narrower than the original are listed', async () => {
  const exists = (p) => p.endsWith('-800.jpg');
  assert.equal(await photoSrcset('/images/learning/a/b.jpg', exists, async () => 1100), '/images/learning/a/b-800.jpg 800w, /images/learning/a/b.jpg 1100w');
  assert.equal(await photoSrcset('/images/learning/a/b.jpg', () => false, async () => 1600), undefined);
  assert.equal(await photoSrcset('/images/other/b.jpg', () => true, async () => 1600), undefined);
});
