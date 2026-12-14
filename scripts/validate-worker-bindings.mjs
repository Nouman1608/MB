#!/usr/bin/env node
/**
 * Every `env.X` the Worker reads must be either a binding declared in
 * wrangler.jsonc or a known, documented secret (D-152).
 *
 * WHY THIS EXISTS. `functions/api/enquiry.ts` called
 * `checkRateLimit(env.ENQUIRY_RATE_LIMIT)` from the day it was written, and
 * `ENQUIRY_RATE_LIMIT` was never declared in wrangler.jsonc -- nor did any KV
 * namespace exist on the account. Because the code fails open by design
 * (`if (!kv || !ip) return true`), production silently ran with NO enquiry
 * rate limiting for months while the source read as though it had some.
 * Nothing failed, nothing logged, and no existing validator looked at the gap
 * between what the Worker reads and what the config provides. This closes
 * that specific blind spot.
 *
 * A fail-open binding is the dangerous case precisely BECAUSE it is silent:
 * a missing binding that threw would have been noticed on the first request.
 *
 * Secrets are deliberately NOT in wrangler.jsonc (they are set with
 * `wrangler secret put` and must never be committed), so they are listed
 * below instead. Adding a name here is a conscious statement that it is a
 * real secret set outside the repo -- not a way to silence this check.
 */
import { readFile, readdir } from 'node:fs/promises';
import { join, extname } from 'node:path';

const CONFIG = 'wrangler.jsonc';
const SCAN_DIRS = ['functions', 'src/worker'];

/** Secrets set via `wrangler secret put`, never committed. Verified present
 *  on the deployed Worker via `wrangler versions view` on 2026-09-08. */
const KNOWN_SECRETS = new Set([
  'RESEND_API_KEY',
  'TURNSTILE_SECRET_KEY',
  'GSC_SERVICE_ACCOUNT_JSON',
  // D-309 -- revision emails (set by the owner on 2026-09-23; verified on the Worker before merge).
  'RESEND_CONTACTS_API_KEY',
  'SUBSCRIBE_SIGNING_SECRET',
]);

/**
 * D-286 -- secrets the code reads that are NOT set yet. Every one of them
 * gates a feature that FAILS CLOSED without it (the endpoint answers 503 and
 * the public form stays hidden), so an absent value can never look like a
 * working feature. Listed separately from KNOWN_SECRETS so this check keeps
 * saying, on every run, that they are still outstanding. Move a name to
 * KNOWN_SECRETS only after it has been set on the Worker and verified.
 */
const PENDING_SECRETS = new Set([
  'RESEND_NEWSLETTER_SEGMENT_ID',
  // D-295 -- guards /api/admin/search-demand; fails closed (503) until set.
  // D-561 -- also guards /api/admin/admissions.
  'ADMIN_API_KEY',
  // D-561 -- GA4 trial_booked on a confirmed booking; without it nothing is sent.
  'GA4_API_SECRET',
  // D-570 -- signs the copy of each enquiry sent to the portal; without it nothing is sent.
  'PORTAL_INTAKE_SECRET',
]);

const stripJsonc = (s) =>
  s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

const config = JSON.parse(stripJsonc(await readFile(CONFIG, 'utf8')));

const declared = new Set();
if (config.assets?.binding) declared.add(config.assets.binding);
for (const d of config.d1_databases ?? []) declared.add(d.binding);
for (const k of config.kv_namespaces ?? []) declared.add(k.binding);
for (const r of config.r2_buckets ?? []) declared.add(r.binding);
for (const q of config.queues?.producers ?? []) declared.add(q.binding);
for (const s of config.services ?? []) declared.add(s.binding);
for (const name of Object.keys(config.vars ?? {})) declared.add(name);

async function* walk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const e of entries) {
    const full = join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === '__tests__' || e.name === 'node_modules') continue;
      yield* walk(full);
    } else if (['.ts', '.mts', '.js', '.mjs'].includes(extname(e.name))) {
      yield full;
    }
  }
}

const used = new Map(); // name -> Set of files
for (const dir of SCAN_DIRS) {
  for await (const file of walk(dir)) {
    const text = await readFile(file, 'utf8');
    for (const m of text.matchAll(/\benv\.([A-Z][A-Z0-9_]*)\b/g)) {
      if (!used.has(m[1])) used.set(m[1], new Set());
      used.get(m[1]).add(file);
    }
  }
}

const problems = [];
const pendingUsed = [];
for (const [name, files] of [...used].sort()) {
  if (declared.has(name) || KNOWN_SECRETS.has(name)) continue;
  if (PENDING_SECRETS.has(name)) { pendingUsed.push(name); continue; }
  problems.push(`  x env.${name} is read in ${[...files].join(', ')} but is neither declared in ${CONFIG} nor a known secret`);
}

console.log(`Worker binding check -- ${used.size} env reference(s) across ${SCAN_DIRS.join(', ')}`);
console.log(`  declared in ${CONFIG}: ${[...declared].sort().join(', ') || '(none)'}`);
console.log(`  known secrets:        ${[...KNOWN_SECRETS].sort().join(', ')}`);
if (pendingUsed.length) console.log(`  NOT YET SET (features fail closed until they are): ${pendingUsed.sort().join(', ')}`);

if (problems.length) {
  console.error(`\nFAIL: ${problems.length} problem(s) found.\n${problems.join('\n')}`);
  console.error(`\nEither declare the binding in ${CONFIG}, or -- if it is genuinely a secret set with \`wrangler secret put\` -- add it to KNOWN_SECRETS in this script with a note saying so.`);
  process.exit(1);
}
console.log('PASS: every env reference is backed by a declared binding or a known secret.');
