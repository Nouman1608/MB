/**
 * The sitemap is split by section (sitemap-<section>-<n>.xml) under
 * sitemap-index.xml. The audit scripts only need every <loc>, so this returns
 * the concatenated XML of every child sitemap in `dist`.
 */
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

export async function readAllSitemapXml(dist) {
  const files = (await readdir(dist)).filter((f) => /^sitemap-(?!index).+\.xml$/.test(f)).sort();
  if (files.length === 0) throw new Error(`No sitemap-*.xml files found in ${dist}`);
  const parts = [];
  for (const f of files) parts.push(await readFile(join(dist, f), 'utf8'));
  return parts.join('\n');
}
