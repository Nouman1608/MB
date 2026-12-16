#!/usr/bin/env node
/**
 * Generates public/_redirects.
 *
 * Why static rather than placeholder rules: Cloudflare's `_redirects`
 * placeholder matching did not reliably resolve the two-segment
 * `/resources/:type/:slug/` case in production — it fell through to the
 * single-segment rule and dumped visitors on the index. Enumerated static
 * rules are unambiguous, and Cloudflare evaluates static rules first.
 *
 * The legacy URL shapes this file covers directly:
 *   /resources/<type>/         -> /resources/#<type>    (removed category indexes)
 *   /learning/<slug>/          -> /articles/<slug>/     (section rename)
 *   /resources/<oldSlug>/...   -> /resources/<newSlug>/ (CONSOLIDATED_RESOURCES renames)
 *
 * WS1 (AUTHORITY/PRACTICE/TOOLS/GROWTH MEGA PROGRAMME) additionally emits a
 * syllabus/specification-code discovery family:
 *   /syllabus/<CODE>/          -> the code's canonical academic hub page
 * generated from src/utils/academic/codeIndex.ts's allCodeEntries() (built
 * strictly from activeOnly() combinations, so a code can never redirect to
 * another board's hub). Codes containing letters get BOTH an uppercase and
 * a lowercase rule -- Cloudflare's `_redirects` path matching is
 * case-sensitive, and a learner typing a code by hand may not match the
 * board's own published casing (e.g. "h432" vs "H432"). Purely numeric
 * codes (the majority -- Cambridge, AQA) need only one rule.
 *
 * 2026-09-07 ceiling breach and Bulk Redirects migration (D-147, D-148):
 * `_redirects` hit 2,019 static rules, over Cloudflare's 2,000-rule
 * ceiling -- new rules were being silently dropped. The dominant
 * contributor, a "Flattened resource URLs" block emitting one rule per
 * resource for `/resources/<type>/<slug>/ -> /resources/<slug>/` (1,583
 * rules), was NOT rewritten as `:splat`/placeholder wildcard rules --
 * this file's own "Why static rather than placeholder rules" note above
 * is a direct, documented account of this exact two-segment shape failing
 * in production under placeholder matching once already. Instead: (1)
 * the CONSOLIDATED_RESOURCES over-enumeration below was narrowed to each
 * old slug's actual former type (D-147, ~192 rules saved, same
 * enumerated-rule strategy, still in effect below), and (2) the entire
 * flattened-resource-URL rule set was migrated out of this file into a
 * Cloudflare Bulk Redirects List (`marlbridge_flattened_resources`,
 * account-level, evaluated in front of Pages, not subject to the
 * `_redirects` ceiling) enabled by a Bulk Redirect Rule
 * (`marlbridge_flattened_resources_rule`). D-148 confirmed the migration
 * live -- three spot-checked legacy URLs each 301-redirected correctly
 * with the site's own logged-in browser session -- and removed the
 * flattened-block emission loop from this generator accordingly. If a
 * resource's `resourceType` is later reclassified, the stale
 * type-prefixed URL is now the Bulk Redirect List's problem, not this
 * file's -- add the new mapping to that List directly in the Cloudflare
 * dashboard (or via the API, with a write-scoped token) rather than here.
 * See docs/decision-log.md D-147 and D-148 for the full account.
 *
 * Run: npm run generate:redirects  (build does this automatically)
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { execSync } from 'node:child_process';

const RESOURCE_TYPES = [
  'study-guides', 'revision-notes', 'past-papers', 'practice-questions',
  'exam-preparation', 'subject-guides', 'learning-articles',
];

/**
 * Resources that have been consolidated into another resource and removed
 * from the content collection. Their old URLs (flat and every nested type
 * variant) must keep 301-redirecting to the surviving resource so no dead
 * link or de-indexed URL is left live. Add an entry here whenever a
 * resource file is deleted in favour of another; do not remove entries
 * once added, since external links/bookmarks/search results may still
 * point at the old slug indefinitely.
 */
