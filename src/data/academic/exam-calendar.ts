/**
 * Exam calendar -- architecture + verified data. v2.0 AUTHORITY/PRACTICE/
 * TOOLS/GROWTH MEGA PROGRAMME WS13.
 *
 * Design decision: this file holds two genuinely different kinds of fact,
 * kept in two separate structures so neither goes stale silently:
 *
 * 1. CAMBRIDGE_EXAM_SERIES -- evergreen, structural facts about how
 *    Cambridge's three annual exam series work (which series exists, and
 *    which administrative zones each one serves). This does not need
 *    refreshing every series.
 *
 * 2. EXAM_SERIES_KEY_DATES -- specific, dated facts (entry deadlines,
 *    exam period, results-release dates) for one named series at a time.
 *    Each record is a snapshot: it carries its own officialSourceUrl and
 *    verifiedOn, exactly like the assessments.ts convention, so it is
 *    obvious when a record needs re-verifying for a later series. This
 *    file intentionally does NOT attempt to hold every future series --
 *    only the one currently most relevant to a visitor, refreshed as each
 *    series passes. A per-subject, per-paper exam timetable is
 *    deliberately NOT modelled here: Cambridge's own paper-level
 *    timetables vary by administrative zone and are the wrong shape for a
 *    single page to reproduce reliably -- see the page's own explicit
 *    link back to Cambridge's own timetable instead.
 */

export interface CambridgeExamSeries {
  readonly label: string;
  readonly months: string;
  readonly availability: string;
}

/**
 * Sourced from Cambridge's own Exams Officers' Guide pages
 * (cambridgeinternational.org/exam-administration/), verified 2026-08-29.
 * March series: Cambridge allocates every country to one of six
 * administrative zones; the March series is limited to certain countries
 * (syllabus covers: "Exams are also available in the March series in
 * India"). Re-read 2026-09-17 (round 42): June 2026 key dates give the
 * timetabled exam period as 23 April to 9 June.
 */
export const CAMBRIDGE_EXAM_SERIES: readonly CambridgeExamSeries[] = [
  {
    label: 'May/June',
    months: 'Late April to early June',
    availability: 'The main global series -- offered in every administrative zone Cambridge serves. In 2026 the timetabled exam period ran from 23 April to 9 June (Cambridge key dates, June 2026 series, International).',
  },
  {
    label: 'October/November',
    months: 'Late September to mid-November',
    availability: 'The second major global series -- offered in every administrative zone.',
  },
  {
    label: 'February/March',
    months: 'February and March',
    availability: 'Offered only in certain countries, not in every administrative zone -- Cambridge syllabuses state, for example, that exams are also available in the March series in India. Check your own syllabus for March availability.',
  },
] as const;

export interface ResultsRelease {
  readonly qualificationGroup: string;
  readonly date: string;
}

export interface ExamSeriesKeyDates {
  readonly seriesLabel: string;
  readonly seriesSlug: string;
  readonly finalEntriesDeadline?: string;
  readonly lateEntriesDeadline?: string;
  readonly examPeriodStart: string;
  readonly examPeriodEnd: string;
  readonly resultsReleased: readonly ResultsRelease[];
  readonly enquiriesAboutResultsDeadline?: string;
  readonly accessToScriptsDeadline?: string;
  readonly officialSourceUrl: string;
  /** How the source document is scoped (shown beside the source link). */
  readonly sourceScope: string;
  readonly verifiedOn: string;
  /**
   * Machine dates (yyyy-mm-dd) used ONLY by the in-browser status script
   * (exam-calendar-status.mjs); the displayed text above stays the source's
   * wording. Where Cambridge gives only a month part ("Late September",
   * "Mid-November") the ISO value is a bounding day used for the label.
   */
  readonly finalEntriesDeadlineIso?: string;
  readonly lateEntriesDeadlineIso?: string;
  readonly examStartIso: string;
  readonly examEndIso: string;
  readonly resultsIso?: string;
  /** Shown on the page when only part of the key dates is published/verified. */
  readonly partialNote?: string;
  /** Extra official source documents (e.g. one per administrative zone). */
  readonly extraSources?: readonly { readonly label: string; readonly url: string }[];
  /**
   * What the source is, in the page's "Sourced directly from Cambridge's own
   * ..." line. Leave out for a key-dates document (the default wording).
   */
  readonly sourceDocument?: string;
  /** Text of the officialSourceUrl link. Leave out for "view the original PDF". */
  readonly officialSourceLabel?: string;
}

