/**
 * D-286 -- browser logic for /practice/{code}/diagnostic/{set}/.
 *
 * Three phases: attempt (questions shown one at a time, answers optional),
 * mark (worked answers shown, the student awards their own marks), results
 * (per-topic summary, recommended resources, next actions).
 *
 * Storage, in this browser only (listed on /legal/cookies/):
 *   mb-practice-{code}   -- the practice page's existing store. Each question
 *                           is recorded as correct only when full marks were
 *                           awarded, so misses reach its weak-topic list and
 *                           error notebook.
 *   mb-diagnostic-{code} -- per-topic marks for the revision planner's
 *                           "Use my diagnostic results".
 *   mb-diagnostic-run-{code}-{set} -- this diagnostic's attempt in progress
 *                           (phase, question, time so far, typed answers,
 *                           marks so far) and the marks of the last finished
 *                           attempt, so a reload, Back or a closed tab does
 *                           not lose the attempt and the last result can be
 *                           opened again ("Resume", "See your last result").
 *                           Typed answers are deleted when the student
 *                           finishes marking or starts again; the last result
 *                           keeps marks only. Discarded if the set's questions
 *                           change.
 *
 * Analytics: one `diagnostic_start` event when a run begins (the Start
 * button; D-329 -- without it a page view could not be told apart from a
 * genuine attempt) and one `diagnostic_complete` event per completed run,
 * with the course code, set, question count and, on completion, a duration
 * bucket. No marks, no answers, no topics. Following a recommended link or a
 * "Retest this topic" link (B9) sends `recommended_resource_click` with the
 * source, link kind and course code only.
 */
import { track } from './catalogue-client';
import { scrollBehavior } from './motion';

interface Q { id: string; qHtml: string; aHtml: string; marks: number; topicSlug: string; topicName: string; source: string; sourceTitle: string }
interface Rec { t: string; u: string; k: 'learn' | 'practice' | 'review' }
/** B9 -- per sampled topic: the practice bank filtered to it (u) and how many questions that opens (n). */
interface Retest { u: string; n: number }
interface Data { code: string; set: string; courseId: string; questions: Q[]; recs: Record<string, Rec[]>; retest?: Record<string, Retest>; minutes: number }

/** Saved per diagnostic (see the header). */
interface Run {
  v: 1;
  qs: string[];
  attempt?: { phase: 'attempt' | 'mark'; index: number; answers: string[]; awarded: (number | null)[]; elapsedMs: number; savedAt: string };
  last?: { awarded: number[]; elapsedMs: number; completedAt: string };
}

const dataEl = document.getElementById('diag-data');
if (dataEl) init(JSON.parse(dataEl.textContent ?? '{}') as Data);

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', text?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

/** Question and answer HTML is built at build time from repository content (client-questions.ts escapes it). */
function trustedHtml(target: HTMLElement, html: string): void {
  target.innerHTML = html;
}