const CONSOLIDATED_RESOURCES = {
  // /resources/stoichiometry/ -> /resources/formulae-equations-and-the-mole/
  // Reason: "Stoichiometry and the Mole" was a 28-line stub with no
  // syllabus-verified content; consolidated into the authoritative
  // "Formulae, Equations and the Mole" resource (Phase 1 QA, Aug 2026).
  stoichiometry: 'formulae-equations-and-the-mole',
  // /resources/atoms-elements-and-compounds/ -> /resources/atomic-structure/
  // Reason: both resources independently declared identical syllabusTopics
  // coverage (0620/5070 subtopics 2.1-2.3) - a genuine duplicate found
  // during the site-wide audit. "Atomic Structure" is the more complete
  // resource (worked examples, AS-Level bridge, referenced in site UI
  // copy); its missing ion-configuration content was merged in from the
  // retired page before deletion (Site-wide audit, Aug 2026).
  'atoms-elements-and-compounds': 'atomic-structure',

  // --- Duplicate-content sweep, 2026-08-23 ---
  // The weekly content-automation job generated two separate resource
  // files for the same official syllabusTopics scope (same board,
  // qualification, syllabus code and subtopic) under two different slug
  // conventions on at least 27 occasions, discovered during a full-site
  // Google Search Console duplicate-content audit. Each pair was verified
  // by hand (not just by matching taxonomy tags -- several same-tag pairs
  // turned out to be genuinely different content sharing one coarse
  // official subtopic label, e.g. "forces-and-motion" vs
  // "moments-and-stability", and were deliberately left alone). For each
  // confirmed duplicate, the higher-word-count / more complete file was
  // kept; the other is retired here. See docs/decision-log.md D-010.
  'ict-computer-systems-revision-notes': 'igcse-ict-computer-systems-revision-notes',
  'world-history-nineteenth-century-revision-notes': 'igcse-world-history-nineteenth-century-revision-notes',
  'english-language-analysis-practice': 'oxfordaqa-english-language-practice',
  'as-chem-equilibria-practice': 'as-chemistry-equilibria-practice',
  'igcse-accounting-fundamentals-practice': 'fundamentals-of-accounting-practice',
  'english-language-analysis-revision-notes': 'oxfordaqa-english-language-revision-notes',
  'graphs-and-curves-practice': 'mathematics-graphs-curves-practice',
  'igcse-economics-basic-problem-practice': 'the-basic-economic-problem-practice',
  'igcse-ict-computer-systems-practice': 'ict-computer-systems-practice',
  'as-physics-deformation-of-solids-practice': 'as-physics-deformation-practice',
  'as-chem-bonding-shapes-practice': 'as-chemistry-shapes-imf-practice',
  'fundamentals-of-accounting-revision-notes': 'igcse-accounting-fundamentals-revision-notes',
  'commerce-and-production-revision-notes': 'igcse-commerce-production-revision-notes',
  'as-chem-equilibria-revision-notes': 'as-chemistry-equilibria-revision-notes',
  'as-chem-bonding-shapes-revision-notes': 'as-chemistry-shapes-imf-revision-notes',
  'igcse-geography-population-settlement-practice': 'population-and-settlement-practice',
  // D-141 fix-up, 2026-09-06: this entry was backwards after I146's
  // rename (the plain-'igcse'-prefixed slug was misnamed -- it held
  // OxfordAQA IGCSE Biology content under a Cambridge-reading slug
  // adjacent to the genuine Cambridge family). The file was renamed to
  // the correct oxfordaqa-prefixed slug, so old links to the retired
  // slug now redirect forward to the live one.
  'igcse-biology-organisation-practice': 'igcse-oxfordaqa-biology-organisation-practice',
  'igcse-commerce-production-practice': 'commerce-and-production-practice',
  'graphs-and-curves-revision-notes': 'mathematics-graphs-curves-revision-notes',
  'igcse-world-history-nineteenth-century-practice': 'world-history-nineteenth-century-practice',
  'a-psychology-approaches-practice': 'psychology-approaches-and-debates-practice',
  'as-chem-energetics-revision-notes': 'as-chemistry-hess-law-revision-notes',
  'as-chem-energetics-practice': 'as-chemistry-hess-law-practice',
  'igcse-computer-science-algorithms-practice': 'igcse-oxfordaqa-computer-science-algorithms-practice',
  'population-and-settlement-revision-notes': 'igcse-geography-population-settlement-revision-notes',
  'psychology-approaches-and-debates-revision-notes': 'a-psychology-approaches-revision-notes',
  'the-basic-economic-problem-revision-notes': 'igcse-economics-basic-problem-revision-notes',

  // --- D-119 fix-up, 2026-09-02: complete the D-048 merge that was never
  // actually executed for these two files. D-048 (2026-08-26) recorded
  // both as "retired" and "301-redirected via CONSOLIDATED_RESOURCES", but
  // the commit that landed D-048's other changes (583d806) never actually
  // deleted these two .md files or added these two map entries -- they
  // remained live, unredirected duplicate pages for a week until this
  // fix-up. See docs/decision-log.md D-119 for the full account. ---
  'law-english-legal-system-revision-notes': 'a-law-english-legal-system-revision-notes',
  'sociology-research-methods-revision-notes': 'igcse-sociology-methods-inequality-revision-notes',

  // I166 fix-up, audit batch K3: this file's slug promised "global
  // economy" (economic development and the global economy) content but
  // its title, topic/subtopic tags and body were entirely Measurement of
  // Macroeconomic Performance (a different sub-topic of the same unit).
  // Renamed to match its actual content; the old slug now redirects
  // forward to the renamed file.
  'oxfordaqa-a-level-economics-global-economy-revision-notes': 'oxfordaqa-a-level-economics-macroeconomic-performance-revision-notes',

  // I211 fix-up, D-172 (English literature cluster, batch 1): this file
  // sat in the IGCSE English Literature (0475) family but dropped the
  // qualification-prefix slug convention all six siblings carry, which
  // is exactly the kind of unqualified literature slug that has already
  // collided with another board's resource once in this corpus. Renamed
  // to the family convention; old slug now redirects forward.
  'english-literature-paper-2-drama-revision-notes': 'igcse-english-literature-paper-2-drama-revision-notes',

  // D-509 (owner, 19 Nov 2026): two Edexcel 4MA1 practice sets covered the
  // same scope (Topic 2, 2.1 Use of symbols and 2.2 Algebraic manipulation).
  // The smaller set's one question not already covered (Q1, negative, zero
  // and fractional indices) moved into the larger set as Q13; its other five
  // duplicated larger-set questions and were dropped. Old slug redirects.
  'edexcel-igcse-mathematics-algebraic-manipulation-practice': 'edexcel-igcse-maths-4ma1-use-of-symbols-and-algebraic-manipulation-practice',
};


