#!/usr/bin/env node
/**
 * v1.2 WS13 — consolidated negative-fixture validation suite.
 *
 * The master v1.2 brief names a list of failure categories every validator
 * in this repo must actually catch, not just be assumed to catch:
 * cross-board contamination, resource leakage, source-domain mismatches,
 * spec-code mismatches, legacy/revised code collisions, the AQA/OCR IGCSE
 * prohibition, status contradictions, resource-count claims (llms.txt),
 * invalid Person/Organization schema, invalid Course schema, form
 * validation/spam/rate-limiting, and sitemap/noindex consistency.
 *
 * Individual workstreams already proved several of these one at a time via
 * manual injected fixtures (WS1: cross-board rules; WS2: status
 * contradictions; WS3: enquiry-form unit tests). This script is the
 * consolidated, re-runnable version: for each category it can exercise
 * programmatically, it mutates a real source file, asserts the relevant
 * validator FAILS with the expected message, then restores the original
 * file byte-for-byte and asserts a clean re-run. It never runs a mutation
 * and a restore in a way `set -e` could interrupt (a real mishap earlier
 * in this session) — every step captures its own exit code explicitly.
 *
 * Categories proven here: AQA/OCR IGCSE prohibition (A), spec-code /
 * legacy-revised collision (B), resource-leakage / inactive-board claim
 * (C), status contradiction (D), llms.txt resource-count-claim honesty (E),
 * FX-policy approved-base-rate protection and conversion-drift rejection
 * (L, M, v1.x Closure WS8), assessment-structure weighting-total and
 * legacy/current-collision rejection (N, O, v1.x Closure WS5), translated-route
 * canonical/hreflang integrity on the built dist/ output (P, v1.x Closure WS2),
 * a specification code that no longer matches its own syllabuses.ts entry
 * (W, Post-v2.0 Quality Closure WS2 -- proves the exact validator check that
 * the corrected Edexcel Law YLA1 code now satisfies, and that a regression
 * back to the old incorrect YLA11 code would be caught, not silently allowed),
 * grade-threshold route collisions, mark-basis mismatches and
 * unavailable-grades-as-zero (X, Post-v2.0 Quality Closure WS6), a flagship
 * practice-questions file whose numbered items no longer parse into a
 * matching question/answer count (Y, Post-v2.0 Quality Closure WS8), and a
 * rendered academic-label (Level/Board/Qualification data-pagefind-filter
 * tag) that no longer matches its page's own frontmatter (Z, Flagship
 * Dominance Programme WS-A), a resource page on which the retired blanket
 * "Reviewed by teachers" trust line reappears (AA; originally D-092, inverted
 * when D-134 rescinded that claim), and a form control whose id no longer
 * matches its <label for=...> (AC, Flagship Dominance/Trust programme,
 * D-099, accessibility audit), and a diagnostic set recorded as reviewed by
 * a reviewer who does not teach its subject (AH, D-328), and a diagnostic
 * question that refers to another question the diagnostic does not show (AI, D-329),
 * and a diagnostic topic override naming a topic its question is not mapped to (AJ, M9),
 * and a Foundation/Higher diagnostic set using the Core/Extended slugs (AK).
 *
 * Categories proven elsewhere, not re-implemented here (see comments below
 * each skip): cross-board topic contamination (test-cross-board-regression.mjs,
 * runs on every build), form validation/spam/rate-limiting (
 * functions/api/__tests__/enquiry-validation.test.mjs, 18 cases), invalid
 * Person/Organization schema (enforced structurally by content.config.ts's
 * required, no-default `entityType` field — a missing/invalid value fails
 * Zod parsing at build time, not a separate runtime check), sitemap/noindex
 * consistency (verified by direct dist inspection each release, see the
 * v1.2 final report).
 */
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

let passed = 0;
let failed = 0;

function run(cmd) {
  try {
    execSync(cmd, { stdio: 'pipe', cwd: process.cwd() });
    return { code: 0, out: '' };
  } catch (e) {
    return { code: e.status ?? 1, out: (e.stdout?.toString() ?? '') + (e.stderr?.toString() ?? '') };
  }
}

function withMutation(file, mutate, opts) {
  withMutations([{ file, mutate }], opts);
}

// Several files broken together (e.g. a page and the record that verifies
// it), each restored afterwards. Same line-ending handling as withMutation.
function withMutations(mutations, { validatorCmd, expectSubstring, label }) {
  // Each mutate() callback matches against a literal '\n'-joined search
  // string. On a checkout with core.autocrlf=true (the Windows default),
  // readFileSync returns real '\r\n' line endings, so those literal
  // searches silently fail to match even though the content is otherwise
  // identical -- normalize to LF for the mutate() step, then restore CRLF
  // on write-back only if the file actually had it, so this never changes
  // the file's line-ending style on disk (the finally-block restore below
  // still writes back the untouched `original` bytes either way).
  const originals = mutations.map(({ file }) => [file, readFileSync(file, 'utf8')]);
  try {
    for (const [i, { file, mutate }] of mutations.entries()) {
      const original = originals[i][1];
      const hadCRLF = original.includes('\r\n');
      const normalized = hadCRLF ? original.replace(/\r\n/g, '\n') : original;
      let mutated = mutate(normalized);
      if (mutated === normalized) throw new Error(`${label}: mutation did not change ${file} — check the search string still matches`);
      if (hadCRLF) mutated = mutated.replace(/\n/g, '\r\n');
      writeFileSync(file, mutated);
    }
    const { code, out } = run(validatorCmd);
    if (code === 0) {
      console.log(`  ✗ ${label}: validator PASSED on broken input (expected it to fail) — this validator has a gap`);
      failed++;
      return;
    }
    if (!out.includes(expectSubstring)) {
      console.log(`  ✗ ${label}: validator failed, but not with the expected message ("${expectSubstring}"). Actual output:\n${out}`);
      failed++;
      return;
    }
    console.log(`  ✓ ${label}: validator correctly failed with the expected message`);
    passed++;
  } finally {
    for (const [file, original] of originals) writeFileSync(file, original);
    const { code } = run(validatorCmd);
    if (code !== 0) {
      console.log(`  ✗✗ ${label}: RESTORE FAILED — ${originals.map(([f]) => f).join(', ')} did not return to a validator-clean state. Manual check required.`);
      failed++;
    }
  }
}

console.log('v1.2 WS13 — Negative validation test suite\n');

// A. AQA/OCR IGCSE prohibition
console.log('[A] AQA does not offer IGCSE (FORBIDDEN_COMBINATIONS)');
withMutation(
  'src/data/academic/matrix.ts',
  (text) => {
    const marker = '] as const;';
    const badRow = `  ...rows('aqa', 'igcse', ['chemistry'], {\n    boardOfferingStatus: 'ACTIVE', marlbridgeStatus: 'ACTIVE', evidence: 'marlbridge',\n    source: 'WS13 negative-fixture test row -- should never be committed',\n    codes: { chemistry: 'TESTBAD' },\n  }),\n`;
    return text.replace(marker, badRow + marker);
  },
  {
    validatorCmd: 'node scripts/validate-academic-matrix.mjs',
    expectSubstring: 'FORBIDDEN combination',
    label: 'aqa+igcse ACTIVE row is rejected',
  },
);