function init(d: Data): void {
  const $ = (id: string) => document.getElementById(id)!;
  const intro = $('diag-intro');
  const attempt = $('diag-attempt');
  const mark = $('diag-mark');
  const results = $('diag-results');
  const answerBox = $('diag-answer') as HTMLTextAreaElement;
  const timer = $('diag-timer');

  const answers: string[] = d.questions.map(() => '');
  const awarded: (number | null)[] = d.questions.map(() => null);
  let index = 0;
  let startedAt = 0;
  let tick: number | undefined;
  let completedOnce = false;
  let startedOnce = false;
  let phase: 'intro' | 'attempt' | 'mark' | 'results' = 'intro';

  const show = (which: HTMLElement) => {
    for (const p of [intro, attempt, mark, results]) p.hidden = p !== which;
    phase = which === attempt ? 'attempt' : which === mark ? 'mark' : which === results ? 'results' : 'intro';
  };

  /* ---------- the saved attempt and last result (this browser only) ---------- */

  const runKey = `mb-diagnostic-run-${d.code}-${d.set}`;
  const ids = d.questions.map((q) => q.id);
  const sameSet = (qs: unknown) => Array.isArray(qs) && qs.length === ids.length && qs.every((x, i) => x === ids[i]);
  const isMark = (m: unknown, i: number) => Number.isInteger(m) && (m as number) >= 0 && (m as number) <= d.questions[i].marks;
  const loadRun = (): Run => {
    const empty: Run = { v: 1, qs: ids };
    try {
      const r = JSON.parse(localStorage.getItem(runKey) ?? 'null') as Run | null;
      if (!r || r.v !== 1 || !sameSet(r.qs)) return empty;
      const a = r.attempt;
      const okAttempt = a && (a.phase === 'attempt' || a.phase === 'mark') && Number.isInteger(a.index) && a.index >= 0 && a.index < ids.length
        && Array.isArray(a.answers) && a.answers.length === ids.length && a.answers.every((x) => typeof x === 'string')
        && Array.isArray(a.awarded) && a.awarded.length === ids.length && a.awarded.every((m, i) => m === null || isMark(m, i))
        && typeof a.elapsedMs === 'number' && a.elapsedMs >= 0;
      const l = r.last;
      const okLast = l && Array.isArray(l.awarded) && l.awarded.length === ids.length && l.awarded.every(isMark) && typeof l.completedAt === 'string';
      return { v: 1, qs: ids, ...(okAttempt ? { attempt: a } : {}), ...(okLast ? { last: l } : {}) };
    } catch {
      return empty;
    }
  };
  let run = loadRun();
  const writeRun = () => {
    try {
      if (run.attempt || run.last) localStorage.setItem(runKey, JSON.stringify(run));
      else localStorage.removeItem(runKey);
    } catch { /* storage blocked: the attempt simply is not kept */ }
  };
  const elapsed = () => (startedAt ? Date.now() - startedAt : 0);
  /** Keep the attempt in progress; called on every change. */
  const saveAttempt = () => {
    if (phase !== 'attempt' && phase !== 'mark') return;
    run.attempt = { phase, index, answers: answers.slice(), awarded: awarded.slice(), elapsedMs: elapsed(), savedAt: new Date().toISOString() };
    writeRun();
  };
  // A phone may close the tab without warning: save the time so far on the way out.
  window.addEventListener('pagehide', saveAttempt);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveAttempt(); });

  const savedBox = $('diag-saved');
  const savedText = $('diag-saved-text');
  const resumeBtn = $('diag-resume') as HTMLButtonElement;
  const lastBtn = $('diag-last') as HTMLButtonElement;
  const startBtn = $('diag-start') as HTMLButtonElement;
  const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'long' });
  const totalMarks = d.questions.reduce((n, q) => n + q.marks, 0);
  const renderSaved = () => {
    const a = run.attempt;
    const l = run.last;
    savedBox.hidden = !a && !l;
    resumeBtn.hidden = !a;
    lastBtn.hidden = !l;
    const parts: string[] = [];
    if (a) parts.push(`You have an attempt in progress in this browser, saved ${day(a.savedAt)}: ${a.phase === 'mark' ? 'marking your answers' : `question ${a.index + 1} of ${d.questions.length}`}.`);
    if (l) parts.push(`Your last result, from ${day(l.completedAt)}: ${l.awarded.reduce((n, m) => n + m, 0)} of ${totalMarks} marks (self-assessed).`);
    savedText.textContent = parts.join(' ');
    startBtn.textContent = a ? 'Start again' : 'Start the diagnostic';
  };

  const fmtTime = (ms: number) => {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  const renderQuestion = () => {
    const q = d.questions[index];
    $('diag-progress').textContent = `Question ${index + 1} of ${d.questions.length}`;
    $('diag-qlabel').textContent = `${q.topicName} · ${q.marks} ${q.marks === 1 ? 'mark' : 'marks'}`;
    trustedHtml($('diag-question'), q.qHtml);
    answerBox.value = answers[index];
    ($('diag-prev') as HTMLButtonElement).disabled = index === 0;
    $('diag-next').textContent = index === d.questions.length - 1 ? 'Finish and see the answers' : 'Next question →';
  };

  const startTimer = () => {
    window.clearInterval(tick);
    timer.textContent = fmtTime(elapsed());
    tick = window.setInterval(() => { timer.textContent = fmtTime(elapsed()); }, 1000);
  };

  $('diag-start').addEventListener('click', () => {
    // A fresh start replaces any attempt in progress (and deletes what was typed in it).
    answers.fill('');
    awarded.fill(null);
    index = 0;
    startedAt = Date.now();
    if (!startedOnce) {
      track('diagnostic_start', { course_code: d.code, diagnostic_set: d.set, question_count: d.questions.length });
      startedOnce = true;
    }
    startTimer();
    show(attempt);
    renderQuestion();
    saveAttempt();
    ($('diag-question') as HTMLElement).focus?.();
    attempt.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  });
  answerBox.addEventListener('input', () => { answers[index] = answerBox.value; saveAttempt(); });
  $('diag-prev').addEventListener('click', () => { if (index > 0) { index--; renderQuestion(); saveAttempt(); } });
  $('diag-next').addEventListener('click', () => {
    if (index < d.questions.length - 1) { index++; renderQuestion(); saveAttempt(); return; }
    toMarking();
  });
  const toMarking = () => {
    window.clearInterval(tick);
    renderMarking();
    show(mark);
    saveAttempt();
    ($('diag-mark-heading') as HTMLElement).focus();
  };

  resumeBtn.addEventListener('click', () => {
    const a = run.attempt;
    if (!a) return;
    a.answers.forEach((x, i) => { answers[i] = x; });
    a.awarded.forEach((m, i) => { awarded[i] = m; });
    index = a.index;
    startedAt = Date.now() - a.elapsedMs;
    startedOnce = true; // the start was counted when the attempt began
    if (a.phase === 'mark') {
      renderMarking();
      show(mark);
      ($('diag-mark-heading') as HTMLElement).focus();
      mark.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      return;
    }
    startTimer();
    show(attempt);
    renderQuestion();
    ($('diag-question') as HTMLElement).focus?.();
    attempt.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  });
  lastBtn.addEventListener('click', () => {
    const l = run.last;
    if (!l) return;
    window.clearInterval(tick);
    answers.fill('');
    l.awarded.forEach((m, i) => { awarded[i] = m; });
    renderResults(false);
    show(results);
    ($('diag-results-heading') as HTMLElement).focus();
    results.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  });

  function renderMarking(): void {
    const list = $('diag-mark-list');
    list.replaceChildren();
    d.questions.forEach((q, i) => {
      const li = el('li', 'm-0 rounded-sm border border-rule bg-white p-[clamp(18px,2.4vw,28px)]');
      li.append(el('p', 'm-0 mb-2 mb-label text-teal-700', `Question ${i + 1} · ${q.topicName} · ${q.marks} ${q.marks === 1 ? 'mark' : 'marks'}`));
      const qd = el('div', 'diag-prose text-body leading-[1.6]');
      trustedHtml(qd, q.qHtml);
      li.append(qd);
      if (answers[i].trim()) {
        const yours = el('div', 'mt-3 rounded-sm bg-ivory p-3 text-small');
        yours.append(el('p', 'm-0 mb-1 mb-label text-ink-mute', 'Your answer'));
        yours.append(el('p', 'm-0 whitespace-pre-wrap', answers[i]));
        li.append(yours);
      }
      li.append(el('p', 'm-0 mb-1 mt-4 mb-label text-teal-700', 'Worked answer'));
      const ad = el('div', 'diag-prose text-small leading-[1.6]');
      trustedHtml(ad, q.aHtml);
      li.append(ad);
      const fs = el('fieldset', 'mt-4 border-0 p-0');
      fs.append(el('legend', 'mb-2 p-0 text-small font-medium', `Self-assessed: how many marks do you award yourself for question ${i + 1}?`));
      const row = el('div', 'flex flex-wrap gap-2');
      for (let m = 0; m <= q.marks; m++) {
        const lab = el('label', 'flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-sm border border-rule px-3 text-small has-[:checked]:border-navy-800 has-[:checked]:bg-navy-800 has-[:checked]:text-ivory');
        const r = el('input', 'sr-only');
        r.type = 'radio';
        r.name = `diag-m-${i}`;
        r.value = String(m);
        r.checked = awarded[i] === m;
        r.addEventListener('change', () => { awarded[i] = m; saveAttempt(); });
        lab.append(r, document.createTextNode(`${m}`));
        row.append(lab);
      }
      fs.append(row);
      li.append(fs);
      list.append(li);
    });
  }

  $('diag-finish').addEventListener('click', () => {
    const missing = awarded.map((a, i) => (a === null ? i + 1 : 0)).filter(Boolean);
    const err = $('diag-mark-error');
    if (missing.length) {
      err.textContent = `Choose a mark for question${missing.length > 1 ? 's' : ''} ${missing.join(', ')} (choose 0 if you did not answer it).`;
      err.classList.remove('hidden');
      const first = document.querySelector<HTMLInputElement>(`input[name="diag-m-${missing[0] - 1}"]`);
      first?.focus();
      return;
    }
    err.classList.add('hidden');
    renderResults(true);
    show(results);
    ($('diag-results-heading') as HTMLElement).focus();
    results.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  });

  /** `fresh`: a run just finished (save it, count it). Otherwise the last result, opened again. */
  function renderResults(fresh: boolean): void {
    const total = d.questions.reduce((n, q) => n + q.marks, 0);
    const got = awarded.reduce<number>((n, a) => n + (a ?? 0), 0);
    $('diag-total').textContent = fresh || !run.last
      ? `You awarded yourself ${got} of ${total} marks.`
      : `Your last result, from ${day(run.last.completedAt)}: you awarded yourself ${got} of ${total} marks.`;

    // Per topic (one question each in these sets, but grouped in case a set ever samples a topic twice).
    const topics = new Map<string, { name: string; awarded: number; max: number }>();
    d.questions.forEach((q, i) => {
      const t = topics.get(q.topicSlug) ?? { name: q.topicName, awarded: 0, max: 0 };
      t.awarded += awarded[i] ?? 0;
      t.max += q.marks;
      topics.set(q.topicSlug, t);
    });
    const sorted = [...topics.entries()].sort((a, b) => a[1].awarded / a[1].max - b[1].awarded / b[1].max);
    const list = $('diag-topic-list');
    list.replaceChildren();
    for (const [slug, t] of sorted) {
      const ratio = t.awarded / t.max;
      const status = ratio >= 1 ? 'Full marks on this question' : ratio >= 0.5 ? 'Some gaps — practise this' : 'Needs practice';
      const cls = ratio >= 1 ? 'bg-success-100 text-success' : ratio >= 0.5 ? 'bg-gold-100 text-gold-600' : 'bg-error-100 text-error';
      const li = el('li', 'm-0 rounded-sm border border-rule bg-white p-4');
      const head = el('div', 'flex flex-wrap items-center justify-between gap-2');
      head.append(el('span', 'text-small font-semibold text-navy-800', t.name));
      head.append(el('span', `rounded-sm px-2 py-0.5 text-label font-medium ${cls}`, `${status} · ${t.awarded}/${t.max}`));
      li.append(head);
      if (ratio < 1 && d.recs[slug]?.length) {
        const ul = el('ul', 'm-0 mt-2 grid list-none gap-1 p-0 text-small');
        for (const r of d.recs[slug]) {
          const a = el('a', 'underline decoration-teal-500 underline-offset-2 hover:text-teal-700', r.t);
          a.href = r.u;
          a.addEventListener('click', () => track('recommended_resource_click', { source: 'diagnostic', link_kind: r.k, course_code: d.code }));
          const item = el('li', 'm-0');
          item.append(el('span', 'mr-1 text-ink-mute', r.k === 'learn' ? 'Study guide:' : r.k === 'review' ? 'Revision notes:' : 'Practice:'), a);
          ul.append(item);
        }
        li.append(ul);
      }
      // B9 -- retest just this topic in the practice bank. No topic is sent to analytics.
      const rt = ratio < 1 ? d.retest?.[slug] : undefined;
      if (rt) {
        const a = el('a', 'mt-2 inline-flex min-h-11 items-center rounded-sm border border-rule bg-white px-4 text-small font-medium text-navy-800 hover:border-teal-500', `Retest this topic (${rt.n} questions)`);
        a.href = rt.u;
        // The accessible name starts with the visible text (WCAG 2.5.3); the topic is added for screen readers.
        a.append(el('span', 'sr-only', `: ${t.name}`));
        a.addEventListener('click', () => track('recommended_resource_click', { source: 'diagnostic', link_kind: 'retest_topic', course_code: d.code }));
        li.append(a);
      }
      list.append(li);
    }
    const weakest = sorted.find(([, t]) => t.awarded < t.max);
    const next = $('diag-next-session');
    if (weakest) {
      const recs = d.recs[weakest[0]] ?? [];
      next.textContent = `Start with ${weakest[1].name}: read the ${recs.find((r) => r.k === 'learn') ? 'study guide' : 'notes'}, then try its practice questions. Plan about ${d.minutes * 3}–${d.minutes * 4} minutes.`;
    } else {
      next.textContent = 'Full marks on every question here. Try the other diagnostic for this syllabus, or practise mixed questions to test other topics.';
    }

    // D-337: below 60% the free trial is the most useful next step, so the
    // trial box names the weakest topic and becomes a primary button.
    const trialBox = document.getElementById('diag-trial-box');
    const trialText = document.getElementById('diag-trial-text');
    const trialLink = document.getElementById('diag-trial-link');
    if (trialBox && trialText && trialLink) {
      const subject = trialLink.dataset.subject ?? 'subject';
      const low = total > 0 && got / total < 0.6;
      trialBox.className = low ? 'rounded-sm border-2 border-gold-500 bg-ivory p-5' : 'rounded-sm border border-rule bg-white p-5';
      trialLink.className = low
        // The gold trial style of the Button component (src/components/ui/Button.astro).
        ? 'mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-sm bg-gold-500 px-6 py-3 text-small font-semibold text-navy-800 transition-colors duration-150 hover:bg-gold-400 hover:text-navy-800 active:brightness-90'
        : 'mt-3 inline-flex min-h-11 items-center text-small font-medium text-navy-800 underline decoration-teal-500 underline-offset-2 hover:text-teal-700';
      // D-338 -- only name one topic when it really is the weakest. If every
      // topic scored the same (e.g. all 0 after skipping), "the weakest" would
      // just be the first topic, so talk about "these topics" instead.
      const ratios = [...topics.values()].map((t) => (t.max ? t.awarded / t.max : 1));
      const tied = ratios.length > 1 && ratios.every((r) => r === ratios[0]);
      const oneTopic = low && weakest && !tied;
      trialLink.textContent = !low ? 'Request a free trial class' : oneTopic ? 'Get a free class on this topic' : 'Get a free class on these topics';
      trialLink.dataset.cta = low ? 'diagnostic-trial-low-score' : 'diagnostic-trial';
      trialText.textContent = oneTopic
        ? `${weakest![1].name} is costing you marks. A ${subject} specialist can take you through it in a free trial class.`
        : low
          ? `These topics are costing you marks. A ${subject} specialist can take you through them in a free trial class.`
          : `Want help with these topics? Request a free class with a ${subject} teacher.`;
      // Carry the topic to the trial form so the teacher knows where to start.
      const href = new URL(trialLink.getAttribute('href') ?? '/trial/', window.location.origin);
      if (oneTopic) href.searchParams.set('topic', weakest![1].name); else href.searchParams.delete('topic');
      trialLink.setAttribute('href', href.pathname + href.search);
    }

    // Worked answers again, for review.
    const review = $('diag-review');
    review.replaceChildren();
    d.questions.forEach((q, i) => {
      const li = el('li', 'm-0 rounded-sm border border-rule bg-white p-4');
      li.append(el('p', 'm-0 mb-1 mb-label text-teal-700', `Question ${i + 1} · ${q.topicName} · you awarded ${awarded[i]}/${q.marks} (self-assessed)`));
      const qd = el('div', 'diag-prose text-small leading-[1.6]');
      trustedHtml(qd, q.qHtml);
      const ad = el('div', 'diag-prose mt-2 border-s-2 border-gold-500 ps-3 text-small leading-[1.6]');
      trustedHtml(ad, q.aHtml);
      const src = el('p', 'm-0 mt-2 text-label text-ink-mute');
      const a = el('a', 'underline decoration-teal-500 underline-offset-2', q.sourceTitle);
      a.href = q.source;
      src.append(document.createTextNode('From: '), a);
      li.append(qd, ad, src);
      review.append(li);
    });

    if (!fresh) return;

    // Keep this result to open again, and delete the typed answers.
    run = { v: 1, qs: ids, last: { awarded: awarded.map((a) => a ?? 0), elapsedMs: elapsed(), completedAt: new Date().toISOString() } };
    writeRun();

    // Save for the practice page and the planner -- this browser only.
    try {
      const key = `mb-practice-${d.code}`;
      const store = JSON.parse(localStorage.getItem(key) ?? '{"attempts":{}}');
      store.attempts ??= {};
      d.questions.forEach((q, i) => { store.attempts[q.id] = { correct: awarded[i] === q.marks, ts: Date.now(), timedMode: false }; });
      localStorage.setItem(key, JSON.stringify(store));
      const dkey = `mb-diagnostic-${d.code}`;
      const ds = JSON.parse(localStorage.getItem(dkey) ?? '{"sets":{}}');
      ds.sets ??= {};
      ds.sets[d.set] = { completedAt: new Date().toISOString(), topics: Object.fromEntries([...topics.entries()].map(([k, v]) => [k, { awarded: v.awarded, max: v.max }])) };
      localStorage.setItem(dkey, JSON.stringify(ds));
    } catch { /* storage blocked: results still show on this page */ }

    if (!completedOnce) {
      const mins = (Date.now() - startedAt) / 60000;
      track('diagnostic_complete', {
        course_code: d.code,
        diagnostic_set: d.set,
        question_count: d.questions.length,
        duration_bucket: mins < 5 ? '<5min' : mins < 10 ? '5-10min' : mins < 15 ? '10-15min' : '15min+',
      });
      completedOnce = true;
    }
  }

  $('diag-restart').addEventListener('click', () => {
    answers.fill('');
    awarded.fill(null);
    completedOnce = false;
    startedOnce = false;
    startedAt = 0;
    timer.textContent = '0:00';
    show(intro);
    renderSaved();
    intro.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  });

  renderSaved();
}
