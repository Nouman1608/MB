/**
 * December 2026 -- one short page per syllabus / specification code the site
 * has course data for: /syllabus/<CODE>/ (src/pages/syllabus/[code].astro).
 *
 * Searches for a bare code ("9701", "9708 syllabus 2027") found the course
 * hubs at positions 7-9 with no clicks; /syllabus/<CODE>/ used to be only a
 * redirect to the hub. One page is built per course, for the first code of
 * the course's current topic record (syllabus-topics.ts), when that code is
 * in the code index (activeOnly() combinations, codeIndex.ts) and has a
 * Syllabus record (syllabuses.ts). So the page's topics, edition and
 * assessment always belong to the code in its title: a course's other codes
 * (the outgoing 0450 next to 0264, the withdrawn AQA 7131, Urdu 3248 sharing
 * a record with 3247) keep their redirect to the course page.
 * scripts/generate-redirects.mjs reads syllabusCodePageCodes() so a page and
 * a redirect never share an address.
 *
 * Nothing on the page is new: the summary, title and link come from the
 * Syllabus record, the edition and topics from syllabus-topics.ts, the
 * assessment from assessments.ts. A course whose recorded edition has ended
 * (the D-569 rule in scripts/validate-syllabus-currency.mjs, or an entry in
 * COURSE_EXEMPTIONS) says so and sends readers to the board's page, rather
 * than describing a later edition the site has not recorded.
 */
import { allCodeEntries, normalizeCode } from './codeIndex.ts';
import type { Combination } from '../../data/academic/matrix.ts';
import { syllabusFor, type Syllabus } from '../../data/academic/syllabuses.ts';
import { topicsFor, type SyllabusVersion } from '../../data/academic/syllabus-topics.ts';
import { COURSE_EXEMPTIONS } from '../../data/academic/syllabus-currency-exemptions.ts';

export interface SyllabusCodePage {
  /** Upper-case code, as in the URL. */
  code: string;
  combination: Combination;
  syllabus: Syllabus;
  hubPath: string;
  path: string;
}

export const syllabusCodePath = (code: string): string => `/syllabus/${normalizeCode(code)}/`;

/** The codes a Syllabus record prints ("0450 / 0264" -> ["0450", "0264"]). */
export const recordCodes = (s: Pick<Syllabus, 'code'>): string[] => codesOf(s.code);

let cached: SyllabusCodePage[] | undefined;

const codesOf = (raw: string): string[] => raw.split('/').map((x) => normalizeCode(x)).filter(Boolean);

export function syllabusCodePages(): SyllabusCodePage[] {
  if (cached) return cached;
  const entries = allCodeEntries();
  const seen = new Set<string>();
  cached = entries.flatMap((e) => {
    const c = e.combination;
    const key = `${c.boardSlug}/${c.qualificationSlug}/${c.subjectSlug}`;
    const version = topicsFor(c.boardSlug, c.qualificationSlug, c.subjectSlug);
    if (!version || seen.has(key) || codesOf(version.syllabusCode)[0] !== e.code) return [];
    const syllabus = syllabusFor(c.boardSlug, c.qualificationSlug, c.subjectSlug, [e.code]);
    if (!syllabus || !codesOf(syllabus.code).includes(e.code)) return [];
    seen.add(key);
    return [{ code: e.code, combination: c, syllabus, hubPath: e.hubPath, path: syllabusCodePath(e.code) }];
  });
  return cached;
}

/** Codes that have a page (upper case). */
export const syllabusCodePageCodes = (): string[] => syllabusCodePages().map((p) => p.code);

/** The code page for a course, if it has one. */
export function syllabusCodePageFor(c: Pick<Combination, 'boardSlug' | 'qualificationSlug' | 'subjectSlug'>): SyllabusCodePage | undefined {
  return syllabusCodePages().find((p) => p.combination.boardSlug === c.boardSlug && p.combination.qualificationSlug === c.qualificationSlug && p.combination.subjectSlug === c.subjectSlug);
}

/** "Syllabus" for Cambridge and IB, "Specification" for the others (same rule as the course hubs). */
export const documentWord = (boardSlug: string): string => (boardSlug === 'cambridge' || boardSlug === 'ib' ? 'Syllabus' : 'Specification');

const yearOf = (v: string | undefined): number => (/^\d{4}/.test(String(v ?? '')) ? Number(String(v).slice(0, 4)) : Infinity);

/** The exam year the D-569 currency rule compares with: this year, or next year from 1 December. */
export const nextExamYear = (today: Date): number => today.getUTCFullYear() + (today.getUTCMonth() === 11 ? 1 : 0);

export interface EditionInfo {
  version?: SyllabusVersion;
  /** "2026–2028" style label of the recorded edition, if known. */
  series?: string;
  /** The recorded edition's last exam year has passed (or the course is listed as not yet updated). */
  ended: boolean;
  lastExamYear?: number;
}

export function editionInfo(p: SyllabusCodePage, today: Date): EditionInfo {
  const c = p.combination;
  const version = topicsFor(c.boardSlug, c.qualificationSlug, c.subjectSlug);
  const exempt = COURSE_EXEMPTIONS.some((e) => normalizeCode(e.code) === p.code && e.qualificationSlug === c.qualificationSlug);
  const last = version ? yearOf(version.effectiveTo) : Infinity;
  const ended = exempt || last < nextExamYear(today);
  const raw = version?.syllabusSeries ?? '';
  const listed = /^For examination in (\d{4}),.* and (\d{4})$/.exec(raw);
  const series = /^\d{4}(-\d{4})?$/.test(raw) ? raw.replace('-', '–') : listed ? `${listed[1]}–${listed[2]}` : undefined;
  return { version, series, ended, lastExamYear: Number.isFinite(last) ? last : undefined };
}

/**
 * The course's name for the page: the board's title without its code
 * ("Cambridge IGCSE Chemistry (0620)" -> "Cambridge IGCSE Chemistry"), or the
 * site's board, qualification and subject where the record names two
 * syllabuses ("... (0450) / ... (0264)").
 */
export function courseNameFor(p: Pick<SyllabusCodePage, 'syllabus' | 'combination'>): string {
  const t = p.syllabus.officialTitle;
  const fallback = `${p.combination.board} ${p.combination.qualification} ${p.combination.subject}`;
  if (/\)\s*\/\s*\S/.test(t)) return fallback;
  const stripped = t.replace(/\s*\(([^)]*)\)\s*$/, (m, inner: string) => (codesOf(inner).some((x) => recordCodes(p.syllabus).includes(x)) ? '' : m)).trim();
  return stripped || fallback;
}

/** <title>: "<CODE> Syllabus 2026–2028: Cambridge IGCSE Chemistry", shortened to fit 60 characters where possible. */
export function syllabusCodeTitle(p: SyllabusCodePage, edition: EditionInfo): string {
  const word = documentWord(p.combination.boardSlug);
  const course = courseNameFor(p);
  const short = `${p.combination.board} ${p.combination.qualification} ${p.combination.subject}`;
  const candidates = [
    ...(!edition.ended && edition.series ? [`${p.code} ${word} ${edition.series}: ${course}`, `${p.code} ${word} ${edition.series}: ${short}`] : []),
    `${p.code} ${word}: ${course}`,
    `${p.code} ${word}: ${short}`,
  ];
  return candidates.find((t) => t.length <= 60) ?? candidates[candidates.length - 1];
}