// B. Spec-code claimed by two boards (also covers legacy/revised collisions --
// the same rule fires whether the collision is a data-entry error or two
// genuinely different specs that happen to reuse a code string).
console.log('\n[B] No specification code claimed by more than one board');
withMutation(
  'src/data/academic/matrix.ts',
  (text) => {
    const marker = '] as const;';
    const badRow = `  ...rows('aqa', 'gcse', ['chemistry'], {\n    boardOfferingStatus: 'ACTIVE', marlbridgeStatus: 'ACTIVE', evidence: 'marlbridge',\n    source: 'WS13 negative-fixture test row -- should never be committed',\n    codes: { chemistry: 'H432' },\n  }),\n`;
    return text.replace(marker, badRow + marker);
  },
  {
    validatorCmd: 'node scripts/validate-cross-board-integrity.mjs',
    expectSubstring: 'is claimed by multiple boards',
    label: 'duplicate code H432 across two boards is rejected',
  },
);

// C. Resource leakage: a resource claiming a board+qualification with no
// ACTIVE matrix combination for its subject.
console.log('\n[C] Resource cannot claim a board+qualification with no ACTIVE combination');
withMutation(
  'src/content/resources/ocr-gcse-chemistry-atomic-structure.md',
  (text) => text.replace('boards: ["ocr"]\nqualifications: ["gcse"]', 'boards: ["aqa"]\nqualifications: ["igcse"]'),
  {
    validatorCmd: 'node scripts/validate-academic-content.mjs',
    expectSubstring: 'is not an ACTIVE combination',
    label: 'resource falsely tagged aqa+igcse chemistry is rejected',
  },
);

// D. Status contradiction: marlbridgeTeaches: "teaching" alongside
// not-yet-offered body copy.
console.log('\n[D] marlbridgeTeaches cannot contradict page body copy');
withMutation(
  'src/content/programs/gcse.md',
  (text) => text.replace(
    'Marlbridge teaches GCSE across AQA and OCR, subject by subject',
    'GCSE teaching is not yet offered at Marlbridge, subject by subject',
  ),
  {
    validatorCmd: 'node scripts/validate-commercial-claims.mjs',
    expectSubstring: 'cannot both be true',
    label: '"teaching" + "not yet offered" copy contradiction is rejected',
  },
);

// E. llms.txt resource-count-claim honesty: the category list must be
// derived from real resource data, not hardcoded -- proven by showing it
// changes correctly when the underlying data changes, then reverts.
console.log('\n[E] llms.txt resource-category claims are live-derived, not hardcoded');
// D-379 -- past-papers resources now exist (past-paper guides, 28 Sep 2026),
// so the derivation is proven with the still-empty learning-articles category.
{
  const resourceFile = 'src/content/resources/ocr-gcse-chemistry-atomic-structure.md';
  const llmsFile = 'public/llms.txt';
  const originalResource = readFileSync(resourceFile, 'utf8');
  const originalLlms = readFileSync(llmsFile, 'utf8');
  try {
    if (originalLlms.includes('learning articles')) {
      console.log('  ✗ precondition failed: llms.txt already claims "learning articles" before mutation -- cannot prove derivation');
      failed++;
    } else {
      writeFileSync(resourceFile, originalResource.replace('resourceType: "study-guides"', 'resourceType: "learning-articles"'));
      run('node scripts/generate-llms-txt.mjs');
      const mutatedLlms = readFileSync(llmsFile, 'utf8');
      if (mutatedLlms.includes('learning articles')) {
        console.log('  ✓ llms.txt correctly started claiming "learning articles" once a learning-articles resource existed');
        passed++;
      } else {
        console.log('  ✗ llms.txt did NOT pick up the new learning-articles resource -- generation may be stale/hardcoded');
        failed++;
      }
    }
  } finally {
    writeFileSync(resourceFile, originalResource);
    run('node scripts/generate-llms-txt.mjs');
    const restoredLlms = readFileSync(llmsFile, 'utf8');
    if (restoredLlms !== originalLlms) {
      console.log('  ✗✗ RESTORE FAILED — llms.txt did not return to its original content. Manual check required.');
      failed++;
    } else {
      console.log('  ✓ llms.txt correctly reverted once the learning-articles resource was removed again');
      passed++;
    }
  }
}

console.log('\n[F] Form validation, spam and success/failure paths');
console.log('  → covered by functions/api/__tests__/enquiry-validation.test.mjs (18 cases; run separately via');
console.log('    `node --experimental-strip-types --test functions/api/__tests__/enquiry-validation.test.mjs`)');

console.log('\n[G] Invalid Person/Organization schema');
console.log('  → structurally prevented: content.config.ts\'s `entityType` field on the authors collection is');
console.log('    required with no default, so a missing/invalid value fails Zod parsing at build time.');

console.log('\n[H] Sitemap / noindex / robots consistency');
console.log('  → enforced by scripts/test-sitemap-noindex.mjs (Phase 2, Aug 2026 SEO remediation),');
console.log('    which fails the build if any sitemap URL renders a noindex robots meta tag. As of the');
console.log('    isIndexableAcademicPage() policy landing, 27 academic hub pages are correctly noindexed');
console.log('    and correctly absent from the sitemap -- \\"0 noindex pages\\" is no longer the expected');
console.log('    state and was never itself the goal; sitemap/robots agreement is.');

console.log('\n[I] Review-integrity validator (QIGT programme)');
const reviewFixtureFile = 'src/content/resources/a-acids-bases-buffers-and-partition-coefficients.md';
// D-379 -- the fixture gained reviewer/reviewStatus/reviewedDate lines in the
// 28-29 Sep credit sweep, so each review mutation first strips them and then
// inserts its own state (otherwise the mutation tested the existing record).
const stripReview = (t) => t.replace(/^(reviewer|reviewStatus|reviewedDate):.*\n/gm, '');
// D-166: the fixture's own `reviewer: "nouman-ahmed"` line was removed
// corpus-wide by the E569 self-review fix, so these mutations now anchor
// on the still-present `author: "nouman-ahmed"` line and insert the
// reviewer-related fields after it, instead of replacing an existing
// reviewer line. Same resulting mutated states as before.

withMutation(
  reviewFixtureFile,
  (text) => stripReview(text).replace('author: "nouman-ahmed"', 'author: \"nouman-ahmed\"\nreviewStatus: "reviewed"'),
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'has reviewStatus "reviewed" but no reviewer field set',
    label: 'reviewStatus "reviewed" with no reviewer field is rejected',
  },
);

withMutation(
  reviewFixtureFile,
  (text) => stripReview(text).replace('author: "nouman-ahmed"', 'author: \"nouman-ahmed\"\nreviewStatus: "reviewed"\nreviewer: "nonexistent-person-xyz"'),
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'does not exist in src/content/authors/',
    label: 'reviewer referencing a nonexistent author is rejected',
  },
);

withMutation(
  reviewFixtureFile,
  (text) => stripReview(text).replace('author: "nouman-ahmed"', 'author: \"nouman-ahmed\"\nreviewStatus: "reviewed"\nreviewer: "jawad-tariq"'), // D-379: Aizaz Raoof Ali is now a reviewer; Jawad Tariq is not
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'who is not marked isReviewer: true',
    label: 'reviewer who exists but is not isReviewer: true is rejected',
  },
);

withMutation(
  reviewFixtureFile,
  (text) => stripReview(text).replace('author: "nouman-ahmed"', 'author: \"nouman-ahmed\"\nreviewStatus: "reviewed"\nreviewer: "nouman-ahmed"\nreviewedDate: 2026-01-01'),
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'before publishedDate',
    label: 'reviewedDate before publishedDate is rejected',
  },
);

withMutation(
  reviewFixtureFile,
  (text) => stripReview(text).replace('author: "nouman-ahmed"', 'author: \"nouman-ahmed\"\nreviewStatus: "reviewed"\nreviewer: "nouman-ahmed"\nreviewedDate: 2027-01-01'),
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'in the future',
    label: 'future reviewedDate is rejected',
  },
);