/**
 * The `resourceType` each CONSOLIDATED_RESOURCES old slug actually carried
 * immediately before its file was deleted (recovered from git history:
 * `git show <delete-commit>^:src/content/resources/<oldSlug>.md`). Used to
 * emit only the bare old-slug rule plus this ONE type-prefixed variant,
 * instead of blindly enumerating all seven RESOURCE_TYPES per retired slug
 * (a resource can only ever have carried one resourceType at a time, so six
 * of the seven were always dead weight). Added 2026-09-07 when this
 * over-enumeration was identified as the cheapest safe cut once
 * `_redirects` breached Cloudflare's 2,000-static-rule ceiling (2,019
 * rules) -- see docs/decision-log.md D-147. Populate a new entry the same
 * way whenever a resource is added to CONSOLIDATED_RESOURCES; if its former
 * type can't be recovered from history, fall back to emitting all of
 * RESOURCE_TYPES for that one slug rather than guessing.
 */
const CONSOLIDATED_RESOURCE_FORMER_TYPES = {
  'stoichiometry': 'study-guides',
  'atoms-elements-and-compounds': 'study-guides',
  'ict-computer-systems-revision-notes': 'revision-notes',
  'world-history-nineteenth-century-revision-notes': 'revision-notes',
  'english-language-analysis-practice': 'practice-questions',
  'as-chem-equilibria-practice': 'practice-questions',
  'igcse-accounting-fundamentals-practice': 'practice-questions',
  'english-language-analysis-revision-notes': 'revision-notes',
  'graphs-and-curves-practice': 'practice-questions',
  'igcse-economics-basic-problem-practice': 'practice-questions',
  'igcse-ict-computer-systems-practice': 'practice-questions',
  'as-physics-deformation-of-solids-practice': 'practice-questions',
  'as-chem-bonding-shapes-practice': 'practice-questions',
  'fundamentals-of-accounting-revision-notes': 'revision-notes',
  'commerce-and-production-revision-notes': 'revision-notes',
  'as-chem-equilibria-revision-notes': 'revision-notes',
  'as-chem-bonding-shapes-revision-notes': 'revision-notes',
  'igcse-geography-population-settlement-practice': 'practice-questions',
  'igcse-biology-organisation-practice': 'practice-questions',
  'igcse-commerce-production-practice': 'practice-questions',
  'graphs-and-curves-revision-notes': 'revision-notes',
  'igcse-world-history-nineteenth-century-practice': 'practice-questions',
  'a-psychology-approaches-practice': 'practice-questions',
  'as-chem-energetics-revision-notes': 'revision-notes',
  'as-chem-energetics-practice': 'practice-questions',
  'igcse-computer-science-algorithms-practice': 'practice-questions',
  'population-and-settlement-revision-notes': 'revision-notes',
  'psychology-approaches-and-debates-revision-notes': 'revision-notes',
  'the-basic-economic-problem-revision-notes': 'revision-notes',
  'law-english-legal-system-revision-notes': 'revision-notes',
  'sociology-research-methods-revision-notes': 'revision-notes',
  'oxfordaqa-a-level-economics-global-economy-revision-notes': 'revision-notes',
  'english-literature-paper-2-drama-revision-notes': 'revision-notes',
  'edexcel-igcse-mathematics-algebraic-manipulation-practice': 'practice-questions',
};

