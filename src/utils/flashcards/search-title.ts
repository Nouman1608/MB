/**
 * D-482 -- search title (<title>) for a flashcard topic page.
 *
 * The page heading always keeps the full official topic name; only the
 * <title> that Google shows in results is shortened here.
 *
 * Step 1 (fixed): when "<topic> Flashcards — <subject> <code>" is over 60
 * characters and the course has a syllabus code, drop the subject name.
 * The code (e.g. 7402) still identifies the course.
 *
 * Step 2 (fitLongTopic): 307 topics are still over 60 characters
 * because the board's own topic name is long, for example
 * "Organisms respond to changes in their internal and external environments".
 */
export const SEARCH_TITLE_MAX = 60;

export interface FlashcardTitleParts {
  topicName: string;
  /** "AS Level", "A Level" or "" */
  stageLabel: string;
  subject: string;
  /** syllabus code, or "" when the course has none */
  code: string;
  /** what follows the dash when there is no code, e.g. "IGCSE Chemistry" */
  codeWord: string;
  /**
   * December 2026: the board ("Cambridge") and the board with its
   * qualification ("Cambridge IGCSE"; for IB the qualification alone, which
   * already names the board). Optional so older callers keep the old title.
   */
  board?: string;
  boardQualification?: string;
}

/**
 * The board and code are put in the title when it still fits in 60
 * characters, longest form first: "<topic> Flashcards — Cambridge IGCSE
 * Chemistry 0620", then "— Cambridge Chemistry 0620", then "— Cambridge
 * 0620". Only when none fits does it fall back to the D-482 titles, which
 * name the code without the board.
 */
export function flashcardSearchTitle(p: FlashcardTitleParts): string {
  const stage = p.stageLabel ? ` (${p.stageLabel})` : '';
  const lead = `${p.topicName}${stage} Flashcards — `;
  const withBoard = [
    p.boardQualification && `${p.boardQualification} ${p.subject}${p.code ? ` ${p.code}` : ''}`,
    p.board && p.code && `${p.board} ${p.subject} ${p.code}`,
    p.board && p.code && `${p.board} ${p.code}`,
  ].filter((x): x is string => Boolean(x));
  for (const tail of withBoard) {
    if (lead.length + tail.length <= SEARCH_TITLE_MAX) return `${lead}${tail}`;
  }
  const full = `${lead}${p.code ? `${p.subject} ${p.code}` : p.codeWord}`;
  if (full.length <= SEARCH_TITLE_MAX || !p.code) return full;
  const codeOnly = `${lead}${p.code}`;
  if (codeOnly.length <= SEARCH_TITLE_MAX) return codeOnly;
  // Over 60 whatever happens (a long official topic name, kept in full by
  // D-482): the board goes before the code at the end, where results cut.
  return fitLongTopic(p, p.board ? `${lead}${p.board} ${p.code}` : codeOnly);
}

export interface FlashcardDeckTitleParts {
  /** "Cambridge IGCSE"; for IB the qualification alone ("IB Diploma Programme") */
  boardQualification: string;
  board: string;
  qualification: string;
  subject: string;
  /** syllabus code, or "" when the course has none */
  code: string;
}

/**
 * December 2026: <title> of a course's flashcard hub. It used to be
 * "IGCSE Chemistry (0620) Flashcards", naming no board. The longest form that
 * fits in 60 characters is used; the last one is kept even if longer.
 */
export function flashcardDeckTitle(p: FlashcardDeckTitleParts): string {
  const code = p.code ? ` ${p.code}` : '';
  const candidates = [
    `${p.boardQualification} ${p.subject}${code} Flashcards`,
    `${p.board} ${p.subject}${code} Flashcards`,
    `${p.qualification} ${p.subject}${code} Flashcards`,
  ];
  return candidates.find((t) => t.length <= SEARCH_TITLE_MAX) ?? candidates[candidates.length - 1];
}

/** The same phrase the course hubs use: "Cambridge IGCSE", but "IB Diploma Programme" for IB. */
export function boardQualificationPhrase(board: string, qualification: string): string {
  return qualification.startsWith('IB ') ? qualification : `${board} ${qualification}`;
}

/**
 * Called only when even the code-only title is over 60 characters.
 * D-482 (owner, 16 Nov 2026): keep the board's official topic wording in
 * full -- it is what students copy from the syllabus -- and let search
 * results cut the end. The topic still reads first.
 */
function fitLongTopic(_p: FlashcardTitleParts, codeOnly: string): string {
  return codeOnly;
}