/**
 * Holds the series currently relevant to visitors. Labels (past/now/next) are
 * computed in the browser from the visitor's date, never at build time.
 * The page renders every record here, in this order (oldest series first),
 * so a new series is one new record and nothing else: no template change.
 * Add it rather than editing an earlier series' record -- keeps a genuine,
 * dated history. examSeriesProblems() below checks every record when the
 * page is built (and in scripts/test-exam-calendar-status.mjs once wired).
 *
 * ---------------------------------------------------------------------------
 * ADDING A LATER SERIES (audit 3 item 44; June and November 2027 filled
 * from Cambridge's key-dates PDFs on 2026-12-07)
 * ---------------------------------------------------------------------------
 * When Cambridge publishes the next "Key dates for ... series
 * (International)" PDF (listed on its "Exam Series Key Dates and
 * Activities" page in the Exams Officers' Guide), add one record at the end
 * in the same shape as 'june-2027', copying every value from the PDF. The
 * PDFs give days and months only: take the year from the series order.
 * A series with only a timetable so far may use partialNote,
 * sourceDocument, officialSourceLabel and extraSources; delete them once
 * the key-dates PDF is in. Do not fill any field before Cambridge
 * publishes it. Update the page's title and description in
 * src/pages/exam-calendar/index.astro if they name the series.
 * Then run: node --experimental-strip-types scripts/test-exam-calendar-status.mjs
 */