const slugsIn = async (dir) =>
  (await readdir(dir)).filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''));

// A hidden draft article builds no page, so it must not get a /learning/ rule either.
const isDraftArticle = async (slug) => /^draft:\s*true\s*$/m.test(
  ((await readFile(`src/content/articles/${slug}.md`, 'utf8')).split(/^---\s*$/m)[1]) ?? '');
const articles = [];
for (const slug of await slugsIn('src/content/articles')) if (!(await isDraftArticle(slug))) articles.push(slug);

const pad = (s) => (s.length >= 57 ? s + '  ' : s.padEnd(58, ' '));
const lines = [
  '# Generated by scripts/generate-redirects.mjs — do not edit by hand.',
  '# Static rules first (Cloudflare evaluates these before dynamic ones).',
];

const codeEntriesRaw = execSync(
  'node --experimental-strip-types --no-warnings -e "' +
  'import(\'./src/utils/academic/codeIndex.ts\').then(m => { ' +
  'const entries = m.allCodeEntries().map(e => ({ code: e.code, hubPath: e.hubPath })); ' +
  'process.stdout.write(JSON.stringify(entries)); });"',
  { encoding: 'utf8', cwd: process.cwd() },
);
const codeEntries = JSON.parse(codeEntriesRaw);
// December 2026 -- codes with their own /syllabus/<CODE>/ page
// (src/utils/academic/syllabus-code-pages.ts) get no redirect at that exact
// address. Their lower-case spelling keeps its redirect to the course hub, as
// before: pointing it at the page would loop if rule matching ever ignored case.
const codePageCodes = new Set(JSON.parse(execSync(
  'node --experimental-strip-types --no-warnings -e "' +
  'import(\'./src/utils/academic/syllabus-code-pages.ts\').then(m => { ' +
  'process.stdout.write(JSON.stringify(m.syllabusCodePageCodes())); });"',
  { encoding: 'utf8', cwd: process.cwd() },
)));

// D-298 -- three external URLs that Google Search Console reported as
// "Not found (404)" on 2026-09-23 (Pages report). They were never
// marlbridge.com routes but are linked from somewhere, so each goes to the
// resource that covers the same Cambridge 9701/9702 topic. Nothing
// speculative: only URLs Google actually requested are listed.
lines.push('', '# External legacy URLs seen as 404 in Search Console (D-298)');
for (const [from, to] of [
  ['/a-level/chemistry/cie/20-1-addition-polymerisation/', '/resources/as-addition-polymerisation/'],
  ['/a-level/chemistry/cie/20-1-addition-polymerisation', '/resources/as-addition-polymerisation/'],
  ['/alevel/physics-9702/oscillations', '/resources/a-physics-oscillations/'],
  ['/alevel/physics-9702/oscillations/', '/resources/a-physics-oscillations/'],
  ['/resources/cambridge-international-as-a-level-physics-9702-topic-7-waves-study-guide', '/resources/as-physics-waves/'],
  ['/resources/cambridge-international-as-a-level-physics-9702-topic-7-waves-study-guide/', '/resources/as-physics-waves/'],
]) {
  lines.push(`${pad(from)}${to}  301`);
}

