/**
 * D-444 -- browser logic for the flashcard pages (/flashcards/{board}/{qualification}/{subject}/
 * and .../{topic}/).
 *
 * Two phases:
 *   setup    choose which cards (a subtopic or topic, Core only, only the
 *            cards not yet marked "Got it", shuffled or in syllabus order, and
 *            10, 20 or all of them per session)
 *   session  one card at a time: show the front, reveal the back, then the
 *            student says "Again" or "Got it". "Again" puts the card back
 *            into the queue (requeueIndex below); "Got it" retires it for
 *            this session. The session ends when the queue is empty.
 *
 * Marking is the student's own judgement -- nothing is checked automatically,
 * and the page says so.
 *
 * Storage, in this browser only (listed on /legal/cookies/):
 *   mb-flashcards-{code} -- { v: 1, cards: { [cardId]: { k: 1, t: 'YYYY-MM-DD' } } }
 *                           k = 1 means the card was last marked "Got it".
 *                           Optional m: ids of the card-id migrations already
 *                           applied (flashcard-migrate.ts, D-505).
 *                           "Reset my progress" removes the record.
 *
 * Analytics: `flashcards_start` and `flashcards_complete`, with the course
 * code, the page scope ('course', 'topic' or 'unit') and the number of cards in the
 * session. No card ids, no topics, no Again/Got it counts
 * (docs/growth/measurement-guide.md).
 */
import { track } from './catalogue-client';
import { migrateStore, type IdMigration, type Store } from './flashcard-migrate';
import { tallySession, sessionSummary } from './flashcard-session';

interface Card { id: string; f: string; b: string; g: string; sup: boolean }
interface Group { key: string; label: string }
interface Data { code: string; scope: 'course' | 'topic' | 'unit'; badge: string; groupNoun: string; groups: Group[]; cards: Card[]; idMigration?: IdMigration; cardsUrl?: string }

