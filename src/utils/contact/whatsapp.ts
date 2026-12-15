/**
 * Conversion round (29 Nov 2026) -- one pre-filled WhatsApp message for every
 * click-to-chat link on the site.
 *
 * The message names what the page is about, so the team can answer without
 * first asking what the enquiry is for:
 *
 *   Hi Marlbridge, I'm interested in Cambridge O Level Chemistry tuition (from: Ionic bonding revision notes)
 *
 * Everything in it is authored build-time data (a course name from the
 * academic matrix, a page title from the repository), never a query string,
 * a referrer or anything a visitor typed (D-149). No personal data is ever
 * put in the link: a wa.me URL ends up in browser history and referrer logs.
 *
 * Pure (no astro:content, no site.ts import) so it can be unit tested with
 * plain node: src/utils/contact/__tests__/whatsapp.test.mjs.
 */

export interface WhatsAppContext {
  /** What the visitor is interested in, e.g. "Cambridge O Level Chemistry". Becomes "...interested in X tuition". */
  interest?: string;
  /** Used only when there is no `interest`: "I'd like to ask <about>". Defaults to "about Marlbridge tuition". */
  about?: string;
  /** The page the visitor wrote from (its title), shown as "(from: ...)". */
  from?: string;
  /**
   * Checklist invitations (11 Dec 2026): a complete authored message, used as
   * it is instead of the built one (whitespace tidied, no length cut). Still
   * build-time data only, never anything from a URL or the visitor.
   */
  text?: string;
}

/** Longest page title carried into the message, so the prefill stays short. */
const MAX_FROM = 90;

/** Collapses whitespace and trims a value to `max` characters on a word boundary. */
export function tidy(text: string | undefined, max = MAX_FROM): string {
  const t = (text ?? '').replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,;:.–-]+$/, '')}…`;
}

export function whatsappMessage(ctx: WhatsAppContext = {}): string {
  const text = (ctx.text ?? '').replace(/\s+/g, ' ').trim();
  if (text) return text;
  const interest = tidy(ctx.interest, 80);
  const lead = interest ? `I'm interested in ${interest} tuition` : `I'd like to ask ${tidy(ctx.about, 80) || 'about Marlbridge tuition'}`;
  const from = tidy(ctx.from);
  // A page title that only repeats the interest adds nothing.
  const showFrom = from && from.toLowerCase() !== interest.toLowerCase();
  return `Hi Marlbridge, ${lead}${showFrom ? ` (from: ${from})` : ''}`;
}

/** wa.me click-to-chat link; `number` is the international form with no + (site.whatsapp.number). */
export function whatsappHref(number: string, ctx: WhatsAppContext = {}): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage(ctx))}`;
}