// Search Console, December 2026. These routes were retired when the IB
// syllabus changed. History now has several regional decks for HL students.
lines.push('', '# Retired IB decks and legacy resource links');
for (const [from, to] of [
  ['/chemistry-9701/chemical-energetics', '/resources/as-chemical-energetics-hess-law-and-enthalpy-cycles/'],
  ['/authors/ameer-hamza/resources', '/authors/ameer-hamza/'],
  ['/flashcards/ib/ib-dp/psychology/ib-dp-psychology-psychology-of-human-relationships', '/flashcards/ib/ib-dp/psychology/ib-dp-psychology-2027-human-relationships/'],
  ['/flashcards/ib/ib-dp/psychology/ib-dp-psychology-health-psychology', '/flashcards/ib/ib-dp/psychology/ib-dp-psychology-2027-health-and-well-being/'],
  ['/flashcards/ib/ib-dp/psychology/ib-dp-psychology-cognitive-approach', '/flashcards/ib/ib-dp/psychology/ib-dp-psychology-2027-cognitive-approach/'],
  ['/flashcards/ib/ib-dp/psychology/ib-dp-psychology-sociocultural-approach', '/flashcards/ib/ib-dp/psychology/ib-dp-psychology-2027-sociocultural-approach/'],
  ['/flashcards/ib/ib-dp/world-history/ib-dp-world-history-prescribed-subjects', '/flashcards/ib/ib-dp/world-history/ib-dp-history-2028-focused-study/'],
  ['/flashcards/ib/ib-dp/world-history/ib-dp-world-history-world-history-topics', '/flashcards/ib/ib-dp/world-history/ib-dp-history-2028-thematic-study/'],
  ['/flashcards/ib/ib-dp/world-history/ib-dp-world-history-hl-options-depth-studies', '/flashcards/ib/ib-dp/world-history/'],
]) {
  lines.push(`${pad(`${from}/`)}${to}  301`, `${pad(from)}${to}  301`);
}

// D-454 -- /sitemap.xml is the address crawlers and SEO tools try first, and
// it returned the 404 page (the real file is /sitemap-index.xml, which
// robots.txt already names). One rule sends it to the real index.
lines.push('', '# Conventional sitemap address -> the real sitemap index (D-454)');
lines.push(`${pad('/sitemap.xml')}/sitemap-index.xml  301`);

// D-516 -- the sitemap is now split by page type (sitemap-resources-0.xml
// and so on; see src/utils/seo/sitemap-groups.ts), so the single file it
// used to be no longer exists. Anything that kept its address is sent to
// the index, which lists every child file.
lines.push('', '# Former single sitemap file -> the sitemap index (D-516)');
lines.push(`${pad('/sitemap-0.xml')}/sitemap-index.xml  301`);

// D-483 (owner, 16 Nov 2026) -- the Saudi Arabia, Kuwait and Bahrain pages
// were near-identical, so they fold back into the Gulf overview.
lines.push('', '# Gulf country pages folded into /gulf/ (D-483)');
for (const c of ['saudi-arabia', 'kuwait', 'bahrain']) {
  lines.push(`${pad(`/${c}/`)}/gulf/  301`, `${pad(`/${c}`)}/gulf/  301`);
}

// D-505 (19 Nov 2026) -- OCR AS Economics H060 moved to the Version 3.0
// specification. Five flashcard topic pages took new slugs; each old page
// goes to the Version 3.0 area that now holds its cards.
lines.push('', '# OCR AS Economics H060 flashcard topics renamed for Version 3.0 (D-505)');
for (const [oldTopic, newTopic] of [
  ['scarcity-and-choice', 'introduction-to-microeconomics'],
  ['how-competitive-markets-work', 'the-role-of-markets'],
  ['market-failure-and-government-intervention', 'the-role-of-markets'],
  ['economic-policy-objectives-and-indicators-of-macroeconomic-performance', 'economic-policy-objectives'],
  ['the-application-of-policy-instruments', 'implementing-policy'],
]) {
  const from = `/flashcards/ocr/as-level/economics/${oldTopic}-ocr-aslevel-economics`;
  const to = `/flashcards/ocr/as-level/economics/${newTopic}-ocr-aslevel-economics/`;
  lines.push(`${pad(`${from}/`)}${to}  301`, `${pad(from)}${to}  301`);
}

