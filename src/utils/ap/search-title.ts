/**
 * D-482 -- search title (<title>) for an advanced-course resource page.
 *
 * Page titles follow "<Topic>: <Type> (<Course> <n.n>)", which Google cuts
 * off past about 60 characters (2,140 of 3,270 on 16 Nov 2026). In order:
 * 1. a hand-written `seoTitle` in the page's frontmatter, if present;
 * 2. the same words reordered course-first with a short type,
 *    "<Course> <n.n> <Topic> <Short type>", when that fits in 60 characters;
 * 3. otherwise the course-first form with the short type, over 60 characters (owner, 29 Nov 2026);
 *    titles that do not follow the pattern keep the full title with "AP " in front.
 * Every result starts with "AP" (audit 3, item 28): titles over 60 characters are accepted (D-529).
 * D-568 (14 Dec 2026): the one exception is a hand-written seoTitle that leads with the topic
 * number and still names the AP course ("4.4 Introduction to Related Rates: AP Calculus AB
 * Guide"), which is how AP students search. It is used exactly as written.
 * The on-page heading always stays the full title.
 */
const SHORT_TYPE: Record<string, string> = {
  'Practice Questions': 'Practice',
  'Topic Checklist': 'Checklist',
  'Revision Notes': 'Notes',
  'Study Guide': 'Guide',
  'Mixed Unit Review': 'Unit Review',
  'Unit Diagnostic': 'Diagnostic',
  'Worked Solutions': 'Solutions',
};

const PATTERN = /^(.*): ([A-Z][\w ]+?) \((.+?) ((?:Unit )?\d+(?:\.\d+)?)\)$/;

export const SEARCH_TITLE_MAX = 60;

/** D-568: "<n.n> <Topic>: AP <Course> ..." is already a complete title. */
const TOPIC_FIRST = /^\d+\.\d+ .+\bAP\b/;

/** Audit 3 item 28: every AP search title starts with "AP" (hand-written seoTitles and fallbacks included). */
const withAp = (t: string): string => (/^AP\b/.test(t) ? t : `AP ${t}`);

export function apSearchTitle(title: string, seoTitle?: string): string {
  if (seoTitle) return TOPIC_FIRST.test(seoTitle) ? seoTitle : withAp(seoTitle);
  const m = PATTERN.exec(title);
  if (m) {
    const [, topic, type, course, num] = m;
    const short = SHORT_TYPE[type] ?? type;
    // D-527 (owner, 24 Nov 2026): the AP name may appear in titles, and people search "AP Chemistry ...".
    // Best form that fits in 60 characters: "AP <course> <n>: <topic> <type>", then the short type.
    const what = topic === type ? type : `${topic} ${type}`;
    const whatShort = topic === type ? short : `${topic} ${short}`;
    const candidates = [
      `AP ${course} ${num}: ${what}`,
      `AP ${course} ${num}: ${whatShort}`,
      `AP ${course} ${num} ${whatShort}`,
    ];
    const fit = candidates.find((c) => c.length <= SEARCH_TITLE_MAX);
    if (fit) return fit;
    return overLengthTitle(candidates);
  }
  return withAp(title);
}

/**
 * Study-guide audit (29 Nov 2026): no course-first form fits in 60 characters.
 * 55 study guides (and more resource types) reach this point. Until now they fell back to
 * the full title with "AP " in front, which reads topic-first and puts the course last:
 *   "AP Introduction to Optimization Problems: Study Guide (Calculus AB 5.10)"   (72 chars)
 * The shortest course-first candidate for these pages is 62–64 characters:
 *   "AP Calculus AB 5.10: Introduction to Optimization Problems Guide"
 * D-529 accepts titles over 60 (Google shortens the display; it does not penalise length).
 * Owner decision (29 Nov 2026): use the course-first form with the short type anyway, so
 * the words people search ("AP Calculus AB 5.10") come first and survive truncation.
 *
 * @param candidates  the course-first forms, longest to shortest (none fits in 60):
 *                    [0] full type, [1] short type, [2] short type without the colon
 * @returns the <title> to use
 */
function overLengthTitle(candidates: string[]): string {
  return candidates[1];
}
