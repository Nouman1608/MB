/**
 * D-286 -- the revision planner's browser UI (/revision-planner/).
 *
 * State lives in one object, is saved to localStorage under STORE_KEY, and
 * is never sent anywhere: no network request carries it, no URL contains
 * it, and analytics receives only counts (subjects, weeks, whether the plan
 * fits). All visitor-entered or catalogue text is inserted with
 * textContent, never as HTML.
 *
 * Accepted URL parameters (public catalogue ids only, validated against the
 * catalogue before use):
 *   ?course=cambridge/igcse/chemistry   add this course
 *   &from=diagnostic                    pre-fill topic ratings from this
 *                                        browser's saved diagnostic results
 *
 * Without ?course=, the course the visitor chose in the study resources
 * (`mb-course`, course-context.ts) is preselected in the course picker.
 *
 * AS Level lists the stand-alone AS courses and, as in the study resources'
 * course finder, every A Level course the board does not also run as a
 * separate AS: at those boards the AS is the first half of the A Level. Where
 * the topic list marks its AS topics (9701), only those are planned.
 */
import { loadCatalogue, loadCourse, courseLabel, track, type CatalogueEntry, type CourseDetail } from './catalogue-client';
import { scrollBehavior } from './motion';
import { generatePlan, carryOver, kindLabel, fmt, type Plan, type PlanInput, type SubjectInput, type Session, type Link } from './planner-engine';
import { getCourse } from './course-context';

const STORE_KEY = 'mb-revision-planner-v1';
const MAX_SUBJECTS = 6;

interface TopicState { slug: string; name: string; confidence: number | null; difficult: boolean }
interface SubjectState {
  id: string;
  label: string;
  code?: string;
  examDate: string | null;
  unknownDate: boolean;
  topics: TopicState[];
  /** Added under AS Level from an A Level course: only its AS topics, where they are marked. */
  asOnly?: boolean;
}
interface Stored {
  v: 1;
  subjects: SubjectState[];
  weekdayMinutes: number[];
  sessionMinutes: number;
  breakMinutes: number;
  horizonWeeks: number;
  start: string;
  plan: Plan | null;
  savedAt?: string;
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const form = $('planner-form') as unknown as HTMLFormElement;
if (form) init();

function load(): Stored | null {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Stored;
    return s && s.v === 1 && Array.isArray(s.subjects) ? s : null;
  } catch {
    return null;
  }
}

function save(state: Stored): boolean {
  try {
    state.savedAt = new Date().toISOString();
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function todayLocal(): string {
  const d = new Date();
  return fmt(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())));
}