// D-535d (25 Nov 2026) -- six thin courses now list the specification's numbered
// sections as topics instead of two papers or units. Each old paper-level
// flashcard topic page goes to that course's flashcard page.
lines.push('', '# Flashcard topic pages replaced by numbered-section topics (D-535d)');
for (const [course, oldTopics] of [
  ['cambridge/igcse/islamiyat', ['paper-1-0493', 'paper-2-0493']],
  ['cambridge/o-level/islamiyat', ['paper-1-2058', 'paper-2-2058']],
  ['cambridge/o-level/pakistan-studies', ['paper-1-history-culture-2059', 'paper-2-environment-2059']],
  ['aqa/gcse/psychology', ['paper-1-cognition-and-behaviour-8182', 'paper-2-social-context-and-behaviour-8182']],
  ['ocr/gcse/business', ['business-activity-marketing-and-people-ocr-gcse-business', 'operations-finance-and-influences-on-business-ocr-gcse-business']],
  ['aqa/as-level/business', ['what-is-business-managing-marketing-and-finance-aqa-aslevel-business', 'managing-people-and-operations-aqa-aslevel-business']],
]) {
  for (const oldTopic of oldTopics) {
    const from = `/flashcards/${course}/${oldTopic}`;
    const to = `/flashcards/${course}/`;
    lines.push(`${pad(`${from}/`)}${to}  301`, `${pad(from)}${to}  301`);
  }
}
lines.push('', '# Syllabus/specification-code discovery: /syllabus/<CODE>/ -> canonical hub (WS1),');
lines.push('# except the exact address of a code with its own /syllabus/<CODE>/ page');
for (const { code, hubPath } of codeEntries) {
  if (!codePageCodes.has(code)) lines.push(`${pad(`/syllabus/${code}/`)}${hubPath}  301`);
  if (/[A-Z]/.test(code)) {
    lines.push(`${pad(`/syllabus/${code.toLowerCase()}/`)}${hubPath}  301`);
  }
}

lines.push('', '# Consolidated resources: old slug (flat + its former type) -> surviving resource');
for (const [oldSlug, newSlug] of Object.entries(CONSOLIDATED_RESOURCES)) {
  lines.push(`${pad(`/resources/${oldSlug}/`)}/resources/${newSlug}/  301`);
  const formerType = CONSOLIDATED_RESOURCE_FORMER_TYPES[oldSlug];
  const typesToEmit = formerType ? [formerType] : RESOURCE_TYPES;
  for (const type of typesToEmit) {
    lines.push(`${pad(`/resources/${type}/${oldSlug}/`)}/resources/${newSlug}/  301`);
  }
}

lines.push('', '# Removed resource-type indexes -> anchored section on the resources page');
for (const type of RESOURCE_TYPES) {
  lines.push(`${pad(`/resources/${type}/`)}/resources/#${type}  301`);
}

lines.push('', '# Section rename: /learning/ -> /articles/');
for (const slug of articles.sort()) {
  lines.push(`${pad(`/learning/${slug}/`)}/articles/${slug}/  301`);
}
lines.push(`${pad('/learning/')}/articles/  301`);

lines.push('', '# Dynamic fallbacks for any legacy URL not enumerated above.');
lines.push(`${pad('/learning/*')}/articles/:splat  301`);

const out = lines.join('\n') + '\n';
await writeFile(join('public', '_redirects'), out, 'utf8');
console.log(`_redirects written — flattened resource URLs now live in Cloudflare Bulk Redirects (D-148), ${RESOURCE_TYPES.length} type-index rules, ${articles.length + 1} article rules, ${codeEntries.length} syllabus codes (${codePageCodes.size} with their own page), ${lines.length} lines total.`);