// D-379 (audit I413) -- [9] a reviewer whose profile lacks the resource's board.
withMutation(
  reviewFixtureFile,
  (text) => stripReview(text).replace('author: "nouman-ahmed"', 'author: "nouman-ahmed"\nreviewStatus: "reviewed"\nreviewer: "asif-iqbal"').replace(/^boards:.*$/m, 'boards: ["ocr"]'),
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'whose profile does not list the board(s) ocr',
    label: 'reviewer whose profile lacks the resource board is rejected',
  },
);

// D-379 (audit I413) -- [10] a reviewer whose profile lacks the resource's subject.
withMutation(
  reviewFixtureFile,
  (text) => stripReview(text).replace('author: "nouman-ahmed"', 'author: "nouman-ahmed"\nreviewStatus: "reviewed"\nreviewer: "asif-iqbal"').replace(/^boards:.*$/m, 'boards: ["cambridge"]'),
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'do not cover "chemistry"',
    label: 'reviewer whose profile lacks the resource subject is rejected',
  },
);

console.log('\n[L] FX policy: approved base rate cannot silently change');
withMutation(
  'src/data/pricing.ts',
  (text) => text.replace(
    "{ region: 'Pakistan', currency: 'PKR', symbol: 'Rs', igcse: 3500, aLevel: 4000 },",
    "{ region: 'Pakistan', currency: 'PKR', symbol: 'Rs', igcse: 9999, aLevel: 4000 },",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-fx-policy.mjs',
    expectSubstring: 'ONE_TO_ONE_PRICING Pakistan igcse: is 9999, approved value is 3500',
    label: 'silently changed ONE_TO_ONE_PRICING Pakistan base rate is rejected',
  },
);

console.log('\n[M] FX policy: a published conversion drifted beyond tolerance is rejected');
// Until 24 Sep 2026 this matched a hardcoded literal row
// ("... igcse: 49, aLevel: 56 },"). D-297 (23 Sep 2026) appended
// `status: 'indicative'` to every converted ONE_TO_ONE_PRICING row, so the
// literal stopped matching and withMutation() correctly aborted the suite.
// The target is now located structurally: the Saudi Arabia row *inside the
// ONE_TO_ONE_PRICING array*, which must be unique and marked indicative
// (validate-fx-policy.mjs [2c] only drift-checks indicative rows, D-313).
// The mutated value is derived from the current published value (x3, far
// beyond FX_TOLERANCE_PERCENT), so a future legitimate price or FX change
// does not break the fixture, and no real price is touched.
const FX_DRIFT_TARGET = { exportName: 'ONE_TO_ONE_PRICING', region: 'Saudi Arabia', currency: 'SAR', field: 'igcse' };
function locateFxDriftTarget(text) {
  const { exportName, region, field } = FX_DRIFT_TARGET;
  const start = text.indexOf(`export const ${exportName}`);
  if (start === -1) throw new Error(`[M] fixture: export ${exportName} not found in src/data/pricing.ts`);
  const end = text.indexOf('\n]', start); // array closes with '];' or '] as const;'
  if (end === -1) throw new Error(`[M] fixture: could not find the end of ${exportName}`);
  const block = text.slice(start, end);
  const rows = block.split('\n').filter((l) => l.includes(`region: '${region}'`));
  if (rows.length !== 1) throw new Error(`[M] fixture: expected exactly one ${region} row in ${exportName}, found ${rows.length}`);
  const row = rows[0];
  if (!row.includes("status: 'indicative'")) {
    throw new Error(`[M] fixture: ${region} row in ${exportName} is no longer indicative, so the drift check would skip it -- pick another indicative row`);
  }
  const m = row.match(new RegExp(`\\b${field}: (\\d+(?:\\.\\d+)?)`));
  if (!m) throw new Error(`[M] fixture: ${field} value not found on the ${region} row`);
  const current = Number(m[1]);
  const drifted = Math.round(current * 3);
  const mutatedRow = row.replace(m[0], `${field}: ${drifted}`);
  return { start, end, row, mutatedRow, current, drifted };
}
const fxTarget = locateFxDriftTarget(readFileSync('src/data/pricing.ts', 'utf8').replace(/\r\n/g, '\n'));
withMutation(
  'src/data/pricing.ts',
  (text) => {
    const t = locateFxDriftTarget(text);
    return text.slice(0, t.start) + text.slice(t.start, t.end).replace(t.row, t.mutatedRow) + text.slice(t.end);
  },
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-fx-policy.mjs',
    expectSubstring: `✗ ${FX_DRIFT_TARGET.region} (${FX_DRIFT_TARGET.currency}) ${FX_DRIFT_TARGET.field}: published ${fxTarget.drifted}, FX_RATES implies`,
    label: `a converted rate drifted far beyond FX_TOLERANCE_PERCENT from FX_RATES is rejected (${FX_DRIFT_TARGET.exportName} ${FX_DRIFT_TARGET.region} ${FX_DRIFT_TARGET.field} ${fxTarget.current} -> ${fxTarget.drifted})`,
  },
);

console.log('\n[N] Assessment validator rejects a broken weighting total');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "{ paperCode: 'Paper 1', title: 'Non-calculator (Core)', durationMinutes: 90, marks: 80, weightingPercent: 50, assessmentType: 'written-exam', tier: 'core' },",
    "{ paperCode: 'Paper 1', title: 'Non-calculator (Core)', durationMinutes: 90, marks: 80, weightingPercent: 60, assessmentType: 'written-exam', tier: 'core' },",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'component weightings sum to 110%',
    label: "Cambridge IGCSE Mathematics 0580's Core tier weightings no longer sum to 100% is rejected",
  },
);

console.log('\n[V] v2.0 — Assessment validator rejects mismatched routeGroup totals');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "{ paperCode: 'Paper 4', title: 'Unseen', durationMinutes: 75, marks: 25, weightingPercent: 25, assessmentType: 'written-exam', externallyAssessed: true, optionality: 'choose-n-of-m', routeGroup: ['route-b-unseen'] },",
    "{ paperCode: 'Paper 4', title: 'Unseen', durationMinutes: 75, marks: 25, weightingPercent: 30, assessmentType: 'written-exam', externallyAssessed: true, optionality: 'choose-n-of-m', routeGroup: ['route-b-unseen'] },",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'routeGroup totals mismatch',
    label: "Cambridge IGCSE Literature in English 0475's route-b total no longer matches route-a/route-c is rejected",
  },
);

console.log('\n[O] Assessment validator rejects a legacy/current collision');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "    code: 'H431',\n    specStatus: 'legacy-teach-out',",
    "    code: 'H431',\n    specStatus: 'current',",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: "2 overlapping-tier records are marked 'current'",
    label: 'both H431 and H436 marked current simultaneously (same tier, same combination) is rejected',
  },
);

console.log('\n[Q] v2.0 — Assessment validator rejects zero/negative component marks');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "{ paperCode: 'Paper 1', title: 'Non-calculator (Core)', durationMinutes: 90, marks: 80, weightingPercent: 50, assessmentType: 'written-exam', tier: 'core' },",
    "{ paperCode: 'Paper 1', title: 'Non-calculator (Core)', durationMinutes: 90, marks: -5, weightingPercent: 50, assessmentType: 'written-exam', tier: 'core' },",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'has marks=-5',
    label: 'component with negative marks is rejected',
  },
);