function prettyDate(iso: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' }): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(undefined, { ...opts, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Diagnostic results saved by /practice/{code}/diagnostic/ (see diagnostic-ui.ts). */
function diagnosticRatings(code: string | undefined): Map<string, number> {
  const out = new Map<string, number>();
  if (!code) return out;
  try {
    const raw = localStorage.getItem(`mb-diagnostic-${code}`);
    if (!raw) return out;
    const data = JSON.parse(raw) as { sets?: Record<string, { topics?: Record<string, { awarded: number; max: number }> }> };
    for (const set of Object.values(data.sets ?? {})) {
      for (const [slug, r] of Object.entries(set.topics ?? {})) {
        if (!r || !r.max) continue;
        const ratio = r.awarded / r.max;
        out.set(slug, ratio >= 1 ? 4 : ratio >= 0.5 ? 2 : 1);
      }
    }
  } catch { /* ignore */ }
  return out;
}

/** An entry in the course picker; asVia = an A Level course listed under AS Level. */
type PickEntry = CatalogueEntry & { asVia?: boolean };
const AS_VIA = '|as';

function init(): void {
  const qSel = $<HTMLSelectElement>('pl-q');
  const bSel = $<HTMLSelectElement>('pl-b');
  const sSel = $<HTMLSelectElement>('pl-s');
  const addBtn = $<HTMLButtonElement>('pl-add');
  const addStatus = $('pl-add-status');
  const retryBtn = $<HTMLButtonElement>('pl-add-retry');
  const list = $<HTMLOListElement>('pl-subjects');
  const empty = $('pl-empty');
  const errors = $('pl-errors');
  const output = $('plan');
  const summary = $('pl-summary');
  const warningsBox = $('pl-warnings');
  const weeksOut = $('pl-weeks-out');
  const savedMsg = $('pl-saved');
  const startInput = $<HTMLInputElement>('pl-start');
  const sessionSel = $<HTMLSelectElement>('pl-session');
  const breakSel = $<HTMLSelectElement>('pl-break');
  const weeksSel = $<HTMLSelectElement>('pl-weeks');
  const daySels = [...document.querySelectorAll<HTMLSelectElement>('[data-day]')];

  let catalogue: CatalogueEntry[] = [];
  const details = new Map<string, CourseDetail | null>();
  const stored = load();
  const state: Stored = stored ?? {
    v: 1, subjects: [], weekdayMinutes: daySels.map((s) => Number(s.value)),
    sessionMinutes: 45, breakMinutes: 10, horizonWeeks: 8, start: todayLocal(), plan: null,
  };

  // Restore the time inputs.
  daySels.forEach((s, i) => { if (state.weekdayMinutes[i] !== undefined) s.value = String(state.weekdayMinutes[i]); });
  sessionSel.value = String(state.sessionMinutes);
  breakSel.value = String(state.breakMinutes);
  weeksSel.value = String(state.horizonWeeks);
  startInput.value = state.start && state.start >= todayLocal() ? state.start : todayLocal();

  const persist = (msg?: string) => {
    const ok = save(state);
    savedMsg.textContent = ok ? (msg ?? 'Saved on this device.') : 'Could not save in this browser (private mode or storage blocked). Your plan still works while this page is open.';
  };

  const readTime = () => {
    state.weekdayMinutes = daySels.map((s) => Number(s.value) || 0);
    state.sessionMinutes = Number(sessionSel.value) || 45;
    state.breakMinutes = Number(breakSel.value) || 10;
    state.horizonWeeks = Number(weeksSel.value) || 8;
    state.start = startInput.value || todayLocal();
  };
  [...daySels, sessionSel, breakSel, weeksSel, startInput].forEach((x) => x.addEventListener('change', () => { readTime(); persist(); }));

  /* ---------- course picker ---------- */

  const fill = (sel: HTMLSelectElement, placeholder: string, items: { value: string; label: string }[]) => {
    sel.replaceChildren(new Option(placeholder, ''));
    items.forEach((it) => sel.append(new Option(it.label, it.value)));
    sel.disabled = items.length === 0;
  };
  const ensureCatalogue = async () => {
    if (catalogue.length) return true;
    addStatus.textContent = 'Loading courses…';
    catalogue = await loadCatalogue();
    addStatus.textContent = catalogue.length ? '' : 'Courses could not be loaded. Check your connection and try again.';
    return catalogue.length > 0;
  };
  /** Courses listed under a qualification (AS Level adds the A Level courses whose AS has no separate entry). */
  const entriesFor = (qs: string): PickEntry[] => {
    const own = catalogue.filter((e) => e.qs === qs);
    if (qs !== 'as-level') return own;
    const have = new Set(own.map((e) => `${e.bs}/${e.ss}`));
    return [...own, ...catalogue.filter((e) => e.qs === 'a-level' && !have.has(`${e.bs}/${e.ss}`)).map((e) => ({ ...e, asVia: true }))];
  };
  const pickValue = (e: PickEntry) => (e.asVia ? `${e.id}${AS_VIA}` : e.id);
  const chooseQualification = async (): Promise<void> => {
    addBtn.disabled = true;
    fill(sSel, 'Choose a board first', []);
    if (!qSel.value || !(await ensureCatalogue())) { fill(bSel, 'Choose a qualification first', []); return; }
    const boards = [...new Map(entriesFor(qSel.value).map((e) => [e.bs, e.b])).entries()].sort((a, b) => a[1].localeCompare(b[1]));
    fill(bSel, 'Choose…', boards.map(([value, label]) => ({ value, label })));
    if (boards.length === 1) { bSel.value = boards[0][0]; chooseBoard(); }
  };
  const chooseBoard = (): void => {
    addBtn.disabled = true;
    const subs = entriesFor(qSel.value).filter((e) => e.bs === bSel.value).sort((a, b) => a.s.localeCompare(b.s));
    fill(sSel, bSel.value ? 'Choose…' : 'Choose a board first', subs.map((e) => ({
      value: pickValue(e),
      label: `${e.asVia ? `AS & A Level ${e.s}` : e.s}${e.code ? ` (${e.code})` : ''}`,
    })));
  };
  qSel.addEventListener('change', () => { void chooseQualification(); });
  bSel.addEventListener('change', chooseBoard);
  sSel.addEventListener('change', () => { addBtn.disabled = !sSel.value; });

  const topicsFrom = (d: CourseDetail, asOnly: boolean, ratings: Map<string, number>): TopicState[] =>
    (asOnly && d.topics.some((t) => t.stage) ? d.topics.filter((t) => t.stage !== 'A') : d.topics).map((t) => ({
      slug: t.slug,
      name: `${t.number}. ${t.name}`,
      confidence: ratings.get(t.slug) ?? null,
      difficult: (ratings.get(t.slug) ?? 5) <= 1,
    }));
  const labelFor = (e: CatalogueEntry, asOnly: boolean, d: CourseDetail) =>
    (asOnly ? courseLabel({ ...e, q: d.topics.some((t) => t.stage) ? 'AS Level' : 'AS & A Level' }) : courseLabel(e));

  // "Try again" after a failed load. It stays where it is while the next
  // attempt runs, so keyboard focus is not lost, and hides once one succeeds.
  let retry: (() => Promise<void>) | null = null;
  let adding = false;
  const offerRetry = (fn: (() => Promise<void>) | null) => { retry = fn; retryBtn.hidden = !fn; };
  retryBtn.addEventListener('click', () => { if (retry && !adding) void retry(); });

  const addCourse = async (id: string, fromDiagnostic = false, asOnly = false): Promise<void> => {
    if (adding) return;
    adding = true;
    try {
      await addCourseNow(id, fromDiagnostic, asOnly);
    } finally {
      adding = false;
    }
  };
  const addCourseNow = async (id: string, fromDiagnostic: boolean, asOnly: boolean): Promise<void> => {
    const again = () => addCourse(id, fromDiagnostic, asOnly);
    if (!(await ensureCatalogue())) { offerRetry(again); return; }
    offerRetry(null);
    const entry = catalogue.find((e) => e.id === id);
    if (!entry) return;
    if (state.subjects.some((s) => s.id === id)) { addStatus.textContent = `${courseLabel(entry)} is already in your plan.`; return; }
    if (state.subjects.length >= MAX_SUBJECTS) { addStatus.textContent = `You can plan up to ${MAX_SUBJECTS} subjects at once.`; return; }
    addStatus.textContent = 'Loading topics…';
    const detail = await loadCourse(id);
    if (!detail) {
      // Not saved: a subject added now would keep an empty topic list.
      addStatus.textContent = `The topics for ${asOnly ? courseLabel({ ...entry, q: 'AS & A Level' }) : courseLabel(entry)} could not be loaded, so it has not been added. Check your connection and try again.`;
      offerRetry(again);
      return;
    }
    details.set(id, detail);
    const ratings = fromDiagnostic ? diagnosticRatings(entry.code) : new Map<string, number>();
    const label = labelFor(entry, asOnly, detail);
    state.subjects.push({
      id,
      label,
      code: entry.code,
      examDate: null,
      unknownDate: false,
      topics: topicsFrom(detail, asOnly, ratings),
      ...(asOnly ? { asOnly: true } : {}),
    });
    addStatus.textContent = `${label} added${ratings.size ? `, with ratings from your diagnostic for ${ratings.size} ${ratings.size === 1 ? 'topic' : 'topics'}` : ''}.`;
    renderSubjects();
    persist();
  };
  addBtn.addEventListener('click', () => {
    if (!sSel.value) return;
    const asOnly = sSel.value.endsWith(AS_VIA);
    void addCourse(asOnly ? sSel.value.slice(0, -AS_VIA.length) : sSel.value, false, asOnly);
  });

  /* ---------- subject cards ---------- */

  function renderSubjects(): void {
    list.replaceChildren();
    empty.hidden = state.subjects.length > 0;
    state.subjects.forEach((s, idx) => {
      const li = el('li', 'm-0 rounded-sm border border-rule bg-white p-[clamp(16px,2vw,24px)]');
      const head = el('div', 'flex flex-wrap items-start justify-between gap-3');
      head.append(el('h3', 'm-0 text-body font-semibold tracking-[-0.01em] text-navy-800', s.label));
      const rm = el('button', 'min-h-11 rounded-sm px-3 text-small text-error underline underline-offset-2', 'Remove');
      rm.type = 'button';
      rm.setAttribute('aria-label', `Remove ${s.label}`);
      rm.addEventListener('click', () => { state.subjects.splice(idx, 1); renderSubjects(); persist(); });
      head.append(rm);
      li.append(head);

      const dateRow = el('div', 'mt-3 flex flex-wrap items-end gap-x-6 gap-y-3');
      const dWrap = el('div', 'grid gap-1.5');
      const dId = `pl-exam-${idx}`;
      const dl = el('label', 'text-label font-medium', 'Exam date (first paper)');
      dl.htmlFor = dId;
      const di = el('input', 'min-h-11 rounded-sm border border-field bg-white px-3 text-small disabled:bg-ivory');
      di.type = 'date';
      di.id = dId;
      di.value = s.examDate ?? '';
      di.disabled = s.unknownDate;
      di.addEventListener('change', () => { s.examDate = di.value || null; persist(); });
      dWrap.append(dl, di);
      const uWrap = el('label', 'flex min-h-11 items-center gap-2 text-small');
      const ui = el('input', 'h-5 w-5');
      ui.type = 'checkbox';
      ui.checked = s.unknownDate;
      ui.addEventListener('change', () => {
        s.unknownDate = ui.checked;
        di.disabled = ui.checked;
        if (ui.checked) { s.examDate = null; di.value = ''; }
        persist();
      });
      uWrap.append(ui, document.createTextNode("I don't know the date yet"));
      dateRow.append(dWrap, uWrap);
      li.append(dateRow);

      if (s.topics.length === 0) {
        li.append(el('p', 'm-0 mt-3 text-small text-ink-mute', 'Marlbridge does not hold a topic list for this course yet, so the plan uses whole-course sessions linked to its free material.'));
      } else {
        if (s.asOnly && s.label.includes('AS & A Level')) {
          li.append(el('p', 'm-0 mt-3 text-small text-ink-mute', 'One topic list covers the AS and the A Level for this course, so it includes the A Level topics too.'));
        }
        const det = el('details', 'mt-4');
        det.open = s.topics.length <= 12;
        const sum = el('summary', 'min-h-11 cursor-pointer py-2 text-small font-medium text-navy-800', `Rate your ${s.topics.length} topics`);
        det.append(sum);
        const hint = el('p', 'm-0 mb-3 text-label text-ink-mute', 'Leave a topic as "Not rated" if you are unsure; it is treated as 3.');
        det.append(hint);
        if (s.code && diagnosticRatings(s.code).size > 0) {
          const imp = el('button', 'mb-3 min-h-11 rounded-sm border border-gold-500 bg-ivory px-4 text-small font-medium', 'Use my diagnostic results');
          imp.type = 'button';
          imp.addEventListener('click', () => {
            const r = diagnosticRatings(s.code);
            s.topics.forEach((t) => { if (r.has(t.slug)) { t.confidence = r.get(t.slug)!; t.difficult = r.get(t.slug)! <= 1; } });
            renderSubjects();
            persist('Ratings updated from your diagnostic and saved on this device.');
          });
          det.append(imp);
        }
        const tl = el('ul', 'm-0 grid list-none gap-2 p-0');
        s.topics.forEach((t, ti) => {
          const row = el('li', 'm-0 grid items-center gap-2 border-t border-rule pt-2 sm:grid-cols-[1fr_auto_auto] sm:gap-4');
          const id = `pl-t-${idx}-${ti}`;
          const lab = el('label', 'text-small text-ink', t.name);
          lab.htmlFor = id;
          const sel = el('select', 'min-h-11 rounded-sm border border-field bg-white px-2 text-small');
          sel.id = id;
          [['', 'Not rated'], ['1', '1 — very weak'], ['2', '2 — weak'], ['3', '3 — OK'], ['4', '4 — good'], ['5', '5 — confident']]
            .forEach(([v, l]) => sel.append(new Option(l, v)));
          sel.value = t.confidence ? String(t.confidence) : '';
          sel.addEventListener('change', () => { t.confidence = sel.value ? Number(sel.value) : null; persist(); });
          const dLab = el('label', 'flex min-h-11 items-center gap-2 text-small');
          const dCb = el('input', 'h-5 w-5');
          dCb.type = 'checkbox';
          dCb.checked = t.difficult;
          dCb.addEventListener('change', () => { t.difficult = dCb.checked; persist(); });
          dLab.append(dCb, document.createTextNode('I find this difficult'));
          row.append(lab, sel, dLab);
          tl.append(row);
        });
        det.append(tl);
        li.append(det);
      }
      list.append(li);
    });
  }

  /* ---------- building the engine input ---------- */

  const linksOfKind = (d: CourseDetail | null, slug: string, k: 'learn' | 'practice' | 'review'): Link[] =>
    (d?.topics.find((t) => t.slug === slug)?.res ?? []).filter((r) => r.k === k).map((r) => ({ t: r.t, u: r.u }));

  const buildInput = async (): Promise<PlanInput> => {
    readTime();
    await ensureCatalogue();
    const subjects: SubjectInput[] = [];
    for (const s of state.subjects) {
      let d = details.get(s.id);
      if (!d) { d = await loadCourse(s.id); if (d) details.set(s.id, d); }
      const entry = catalogue.find((e) => e.id === s.id);
      const practiceLinks: Link[] = [];
      for (const dg of entry?.diagnostics ?? []) practiceLinks.push({ t: `10-minute diagnostic: ${dg.label}`, u: dg.url });
      if (entry?.practice) practiceLinks.push({ t: 'Self-check practice questions', u: entry.practice });
      (d?.general ?? []).filter((r) => r.k === 'practice').slice(0, 2).forEach((r) => practiceLinks.push({ t: r.t, u: r.u }));
      subjects.push({
        id: s.id,
        label: s.label,
        examDate: s.unknownDate ? null : s.examDate,
        practiceLinks,
        checklist: entry?.checklist ?? entry?.hub,
        topics: s.topics.map((t) => ({
          slug: t.slug, name: t.name, confidence: t.confidence, difficult: t.difficult,
          learn: linksOfKind(d ?? null, t.slug, 'learn'),
          practice: linksOfKind(d ?? null, t.slug, 'practice'),
          review: linksOfKind(d ?? null, t.slug, 'review'),
        })),
      });
    }
    return {
      start: state.start, weekdayMinutes: state.weekdayMinutes, sessionMinutes: state.sessionMinutes,
      breakMinutes: state.breakMinutes, horizonWeeks: state.horizonWeeks, subjects,
    };
  };

  const validate = (): string[] => {
    const errs: string[] = [];
    if (state.subjects.length === 0) errs.push('Add at least one subject.');
    for (const s of state.subjects) {
      if (!s.unknownDate && !s.examDate) errs.push(`${s.label}: enter the exam date, or tick "I don't know the date yet".`);
      // D-332 -- a past (or same-day) exam date used to produce and save an
      // empty "everything fits" plan. Refuse it here, before anything is saved.
      else if (!s.unknownDate && s.examDate && s.examDate <= (state.start || todayLocal())) errs.push(`${s.label}: the exam date ${s.examDate} is not after the plan's start date. Check the year, or tick "I don't know the date yet".`);
    }
    if (state.weekdayMinutes.every((m) => m === 0)) errs.push('Choose some study time on at least one day.');
    return errs;
  };

  /* ---------- rendering the plan ---------- */

  const KIND_CLASS: Record<string, string> = {
    learn: 'bg-navy-50 text-navy-800',
    practice: 'bg-gold-100 text-gold-600',
    review: 'bg-success-100 text-success',
    mixed: 'bg-practise-50 text-practise-700',
    catchup: 'bg-ivory text-ink-mute',
  };

  function renderPlan(): void {
    const plan = state.plan;
    if (!plan) { output.classList.add('hidden'); return; }
    output.classList.remove('hidden');
    const hours = Math.round((plan.studyMinutes / 60) * 10) / 10;
    summary.textContent = `${prettyDate(plan.start, { day: 'numeric', month: 'long', year: 'numeric' })} to ${prettyDate(plan.end, { day: 'numeric', month: 'long', year: 'numeric' })} · ${plan.totalSessions} sessions · about ${hours} hours of study` +
      (plan.fits ? ' · everything fits.' : '.');

    warningsBox.replaceChildren();
    warningsBox.classList.toggle('hidden', plan.warnings.length === 0);
    if (plan.warnings.length) {
      warningsBox.append(el('p', 'm-0 mb-2 font-semibold text-navy-800', plan.fits ? 'Please check' : 'Not everything fits in the time you have'));
      const ul = el('ul', 'm-0 grid gap-1.5 pl-5 text-small text-ink');
      plan.warnings.forEach((w) => ul.append(el('li', '', w)));
      warningsBox.append(ul);
      for (const s of plan.subjects.filter((x) => x.unscheduled.length)) {
        const det = el('details', 'mt-3 text-small');
        det.append(el('summary', 'cursor-pointer font-medium text-navy-800', `${s.label}: ${s.unscheduled.length} sessions not scheduled`));
        const ul2 = el('ul', 'm-0 mt-2 grid gap-1 pl-5 text-ink-mute');
        s.unscheduled.forEach((u) => ul2.append(el('li', '', u)));
        det.append(ul2);
        warningsBox.append(det);
      }
    }

    weeksOut.replaceChildren();
    plan.weeks.forEach((w, wi) => {
      const sessions = w.days.reduce((n, d) => n + d.sessions.length, 0);
      if (sessions === 0) return;
      const done = w.days.reduce((n, d) => n + d.sessions.filter((s) => s.done).length, 0);
      const sec = el('section', 'pl-week rounded-sm border border-rule bg-white');
      const h = el('h3', 'm-0 border-b border-rule px-5 py-3 text-body font-semibold text-navy-800', `Week ${wi + 1} · from ${prettyDate(w.start, { day: 'numeric', month: 'short' })}`);
      h.append(el('span', 'ml-2 text-label font-normal text-ink-mute', `${done}/${sessions} done`));
      sec.append(h);
      const dl = el('div', 'divide-y divide-rule');
      w.days.forEach((d) => {
        if (d.sessions.length === 0) return;
        const day = el('div', 'pl-day grid gap-2 px-5 py-3 sm:grid-cols-[9rem_1fr]');
        day.append(el('p', 'm-0 text-small font-medium text-ink', prettyDate(d.date)));
        const ul = el('ul', 'm-0 grid list-none gap-2 p-0');
        d.sessions.forEach((s) => ul.append(sessionRow(s, d.sessions)));
        day.append(ul);
        dl.append(day);
      });
      sec.append(dl);
      weeksOut.append(sec);
    });
  }

  function sessionRow(s: Session, siblings: Session[]): HTMLLIElement {
    const li = el('li', 'm-0 flex flex-wrap items-start gap-x-3 gap-y-1');
    const cb = el('input', 'mt-1 h-5 w-5 shrink-0');
    cb.type = 'checkbox';
    cb.checked = s.done;
    cb.setAttribute('aria-label', `Mark done: ${s.note ?? s.title}`);
    cb.addEventListener('change', () => { s.done = cb.checked; persist(); renderPlan(); });
    const body = el('div', 'min-w-0 flex-1');
    const line = el('p', `m-0 text-small ${s.done ? 'text-ink-mute line-through' : 'text-ink'}`);
    line.append(el('span', `mr-2 inline-block rounded-sm px-1.5 py-0.5 mb-label ${KIND_CLASS[s.kind] ?? ''}`, kindLabel(s.kind)));
    if (s.subjectLabel) line.append(el('span', 'font-medium', `${s.subjectLabel} — `));
    line.append(document.createTextNode(s.note ?? s.title.replace(/^[^:]+:\s*/, '')));
    body.append(line);
    if (s.links.length && !s.note) {
      const links = el('p', 'm-0 mt-0.5 text-label');
      s.links.forEach((l, i) => {
        if (i) links.append(document.createTextNode(' · '));
        const a = el('a', 'underline decoration-teal-500 underline-offset-2 hover:text-teal-700', l.t);
        a.href = l.u;
        a.addEventListener('click', () => track('recommended_resource_click', { source: 'planner', link_kind: s.kind }));
        links.append(a);
      });
      body.append(links);
    }
    const actions = el('div', 'pl-session-actions flex gap-2');
    const edit = el('button', 'min-h-9 rounded-sm px-2 text-label text-navy-800 underline underline-offset-2', 'Edit');
    edit.type = 'button';
    edit.setAttribute('aria-label', `Edit session: ${s.note ?? s.title}`);
    edit.addEventListener('click', () => {
      const input = el('input', 'min-h-11 w-full rounded-sm border border-field px-3 text-small');
      input.type = 'text';
      input.maxLength = 140;
      input.value = s.note ?? s.title;
      input.setAttribute('aria-label', 'Session description');
      const ok = el('button', 'min-h-11 rounded-sm bg-teal-700 px-4 text-small font-semibold text-white hover:bg-teal-800', 'Save');
      ok.type = 'button';
      const finish = () => { const v = input.value.trim(); s.note = v && v !== s.title ? v : undefined; persist(); renderPlan(); };
      ok.addEventListener('click', finish);
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); finish(); } if (e.key === 'Escape') renderPlan(); });
      body.replaceChildren(input, ok);
      body.className = 'flex min-w-0 flex-1 flex-wrap gap-2';
      input.focus();
    });
    const del = el('button', 'min-h-9 rounded-sm px-2 text-label text-error underline underline-offset-2', 'Remove');
    del.type = 'button';
    del.setAttribute('aria-label', `Remove session: ${s.note ?? s.title}`);
    del.addEventListener('click', () => { siblings.splice(siblings.indexOf(s), 1); persist(); renderPlan(); });
    actions.append(edit, del);
    li.append(cb, body, actions);
    return li;
  }

  /* ---------- actions ---------- */

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    readTime();
    const errs = validate();
    errors.replaceChildren();
    errors.classList.toggle('hidden', errs.length === 0);
    if (errs.length) {
      const ul = el('ul', 'm-0 grid gap-1 pl-5');
      errs.forEach((x) => ul.append(el('li', '', x)));
      errors.append(ul);
      errors.focus?.();
      return;
    }
    const btn = $<HTMLButtonElement>('pl-generate');
    btn.disabled = true;
    btn.textContent = 'Making your plan…';
    try {
      const input = await buildInput();
      const plan = generatePlan(input);
      // D-332 -- belt and braces: never save a plan that planned no subject.
      // The plan already saved, if any, is kept.
      if (plan.subjects.length === 0) {
        errors.replaceChildren(el('p', 'm-0', plan.warnings[0] ?? 'No subject could be planned. Check the exam dates.'));
        errors.classList.remove('hidden');
        errors.focus?.();
        return;
      }
      // Ticks and edits carry over to the sessions that are in both plans;
      // ask before dropping any that are not.
      const carried = carryOver(state.plan, plan);
      const lost = carried.lostTicks + carried.lostEdits;
      if (lost > 0) {
        const what = [
          carried.lostTicks ? `${carried.lostTicks} ticked ${carried.lostTicks === 1 ? 'session' : 'sessions'}` : '',
          carried.lostEdits ? `${carried.lostEdits} edited ${carried.lostEdits === 1 ? 'session' : 'sessions'}` : '',
        ].filter(Boolean).join(' and ');
        const ok = window.confirm(`Your current plan has ${what} that ${lost === 1 ? 'is' : 'are'} not in the new plan (for example, before its start date, or changed by your new inputs). Making the new plan removes ${lost === 1 ? 'it' : 'them'}. Sessions that are in both plans keep their ticks.\n\nMake the new plan?`);
        if (!ok) {
          savedMsg.textContent = 'Your current plan was kept.';
          return;
        }
      }
      state.plan = plan;
      persist(`Plan made and saved on this device.${carried.kept ? ` ${carried.kept} ticked ${carried.kept === 1 ? 'session keeps its tick' : 'sessions keep their ticks'}.` : ''}`);
      renderPlan();
      track('revision_plan_generated', {
        subjects_count: state.subjects.length,
        weeks: state.plan.weeks.length,
        has_unknown_date: state.subjects.some((s) => s.unknownDate),
        plan_fits: state.plan.fits,
      });
      output.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      ($('pl-plan-heading') as HTMLElement).focus({ preventScroll: true });
    } finally {
      btn.disabled = false;
      btn.textContent = 'Make my plan';
    }
  });

  $('pl-print').addEventListener('click', () => window.print());
  $('pl-regenerate').addEventListener('click', () => { form.scrollIntoView({ behavior: scrollBehavior() }); qSel.focus({ preventScroll: true }); });
  $('pl-clear').addEventListener('click', () => {
    if (!window.confirm('Delete your saved subjects, ratings and plan from this browser?')) return;
    try { localStorage.removeItem(STORE_KEY); } catch { /* ignore */ }
    state.subjects = [];
    state.plan = null;
    renderSubjects();
    renderPlan();
    addStatus.textContent = 'Saved plan deleted from this browser.';
  });

  renderSubjects();
  renderPlan();
  if (state.savedAt && state.plan) savedMsg.textContent = `Saved on this device ${new Date(state.savedAt).toLocaleString()}.`;

  // URL prefill: only a catalogue id, validated by addCourse against the catalogue.
  const params = new URLSearchParams(window.location.search);
  const course = params.get('course');
  if (course && /^[a-z0-9-]+\/[a-z0-9-]+\/[a-z0-9-]+$/.test(course)) {
    void addCourse(course, params.get('from') === 'diagnostic');
  } else {
    void preselectChosenCourse();
  }
  void repairEmptySubjects();

  /** The course chosen in the study resources, ready to add with one press. */
  async function preselectChosenCourse(): Promise<void> {
    const chosen = getCourse();
    if (!chosen || state.subjects.some((s) => s.id === chosen.id) || state.subjects.length >= MAX_SUBJECTS) return;
    if (!catalogue.length) catalogue = await loadCatalogue();
    const entry = catalogue.find((e) => e.id === chosen.id);
    // The user may have started choosing while the catalogue loaded.
    if (!entry || qSel.value) return;
    // "AS & A Level ..." in the course finder: the A Level course, picked as AS.
    const asVia = /\bAS & A Level\b/.test(chosen.label)
      && entriesFor('as-level').some((e) => e.asVia && e.id === entry.id);
    qSel.value = asVia ? 'as-level' : entry.qs;
    if (qSel.value !== (asVia ? 'as-level' : entry.qs)) return; // qualification not offered here
    await chooseQualification();
    bSel.value = entry.bs;
    chooseBoard();
    sSel.value = asVia ? `${entry.id}${AS_VIA}` : entry.id;
    addBtn.disabled = !sSel.value;
    if (sSel.value) addStatus.textContent = `Your course from the study resources is selected: ${chosen.label}. Press “Add subject” to add it.`;
  }

  /**
   * Until December 2026 a subject whose topics failed to load was saved with
   * no topics. Fill in the topic list for any such subject whose course has one.
   */
  async function repairEmptySubjects(): Promise<void> {
    const empty = state.subjects.filter((s) => s.topics.length === 0);
    if (!empty.length) return;
    if (!catalogue.length) catalogue = await loadCatalogue();
    let fixed = 0;
    for (const s of empty) {
      if (!catalogue.find((e) => e.id === s.id)?.topics) continue;
      const d = await loadCourse(s.id);
      if (!d?.topics.length) continue;
      details.set(s.id, d);
      s.topics = topicsFrom(d, !!s.asOnly, new Map());
      fixed++;
    }
    if (fixed) {
      renderSubjects();
      persist(`Topic lists added for ${fixed} saved ${fixed === 1 ? 'subject' : 'subjects'}. Rate the topics, then make your plan again.`);
    }
  }
}
