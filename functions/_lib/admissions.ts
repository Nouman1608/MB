/**
 * D-561 (owner, 13 Dec 2026) -- the admissions log.
 *
 * The trial form emails each request to the owner (functions/api/enquiry.ts);
 * this module also keeps one row per trial enquiry in D1, keyed by the
 * enquiry ID, so admissions can:
 *   - confirm a trial (a booking exists from that moment, once),
 *   - reschedule it (the booking count stays one),
 *   - mark it attended, a no-show or cancelled,
 *   - add an enquiry that arrived on WhatsApp ("AQA 7405 checklist /
 *     WhatsApp" only when the checklist's prefilled message arrived;
 *     otherwise the source is left unknown),
 * and the owner can count enquiries, confirmed bookings and attended trials
 * by month, by source and for UK students (the country on the enquiry).
 *
 * The original attribution is written once on insert and never in an
 * UPDATE; the database refuses it too (trigger in
 * migrations/admissions/0001_init.sql).
 *
 * No personal data is stored: no name, phone, email or message text.
 *
 * Pure apart from the small D1 interface below, so the tests can run it
 * against node:sqlite (functions/_lib/__tests__/admissions.test.mjs).
 */

export interface AdmStatement {
  bind(...values: unknown[]): AdmStatement;
  run(): Promise<{ meta?: { changes?: number } }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
}
export interface AdmissionsDb {
  prepare(query: string): AdmStatement;
}

export type AdmStatus = 'requested' | 'confirmed' | 'attended' | 'no_show' | 'cancelled';
export type AdmAction = 'confirm' | 'reschedule' | 'attended' | 'no_show' | 'cancel';
export const ADM_ACTIONS: readonly AdmAction[] = ['confirm', 'reschedule', 'attended', 'no_show', 'cancel'];

export interface AdmRecord {
  enquiry_id: string;
  created_at: string;
  channel: 'form' | 'whatsapp';
  course: string | null;
  qualification: string | null;
  board: string | null;
  format: string | null;
  country: string | null;
  is_uk: number;
  source: string | null;
  resource_id: string | null;
  placement: string | null;
  attribution: string;
  status: AdmStatus;
  trial_at: string | null;
  booking_ref: string | null;
  confirmed_at: string | null;
  attended_at: string | null;
  closed_at: string | null;
  reschedule_count: number;
  ga_booking_sent_at: string | null;
  updated_at: string;
}

export const ENQUIRY_ID_RE = /^MB-\d{6}-[2-9A-HJ-NP-Z]{6}$/;

/**
 * "UK student" = the country typed on the enquiry names the United Kingdom
 * or one of its nations (owner brief: use the country on the enquiry, not
 * the phone code). Case, dots and spaces are ignored.
 */
const UK_NAMES = new Set([
  'uk', 'unitedkingdom', 'theunitedkingdom', 'gb', 'greatbritain', 'britain',
  'england', 'scotland', 'wales', 'northernireland', 'unitedkingdomofgreatbritainandnorthernireland',
]);
export function isUkCountry(country: string | null | undefined): boolean {
  const k = (country ?? '').toLowerCase().replace(/[^a-z]/g, '');
  return UK_NAMES.has(k);
}