console.log('\n[R] v2.0 — Assessment validator rejects an invalid component assessmentType');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "{ paperCode: 'Paper 1', title: 'Non-calculator (Core)', durationMinutes: 90, marks: 80, weightingPercent: 50, assessmentType: 'written-exam', tier: 'core' },",
    "{ paperCode: 'Paper 1', title: 'Non-calculator (Core)', durationMinutes: 90, marks: 80, weightingPercent: 50, assessmentType: 'made-up-type', tier: 'core' },",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'invalid assessmentType "made-up-type"',
    label: 'component with an invalid assessmentType is rejected',
  },
);

console.log('\n[S] v2.0 — Assessment validator rejects impossible lifecycle date ordering');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "firstTeaching: '2015-09',\n    firstAssessment: '2017',",
    "firstTeaching: '2015-09',\n    firstAssessment: '2010',",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'is after firstAssessment',
    label: 'firstTeaching after firstAssessment is rejected',
  },
);

console.log('\n[T] v2.0 — Assessment validator rejects a \'future\' record that is not actually later than its current sibling');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "code: 'H436',\n    specStatus: 'current',\n    relatedCode: 'H431',\n    tiers: ['not-tiered'],\n    firstTeaching: '2026-09',\n    firstAssessment: '2028',",
    "code: 'H436',\n    specStatus: 'future',\n    relatedCode: 'H431',\n    tiers: ['not-tiered'],\n    firstTeaching: '2016-09',\n    firstAssessment: '2017',",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'not later than its legacy-teach-out sibling',
    label: "H436 relabelled 'future' with an earlier firstAssessment than legacy H431 is rejected",
  },
);

console.log('\n[U] v2.0 — Assessment validator rejects a legacy record with no transition context');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text
    .replace("relatedCode: 'H436',\n    tiers: ['not-tiered'],\n    firstTeaching: '2015-09',", "tiers: ['not-tiered'],\n    firstTeaching: '2015-09',")
    .replace(
      "officialSourceUrl: 'https://www.ocr.org.uk/Images/170837-specification-accredited-a-level-gce-business-h431.pdf',\n    verifiedOn: '2026-10-04',\n    notes: 'Being withdrawn: OCR confirms H431 has its final first teach in September 2025 and its final assessment opportunity is Summer 2027; resits after that move to H436. Each component: 2h written paper, 80 marks. The spec\\'s own \"at a glance\" table prints each component as \"33.33% of total\" (all three, not summing to exactly 100 on paper); the third component here is recorded as 33.34% so the typed record sums to exactly 100%, consistent with the spec\\'s own detailed weighting-grid page which prints 25%/25%/25%/25% = 100% against the assessment objectives. The specification states that each component includes synoptic assessment.',",
      "officialSourceUrl: 'https://www.ocr.org.uk/Images/170837-specification-accredited-a-level-gce-business-h431.pdf',\n    verifiedOn: '2026-10-04',",
    ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'neither relatedCode nor notes explaining the transition',
    label: 'legacy-teach-out record stripped of relatedCode and notes is rejected',
  },
);

console.log('\n[W] Post-v2.0 Quality Closure WS2 — Assessment validator rejects a spec code that does not match its syllabuses.ts entry');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "    boardSlug: 'edexcel',\n    qualificationSlug: 'a-level',\n    subjectSlug: 'law',\n    code: 'YLA1',",
    "    boardSlug: 'edexcel',\n    qualificationSlug: 'a-level',\n    subjectSlug: 'law',\n    code: 'YLA11',",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: "is not part of syllabuses.ts's recorded code",
    label: "Edexcel A-level Law reverted to the incorrect legacy code 'YLA11' (mismatching its syllabuses.ts entry, code 'YLA1') is rejected",
  },
);

console.log('\n[X] Post-v2.0 Quality Closure WS6 — Grade-threshold validator');

withMutation(
  'src/data/academic/grade-thresholds.ts',
  (text) => text.replace(
    "{ combination: 'Core (Components 11, 31, 61)', maxMark: 200, thresholds: { C: 107, D: 90, E: 73, F: 56, G: 39 } },",
    "{ combination: 'Core (Components 11, 31, 51)', maxMark: 200, thresholds: { C: 107, D: 90, E: 73, F: 56, G: 39 } },",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-grade-thresholds.mjs',
    expectSubstring: 'route collision',
    label: "IGCSE Chemistry (0620) with a duplicated route label ('Core (Components 11, 31, 51)' used twice) is rejected",
  },
);

withMutation(
  'src/data/academic/grade-thresholds.ts',
  (text) => text.replace(
    "{ combination: 'Core (Components 11, 31, 51)', maxMark: 200, thresholds: { C: 105, D: 88, E: 72, F: 55, G: 38 } },",
    "{ combination: 'Core (Components 11, 31, 51)', maxMark: 200, thresholds: { C: 999, D: 88, E: 72, F: 55, G: 38 } },",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-grade-thresholds.mjs',
    expectSubstring: 'exceeds the row\'s own maxMark',
    label: 'IGCSE Chemistry (0620) with a grade-C threshold (999) exceeding its own 200-mark maximum is rejected',
  },
);

withMutation(
  'src/data/academic/grade-thresholds.ts',
  (text) => text.replace(
    "{ combination: 'Extended (Components 21, 41)', maxMark: 200, thresholds: { 'A*': 162, A: 138, B: 114, C: 90, D: 73, E: 56 } },",
    "{ combination: 'Extended (Components 21, 41)', maxMark: 200, thresholds: { 'A*': 162, A: 138, B: 114, C: 90, D: 73, E: 56, F: 0 } },",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-grade-thresholds.mjs',
    expectSubstring: 'recorded as threshold 0',
    label: "IGCSE Mathematics (0580) Extended with grade F recorded as threshold 0 (should be omitted -- Extended has no F) is rejected",
  },
);

// D-541: Pearson Edexcel 9-1 scale and the board field.
withMutation(
  'src/data/academic/grade-thresholds.ts',
  (text) => text.replace(
    "{ combination: 'Papers 01 and 02', maxMark: 150, thresholds: { '9': 133, '8': 121,",
    "{ combination: 'Papers 01 and 02', maxMark: 150, thresholds: { '9': 120, '8': 121,",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-grade-thresholds.mjs',
    expectSubstring: 'is not strictly lower than the preceding',
    label: 'Edexcel IGCSE Accounting (4AC1) with grade 8 above grade 9 (9-1 order broken) is rejected',
  },
);

withMutation(
  'src/data/academic/grade-thresholds.ts',
  (text) => text.replace(/board: 'Pearson Edexcel',(\r?\n\s*)code: '4AC1',/, "board: 'Edexcel',$1code: '4AC1',"),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-grade-thresholds.mjs',
    expectSubstring: 'missing or not one of',
    label: "A grade-threshold record with an unknown board ('Edexcel') is rejected",
  },
);

withMutation(
  'src/data/academic/grade-thresholds.ts',
  (text) => text.replace(
    "{ combination: 'Core (Components 11, 31, 61)', maxMark: 200, thresholds: { C: 107, D: 90, E: 73, F: 56, G: 39 } },",
    "{ combination: 'Core (Components 11, 31, 61)', maxMark: 200, thresholds: { '6': 107, '5': 90, '4': 73, '3': 56, '2': 39 } },",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-grade-thresholds.mjs',
    expectSubstring: 'is not on the Cambridge grade scale',
    label: 'A Cambridge row using the Edexcel 9-1 grade keys is rejected',
  },
);

console.log('\n[Y] Post-v2.0 Quality Closure WS8 — Practice-bank validator catches a flagship file that silently parses to zero questions');

