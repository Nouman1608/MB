#!/usr/bin/env node
// @ts-check
/**
 * v1.x CLOSURE WS8 — FX-rate policy validator.
 *
 * Two checks, both build-failing:
 *
 *   [1] Approved-base-rate protection. IB_PRICING.perClass,
 *       ONE_TO_ONE_PRICING's Pakistan row, and REGION_PRICING's Pakistan
 *       row are the only rates Marlbridge sets directly -- everything else
 *       in ONE_TO_ONE_PRICING is a currency conversion of the one-to-one
 *       Pakistan row. If any of these three change from the values
 *       recorded below, the build fails: not because the change is wrong,
 *       but because a base-fee change must be a deliberate, reviewed act
 *       with a decision-log entry, never an incidental edit. Update the
 *       APPROVED_BASE_RATES constant below in the SAME commit as the
 *       decision-log entry that authorizes the change.
 *
 *   [2] FX snapshot staleness and drift, using src/data/fx-policy.ts:
 *       - Staleness: fails if FX_RATE_ASOF_DATE is more than
 *         FX_STALENESS_LIMIT_DAYS in the past.
 *       - Drift: fails if any currently-published ONE_TO_ONE_PRICING
 *         converted amount differs from what FX_RATES implies today by
 *         more than FX_TOLERANCE_PERCENT. This does not mean the price is
 *         wrong -- it means a human should look at whether it still is.
 *
 * D-550a: the Malaysia, Singapore and Europe rows are owner-set prices in
 * every table (OWNER_SET_REGION_RATES); they are checked in [1], not for drift.
 *
 * Usage: node --experimental-strip-types scripts/validate-fx-policy.mjs
 */
import {
  IB_PRICING,
  IB_CONVERSIONS,
  ONE_TO_ONE_ONLY_PRICING,
  ONE_TO_ONE_ONLY_CONVERSIONS,
  IB_USD_PRICING,
  ONE_TO_ONE_PRICING,
  REGION_PRICING,
  THREE_DECIMAL_CURRENCIES,
} from '../src/data/pricing.ts';
import {
  FX_RATES,
  FX_RATE_ASOF_DATE,
  FX_RATE_SOURCE,
  FX_STALENESS_LIMIT_DAYS,
  FX_TOLERANCE_PERCENT,
  FX_THREE_DECIMAL_CURRENCIES,
  impliedConvertedAmount,
} from '../src/data/fx-policy.ts';

let problems = 0;

// --- [1] Approved base rates -----------------------------------------------

/** The only PKR figures Marlbridge sets directly. Changing any of these
 * requires a docs/decision-log.md entry recording explicit owner approval,
 * updated in the same commit as this constant. */
const APPROVED_BASE_RATES = {
  ibPerClass: 6000, // D-311, owner 2026-09-24 (was 5000, D-009)
  oneToOnePakistanIgcse: 3500,
  oneToOnePakistanALevel: 4000,
  regionPakistanIgcse: 19000,
  regionPakistanALevel: 24000,
  // D-313 -- owner-set US dollar rates, 2026-09-24.
  oneToOneUsdIgcse: 13,
  oneToOneUsdALevel: 15,
  ibUsdMyp: 22,
  ibUsdDp: 25,
};

/** D-550a -- owner, 29 Nov 2026: Malaysia, Singapore and Europe fees set
 * directly in their own currency (no longer conversions). Same rule as
 * APPROVED_BASE_RATES: change only with a paired decision-log entry. */
const OWNER_SET_REGION_RATES = {
  Malaysia: { group: [280, 350], oneToOne: [50, 60], perClass: 90 },
  Singapore: { group: [90, 110], oneToOne: [16, 20], perClass: 30 },
  Europe: { group: [70, 90], oneToOne: [11, 12], perClass: 20 },
};
const OWNER_SET_REGIONS = new Set(Object.keys(OWNER_SET_REGION_RATES));

