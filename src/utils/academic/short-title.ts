/**
 * D-397 -- shorter resource titles where the page already gives the
 * context. Under a course page's topic heading, "Cambridge IGCSE Chemistry
 * 0620: Elements, compounds and mixtures -- Study Guide" reads as
 * "Elements, compounds and mixtures": the course is in the page heading,
 * the type is the column it sits in.
 *
 * Pure and conservative. It only removes
 *   - a leading "<course>:" prefix when that prefix names the board,
 *     qualification, subject or syllabus code of the course shown, and
 *   - a trailing resource-type suffix ("-- Study Guide", ": Revision Notes",
 *     "— Practice Questions", "(Practice)" ...).
 * It never returns an empty string: if nothing would be left, the original
 * title is returned. The full title stays on the resource page itself.
 */
export interface ShortTitleContext {
  board?: string;
  qualification?: string;
  subject?: string;
  code?: string;
  /**
   * Course-label fix (29 Nov 2026): the course's qualification slug ("o-level",
   * "as-level" ...). Lets courseNeutralTitle() tell a title written for this
   * course from one written for a sibling course that shares the page.
   * Optional: without it the qualification is read from `qualification`.
   */
  qualificationSlug?: string;
}

const COURSE_WORDS = /\b(Cambridge|Pearson|Edexcel|AQA|OxfordAQA|OCR|IB|IGCSE|GCSE|O Level|A[ -]Level|AS[ -]Level|AS|IAL|International A Level|International|DP|MYP)\b/i;
// Study-guide audit (D-554): "(?<!\bin\s*)" keeps a real "... in Practice" ending
// ("The Four Assessment Criteria in Practice") from being read as a type suffix.
const TYPE_SUFFIX = /\s*(?:--|[-–—:|])?\s*\(?(?<!\bin\s*)(?:study guide|revision notes?|practice questions?|practice set|practice|exam preparation|notes)\)?\s*$/i;

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Words that only name a course (board, qualification, programme), never content. */
const BOARD_QUAL_WORD = /^(?:Cambridge|Pearson|Edexcel|AQA|OxfordAQA|OCR|IB|IGCSE|GCSE|O|A|AS|Level|Levels|A-level|A-levels|AS-level|IAL|International|DP|MYP|and|&|Syllabus|Specification)$/i;

/**
 * Course-label fix (29 Nov 2026): a prefix whose removal would leave only a
 * type label ("Chemistry of the Environment: Revision Notes", "How DP Biology
 * Is Assessed: Revision Notes") is the resource's real name, unless every word
 * of it is a course word ("Cambridge IGCSE Chemistry: Study Guide").
 */
function prefixIsOnlyCourse(prefix: string, ctx: ShortTitleContext): boolean {
  let rest = prefix;
  for (const n of [ctx.subject, ctx.code, ctx.board, ctx.qualification]) {
    if (n && n.length > 1) rest = rest.replace(new RegExp(`\\b${escape(n)}\\b`, 'gi'), ' ');
  }
  return rest.replace(/[()]/g, ' ').split(/\s+/).filter(Boolean).every((w) => BOARD_QUAL_WORD.test(w) || /^[A-Z0-9]{4,5}$/.test(w));
}

export function shortTitle(title: string, ctx: ShortTitleContext = {}): string {
  let t = title.trim();
  let colon = t.search(/:\s/);
  // Study-guide audit (D-554): in "IB DP ESS -- HL lenses: environmental law ...", the
  // course name ends at " -- ", not at the first ": ". Cutting at the colon dropped
  // "HL lenses" and left a lower-case fragment, so cut at the " -- " instead.
  const dash = t.indexOf(' -- ');
  if (dash > 0 && colon > dash) colon = dash + 2;
  if (colon > 0) {
    const prefix = t.slice(0, colon).replace(/\s*--$/, '');
    const names = [ctx.board, ctx.qualification, ctx.subject, ctx.code].filter((x): x is string => !!x && x.length > 1);
    const namesCourse = names.some((n) => new RegExp(`\\b${escape(n)}\\b`, 'i').test(prefix));
    if (namesCourse || (COURSE_WORDS.test(prefix) && prefix.split(/\s+/).length <= 7)) {
      const rest = t.slice(colon + 1).trim();
      const restIsTypeOnly = rest.replace(TYPE_SUFFIX, '').replace(/[\s,;:–—-]+$/, '').trim().length < 3;
      if (rest && (!restIsTypeOnly || prefixIsOnlyCourse(prefix, ctx))) t = rest;
    }
  }
  const stripped = t.replace(TYPE_SUFFIX, '').replace(/[\s,;:–—-]+$/, '').trim();
  if (stripped.length >= 3) t = stripped;
  return t || title;
}

