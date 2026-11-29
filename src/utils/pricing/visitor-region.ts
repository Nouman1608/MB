/**
 * Pricing-clarity round (29 Nov 2026) -- which fee row to show first on /pricing/.
 *
 * The site is static and the Worker passes no country to the page (it only
 * marks the consent region, src/worker/consent-region.ts), so the guess is
 * made in the browser from the device's time zone, falling back to the
 * region part of the browser languages. Nothing is sent anywhere or stored,
 * and the visitor can still choose any region. The Europe rule follows D-467
 * (every European zone outside the UK goes to the Europe row), as
 * ResourceTutoringPrompt.astro does.
 *
 * Returns a REGION_PRICING region name, or undefined when there is nothing
 * to go on (the page then keeps the first row, Pakistan).
 */

/** Time zone -> REGION_PRICING region. */
const ZONE_REGION: Readonly<Record<string, string>> = {
  'Asia/Karachi': 'Pakistan',
  'Asia/Riyadh': 'Saudi Arabia',
  'Asia/Dubai': 'United Arab Emirates',
  'Asia/Qatar': 'Qatar',
  'Asia/Kuwait': 'Kuwait',
  'Asia/Bahrain': 'Bahrain',
  'Asia/Muscat': 'Oman',
  'Asia/Kuala_Lumpur': 'Malaysia',
  'Asia/Kuching': 'Malaysia',
  'Asia/Singapore': 'Singapore',
  'Europe/London': 'United Kingdom',
  'Europe/Belfast': 'United Kingdom',
  'Europe/Guernsey': 'United Kingdom',
  'Europe/Jersey': 'United Kingdom',
  'Europe/Isle_of_Man': 'United Kingdom',
};
const EUROPE_EXTRA_ZONES = new Set(['Asia/Nicosia', 'Asia/Famagusta', 'Atlantic/Canary', 'Atlantic/Madeira', 'Atlantic/Azores', 'Atlantic/Reykjavik', 'Atlantic/Faroe']);

/** Country code (from a language tag such as "en-GB") -> region. */
const COUNTRY_REGION: Readonly<Record<string, string>> = {
  PK: 'Pakistan', SA: 'Saudi Arabia', AE: 'United Arab Emirates', QA: 'Qatar', KW: 'Kuwait',
  BH: 'Bahrain', OM: 'Oman', MY: 'Malaysia', SG: 'Singapore',
  GB: 'United Kingdom', GG: 'United Kingdom', JE: 'United Kingdom', IM: 'United Kingdom',
};
const EUROPE_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT',
  'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'CH',
]);

/** A real place zone ("Area/City"), not "UTC" or "Etc/GMT+3". */
const isPlaceZone = (zone: string): boolean => /^[A-Za-z]+\/[A-Za-z_\-/]+$/.test(zone) && !zone.startsWith('Etc/');

export function regionForTimeZone(zone: string | undefined, otherRegion = 'Other countries'): string | undefined {
  if (!zone || !isPlaceZone(zone)) return undefined;
  if (ZONE_REGION[zone]) return ZONE_REGION[zone];
  if (zone.startsWith('Europe/') || EUROPE_EXTRA_ZONES.has(zone)) return 'Europe';
  // A real zone outside every listed region: those families use the US dollar row.
  return otherRegion;
}

/** Only listed countries count: "en-US" is the default on too many devices to mean the US. */
export function regionForLanguages(languages: readonly string[] | undefined): string | undefined {
  for (const tag of languages ?? []) {
    const cc = tag.split(/[-_]/).slice(1).find((part) => /^[A-Za-z]{2}$/.test(part))?.toUpperCase();
    if (!cc) continue;
    if (COUNTRY_REGION[cc]) return COUNTRY_REGION[cc];
    if (EUROPE_COUNTRIES.has(cc)) return 'Europe';
  }
  return undefined;
}

/** The region to show first, if it is one of `regions`. */
export function guessVisitorRegion(
  input: { timeZone?: string; languages?: readonly string[] },
  regions: readonly string[],
): string | undefined {
  const guess = regionForTimeZone(input.timeZone) ?? regionForLanguages(input.languages);
  return guess && regions.includes(guess) ? guess : undefined;
}