const oneToOnePakistan = ONE_TO_ONE_PRICING.find((r) => r.region === 'Pakistan');
const regionPakistan = REGION_PRICING.find((r) => r.region === 'Pakistan');
const oneToOneUsd = ONE_TO_ONE_PRICING.find((r) => r.region === 'Other countries');

const baseChecks = [
  ['IB_PRICING.perClass', IB_PRICING.perClass, APPROVED_BASE_RATES.ibPerClass],
  ['ONE_TO_ONE_PRICING Pakistan igcse', oneToOnePakistan?.igcse, APPROVED_BASE_RATES.oneToOnePakistanIgcse],
  ['ONE_TO_ONE_PRICING Pakistan aLevel', oneToOnePakistan?.aLevel, APPROVED_BASE_RATES.oneToOnePakistanALevel],
  ['REGION_PRICING Pakistan igcse', regionPakistan?.igcse, APPROVED_BASE_RATES.regionPakistanIgcse],
  ['REGION_PRICING Pakistan aLevel', regionPakistan?.aLevel, APPROVED_BASE_RATES.regionPakistanALevel],
  ['ONE_TO_ONE_PRICING Other countries (USD) igcse', oneToOneUsd?.igcse, APPROVED_BASE_RATES.oneToOneUsdIgcse],
  ['ONE_TO_ONE_PRICING Other countries (USD) aLevel', oneToOneUsd?.aLevel, APPROVED_BASE_RATES.oneToOneUsdALevel],
  ['IB_USD_PRICING myp', IB_USD_PRICING.myp, APPROVED_BASE_RATES.ibUsdMyp],
  ['IB_USD_PRICING dp', IB_USD_PRICING.dp, APPROVED_BASE_RATES.ibUsdDp],
];
for (const [region, rates] of Object.entries(OWNER_SET_REGION_RATES)) {
  const g = REGION_PRICING.find((r) => r.region === region);
  const o = ONE_TO_ONE_PRICING.find((r) => r.region === region);
  const ib = IB_CONVERSIONS.find((r) => r.region === region);
  const oo = ONE_TO_ONE_ONLY_CONVERSIONS.find((r) => r.region === region);
  baseChecks.push(
    [`REGION_PRICING ${region} igcse (D-550a)`, g?.igcse, rates.group[0]],
    [`REGION_PRICING ${region} aLevel (D-550a)`, g?.aLevel, rates.group[1]],
    [`ONE_TO_ONE_PRICING ${region} igcse (D-550a)`, o?.igcse, rates.oneToOne[0]],
    [`ONE_TO_ONE_PRICING ${region} aLevel (D-550a)`, o?.aLevel, rates.oneToOne[1]],
    [`IB_CONVERSIONS ${region} perClass (D-550a)`, ib?.perClass, rates.perClass],
    [`ONE_TO_ONE_ONLY_CONVERSIONS ${region} perClass (D-550a)`, oo?.perClass, rates.perClass],
  );
  /** @type {Array<[string, { status?: string } | undefined]>} */
  const rows = [['REGION_PRICING', g], ['ONE_TO_ONE_PRICING', o], ['IB_CONVERSIONS', ib], ['ONE_TO_ONE_ONLY_CONVERSIONS', oo]];
  for (const [table, row] of rows) {
    baseChecks.push([`${table} ${region} status (D-550a)`, row?.status ?? 'confirmed', 'confirmed']);
  }
}

console.log('[1] Approved base rates unchanged from the last explicitly-approved value');
for (const [label, actual, approved] of baseChecks) {
  if (actual !== approved) {
    console.log(`  ✗ ${label}: is ${actual}, approved value is ${approved}.`);
    console.log('    If this change is real and owner-approved, update APPROVED_BASE_RATES in');
    console.log('    scripts/validate-fx-policy.mjs and record the approval in docs/decision-log.md');
    console.log('    in the same commit -- do not change this check without a paired decision-log entry.');
    problems++;
  } else {
    console.log(`  ✓ ${label}: ${actual} (unchanged)`);
  }
}

