/**
 * Conversion round (29 Nov 2026) -- each related link once on a resource page.
 *
 * A typical revision-note page linked the same study guide, practice set,
 * diagnostic, course hub and checklist two or three times: in the "On this
 * topic" line under the title, in the body's own "More on this topic" list,
 * and again in "Next steps" at the foot, with a "Book a free trial class"
 * bullet beside them. The page chrome now carries those links once; this
 * removes the copies from the rendered body.
 *
 * It runs on the HTML that Sätteri renders for the page, so the content files
 * (and their content hashes, which the academic QA records are tied to) are
 * not touched. It is deliberately narrow:
 *
 *   1. In a list directly under a "where to go next" heading (LINK_SECTION_
 *      HEADINGS), an item is removed when every link in it goes to a page the
 *      chrome already links (`covered`) or is a sales prompt (SALES_PATHS). An
 *      item with any other link, or with no link, stays. If no item is left,
 *      the heading goes too.
 *   2. Anywhere else, an item whose only links are sales prompts is removed,
 *      unless it is the last item of its list.
 *
 * Only innermost lists (no nested list inside) are touched, so the plain
 * pattern matching below cannot cut a nested structure in half. Prose,
 * tables, questions and answers are never changed.
 *
 * Pure: unit tested in src/utils/content/__tests__/dedupe-links.test.mjs.
 */

/** Headings of the body's link-only "where next" sections (lower case). */
export const LINK_SECTION_HEADINGS: ReadonlySet<string> = new Set([
  'more on this topic',
  'more resources on this topic',
  'where to go next',
  'where next',
  'related pages',
  'links',
  'keep going',
  'keep revising',
  'further practice',
  'practise and revise',
  'practice and revision',
  'more practice',
  'next steps',
  'using marlbridge resources for this course',
]);

/** Sales prompts: the one tutoring box on the page replaces them. */
export const SALES_PATHS: ReadonlySet<string> = new Set(['/trial/', '/pricing/', '/tutoring/', '/revision-planner/', '/contact/', 'whatsapp']);

/** Comparable form of a link: an internal path without query or fragment, "whatsapp" for wa.me, else the URL. */
export function normaliseHref(raw: string): string {
  const href = raw.replace(/&amp;/g, '&').trim();
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return 'whatsapp';
  const site = href.match(/^https?:\/\/(?:www\.)?marlbridge\.com(\/[^?#]*)?/i);
  const path = site ? (site[1] ?? '/') : href.startsWith('/') ? href.split(/[?#]/)[0] : undefined;
  if (path === undefined) return href;
  return path.endsWith('/') ? path : `${path}/`;
}

const hrefsIn = (html: string): string[] => [...html.matchAll(/<a\b[^>]*?\bhref="([^"]*)"/g)].map((m) => normaliseHref(m[1]));
const textOf = (html: string): string => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/\s+/g, ' ').trim();

/** Innermost <ul>/<ol>: no nested list between the opening and closing tag. */
const INNER_LIST = /<(ul|ol)\b([^>]*)>((?:(?!<ul\b|<ol\b|<\/ul>|<\/ol>)[\s\S])*)<\/\1>/g;
const ITEM = /<li\b[^>]*>[\s\S]*?<\/li>/g;

export function dedupeResourceLinks(html: string, covered: Iterable<string>): string {
  const known = new Set([...covered].map(normaliseHref));
  const isCovered = (h: string) => known.has(h) || SALES_PATHS.has(h);

  // 1. Link-only sections: <h2>Heading</h2> followed directly by an innermost list.
  let out = html.replace(
    /<h2\b[^>]*>((?:(?!<\/h2>)[\s\S])*)<\/h2>(\s*)<(ul|ol)\b([^>]*)>((?:(?!<ul\b|<ol\b|<\/ul>|<\/ol>)[\s\S])*)<\/\3>\n?/g,
    (whole, heading: string, gap: string, tag: string, attrs: string, inner: string) => {
      if (!LINK_SECTION_HEADINGS.has(textOf(heading).toLowerCase())) return whole;
      const items = inner.match(ITEM) ?? [];
      const kept = items.filter((li) => {
        const hrefs = hrefsIn(li);
        return hrefs.length === 0 || !hrefs.every(isCovered);
      });
      if (kept.length === items.length) return whole;
      if (kept.length === 0) return '';
      const h2 = whole.slice(0, whole.indexOf('</h2>') + 5);
      return `${h2}${gap}<${tag}${attrs}>\n${kept.join('\n')}\n</${tag}>\n`;
    },
  );

  // 2. Sales-only items anywhere else, never emptying a list.
  out = out.replace(INNER_LIST, (whole, tag: string, attrs: string, inner: string) => {
    const items = inner.match(ITEM) ?? [];
    const kept = items.filter((li) => {
      const hrefs = hrefsIn(li);
      return hrefs.length === 0 || !hrefs.every((h) => SALES_PATHS.has(h));
    });
    if (kept.length === items.length || kept.length === 0) return whole;
    return `<${tag}${attrs}>\n${kept.join('\n')}\n</${tag}>`;
  });
  return out;
}