withMutation(
  'src/content/resources/as-chem-ionisation-energy-practice.md',
  (text) => text.replace(
    '**1.** Define first ionisation energy. **[3]**',
    '1) Define first ionisation energy. **[3]**',
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-practice-bank.mjs',
    expectSubstring: 'parsed to 0 questions',
    label: "AS Chemistry Ionisation Energy practice file with its first question marker reformatted away from '**N.**' (breaking the question/answer count match) is rejected",
  },
);

console.log('\n[Z] Flagship Dominance Programme WS-A -- rendered academic-label validator');
const labelFixtureFile = 'dist/resources/a-arenes-and-halogenoarenes-practice/index.html';
if (!existsSync(labelFixtureFile)) {
  console.log('  → skipped: dist/ not built yet in this run. This category requires `npm run build` to');
  console.log('    have completed first (same precondition as [H]/[P]); it is exercised for real as part of');
  console.log('    the standing validation gate, which always builds before running this suite.');
} else {
  withMutation(
    labelFixtureFile,
    (text) => text.replace(
      '<dd class="m-0 inline text-ink-mute" data-pagefind-filter="Level">A LEVEL</dd>',
      '<dd class="m-0 inline text-ink-mute" data-pagefind-filter="Level">IGCSE</dd>',
    ),
    {
      validatorCmd: 'node scripts/validate-rendered-academic-labels.mjs',
      expectSubstring: 'implies "A LEVEL"',
      label: 'A-level resource page with its rendered Level tag corrupted to IGCSE is rejected',
    },
  );
  // B15 -- the 9626 hub must name its course "Information Technology" (per-course
  // override in matrix.ts), not the shared subject name "ICT".
  withMutation(
    'dist/boards/cambridge/a-level/ict/index.html',
    (text) => text.replace('Cambridge A Level Information Technology</h1>', 'Cambridge A Level ICT</h1>'),
    {
      validatorCmd: 'node scripts/validate-rendered-academic-labels.mjs',
      expectSubstring: 'does not contain expected subject "Information Technology"',
      label: '9626 hub whose <h1> reverts to the shared "ICT" name is rejected (B15)',
    },
  );
  // B15 review (C1) -- a 9626 resource page's "Aligned to" line must name the
  // course "Information Technology", not the shared subject title "ICT".
  withMutation(
    'dist/resources/a-level-ict-monitoring-control-practice/index.html',
    (text) => text.replace('Aligned to Cambridge A Level Information Technology (9626)', 'Aligned to Cambridge A Level ICT (9626)'),
    {
      validatorCmd: 'node scripts/validate-rendered-academic-labels.mjs',
      expectSubstring: 'does not name the course as "Cambridge A Level Information Technology"',
      label: '9626 resource page whose "Aligned to" line says "Cambridge A Level ICT (9626)" is rejected (B15)',
    },
  );
  // D-448 (finding A) -- the exact live defect: the 0620 2.1-2.3 page
  // rendering its parent topic as "(whole topic)" with no coverage claim.
  withMutation(
    'dist/resources/igcse-chemistry-0620-elements-atomic-structure-and-isotopes/index.html',
    (text) => text.replace('<li class="m-0" data-point-level="subtopic">2.1 ', '<li class="m-0" data-point-level="topic">2 Atoms, elements and compounds (whole topic)</li><li class="m-0" data-point-level="subtopic">2.1 '),
    {
      validatorCmd: 'node scripts/validate-rendered-academic-labels.mjs',
      expectSubstring: 'renders "(whole topic)" but no syllabusTopics entry carries coverage: "whole-topic"',
      label: '0620 2.1-2.3 page rendering "(whole topic)" without a coverage claim is rejected (D-448)',
    },
  );
}

console.log('\n[AA] Review-coverage audit rejects the retired blanket teacher-review claim reappearing (D-134)');
const trustFixtureFile = 'dist/resources/a-level-edexcel-law-the-law-in-action/index.html';
if (!existsSync(trustFixtureFile)) {
  console.log('  → skipped: dist/ not built yet in this run. This category requires `npm run build` to');
  console.log('    have completed first (same precondition as [H]/[P]/[Z]); it is exercised for real as part');
  console.log('    of the standing validation gate, which always builds before running this suite.');
} else {
  withMutation(
    trustFixtureFile,
    (text) => text.replace('Found an error? Report a correction.', 'Reviewed by teachers. Found an error? Report a correction.'),
    {
      validatorCmd: 'node scripts/audit-review-coverage.mjs',
      expectSubstring: 'renders the retired "Reviewed by teachers" trust line',
      label: 'A resource page with the retired blanket teacher-review trust line reintroduced is rejected',
    },
  );
}

console.log('\n[AH] Diagnostic set review: a recorded review must name a real, subject-matched reviewer (D-328)');
// Located structurally: the first set in DIAGNOSTIC_SETS whose code is 0620
// gets a setReview naming a Physics teacher. validate-diagnostics.mjs must
// reject it, because "This set was reviewed by <name>" would then be public.
withMutation(
  'src/data/diagnostics.ts',
  (text) => {
    const i = text.indexOf("code: '0620',", text.indexOf('export const DIAGNOSTIC_SETS'));
    if (i === -1) return text;
    const j = text.indexOf('    minutes: ', i);
    return text.slice(0, j) + "    setReview: { reviewerSlug: 'iftikhar-azeemi', reviewedOn: '2026-09-24' },\n" + text.slice(j);
  },
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-diagnostics.mjs',
    expectSubstring: 'does not teach chemistry',
    label: 'a 0620 diagnostic set recorded as reviewed by a Physics teacher is rejected',
  },
);

console.log('\n[AI] Diagnostics: a question that leans on another question in its source file is rejected (D-329)');
// Located structurally: the first question id in the 9618 A Level set is read from
// DIAGNOSTIC_SETS order in src/data/diagnostics.ts, and "(see Question 1)" is inserted
// into that question's text in its source file.
{
  const diagText = readFileSync('src/data/diagnostics.ts', 'utf8');
  const setStart = diagText.indexOf("slug: 'a-level',\n    code: '9618'");
  const firstId = setStart === -1 ? null : diagText.slice(setStart).match(/questionIds: \[\s*'([^']+)'/)?.[1];
  const m = firstId?.match(/^(.*)-q(\d+)$/);
  if (!m) throw new Error('[AI] fixture: could not find the first 9618/a-level question id');
  const [, slug, n] = m;
  withMutation(
    `src/content/resources/${slug}.md`,
    (text) => text.replace(new RegExp(`^(\\*\\*${n}\\.\\*\\* )`, 'm'), '$1(See Question 1.) '),
    {
      validatorCmd: 'node --experimental-strip-types scripts/validate-diagnostics.mjs',
      expectSubstring: `${firstId} refers to another question the diagnostic does not show`,
      label: `${firstId} with a reference to Question 1 inserted is rejected`,
    },
  );
}

console.log('\n[AJ] Diagnostics: a topicOverrides entry must name one of the question\'s own topics (M9)');
// Located by text: the 0580 Extended set's override for its histogram question is
// pointed at Mensuration, a topic that question's practice file is not mapped to.
withMutation(
  'src/data/diagnostics.ts',
  (text) => text.replace(
    "'igcse-mathematics-statistics-and-probability-extended-practice-q4': 'statistics-cambridge-igcse-maths',",
    "'igcse-mathematics-statistics-and-probability-extended-practice-q4': 'mensuration-cambridge-igcse-maths',",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-diagnostics.mjs',
    expectSubstring: 'which is not one of its mapped topics',
    label: 'a 0580 diagnostic override naming a topic the question is not mapped to is rejected',
  },
);