// --- [2a] FX snapshot staleness --------------------------------------------

console.log('\n[2a] FX rate snapshot is not stale');
const asOf = new Date(`${FX_RATE_ASOF_DATE}T00:00:00Z`);
const now = new Date();
const ageDays = Math.floor((now.getTime() - asOf.getTime()) / (1000 * 60 * 60 * 24));
if (Number.isNaN(asOf.getTime())) {
  console.log(`  ✗ FX_RATE_ASOF_DATE ("${FX_RATE_ASOF_DATE}") is not a valid date.`);
  problems++;
} else if (ageDays > FX_STALENESS_LIMIT_DAYS) {
  console.log(`  ✗ FX_RATES is ${ageDays} day(s) old (as of ${FX_RATE_ASOF_DATE}), past the ${FX_STALENESS_LIMIT_DAYS}-day limit.`);
  console.log(`    Re-fetch current rates from ${FX_RATE_SOURCE}, update FX_RATES and`);
  console.log('    FX_RATE_ASOF_DATE in src/data/fx-policy.ts, and record the refresh in docs/decision-log.md.');
  problems++;
} else if (ageDays < 0) {
  console.log(`  ✗ FX_RATE_ASOF_DATE ("${FX_RATE_ASOF_DATE}") is in the future.`);
  problems++;
} else {
  console.log(`  ✓ FX_RATES is ${ageDays} day(s) old (as of ${FX_RATE_ASOF_DATE}), within the ${FX_STALENESS_LIMIT_DAYS}-day limit.`);
  // A warning, not a failure, in the last 30 days: every build and check run then says when
  // the rates must be refreshed, before the limit stops the builds
  const daysLeft = FX_STALENESS_LIMIT_DAYS - ageDays;
  if (daysLeft <= 30) {
    const deadline = new Date(asOf.getTime() + (FX_STALENESS_LIMIT_DAYS + 1) * 86400000).toISOString().slice(0, 10);
    console.log(`  ⚠ Refresh FX_RATES within ${daysLeft} day(s): from ${deadline} this check fails and builds stop.`);
    console.log(`    Re-fetch current rates from ${FX_RATE_SOURCE} and update src/data/fx-policy.ts.`);
  }
}

// --- [2b] Rounding-rule consistency between pricing.ts and fx-policy.ts ---

console.log('\n[2b] Three-decimal currency set is identical in pricing.ts and fx-policy.ts');
{
  const a = [...THREE_DECIMAL_CURRENCIES].sort();
  const b = [...FX_THREE_DECIMAL_CURRENCIES].sort();
  if (JSON.stringify(a) !== JSON.stringify(b)) {
    console.log(`  ✗ pricing.ts THREE_DECIMAL_CURRENCIES (${a.join(', ')}) != fx-policy.ts FX_THREE_DECIMAL_CURRENCIES (${b.join(', ')})`);
    problems++;
  } else {
    console.log(`  ✓ Both list: ${a.join(', ')}`);
  }
}

// --- [2c] Drift between published conversions and current FX_RATES --------

