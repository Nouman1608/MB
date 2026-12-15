import editorialBand from '../assets/editorial-band.jpg';
import academyPortrait from '../assets/academy-portrait.jpg';

export const site = {
  name: 'Marlbridge',
  tagline: 'Bridging Knowledge and Opportunity.',
  url: 'https://marlbridge.com',
  /** WhatsApp line (owner-confirmed 2026-08-19; see WhatsAppButton.astro).
   *  `number` is the wa.me form (no + or leading zero); `display` is for text.
   *  Audit 3 (25 Nov 2026): one constant so translated contact pages can show it. */
  whatsapp: { number: '923239149918', display: '+92 323 9149918' },
  /**
   * v1.x Global Positioning update -- rewritten to read as a global
   * institute without claiming anything not yet true. "Online tutoring for
   * learners anywhere" and "nine countries" are both real today (live
   * online tutoring is taught to enrolled students outside Pakistan; see
   * src/data/pricing.ts for the nine priced regions). Deliberately does
   * NOT claim the free study library itself is multilingual -- the
   * /ar/, /ur/, /bn/ pages are translated landing pages, not translated
   * resources, so that claim would overclaim. Revisit this string if/when
   * the resource library itself is translated.
   */
  defaultDescription:
    'Live teaching from Pakistan. Online tutoring for learners anywhere. A free study library built for the international curricula studied across the Gulf, South Asia, the UK and beyond.',
  locale: 'en',
  /** Owner decision 2026-09-21 (I393 (14)): Learners Academy operates
   *  Marlbridge, which is its branch teaching students worldwide. */
  founding: 'Marlbridge is the international branch of Learners Academy, teaching students around the world.',
  /**
   * Only add entries for accounts that actually confirmed exist AND are
   * currently live (used for sameAs). LinkedIn and Facebook URLs
   * owner-confirmed 2026-08-23 and browser-verified live: the LinkedIn
   * link uses the public company page (linkedin.com/company/144554905/),
   * not the /admin/dashboard/ URL the owner pasted (that view only
   * renders for a logged-in admin -- the public ID-based URL is what a
   * visitor/crawler actually sees). Facebook uses the canonical
   * www.facebook.com host rather than the web.facebook.com desktop-app
   * variant the owner pasted -- same page, standard public form.
   * Threads (@marlbridge) exists but is currently suspended, so it is
   * deliberately NOT listed -- a sameAs link to a suspended profile would
   * point at a dead page rather than a live verification signal.
   * YouTube (@marlbridge) owner-confirmed 2026-10-07.
   * Wikidata item Q141667044 created by the owner 2026-10-07.
   * Trustpilot (marlbridge.com) owner-confirmed 2026-10-08.
   *
   * D-454 (owner, 15 Nov 2026): an entry with `footer: false` stays in the
   * Organization schema's sameAs (it is still a real, claimed profile) but
   * is left out of the visible footer list. Trustpilot is set that way
   * because the profile had 0 reviews on 15 Nov 2026, and a footer link to
   * an empty review page works against trust. Remove the flag once the
   * profile has reviews.
   */
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/marlbridgeofficial/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/144554905/' },
    { label: 'Facebook', href: 'https://www.facebook.com/marlbridge' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@marlbridge' },
    { label: 'X', href: 'https://x.com/Marlbridgehq' },
    { label: 'YouTube', href: 'https://www.youtube.com/@marlbridge' },
    { label: 'Wikidata', href: 'https://www.wikidata.org/wiki/Q141667044' },
    { label: 'Trustpilot', href: 'https://www.trustpilot.com/review/marlbridge.com', footer: false },
  ] as Array<{ label: string; href: string; footer?: boolean }>,
  ogImage: '/images/brand/marlbridge-og.png',

  /**
   * Editorial photography slots. Drop a real photograph into src/assets/,
   * import it here, and write its alt text — the layout does not change.
   *
   *   import academy from '../assets/learners-academy-teaching.jpg';
   *   image: academy,
   *   alt: 'A teacher working through a chemistry problem with two students at Learners Academy',
   *
   * Never an AI-generated person and never stock photography.
   */
  /**
   * Verified facts about the founding academy. Every field is optional and
   * UNSET until the business supplies something checkable — the /about/ page
   * renders each block only when its field is filled, so nothing here can be
   * guessed, and adding a fact later needs no template change.
   *
   * Do not populate from memory or inference. Founding year, city, campus
   * count, student numbers, accreditation, awards and partnerships are all
   * off-limits until confirmed in writing.
   */
  about: {
    foundingYear: undefined as string | undefined,
    /** Owner-confirmed 2026-09-21 (round 50, U76 (3)). */
    city: 'Lahore' as string | undefined,
    country: 'Pakistan' as string | undefined,
    /** Both Lahore campuses, owner-confirmed 14 December 2026 (D-571). The
     * address text is as held in the Marlbridge and Learners Academy sites. */
    campuses: [
      { name: 'Bahria Town campus', address: '63 Commercial, Umer Block, Main Boulevard, Bahria Town, Lahore, Punjab 53720' },
      { name: 'Al-Kabir Town campus', address: 'Commercial 17/18, Block B, Al-Kabir Town, Lahore, Pakistan' },
    ],
    /** Both campuses in one string, for sentences. */
    address: 'Bahria Town campus, 63 Commercial, Umer Block, Main Boulevard, Bahria Town, Lahore, Punjab 53720; Al-Kabir Town campus, Commercial 17/18, Block B, Al-Kabir Town, Lahore, Pakistan' as string | undefined,
    /** Longer founding narrative, once written and approved. */
    story: undefined as string | undefined,
  },

  /**
   * v1.x WS2 -- public, non-secret identifiers only. A GA4 Measurement ID
   * and a Turnstile SITE key are both meant to be visible in client-side
   * HTML/JS; neither is a credential. The matching secrets
   * (TURNSTILE_SECRET_KEY, RESEND_API_KEY) live only as Cloudflare Pages
   * environment variables and are never placed in source. See
   * docs/decision-log.md D-002 and D-003.
   */
  analytics: {
    ga4MeasurementId: 'G-TB89R669JL' as string | undefined,
  },
  turnstile: {
    siteKey: '0x4AAAAAAEUSRy7-wI4BXSlD' as string | undefined,
  },

  /**
   * v1.x CLOSURE WS7 -- editorial (non-documentary) imagery, replacing the
   * "photograph not yet available" placeholders until real photography
   * exists. Code-generated abstract/geometric art in the site's own
   * palette, not a photo of any real class, campus, teacher or student --
   * alt text says exactly that, honestly, rather than implying a real
   * photograph. Swap these for genuine photography (see the comment
   * above) whenever it becomes available; no template change needed.
   */
  academyPhoto: {
    image: academyPortrait as ImageMetadata | undefined,
    alt: 'Abstract editorial graphic in the Marlbridge colour palette',
  },
  classroomPhoto: {
    image: editorialBand as ImageMetadata | undefined,
    alt: 'Abstract editorial graphic in the Marlbridge colour palette',
  },
} as const;

export type Site = typeof site;