console.log('\n[AK] Diagnostics: a Foundation/Higher code cannot use the Core/Extended set slugs (review fix, 28 Sep 2026)');
// Located by text: the 0580 'core' set is re-coded as 4MA1 (tiered Foundation/Higher).
// Its title would read "— Core", so validate-diagnostics.mjs must reject the slug.
withMutation(
  'src/data/diagnostics.ts',
  (text) => text.replace("slug: 'core',\n    code: '0580',", "slug: 'core',\n    code: '4MA1',"),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-diagnostics.mjs',
    expectSubstring: "4MA1/core: set slug 'core' is a Core/Extended tier word",
    label: 'a 4MA1 diagnostic set with the slug "core" is rejected',
  },
);

console.log('\n[AB] Flagship Dominance/Trust programme -- internal-links audit correctly parses hrefs with a query string');
const queryLinkFixtureFile = 'dist/resources/a-level-edexcel-law-the-law-in-action/index.html';
if (!existsSync(queryLinkFixtureFile)) {
  console.log('  → skipped: dist/ not built yet in this run. This category requires `npm run build` to');
  console.log('    have completed first (same precondition as [H]/[P]/[Z]/[AA]); it is exercised for real as');
  console.log('    part of the standing validation gate, which always builds before running this suite.');
} else {
  // D-095: scripts/audit-internal-links.mjs's anchor regex previously required
  // an href to end exactly at the closing quote, so ANY href carrying a query
  // string (like this page's "Report a correction" link,
  // /report-a-correction/?page=...) silently failed to match at all -- not
  // checked for brokenness, not counted as an inbound link. Fixed by parsing
  // the full href and stripping ?/# only for path-matching. This fixture
  // proves the fix actually works: corrupting the PATH portion of a
  // query-bearing href (while keeping the query string) must still be
  // caught as a broken link, not silently ignored.
  //
  // 24 Sep 2026: D-298 (23 Sep) deliberately moved the "Report a correction"
  // link from ?page= to #page= (to stop crawlable ?page= variants), so the
  // old literal no longer existed and withMutation() aborted the suite. It
  // had been masked since then by the [M] abort earlier in this file. The
  // target is now located structurally: the first root-relative internal
  // href on this page that carries a real query string (e.g. /trial/?program=
  // or /revision-planner/?course=). Only its PATH is corrupted; the query
  // string is kept, which is exactly what D-095 needs to prove.
  const queryHrefRe = /href="(\/[^"?#]*\/)\?[^"]*"/;
  const queryHrefMatch = readFileSync(queryLinkFixtureFile, 'utf8').match(queryHrefRe);
  if (!queryHrefMatch) throw new Error(`[AB] fixture: no query-string-bearing internal href left on ${queryLinkFixtureFile} -- pick another fixture page`);
  const brokenPath = queryHrefMatch[1].replace(/\/$/, '-WRONG/');
  withMutation(
    queryLinkFixtureFile,
    (text) => text.replace(queryHrefRe, (whole, path) => whole.replace(`href="${path}?`, `href="${brokenPath}?`)),
    {
      validatorCmd: 'node scripts/audit-internal-links.mjs',
      expectSubstring: brokenPath,
      label: `A query-string-bearing internal link corrupted to a broken path is still caught as broken (${queryHrefMatch[1]}? -> ${brokenPath}?)`,
    },
  );
}

console.log('\n[P] i18n route checker rejects a broken hreflang/canonical on a built translated page');
const i18nFixtureFile = 'dist/ar/about/index.html';
if (!existsSync(i18nFixtureFile)) {
  console.log('  → skipped: dist/ not built yet in this run. This category requires `npm run build` to');
  console.log('    have completed first (same precondition as [H]); it is exercised for real as part of the');
  console.log('    standing validation gate, which always builds before running this suite.');
} else {
  withMutation(
    i18nFixtureFile,
    (text) => text.replace(
      '<link rel="canonical" href="https://marlbridge.com/ar/about/">',
      '<link rel="canonical" href="https://marlbridge.com/ar/WRONG/">',
    ),
    {
      validatorCmd: 'node --experimental-strip-types scripts/test-i18n-routes.mjs',
      expectSubstring: 'expected self-referencing',
      label: '/ar/about/ with a corrupted canonical URL is rejected by test-i18n-routes.mjs',
    },
  );
}

console.log('\n[AC] Flagship Dominance/Trust programme (D-099) -- accessibility audit catches an unlabelled form control');
const a11yFixtureFile = 'dist/command-words/index.html';
if (!existsSync(a11yFixtureFile)) {
  console.log('  → skipped: dist/ not built yet in this run. This category requires `npm run build` to');
  console.log('    have completed first (same precondition as [H]/[P]/[Z]/[AA]/[AB]); it is exercised for real');
  console.log('    as part of the standing validation gate, which always builds before running this suite.');
} else {
  withMutation(
    a11yFixtureFile,
    // Break the explicit for/id association on the command-word search box
    // by renaming the input's id only -- the <label for="mb-cw-search">
    // stays pointing at an id that no longer exists on any control, and
    // the input isn't wrapped in a <label> (it's a sibling, not a child),
    // so the fixed wrapping-label detection correctly does NOT treat this
    // as implicitly labelled either.
    (text) => text.replace(
      '<input id="mb-cw-search" type="search"',
      '<input id="mb-cw-search-BROKEN" type="search"',
    ),
    {
      validatorCmd: 'node scripts/audit-accessibility.mjs',
      expectSubstring: 'has no matching <label for=',
      label: 'A search input whose id no longer matches its <label for=...> is caught, not silently passed',
    },
  );
}

console.log('\n[AD] Flagship Dominance/Trust programme (Sections 46-47) -- typed practice-question schema validator catches a duplicate question id');

withMutation(
  'src/content/resources/as-chem-ionisation-energy-practice.md',
  // Renumber question 2 (and its matching answer) down to 1, consistently
  // on both sides -- this keeps the parser's own qItems/aItems count-match
  // and number-match guards satisfied (both sides still agree with each
  // other), so the file still parses, but now produces two questions both
  // carrying id "as-chem-ionisation-energy-practice-q1". A less careful
  // mutation (renumbering only one side) would just make the whole file
  // silently drop out of the bank instead -- already covered by [Y] above,
  // not what this category is proving.
  (text) => text
    .replace(
      '**2.** State three factors that affect the size of an ionisation energy. **[3]**',
      '**1.** State three factors that affect the size of an ionisation energy. **[3]**',
    )
    .replace(
      '**2.** Any three of: **nuclear charge** [1];',
      '**1.** Any three of: **nuclear charge** [1];',
    ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-practice-question-schema.mjs',
    expectSubstring: 'duplicate question id',
    label: "AS Chemistry Ionisation Energy practice file with question 2 (and its answer) renumbered to duplicate question 1's id is rejected",
  },
);

console.log('\n[AE] D-129 -- Assessment validator rejects mirrorSourceUrl set without sourceConfidence');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "    mirrorSourceUrl: 'https://anatolia.edu.gr/images/highschool/IBDP/Business_long_subject_guide.pdf',\n    sourceConfidence: 'authentic-mirror-high-confidence',\n    corroboratingSourceUrl: 'https://dp.uwcea.org/docs/Business%20Management%20Subject%20Guide.pdf',",
    "    mirrorSourceUrl: 'https://anatolia.edu.gr/images/highschool/IBDP/Business_long_subject_guide.pdf',\n    corroboratingSourceUrl: 'https://dp.uwcea.org/docs/Business%20Management%20Subject%20Guide.pdf',",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'mirrorSourceUrl is set but sourceConfidence is missing',
    label: "DP Business Management's mirrorSourceUrl left set with sourceConfidence stripped is rejected",
  },
);