export const EXAM_SERIES_KEY_DATES: readonly ExamSeriesKeyDates[] = [
  {
    seriesLabel: 'October/November 2026',
    seriesSlug: 'november-2026',
    finalEntriesDeadline: '16 August 2026',
    lateEntriesDeadline: '21 September 2026',
    examPeriodStart: 'Late September 2026',
    examPeriodEnd: 'Mid-November 2026',
    resultsReleased: [
      { qualificationGroup: 'Cambridge International AS & A Level', date: '7 January 2027' },
      { qualificationGroup: 'Cambridge IGCSE and Cambridge O Level', date: '14 January 2027' },
    ],
    enquiriesAboutResultsDeadline: '26 February 2027',
    accessToScriptsDeadline: '12 March 2027',
    officialSourceUrl: 'https://www.cambridgeinternational.org/Images/746006-key-dates-for-november-2026-series-international-.pdf',
    sourceScope: 'International centres; UK centres have a separate document',
    verifiedOn: '2026-08-29',
    finalEntriesDeadlineIso: '2026-08-16',
    lateEntriesDeadlineIso: '2026-09-21',
    // Source gives "Late September" start and "Mid-November" end; bounding days used for labels only.
    examStartIso: '2026-09-21',
    examEndIso: '2026-11-20',
    resultsIso: '2027-01-07',
  },
  /**
   * D-320 -- the March 2027 series, read from Cambridge's own "Key dates and
   * activities for the March 2027 exam series" monthly calendar on
   * 2026-09-24. Final entries window 13 September to 27 November 2026; late
   * first-time entries by 14 December 2026; exam period 3 February to
   * 4 March 2027; results available on Direct 13 May 2027; enquiries about
   * results by 11 June 2027. The document gives one results date for the
   * whole series (no separate AS & A Level / IGCSE dates) and no Access to
   * Scripts deadline, so none is shown.
   */
  {
    seriesLabel: 'February/March 2027',
    seriesSlug: 'march-2027',
    finalEntriesDeadline: '27 November 2026',
    lateEntriesDeadline: '14 December 2026',
    examPeriodStart: '3 February 2027',
    examPeriodEnd: '4 March 2027',
    resultsReleased: [
      { qualificationGroup: 'All qualifications (released to schools)', date: '13 May 2027' },
    ],
    enquiriesAboutResultsDeadline: '11 June 2027',
    officialSourceUrl: 'https://www.cambridgeinternational.org/Images/548188-march-series-monthly-calendar.pdf',
    sourceScope: 'March series monthly calendar; the March series runs only in certain countries, such as India',
    verifiedOn: '2026-09-24',
    finalEntriesDeadlineIso: '2026-11-27',
    lateEntriesDeadlineIso: '2026-12-14',
    examStartIso: '2027-02-03',
    examEndIso: '2027-03-04',
    resultsIso: '2027-05-13',
  },
  /**
   * May/June 2027 -- read on 2026-12-07 from Cambridge's "Key dates for
   * June 2027 series (International)" (766680). The PDF gives days and
   * months only; years follow the series order (estimated entries
   * 10 October 2026, then everything else in 2027). Exam window 26 April to
   * 11 June 2027 matches the key-dates PDF; the zone timetables (766278-
   * 766284, read 2026-11-23) add a 12 June paper for Zone 6, so that is kept
   * in examPeriodEnd/examEndIso.
   */
  {
    seriesLabel: 'May/June 2027',
    seriesSlug: 'june-2027',
    finalEntriesDeadline: '21 February 2027',
    lateEntriesDeadline: '17 April 2027',
    examPeriodStart: '26 April 2027',
    examPeriodEnd: '11 June 2027 (12 June for Zone 6)',
    resultsReleased: [
      { qualificationGroup: 'Cambridge International AS & A Level', date: '28 July 2027' },
      { qualificationGroup: 'Cambridge IGCSE and Cambridge O Level', date: '17 August 2027' },
    ],
    enquiriesAboutResultsDeadline: '20 September 2027',
    accessToScriptsDeadline: '4 October 2027',
    officialSourceUrl: 'https://www.cambridgeinternational.org/Images/766680-key-dates-for-june-2027-series-international-.pdf',
    sourceScope: 'International centres; UK centres have a separate document',
    verifiedOn: '2026-12-07',
    finalEntriesDeadlineIso: '2027-02-21',
    lateEntriesDeadlineIso: '2027-04-17',
    examStartIso: '2027-04-26',
    examEndIso: '2027-06-12',
    resultsIso: '2027-07-28',
  },
  /**
   * October/November 2027 -- read on 2026-12-07 from Cambridge's "Key dates
   * for November 2027 series (International)" (766681). Same layout as the
   * November 2026 document, but the results dates are given only as "Early
   * January" (AS & A Level) and "Mid-January" (IGCSE and O Level), so they
   * are shown as written. The PDF also gives a 21 September 2027 final
   * entries deadline for June 2027 retake candidates only; first-time
   * entries close 16 August 2027.
   */
  {
    seriesLabel: 'October/November 2027',
    seriesSlug: 'november-2027',
    finalEntriesDeadline: '16 August 2027',
    lateEntriesDeadline: '21 September 2027',
    examPeriodStart: 'Late September 2027',
    examPeriodEnd: 'Mid-November 2027',
    resultsReleased: [
      { qualificationGroup: 'Cambridge International AS & A Level', date: 'Early January 2028' },
      { qualificationGroup: 'Cambridge IGCSE and Cambridge O Level', date: 'Mid-January 2028' },
    ],
    enquiriesAboutResultsDeadline: '26 February 2028',
    accessToScriptsDeadline: '12 March 2028',
    officialSourceUrl: 'https://www.cambridgeinternational.org/Images/766681-key-dates-for-november-2027-series-international-.pdf',
    sourceScope: 'International centres; UK centres have a separate document',
    verifiedOn: '2026-12-07',
    finalEntriesDeadlineIso: '2027-08-16',
    lateEntriesDeadlineIso: '2027-09-21',
    // Source gives month parts only ("Late September", "Mid-November",
    // "Early January"); bounding days used for labels only. resultsIso is
    // the END of early January so the label never says "Results released"
    // before Cambridge does. Replace with exact days if Cambridge updates.
    examStartIso: '2027-09-21',
    examEndIso: '2027-11-20',
    resultsIso: '2028-01-10',
  },
] as const;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "16 August 2026" -> "2026-08-16"; undefined for text that is not one whole date ("Late September 2026"). */
export function isoFromDateText(text: string): string | undefined {
  const m = /^(\d{1,2}) ([A-Z][a-z]+) (\d{4})$/.exec(text.trim());
  if (!m) return undefined;
  const month = MONTHS.indexOf(m[2]);
  if (month < 0) return undefined;
  return `${m[3]}-${String(month + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}

/**
 * Audit 3 item 44 -- what would make a record show wrong or half-filled
 * dates. The exam-calendar page throws on any problem, so the build fails
 * instead of publishing it. One line per problem.
 *   - a displayed date and its machine date must come together, and agree
 *     when the displayed text is one whole date;
 *   - results dates and resultsIso come together; resultsIso is the
 *     earliest results date (it turns the label to "Results released");
 *   - a record with entry deadlines and results dates must not keep the
 *     "only the exam window is listed" partialNote;
 *   - slugs are unique and records are in exam order.
 */
export function examSeriesProblems(list: readonly ExamSeriesKeyDates[] = EXAM_SERIES_KEY_DATES): string[] {
  const out: string[] = [];
  const iso = /^\d{4}-\d{2}-\d{2}$/;
  const slugs = new Set<string>();
  list.forEach((s, i) => {
    const id = s.seriesSlug || `record ${i + 1}`;
    if (slugs.has(s.seriesSlug)) out.push(`${id}: duplicate seriesSlug`);
    slugs.add(s.seriesSlug);
    for (const [name, v] of [['examStartIso', s.examStartIso], ['examEndIso', s.examEndIso], ['finalEntriesDeadlineIso', s.finalEntriesDeadlineIso], ['lateEntriesDeadlineIso', s.lateEntriesDeadlineIso], ['resultsIso', s.resultsIso]] as const) {
      if (v !== undefined && !iso.test(v)) out.push(`${id}: ${name} "${v}" is not YYYY-MM-DD`);
    }
    if (s.examEndIso < s.examStartIso) out.push(`${id}: examEndIso is before examStartIso`);
    const pairs: [string, string | undefined, string | undefined][] = [
      ['finalEntriesDeadline', s.finalEntriesDeadline, s.finalEntriesDeadlineIso],
      ['lateEntriesDeadline', s.lateEntriesDeadline, s.lateEntriesDeadlineIso],
      ['examPeriodStart', s.examPeriodStart, s.examStartIso],
    ];
    for (const [name, text, machine] of pairs) {
      if ((text === undefined) !== (machine === undefined)) out.push(`${id}: ${name} and ${name === 'examPeriodStart' ? 'examStartIso' : `${name}Iso`} must both be set or both be left out`);
      const parsed = text !== undefined ? isoFromDateText(text) : undefined;
      if (parsed && machine && parsed !== machine) out.push(`${id}: ${name} "${text}" does not match its machine date ${machine}`);
    }
    if ((s.resultsReleased.length > 0) !== (s.resultsIso !== undefined)) out.push(`${id}: resultsReleased and resultsIso must both be set or both be left out`);
    const resultIsos = s.resultsReleased.map((r) => isoFromDateText(r.date));
    if (s.resultsIso && resultIsos.every((x) => x !== undefined)) {
      const earliest = [...(resultIsos as string[])].sort()[0];
      if (earliest !== s.resultsIso) out.push(`${id}: resultsIso ${s.resultsIso} is not the earliest results date (${earliest})`);
    }
    if (s.partialNote && s.finalEntriesDeadline && s.resultsReleased.length > 0) out.push(`${id}: entry and results dates are filled in, so delete partialNote (it says they are not listed)`);
    if (!s.officialSourceUrl.startsWith('https://')) out.push(`${id}: officialSourceUrl must be https`);
    if (!iso.test(s.verifiedOn)) out.push(`${id}: verifiedOn "${s.verifiedOn}" is not YYYY-MM-DD`);
    if (i > 0 && s.examStartIso < list[i - 1].examStartIso) out.push(`${id}: records must be in exam order (starts before ${list[i - 1].seriesSlug})`);
  });
  return out;
}