console.log(`\n[2c] Published one-to-one conversions are within ${FX_TOLERANCE_PERCENT}% of what FX_RATES implies today`);
if (!oneToOnePakistan) {
  console.log('  ✗ No Pakistan row found in ONE_TO_ONE_PRICING -- cannot compute drift.');
  problems++;
} else {
  for (const row of ONE_TO_ONE_PRICING) {
    // D-313 -- owner-set rows are prices, not conversions: no drift check.
    if (row.region === 'Pakistan' || row.status !== 'indicative') continue;
    /** @type {{ tierLabel: string, pkrBase: number, published: number }[]} */
    const tiers = [
      { tierLabel: 'igcse', pkrBase: oneToOnePakistan.igcse, published: row.igcse },
      { tierLabel: 'aLevel', pkrBase: oneToOnePakistan.aLevel, published: row.aLevel },
    ];
    for (const { tierLabel, pkrBase, published } of tiers) {
      let implied;
      try {
        implied = impliedConvertedAmount(pkrBase, row.currency);
      } catch (e) {
        const message = e instanceof Error ? e.message : String(e);
        console.log(`  ✗ ${row.region} (${row.currency}) ${tierLabel}: ${message}`);
        problems++;
        continue;
      }
      const diffPercent = implied === 0 ? 0 : (Math.abs(published - implied) / Math.abs(implied)) * 100;
      if (diffPercent > FX_TOLERANCE_PERCENT) {
        console.log(`  ✗ ${row.region} (${row.currency}) ${tierLabel}: published ${published}, FX_RATES implies ${implied} -- ${diffPercent.toFixed(1)}% drift, exceeds ${FX_TOLERANCE_PERCENT}%.`);
        console.log('    Review whether this region\'s converted price should be updated (owner approval required for the resulting');
        console.log('    published price, same as any other fee change), then record the decision in docs/decision-log.md.');
        problems++;
      } else {
        console.log(`  ✓ ${row.region} (${row.currency}) ${tierLabel}: published ${published}, FX_RATES implies ${implied} (${diffPercent.toFixed(1)}% drift)`);
      }
    }
  }
}

// --- [2e] owner-set group rates are an explicit, closed list ---------------
// A group row may be 'confirmed' only if the owner set that rate (D-012,
// D-043, D-149; Malaysia and Singapore, D-550a). Any other region must be
// 'indicative', so a new country can never be published as a confirmed
// price by accident.
const OWNER_SET_GROUP_REGIONS = new Set([
  'Pakistan', 'Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait',
  'Bahrain', 'Oman', 'United Kingdom', 'Europe', 'Malaysia', 'Singapore',
]);
console.log('\n[2e] Only owner-set regions carry confirmed group fees');
for (const row of REGION_PRICING) {
  if (row.status !== 'indicative' && !OWNER_SET_GROUP_REGIONS.has(row.region)) {
    console.log(`  ✗ REGION_PRICING ${row.region}: shown as confirmed, but no owner-set rate is recorded for it. Mark it status: 'indicative' or record the owner decision and add it to OWNER_SET_GROUP_REGIONS.`);
    problems++;
  }
}

// --- [2f] D-311: IB conversions --------------------------------------------
console.log(`\n[2f] IB fee conversions are labelled indicative and within ${FX_TOLERANCE_PERCENT}% of what FX_RATES implies`);
for (const row of IB_CONVERSIONS) {
  // D-550a -- owner-set IB rows are prices, not conversions: no drift check.
  if (OWNER_SET_REGIONS.has(row.region)) {
    if (row.status !== 'confirmed') {
      console.log(`  ✗ IB_CONVERSIONS ${row.region}: owner-set fee (D-550a), must be status 'confirmed'.`);
      problems++;
    } else {
      console.log(`  ✓ IB_CONVERSIONS ${row.region} (${row.currency}): ${row.perClass}, set by Marlbridge (no drift check)`);
    }
    continue;
  }
  if (row.status !== 'indicative') {
    console.log(`  ✗ IB_CONVERSIONS ${row.region}: must be status 'indicative'.`);
    problems++;
    continue;
  }
  let implied;
  try {
    implied = impliedConvertedAmount(IB_PRICING.perClass, row.currency);
  } catch (e) {
    console.log(`  ✗ IB_CONVERSIONS ${row.region} (${row.currency}): ${e instanceof Error ? e.message : String(e)}`);
    problems++;
    continue;
  }
  const diffPercent = implied === 0 ? 0 : (Math.abs(row.perClass - implied) / Math.abs(implied)) * 100;
  if (diffPercent > FX_TOLERANCE_PERCENT) {
    console.log(`  ✗ IB_CONVERSIONS ${row.region} (${row.currency}): published ${row.perClass}, FX_RATES implies ${implied} -- ${diffPercent.toFixed(1)}% drift.`);
    problems++;
  } else {
    console.log(`  ✓ IB_CONVERSIONS ${row.region} (${row.currency}): published ${row.perClass}, FX_RATES implies ${implied} (${diffPercent.toFixed(1)}% drift)`);
  }
}