console.log('\n[AF] D-129 -- Assessment validator rejects sourceConfidence \'authentic-mirror-corroborated\' without corroboratingSourceUrl');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "    mirrorSourceUrl: 'https://mrkremerscience.com/new-ess/ess-exams/',\n    sourceConfidence: 'authentic-mirror-corroborated',\n    corroboratingSourceUrl: 'https://sciencesauceonline.com/ibess/the-ess-ia/',",
    "    mirrorSourceUrl: 'https://mrkremerscience.com/new-ess/ess-exams/',\n    sourceConfidence: 'authentic-mirror-corroborated',",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: "sourceConfidence is 'authentic-mirror-corroborated' but corroboratingSourceUrl is missing/empty",
    label: "DP Environmental Systems and Societies's corroboratingSourceUrl stripped while sourceConfidence stays 'authentic-mirror-corroborated' is rejected",
  },
);

console.log('\n[AG] D-129 -- Assessment validator rejects an officialSourceUrl domain mismatch');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(
    "officialSourceUrl: 'https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/subject-guides/global-politics-guide-first-assessment-2026.pdf',",
    "officialSourceUrl: 'https://ibo.org/globalassets/new-structure/university-admission/pdfs/subject-guides/global-politics-guide-first-assessment-2026.pdf',",
  ),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'cites "ibo.org" but ib\'s official domain is "www.ibo.org"',
    label: "DP Global Politics's officialSourceUrl changed from www.ibo.org to the bare ibo.org host is rejected",
  },
);

// D-386 (4 Oct 2026): every assessment record now states an assessmentModel
// (check [15]); a removed or misspelt one must fail the build.
const MODEL_9236 = "    assessmentModel: 'linear',\n    internalNotes: 'assessmentModel set 2026-10-04 (post-audit remediation, D-386), re-read from the officialSourceUrl PDF (sections 1 and 4, Scheme of assessment)";

console.log('\n[AL] D-386 -- Assessment validator rejects a record with no assessmentModel');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(MODEL_9236, MODEL_9236.replace("    assessmentModel: 'linear',\n", '')),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'missing assessmentModel',
    label: "OxfordAQA 9236's assessmentModel removed is rejected",
  },
);

console.log('\n[AM] D-386 -- Assessment validator rejects an assessmentModel outside the closed vocabulary');
withMutation(
  'src/data/academic/assessments.ts',
  (text) => text.replace(MODEL_9236, MODEL_9236.replace("assessmentModel: 'linear',", "assessmentModel: 'terminal',")),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'invalid assessmentModel "terminal"',
    label: "OxfordAQA 9236's assessmentModel set to an invented value is rejected",
  },
);

// D-448 (findings A/E) -- topic membership is not coverage.
const FA = 'src/content/resources/igcse-chemistry-0620-elements-atomic-structure-and-isotopes.md';
const FA_PARENT = '  - qualification: "igcse"\n    topic: "atoms-elements-and-compounds"\n  - qualification: "igcse"\n    topic: "atoms-elements-and-compounds"\n    subtopic: "elements-compounds-and-mixtures"';
console.log('\n[AN] D-448 -- a false whole-topic claim on a partial resource is rejected');
withMutation(
  FA,
  (text) => text.replace(FA_PARENT, FA_PARENT.replace('topic: "atoms-elements-and-compounds"\n  -', 'topic: "atoms-elements-and-compounds"\n    coverage: "whole-topic"\n  -')),
  {
    validatorCmd: 'node scripts/validate-academic-content.mjs',
    expectSubstring: '[M3] coverage "whole-topic" claims all of topic "atoms-elements-and-compounds" but the resource lists only 3',
    label: '0620 2.1-2.3 page claiming the whole of topic 2 is rejected',
  },
);

console.log('\n[AO] D-448 -- a subtopic filed under the wrong parent topic is rejected');
withMutation(
  FA,
  (text) => text.replace('    topic: "atoms-elements-and-compounds"\n    subtopic: "isotopes"', '    topic: "stoichiometry"\n    subtopic: "isotopes"'),
  {
    validatorCmd: 'node scripts/validate-academic-content.mjs',
    expectSubstring: '[M1] subtopic "isotopes" is not part of topic "stoichiometry"',
    label: '0620 isotopes listed under stoichiometry is rejected',
  },
);

console.log('\n[AP] D-448 -- a coverage claim on a subtopic entry is rejected');
withMutation(
  FA,
  (text) => text.replace('    subtopic: "isotopes"', '    subtopic: "isotopes"\n    coverage: "whole-topic"'),
  {
    validatorCmd: 'node scripts/validate-academic-content.mjs',
    expectSubstring: '[M2] coverage "whole-topic" is set on a subtopic entry',
    label: 'coverage on a subtopic entry is rejected',
  },
);

console.log('\n[AQ] D-448 -- an "all Core content" claim on an untiered syllabus is rejected');
withMutation(
  'src/content/resources/ocr-gcse-chemistry-atomic-structure.md',
  (text) => text.replace('syllabusTopics:\n', 'syllabusTopics:\n  - qualification: "gcse"\n    topic: "topic-c1-particles-j248"\n    coverage: "whole-topic-core"\n'),
  {
    validatorCmd: 'node scripts/validate-academic-content.mjs',
    expectSubstring: '[M4] coverage "whole-topic-core"',
    label: 'whole-topic-core on untiered OCR GCSE Chemistry is rejected',
  },
);

console.log('\n[AR] D-448 -- a "Checked by" line with no verification record is rejected');
withMutation(
  'src/content/resources/aqa-a-level-business-exam-preparation.md',
  (text) => text.replace('reviewStatus: "reviewed"', 'specCheck:\n  by: "marlbridge-academic-team"\n  date: 2026-11-15\n  scope: "official-specification"\nreviewStatus: "reviewed"'),
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'has no verification record',
    label: 'specCheck on a page never verified is rejected',
  },
);

console.log('\n[AS] D-448 -- a verification record citing another board\'s specification is rejected');
// No live page carries a specCheck any more (every page has a teacher
// credit), so the page's "Checked by" line is put back alongside the bad
// record -- the record is only read for a page that shows that line.
withMutations(
  [
    {
      file: 'src/content/resources/a-level-cambridge-global-perspectives-essay.md',
      mutate: (text) => text.replace('author: "marlbridge-academic-team"\n', 'author: "marlbridge-academic-team"\nspecCheck:\n  by: "marlbridge-academic-team"\n  date: 2026-10-04\n  scope: "official-specification"\n'),
    },
    {
      file: 'docs/reports/academic-review/pending-review-2026-10-04.json',
      mutate: (text) => text.replace('"slug": "a-level-cambridge-global-perspectives-essay",\n      "specSourceUsed": "https://www.cambridgeinternational.org/Images/697359-2026-2028-syllabus.pdf"', '"slug": "a-level-cambridge-global-perspectives-essay",\n      "specSourceUsed": "https://www.aqa.org.uk/subjects/x/specification.pdf"'),
    },
  ],
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'an official aqa source, not one for its own board(s) cambridge',
    label: 'Cambridge page "checked" against an AQA document is rejected',
  },
);

console.log('\n[AT] D-448 -- an AP page credited to a teacher whose profile does not list the course is rejected');
withMutation(
  'src/content/ap-resources/chemistry/1-1-moles-and-molar-mass-checklist.md',
  (text) => text.replace('reviewer: "Nouman Ahmed"', 'reviewer: "Ameer Hamza"'),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-ap-library.mjs',
    expectSubstring: 'profile does not list chemistry in apCoursesReviewed',
    label: 'AP Chemistry page credited to the Biology reviewer is rejected',
  },
);

