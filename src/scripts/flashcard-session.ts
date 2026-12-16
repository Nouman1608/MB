/**
 * The end-of-session tally for the flashcard pages (flashcard-ui.ts). Pure, so
 * it is unit tested (src/scripts/__tests__/flashcard-migrate.test.mjs).
 *
 * Only cards the student actually marked count as "got first time" or "needed
 * another go". A card never marked in this session (the student pressed "End
 * session" first) is counted as not answered, never as got.
 */
export interface SessionTally {
  /** Cards in the session. */
  total: number;
  /** Cards marked at least once. */
  answered: number;
  /** Cards whose first mark in this session was "Got it". */
  firstTime: string[];
  /** Cards marked "Again" at least once. */
  missed: string[];
  /** Cards never marked in this session. */
  notAnswered: string[];
}

/**
 * `firstMark` holds, for each card marked in this session, whether its first
 * mark was "Got it" (true) or "Again" (false).
 */
export function tallySession(sessionIds: readonly string[], firstMark: ReadonlyMap<string, boolean>): SessionTally {
  const firstTime: string[] = [];
  const missed: string[] = [];
  const notAnswered: string[] = [];
  for (const id of sessionIds) {
    const m = firstMark.get(id);
    if (m === undefined) notAnswered.push(id);
    else if (m) firstTime.push(id);
    else missed.push(id);
  }
  return { total: sessionIds.length, answered: firstTime.length + missed.length, firstTime, missed, notAnswered };
}

const cards = (n: number) => `${n} card${n === 1 ? '' : 's'}`;

/** The sentence under "Session complete" / "Session ended". */
export function sessionSummary(t: SessionTally): string {
  if (t.total === 0) return 'No cards in this session.';
  if (t.answered === 0) return `You ended the session before marking any card, so none of the ${cards(t.total)} ${t.total === 1 ? 'was' : 'were'} answered.`;
  const parts = [`${t.firstTime.length} got first time`];
  if (t.missed.length) parts.push(`${t.missed.length} needed another go`);
  if (t.notAnswered.length === 0) return `${cards(t.total)}: ${parts.join(', ')}.`;
  return `You marked ${t.answered} of ${cards(t.total)}: ${parts.join(', ')}. ${t.notAnswered.length} not answered.`;
}