const dataEl = document.getElementById('fc-data');
if (dataEl) {
  const d = JSON.parse(dataEl.textContent ?? '{}') as Data;
  // A course's flashcard hub does not embed its cards: they are loaded from
  // the deck file. If that fails, the no-JavaScript note stays and points to
  // the topic pages, which list their cards.
  if (d.cardsUrl) {
    fetch(d.cardsUrl)
      .then((r) => (r.ok ? (r.json() as Promise<Card[]>) : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((cards) => init({ ...d, cards }))
      .catch(() => { /* study mode unavailable; topic pages still work */ });
  } else {
    init(d);
  }
}

/**
 * Where does a card the student marked "Again" go back into the queue?
 *
 * `queue` is the cards still to be seen this session, NOT including the card
 * just answered. `misses` is how many times this card has now been marked
 * "Again" in this session (1 the first time). Return the index at which to
 * re-insert it (0 = it comes straight back next; queue.length = the very end).
 *
 * TODO(owner): choose the re-study gap. See the note in the D-444 entry of
 * docs/decision-log.md. The default below brings the card back after a few
 * others, or at the end of a short queue.
 */
export function requeueIndex(queue: readonly string[], misses: number): number {
  void misses;
  return Math.min(3, queue.length);
}

function loadStore(key: string): Store {
  try {
    const raw = window.localStorage.getItem(key);
    const s = raw ? (JSON.parse(raw) as Store) : null;
    if (s && s.v === 1 && s.cards && typeof s.cards === 'object') return s;
  } catch { /* private mode or blocked storage: progress is simply not kept */ }
  return { v: 1, cards: {} };
}

function saveStore(key: string, s: Store): void {
  try { window.localStorage.setItem(key, JSON.stringify(s)); } catch { /* see loadStore */ }
}

function shuffled<T>(xs: T[]): T[] {
  const a = xs.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function init(d: Data): void {
  const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
  const storeKey = `mb-flashcards-${d.code}`;
  const byId = new Map(d.cards.map((c) => [c.id, c]));
  const groupLabel = new Map(d.groups.map((g) => [g.key, g.label]));

  const setup = $('fc-setup');
  const session = $('fc-session');
  const done = $('fc-done');
  const groupSel = $<HTMLSelectElement>('fc-group');
  const coreOnly = $<HTMLInputElement>('fc-core');
  const unknownOnly = $<HTMLInputElement>('fc-unknown');
  const shuffle = $<HTMLInputElement>('fc-shuffle');
  // Optional: only rendered when the deck has more than 10 cards.
  const limitSel = document.getElementById('fc-limit') as HTMLSelectElement | null;
  const sessionLimit = (): number => (limitSel ? Number.parseInt(limitSel.value, 10) || 0 : 0);
  const countEl = $('fc-count');
  const knownEl = $('fc-known');
  const startBtn = $<HTMLButtonElement>('fc-start');
  const resetBtn = $<HTMLButtonElement>('fc-reset');

  const progressEl = $('fc-progress');
  const groupEl = $('fc-card-group');
  const tierEl = $('fc-card-tier');
  const frontEl = $('fc-front');
  const backWrap = $('fc-back-wrap');
  const backEl = $('fc-back');
  const revealBtn = $<HTMLButtonElement>('fc-reveal');
  const gradeRow = $('fc-grade');
  const againBtn = $<HTMLButtonElement>('fc-again');
  const gotBtn = $<HTMLButtonElement>('fc-got');
  const endBtn = $<HTMLButtonElement>('fc-end');

  let store = loadStore(storeKey);
  // D-505: move marks saved under a deck's old card ids. Saved only when there
  // were marks to move; on an empty store the migration id is kept in memory
  // and written with the first mark.
  const migrated = migrateStore(store, d.idMigration);
  if (migrated !== store) {
    if (Object.keys(store.cards).length > 0) saveStore(storeKey, migrated);
    store = migrated;
  }
  let queue: string[] = [];
  let current: string | null = null;
  let revealed = false;
  let sessionIds: string[] = [];
  let gotCount = 0;
  const misses = new Map<string, number>();
  // The first mark each card got in this session (true = "Got it"). A card
  // with no entry was never answered (the session was ended first).
  const firstMark = new Map<string, boolean>();

  function selection(): Card[] {
    return d.cards.filter((c) =>
      (groupSel.value === '' || c.g === groupSel.value) &&
      (!coreOnly?.checked || !c.sup) &&
      (!unknownOnly.checked || store.cards[c.id]?.k !== 1));
  }

  function refreshSetup(): void {
    const n = selection().length;
    countEl.textContent = n === 0
      ? (unknownOnly.checked ? 'You have marked every card in this selection “Got it”. Untick “Only cards I have not got yet” to go through them again.' : 'No cards match this selection.')
      : `${n} card${n === 1 ? '' : 's'} selected${sessionLimit() > 0 && n > sessionLimit() ? `; this session uses ${sessionLimit()}. “Only cards I have not got yet” takes you through the rest next time.` : '.'}`;
    startBtn.disabled = n === 0;
    const scope = d.cards.filter((c) => (groupSel.value === '' || c.g === groupSel.value) && (!coreOnly?.checked || !c.sup));
    const known = scope.filter((c) => store.cards[c.id]?.k === 1).length;
    knownEl.textContent = known > 0 ? `In this browser you have marked ${known} of these ${scope.length} cards “Got it”.` : '';
    resetBtn.hidden = Object.keys(store.cards).length === 0;
  }

  function show(id: string): void {
    const c = byId.get(id)!;
    current = id;
    revealed = false;
    groupEl.textContent = groupLabel.get(c.g) ?? '';
    tierEl.hidden = !c.sup;
    frontEl.textContent = c.f;
    backEl.textContent = c.b;
    backWrap.hidden = true;
    gradeRow.hidden = true;
    revealBtn.hidden = false;
    progressEl.textContent = `${gotCount} of ${sessionIds.length} got · ${queue.length + 1} card${queue.length ? 's' : ''} left to go through`;
    revealBtn.focus();
  }

  function reveal(): void {
    if (!current || revealed) return;
    revealed = true;
    backWrap.hidden = false;
    revealBtn.hidden = true;
    gradeRow.hidden = false;
    gotBtn.focus();
  }

  function grade(got: boolean): void {
    if (!current || !revealed) return;
    const id = current;
    const today = new Date().toISOString().slice(0, 10);
    store.cards[id] = { k: got ? 1 : 0, t: today };
    saveStore(storeKey, store);
    if (!firstMark.has(id)) firstMark.set(id, got);
    if (got) gotCount++;
    else {
      const m = (misses.get(id) ?? 0) + 1;
      misses.set(id, m);
      const at = Math.max(0, Math.min(queue.length, Math.floor(requeueIndex(queue, m))));
      queue.splice(at, 0, id);
    }
    next();
  }

  function next(): void {
    const id = queue.shift();
    if (id) show(id);
    else { current = null; finish(); }
  }

  function start(ids: string[]): void {
    if (ids.length === 0) return;
    sessionIds = ids;
    queue = ids.slice();
    misses.clear();
    firstMark.clear();
    gotCount = 0;
    setup.hidden = true;
    done.hidden = true;
    session.hidden = false;
    track('flashcards_start', { course_code: d.code, scope: d.scope, card_count: ids.length });
    next();
  }

  function finish(): void {
    // Ended early: the card on screen and every card still queued is unanswered
    // unless it was marked earlier in this session.
    const endedEarly = current !== null || queue.length > 0;
    current = null;
    queue = [];
    session.hidden = true;
    done.hidden = false;
    const tally = tallySession(sessionIds, firstMark);
    const missed = tally.missed;
    $('fc-done-heading').textContent = endedEarly ? 'Session ended' : 'Session complete';
    $('fc-done-summary').textContent = sessionSummary(tally);
    const list = $('fc-done-missed');
    list.replaceChildren(...missed.map((id) => {
      const li = document.createElement('li');
      li.textContent = `${byId.get(id)!.f.split('\n')[0]} (${groupLabel.get(byId.get(id)!.g) ?? ''})`;
      return li;
    }));
    $('fc-done-missed-wrap').hidden = missed.length === 0;
    $<HTMLButtonElement>('fc-again-missed').hidden = missed.length === 0;
    const rest = $<HTMLButtonElement>('fc-continue');
    rest.hidden = tally.notAnswered.length === 0;
    rest.textContent = `Go through the ${tally.notAnswered.length} not answered`;
    track('flashcards_complete', { course_code: d.code, scope: d.scope, card_count: sessionIds.length });
    const h = $('fc-done-heading');
    h.focus();
    lastMissed = missed;
    lastNotAnswered = tally.notAnswered;
  }

  let lastMissed: string[] = [];
  let lastNotAnswered: string[] = [];

  function begin(): void {
    const cards = selection();
    const ordered = (shuffle.checked ? shuffled(cards) : cards).map((c) => c.id);
    const limit = sessionLimit();
    start(limit > 0 ? ordered.slice(0, limit) : ordered);
  }

  // Deep link from a hub topic or the course page: ?group=<subtopic or topic slug>
  const wanted = new URLSearchParams(window.location.search).get('group');
  if (wanted && d.groups.some((g) => g.key === wanted)) groupSel.value = wanted;

  [groupSel, coreOnly, unknownOnly, limitSel].forEach((x) => x?.addEventListener('change', refreshSetup));
  startBtn.addEventListener('click', begin);
  resetBtn.addEventListener('click', () => {
    if (!window.confirm('Clear your saved “Got it” marks for every card in this deck, in this browser?')) return;
    try { window.localStorage.removeItem(storeKey); } catch { /* ignore */ }
    store = { v: 1, cards: {}, ...(store.m ? { m: store.m } : {}) };
    refreshSetup();
  });
  revealBtn.addEventListener('click', reveal);
  againBtn.addEventListener('click', () => grade(false));
  gotBtn.addEventListener('click', () => grade(true));
  endBtn.addEventListener('click', finish);
  $<HTMLButtonElement>('fc-restart').addEventListener('click', () => { done.hidden = true; setup.hidden = false; refreshSetup(); startBtn.focus(); });
  $<HTMLButtonElement>('fc-again-missed').addEventListener('click', () => start(shuffle.checked ? shuffled(lastMissed) : lastMissed));
  // Unanswered cards keep the order they were dealt in.
  $<HTMLButtonElement>('fc-continue').addEventListener('click', () => start(lastNotAnswered));

  // Shortcuts never take a key from a form field, and Space and Enter keep
  // their own meaning on buttons and links ("End session", "Show answer", the
  // cookie banner, the site menu): those activate the control as usual.
  const FIELD = 'input, select, textarea, [contenteditable]:not([contenteditable="false"])';
  const CONTROL = 'a[href], button, summary, [role="button"], [role="link"], [role="checkbox"], [role="menuitem"], [role="tab"]';
  document.addEventListener('keydown', (e) => {
    if (session.hidden || e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
    const t = e.target instanceof Element ? e.target : null;
    if (t?.closest(FIELD)) return;
    if ((e.key === ' ' || e.key === 'Enter') && t?.closest(CONTROL)) return;
    if (!revealed && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); reveal(); }
    else if (revealed && e.key === '1') { e.preventDefault(); grade(false); }
    else if (revealed && e.key === '2') { e.preventDefault(); grade(true); }
  });

  setup.hidden = false;
  $('fc-nojs').hidden = true;
  refreshSetup();
}