/** Adds one synthetic record to teacher-verifications.json, whether it is empty or holds real records. */
function addVerification(text, record) {
  const file = JSON.parse(text);
  file.results.push(record);
  return `${JSON.stringify(file, null, 2)}\n`;
}

console.log('\n[AU] D-448 -- a fabricated teacher verification is rejected');
withMutation(
  'docs/reports/academic-review/teacher-verifications.json',
  // Appends to whatever the file holds: it was empty until the first real records (D-497).
  (text) => addVerification(text, { resource: 'igcse-chemistry-0620-elements-atomic-structure-and-isotopes', reviewer: 'hina-mogul', board: 'aqa', syllabusCode: '0620', syllabusSeries: '2026-2028', date: '2099-01-01', scope: 'whole page', sources: ['https://example.com/0620.pdf'], findings: 'none', corrections: [], approval: 'signed-off', evidence: 'TODO' }),
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'is not one of the resource\'s boards',
    label: 'teacher verification with wrong board, future date, unknown approval and placeholder evidence is rejected',
  },
);

console.log('\n[AV] D-453 -- a reviewer credit recorded as "reviewed by" in reviewNote is rejected');
withMutation(
  'src/content/resources/igcse-chemistry-0620-elements-atomic-structure-and-isotopes.md',
  (text) => text.replace('credited to nouman-ahmed (accountable teacher, D-379).', 'reviewed by nouman-ahmed.'),
  {
    validatorCmd: 'node scripts/validate-review-integrity.mjs',
    expectSubstring: 'records a credit in reviewNote as "reviewed by"',
    label: 'reviewNote "2026-11-08: reviewed by nouman-ahmed." is rejected',
  },
);

console.log('\n[AW] D-455 -- a mark total removed without saying so to readers is rejected');
withMutation(
  'src/data/academic/assessments.ts',
  // D-509: every IB Language A total is now confirmed, so the fixture blanks a confirmed total
  // (Literature Paper 2, SL) whose note does not say the total is not shown.
  (text) => text.replace("title: 'Paper 2 -- Comparative Essay', durationMinutes: 105, marks: 30,", "title: 'Paper 2 -- Comparative Essay', durationMinutes: 105, marks: null,"),
  {
    validatorCmd: 'node --experimental-strip-types scripts/validate-assessments.mjs',
    expectSubstring: 'has marks=null, but marksSourceNote does not say',
    label: 'DP Literature Paper 2 marks=null with no reader-facing note is rejected',
  },
);

// D-465 -- Academic QA integrity gate (scripts/validate-academic-qa.mjs).
const QA_REG = 'docs/reports/academic-qa/assessments.json';
const QA_CMD = 'node --experimental-strip-types scripts/validate-academic-qa.mjs';

console.log('\n[AX] D-465 -- an open hard-stop on current content blocks the build, whatever the score');
withMutation(
  QA_REG,
  // The gate acts on the newest record for the page's current content, so a hard-stop planted in a
  // replaced record is history and blocks nothing. The fixture therefore finds the NEWEST record of
  // the 0620 page, whichever it is, and plants the hard-stop in one of its open findings. (It once
  // named QA-0001, then a figure finding of QA-0006, and broke each time the page was reassessed.)
  (text) => {
    const reg = JSON.parse(text);
    const records = reg.results.filter((r) => r.resource === 'igcse-chemistry-0620-elements-atomic-structure-and-isotopes');
    const newest = records.reduce((best, r) => (!best || r.date >= best.date ? r : best), null);
    // When the newest record has no open finding left (QA-0020 closed the last one), a new open
    // finding is planted instead, so the fixture does not depend on the page having open findings.
    let target = newest.findings.find((f) => f.status === 'open');
    if (!target) {
      target = { id: 'FX1', check: 2, severity: 'minor', hardStop: null, location: 'fixture', description: 'Planted by the AX fixture.', evidence: 'Fixture only.', status: 'open' };
      newest.findings.push(target);
    }
    target.severity = 'critical';
    target.hardStop = 'MATERIAL_FACTUAL_ERROR';
    return `${JSON.stringify(reg, null, 2)}\n`;
  },
  { validatorCmd: QA_CMD, expectSubstring: 'open hard-stop MATERIAL_FACTUAL_ERROR', label: 'newest record of the 0620 page with an open critical factual error is rejected' },
);

console.log('\n[AY] D-465 -- a stored total is rejected (totals are computed)');
withMutation(
  QA_REG,
  (text) => text.replace('"id": "QA-0001",', '"id": "QA-0001",\n      "total": 99,'),
  { validatorCmd: QA_CMD, expectSubstring: 'never recorded', label: 'assessment with a recorded total is rejected' },
);

console.log('\n[AZ] D-465 -- AI output recorded as a human assessment is rejected');
withMutation(
  QA_REG,
  (text) => text.replace('"method": "ai-assisted",\n      "assessor": "AI-assisted (claude-opus-5-5)"', '"method": "human",\n      "assessor": "nouman-ahmed"'),
  { validatorCmd: QA_CMD, expectSubstring: 'needs humanEvidence', label: 'human method with no teacher evidence is rejected' },
);

console.log('\n[BA] D-465 -- a score with placeholder evidence is rejected');
withMutation(
  QA_REG,
  (text) => text.replace('"points": 19,\n          "evidence": "Syllabus p.13:', '"points": 19,\n          "evidence": "TODO Syllabus p.13:'),
  { validatorCmd: QA_CMD, expectSubstring: 'syllabus-alignment has a score but no evidence', label: 'category score without evidence is rejected' },
);

console.log('\n[BB] D-465 -- full marks in a category beside an open major finding is rejected');
withMutation(
  QA_REG,
  (text) => text.replace('"points": 14,\n          "evidence": "Maps to 3.1.2.1', '"points": 20,\n          "evidence": "Maps to 3.1.2.1'),
  { validatorCmd: QA_CMD, expectSubstring: 'full marks despite this open major finding', label: 'AQA page given 20/20 syllabus alignment despite open major F1 is rejected' },
);

console.log('\n[BC] D-465 -- a public page that references the internal QA register is rejected');
withMutation(
  'src/components/navigation/Header.astro',
  (text) => `${text}\n<!-- see docs/reports/academic-qa/ -->\n`,
  { validatorCmd: QA_CMD, expectSubstring: '[Q9]', label: 'site component referencing the QA register is rejected' },
);

console.log('\n[BD] D-465 -- a teacher verification without the content hash of what was checked is rejected');
withMutation(
  'docs/reports/academic-review/teacher-verifications.json',
  (text) => addVerification(text, { resource: 'igcse-chemistry-0620-elements-atomic-structure-and-isotopes', reviewer: 'nouman-ahmed', board: 'cambridge', syllabusCode: '0620', syllabusSeries: '2026-2028', date: '2026-11-15', scope: 'whole page', sources: ['https://www.cambridgeinternational.org/Images/697205-2026-2028-syllabus.pdf'], findings: 'no errors', corrections: [], approval: 'approved', evidence: 'signed form ref 0001' }),
  { validatorCmd: 'node scripts/validate-review-integrity.mjs', expectSubstring: 'contentSha256 (sha256 of the resource file as checked) is missing', label: 'approval with no content hash is rejected' },
);

console.log(`\n==============================================================================`);
console.log(`SUMMARY: ${passed} passed, ${failed} failed`);
console.log(`==============================================================================`);
if (failed > 0) {
  console.log('\nNegative validation suite FAILED — see ✗ lines above.');
  process.exit(1);
}
console.log('\nAll negative-fixture categories in this suite pass. Reporting tool only -- not run by npm run validate:academic.');