/** Short, one-line staff note: control characters out, 200 characters at most. */
function cleanNote(note: unknown): string | null {
  if (typeof note !== 'string') return null;
  // eslint-disable-next-line no-control-regex
  const t = note.replace(/[\x00-\x1F\x7F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
  return t || null;
}

/** ISO 8601 date-time, or null. Accepts what a datetime-local input converted with toISOString() sends. */
function cleanInstant(v: unknown): string | null {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(v)) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

async function logEvent(db: AdmissionsDb, enquiryId: string, at: string, action: string, trialAt: string | null, detail: string | null) {
  await db.prepare('INSERT INTO admissions_events (enquiry_id, at, action, trial_at, detail) VALUES (?, ?, ?, ?, ?)')
    .bind(enquiryId, at, action, trialAt, detail).run();
}

export async function getRecord(db: AdmissionsDb, enquiryId: string): Promise<AdmRecord | null> {
  return db.prepare('SELECT * FROM admissions_enquiries WHERE enquiry_id = ?').bind(enquiryId).first<AdmRecord>();
}

export interface NewEnquiry {
  enquiryId: string;
  createdAt: string;
  channel: 'form' | 'whatsapp';
  course?: string;
  qualification?: string;
  board?: string;
  format?: string;
  country?: string;
  source?: string;
  resourceId?: string;
  placement?: string;
  attribution: string;
}

/** Inserts one enquiry. Returns false if that enquiry ID is already in the log (nothing is overwritten). */
export async function insertEnquiry(db: AdmissionsDb, e: NewEnquiry): Promise<boolean> {
  const res = await db.prepare(
    `INSERT OR IGNORE INTO admissions_enquiries
      (enquiry_id, created_at, channel, course, qualification, board, format, country, is_uk,
       source, resource_id, placement, attribution, status, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'requested', ?)`,
  ).bind(
    e.enquiryId, e.createdAt, e.channel, e.course ?? null, e.qualification ?? null, e.board ?? null,
    e.format ?? null, e.country ?? null, isUkCountry(e.country) ? 1 : 0,
    e.source ?? null, e.resourceId ?? null, e.placement ?? null, e.attribution, e.createdAt,
  ).run();
  const added = (res.meta?.changes ?? 0) > 0;
  if (added) await logEvent(db, e.enquiryId, e.createdAt, 'created', null, e.channel);
  return added;
}

/** Removes an enquiry that was never delivered (the staff email failed), with its events. */
export async function discardEnquiry(db: AdmissionsDb, enquiryId: string): Promise<void> {
  await db.prepare('DELETE FROM admissions_events WHERE enquiry_id = ?').bind(enquiryId).run();
  await db.prepare("DELETE FROM admissions_enquiries WHERE enquiry_id = ? AND status = 'requested'").bind(enquiryId).run();
}

export interface ActionInput {
  enquiryId: string;
  action: AdmAction;
  trialAt?: unknown;
  bookingRef?: unknown;
  note?: unknown;
  now: string;
}
export type ActionResult =
  | { ok: true; record: AdmRecord; bookingConfirmedNow: boolean }
  | { ok: false; status: 400 | 404 | 409; message: string };

/**
 * One admissions action. Allowed moves:
 *   requested -> confirmed (needs the trial date and time)
 *   confirmed -> confirmed (reschedule: new time; still one booking)
 *   confirmed -> attended | no_show
 *   requested | confirmed -> cancelled
 * `bookingConfirmedNow` is true only for the call that first set
 * confirmed_at, so a booking is counted (and sent to GA4) once.
 */
export async function applyAction(db: AdmissionsDb, input: ActionInput): Promise<ActionResult> {
  if (!ENQUIRY_ID_RE.test(input.enquiryId)) return { ok: false, status: 400, message: 'That is not an enquiry ID (MB-YYMMDD-XXXXXX).' };
  if (!ADM_ACTIONS.includes(input.action)) return { ok: false, status: 400, message: 'Unknown action.' };
  const rec = await getRecord(db, input.enquiryId);
  if (!rec) return { ok: false, status: 404, message: 'No enquiry with that ID in the admissions log.' };
  const now = input.now;
  const note = cleanNote(input.note);
  const ref = cleanNote(input.bookingRef);
  const trialAt = cleanInstant(input.trialAt);
  const conflict = (message: string): ActionResult => ({ ok: false, status: 409, message });
  let bookingConfirmedNow = false;

  switch (input.action) {
    case 'confirm': {
      if (rec.status !== 'requested') return conflict(`This enquiry is already ${rec.status.replace('_', '-')}. Use Reschedule to change the time.`);
      if (!trialAt) return { ok: false, status: 400, message: 'Enter the agreed trial date and time.' };
      const res = await db.prepare(
        `UPDATE admissions_enquiries SET status = 'confirmed', trial_at = ?, booking_ref = COALESCE(?, booking_ref),
           confirmed_at = COALESCE(confirmed_at, ?), updated_at = ?
         WHERE enquiry_id = ? AND status = 'requested'`,
      ).bind(trialAt, ref, now, now, rec.enquiry_id).run();
      if ((res.meta?.changes ?? 0) === 0) return conflict('Someone else changed this enquiry just now. Reload and try again.');
      bookingConfirmedNow = rec.confirmed_at === null;
      await logEvent(db, rec.enquiry_id, now, 'confirm', trialAt, note);
      break;
    }
    case 'reschedule': {
      if (rec.status !== 'confirmed') return conflict('Only a confirmed trial can be rescheduled.');
      if (!trialAt) return { ok: false, status: 400, message: 'Enter the new trial date and time.' };
      await db.prepare(
        `UPDATE admissions_enquiries SET trial_at = ?, booking_ref = COALESCE(?, booking_ref),
           reschedule_count = reschedule_count + 1, updated_at = ?
         WHERE enquiry_id = ? AND status = 'confirmed'`,
      ).bind(trialAt, ref, now, rec.enquiry_id).run();
      await logEvent(db, rec.enquiry_id, now, 'reschedule', trialAt, note);
      break;
    }
    case 'attended':
    case 'no_show': {
      if (rec.status !== 'confirmed') return conflict('Only a confirmed trial can be marked attended or a no-show.');
      const status = input.action;
      await db.prepare(
        `UPDATE admissions_enquiries SET status = ?, ${status === 'attended' ? 'attended_at' : 'closed_at'} = ?, updated_at = ?
         WHERE enquiry_id = ? AND status = 'confirmed'`,
      ).bind(status, now, now, rec.enquiry_id).run();
      await logEvent(db, rec.enquiry_id, now, status, rec.trial_at, note);
      break;
    }
    case 'cancel': {
      if (rec.status !== 'requested' && rec.status !== 'confirmed') return conflict(`This enquiry is already ${rec.status.replace('_', '-')}.`);
      await db.prepare(
        `UPDATE admissions_enquiries SET status = 'cancelled', closed_at = ?, updated_at = ?
         WHERE enquiry_id = ? AND status IN ('requested', 'confirmed')`,
      ).bind(now, now, rec.enquiry_id).run();
      await logEvent(db, rec.enquiry_id, now, 'cancel', rec.trial_at, note);
      break;
    }
  }
  const record = (await getRecord(db, rec.enquiry_id))!;
  return { ok: true, record, bookingConfirmedNow };
}

/**
 * Claims the one GA4 trial_booked send for a booking. True only for the
 * caller that set ga_booking_sent_at; releaseBookingSend() undoes the claim
 * if the send then fails, so a later action can try again.
 */
export async function claimBookingSend(db: AdmissionsDb, enquiryId: string, now: string): Promise<boolean> {
  const res = await db.prepare(
    'UPDATE admissions_enquiries SET ga_booking_sent_at = ? WHERE enquiry_id = ? AND confirmed_at IS NOT NULL AND ga_booking_sent_at IS NULL',
  ).bind(now, enquiryId).run();
  return (res.meta?.changes ?? 0) > 0;
}
export async function releaseBookingSend(db: AdmissionsDb, enquiryId: string): Promise<void> {
  await db.prepare('UPDATE admissions_enquiries SET ga_booking_sent_at = NULL WHERE enquiry_id = ?').bind(enquiryId).run();
}

// ---------------------------------------------------------------------------
// Listing, report and export
// ---------------------------------------------------------------------------

const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;
export const isMonth = (v: unknown): v is string => typeof v === 'string' && MONTH_RE.test(v);
/** First instant of the month after `month` (YYYY-MM), as an ISO prefix for range queries. */
function nextMonth(month: string): string {
  const [y, m] = month.split('-').map(Number);
  return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`;
}
function monthsBetween(from: string, to: string): string[] {
  const out: string[] = [];
  for (let m = from; m <= to && out.length < 120; m = nextMonth(m)) out.push(m);
  return out;
}

export interface ListFilter {
  from: string;          // YYYY-MM (by enquiry date)
  to: string;            // YYYY-MM, inclusive
  status?: AdmStatus;
  ukOnly?: boolean;
  resourceId?: string;
  enquiryId?: string;
}
export async function listRecords(db: AdmissionsDb, f: ListFilter): Promise<AdmRecord[]> {
  if (f.enquiryId) {
    const one = await getRecord(db, f.enquiryId);
    return one ? [one] : [];
  }
  const where = ['created_at >= ?', 'created_at < ?'];
  const args: unknown[] = [f.from, nextMonth(f.to)];
  if (f.status) { where.push('status = ?'); args.push(f.status); }
  if (f.ukOnly) where.push('is_uk = 1');
  if (f.resourceId) { where.push('resource_id = ?'); args.push(f.resourceId); }
  const { results } = await db.prepare(`SELECT * FROM admissions_enquiries WHERE ${where.join(' AND ')} ORDER BY created_at DESC LIMIT 2000`)
    .bind(...args).all<AdmRecord>();
  return results;
}

/** The report's source split: the checklist's top button, its bottom button, WhatsApp, or anything else. */
export const SPLITS = ['top', 'bottom', 'whatsapp', 'other'] as const;
export type Split = (typeof SPLITS)[number];
type Counts = Record<Split | 'total', number>;
const zero = (): Counts => ({ top: 0, bottom: 0, whatsapp: 0, other: 0, total: 0 });

export interface MonthRow { month: string; enquiries: Counts; confirmed: Counts; attended: Counts }
export interface ReportFilter { from: string; to: string; ukOnly: boolean; resourceId?: string }

/**
 * Monthly counts. Each measure is counted in the month it happened:
 * enquiries by enquiry date, confirmed bookings by the date admissions first
 * confirmed them (a reschedule does not move or add one), attended trials
 * by the date they were marked attended. A cancelled booking still counts
 * as a booking that was confirmed; its status shows in the records list.
 */
export async function monthlyReport(db: AdmissionsDb, f: ReportFilter): Promise<{ months: MonthRow[]; totals: Omit<MonthRow, 'month'> }> {
  const months = monthsBetween(f.from, f.to);
  const rows = new Map(months.map((m) => [m, { month: m, enquiries: zero(), confirmed: zero(), attended: zero() } as MonthRow]));
  const filters: string[] = [];
  const filterArgs: unknown[] = [];
  if (f.ukOnly) filters.push('is_uk = 1');
  if (f.resourceId) { filters.push('resource_id = ?'); filterArgs.push(f.resourceId); }
  const measures: [keyof Omit<MonthRow, 'month'>, string][] = [['enquiries', 'created_at'], ['confirmed', 'confirmed_at'], ['attended', 'attended_at']];
  for (const [measure, col] of measures) {
    const where = [`${col} IS NOT NULL`, `${col} >= ?`, `${col} < ?`, ...filters];
    const { results } = await db.prepare(
      `SELECT substr(${col}, 1, 7) AS month, COALESCE(placement, 'other') AS split, COUNT(*) AS n
       FROM admissions_enquiries WHERE ${where.join(' AND ')} GROUP BY 1, 2`,
    ).bind(f.from, nextMonth(f.to), ...filterArgs).all<{ month: string; split: string; n: number }>();
    for (const r of results) {
      const row = rows.get(r.month);
      if (!row) continue;
      const split = (SPLITS as readonly string[]).includes(r.split) ? (r.split as Split) : 'other';
      row[measure][split] += Number(r.n);
      row[measure].total += Number(r.n);
    }
  }
  const totals = { enquiries: zero(), confirmed: zero(), attended: zero() };
  for (const row of rows.values()) {
    for (const k of ['enquiries', 'confirmed', 'attended'] as const) {
      for (const s of [...SPLITS, 'total'] as const) totals[k][s] += row[k][s];
    }
  }
  return { months: [...rows.values()], totals };
}

const CSV_COLUMNS: (keyof AdmRecord)[] = [
  'enquiry_id', 'created_at', 'channel', 'attribution', 'source', 'resource_id', 'placement',
  'course', 'qualification', 'board', 'format', 'country', 'is_uk',
  'status', 'trial_at', 'booking_ref', 'confirmed_at', 'attended_at', 'closed_at', 'reschedule_count', 'updated_at',
];
/** RFC 4180 CSV; a cell that starts with = + - @ is prefixed with ' so a spreadsheet does not run it as a formula. */
export function toCsv(records: AdmRecord[]): string {
  const cell = (v: unknown) => {
    let s = v === null || v === undefined ? '' : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [CSV_COLUMNS.join(','), ...records.map((r) => CSV_COLUMNS.map((c) => cell(r[c])).join(','))].join('\r\n') + '\r\n';
}