// --- [2g] D-335: one-to-one-only course conversions -------------------------
console.log(`\n[2g] One-to-one-only course fee conversions are labelled indicative and within ${FX_TOLERANCE_PERCENT}% of what FX_RATES implies`);
// D-517 -- owner, 22 Nov 2026: the US dollar fee for these courses is set by
// Marlbridge, like the Pakistan fee. It is a price, not a conversion: it must
// be 'confirmed' and gets no drift check. Every other row stays indicative.
// D-550a -- owner, 29 Nov 2026: Europe, Malaysia and Singapore are set too.
const OWNER_SET_ONE_TO_ONE_ONLY_REGIONS = new Set(['Other countries', ...OWNER_SET_REGIONS]);
for (const row of ONE_TO_ONE_ONLY_CONVERSIONS) {
  if (OWNER_SET_ONE_TO_ONE_ONLY_REGIONS.has(row.region)) {
    if (row.status !== 'confirmed') {
      console.log(`  ✗ ONE_TO_ONE_ONLY_CONVERSIONS ${row.region}: owner-set fee (D-517/D-550a), must be status 'confirmed'.`);
      problems++;
    } else {
      console.log(`  ✓ ONE_TO_ONE_ONLY_CONVERSIONS ${row.region} (${row.currency}): ${row.perClass}, set by Marlbridge (no drift check)`);
    }
    continue;
  }
  if (row.status !== 'indicative') {
    console.log(`  ✗ ONE_TO_ONE_ONLY_CONVERSIONS ${row.region}: must be status 'indicative'.`);
    problems++;
    continue;
  }
  let implied;
  try {
    implied = impliedConvertedAmount(ONE_TO_ONE_ONLY_PRICING.perClass, row.currency);
  } catch (e) {
    console.log(`  ✗ ONE_TO_ONE_ONLY_CONVERSIONS ${row.region} (${row.currency}): ${e instanceof Error ? e.message : String(e)}`);
    problems++;
    continue;
  }
  const diffPercent = implied === 0 ? 0 : (Math.abs(row.perClass - implied) / Math.abs(implied)) * 100;
  if (diffPercent > FX_TOLERANCE_PERCENT) {
    console.log(`  ✗ ONE_TO_ONE_ONLY_CONVERSIONS ${row.region} (${row.currency}): published ${row.perClass}, FX_RATES implies ${implied} -- ${diffPercent.toFixed(1)}% drift.`);
    problems++;
  } else {
    console.log(`  ✓ ONE_TO_ONE_ONLY_CONVERSIONS ${row.region} (${row.currency}): published ${row.perClass}, FX_RATES implies ${implied} (${diffPercent.toFixed(1)}% drift)`);
  }
}

// --- [2d] D-297: indicative (converted) group rows and status labels -------