/**
 * Course-label fix (29 Nov 2026) -- one resource page can belong to several
 * courses (a Cambridge page tagged 0620 and 5070 is listed on both the IGCSE
 * and the O Level Chemistry course; AQA AS Economics 7135 reuses the A-level
 * 7136 pages). Its authored title names the course it was written for, so on
 * the other course it read "IGCSE Chemistry: Formulae, Equations and the Mole"
 * on the O Level page, or "... (7136)" on the AS page.
 *
 * courseNeutralTitle() returns the title as it should read on the course in
 * `ctx`: it removes
 *   - a leading "<course>:" prefix that names a different qualification (or a
 *     different one of the resource's own syllabus codes) and not this course;
 *   - a bracketed syllabus code, "(7136)" or "(Cambridge 0452)", whose codes
 *     are all the resource's own codes and none of them this course's.
 * A title written for this course, or that names no course, is returned
 * unchanged, so the home course keeps the authored title. Display only: URLs,
 * slugs, <title> and front matter are untouched.
 */
const QUALIFICATION_PATTERNS: readonly [string, RegExp][] = [
  ['igcse', /\b(?:IGCSE|International GCSE)\b/i],
  ['gcse', /(?<!International )\bGCSE\b/i],
  ['o-level', /\bO[ -]Levels?\b/i],
  ['as-level', /\bAS(?:[ -]Levels?)?\b/],
  ['a-level', /\b(?:A[ -]Levels?|IAL)\b/i],
  ['ib', /\b(?:IB|DP|MYP)\b/],
];

const qualificationKey = (ctx: ShortTitleContext): string | undefined => {
  const slug = ctx.qualificationSlug;
  if (slug) return slug.startsWith('ib-') ? 'ib' : slug;
  const q = ctx.qualification ?? '';
  if (/^IB\b/.test(q)) return 'ib';
  if (/^AS\b/.test(q)) return 'as-level';
  return QUALIFICATION_PATTERNS.find(([, rx]) => rx.test(q))?.[0];
};

const codeTokens = (s: string | undefined): string[] =>
  (s ?? '').toUpperCase().split(/[^A-Z0-9]+/).filter((x) => x.length >= 3);

export function courseNeutralTitle(title: string, ctx: ShortTitleContext = {}, resourceCodes: readonly string[] = []): string {
  const own = new Set(codeTokens(ctx.code));
  const codes = resourceCodes.flatMap((c) => codeTokens(c));
  // Another course's code is only recognisable when the resource also carries this course's code
  // (0452 + 7707, 7136 + 7135); a resource tagged only with a unit code ("WBS11/01") keeps it.
  const shared = codes.some((c) => own.has(c));
  const theirs = new Set(shared ? codes.filter((c) => !own.has(c)) : []);
  const key = qualificationKey(ctx);
  // An A Level course's AS stage is part of that course (Cambridge 9701 "AS Chemistry: ..."); the
  // reverse is not true: an AS course (AQA 7135) is not the A-level.
  const ownQuals = key === 'a-level' ? ['a-level', 'as-level'] : key ? [key] : [];
  let t = title.trim();

  const colon = t.search(/:\s/);
  if (colon > 0) {
    const prefix = t.slice(0, colon);
    const words = new Set(codeTokens(prefix));
    const namesOwnCode = [...own].some((c) => words.has(c));
    const namesOtherCode = [...theirs].some((c) => words.has(c));
    const quals = QUALIFICATION_PATTERNS.filter(([, rx]) => rx.test(prefix)).map(([k]) => k);
    const namesOwnQual = quals.some((q) => ownQuals.includes(q));
    const foreign = !namesOwnCode && !namesOwnQual && (quals.length > 0 || namesOtherCode) && prefix.split(/\s+/).length <= 8;
    const rest = t.slice(colon + 1).trim();
    const restIsTypeOnly = rest.replace(TYPE_SUFFIX, '').replace(/[\s,;:–—-]+$/, '').trim().length < 3;
    if (foreign && rest && !restIsTypeOnly) t = rest;
  }

  if (own.size > 0 && theirs.size > 0) {
    t = t.replace(/\s*\(([^()]{3,48})\)/g, (whole, inner: string) => {
      const parts = inner.split(/[\s,/&]+/).filter(Boolean);
      const codes = parts.filter((p) => theirs.has(p.toUpperCase()));
      const otherWords = parts.filter((p) => !theirs.has(p.toUpperCase()) && !BOARD_QUAL_WORD.test(p));
      const namesOwn = parts.some((p) => own.has(p.toUpperCase()));
      return codes.length > 0 && otherWords.length === 0 && !namesOwn ? '' : whole;
    }).replace(/\s+([:;,.—–-])/g, ' $1').replace(/\s{2,}/g, ' ').trim();
  }
  return t || title;
}