console.log(`\n[2d] Indicative group-fee rows are within ${FX_TOLERANCE_PERCENT}% of what FX_RATES implies, and every conversion is labelled indicative`);
// D-313 -- one-to-one rows the owner set directly (not conversions).
// D-550a -- plus Europe, Malaysia and Singapore (29 Nov 2026).
const OWNER_SET_ONE_TO_ONE_REGIONS = new Set(['Pakistan', 'Other countries', ...OWNER_SET_REGIONS]);
for (const row of ONE_TO_ONE_PRICING) {
  if (OWNER_SET_ONE_TO_ONE_REGIONS.has(row.region)) continue;
  if (row.status !== 'indicative') {
    console.log(`  ✗ ONE_TO_ONE_PRICING ${row.region}: is a currency conversion but not marked status: 'indicative'.`);
    problems++;
  }
}
if (!regionPakistan) {
  console.log('  ✗ No Pakistan row found in REGION_PRICING -- cannot compute drift.');
  problems++;
} else {
  for (const row of REGION_PRICING) {
    if (row.status !== 'indicative') continue;
    /** @type {Array<[string, number, number]>} */
    const tiers = [
      ['igcse', regionPakistan.igcse, row.igcse],
      ['aLevel', regionPakistan.aLevel, row.aLevel],
    ];
    for (const [tierLabel, pkrBase, published] of tiers) {
      let implied;
      try {
        implied = impliedConvertedAmount(pkrBase, row.currency);
      } catch (e) {
        console.log(`  ✗ REGION_PRICING ${row.region} (${row.currency}) ${tierLabel}: ${e instanceof Error ? e.message : String(e)}`);
        problems++;
        continue;
      }
      const diffPercent = implied === 0 ? 0 : (Math.abs(published - implied) / Math.abs(implied)) * 100;
      if (diffPercent > FX_TOLERANCE_PERCENT) {
        console.log(`  ✗ REGION_PRICING ${row.region} (${row.currency}) ${tierLabel}: published ${published}, FX_RATES implies ${implied} -- ${diffPercent.toFixed(1)}% drift.`);
        problems++;
      } else {
        console.log(`  ✓ REGION_PRICING ${row.region} (${row.currency}) ${tierLabel}: published ${published}, FX_RATES implies ${implied} (${diffPercent.toFixed(1)}% drift, indicative)`);
      }
    }
  }
}

// --- [2h] Audit 4.2.8: KWD/BHD/OMR prices are in quarters ------------------
// A converted figure such as 3.773 KWD reads as calculator output, not a
// price. Every fee in a three-decimal currency is a whole number of quarters
// (0.250), so the 8- and 12-class examples are whole numbers too. When the
// rates are refreshed, round each new conversion to the nearest quarter.
console.log('\n[2h] KWD, BHD and OMR fees are rounded to the nearest quarter (0.250)');
{
  const isQuarter = (/** @type {number} */ n) => Math.abs(n * 4 - Math.round(n * 4)) < 1e-9;
  /** @type {{ label: string, currency: string, amounts: number[] }[]} */
  const checks = [];
  for (const row of REGION_PRICING) checks.push({ label: `REGION_PRICING ${row.region}`, currency: row.currency, amounts: [row.igcse, row.aLevel] });
  for (const row of ONE_TO_ONE_PRICING) checks.push({ label: `ONE_TO_ONE_PRICING ${row.region}`, currency: row.currency, amounts: [row.igcse, row.aLevel] });
  for (const row of IB_CONVERSIONS) checks.push({ label: `IB_CONVERSIONS ${row.region}`, currency: row.currency, amounts: [row.perClass] });
  for (const row of ONE_TO_ONE_ONLY_CONVERSIONS) checks.push({ label: `ONE_TO_ONE_ONLY_CONVERSIONS ${row.region}`, currency: row.currency, amounts: [row.perClass] });
  for (const { label, currency, amounts } of checks) {
    if (!THREE_DECIMAL_CURRENCIES.has(currency)) continue;
    const bad = amounts.filter((n) => !isQuarter(n));
    if (bad.length) {
      console.log(`  ✗ ${label} (${currency}): ${bad.join(', ')} -- round to the nearest 0.250.`);
      problems++;
    } else {
      console.log(`  ✓ ${label} (${currency}): ${amounts.map((n) => n.toFixed(3)).join(', ')}`);
    }
  }
}

console.log('');
if (problems > 0) {
  console.log(`FX POLICY VALIDATION FAILED: ${problems} problem(s) found.`);
  process.exit(1);
}
console.log('FX policy validation PASSED: base rates unchanged, snapshot fresh, published conversions within tolerance.');
process.exit(0);
