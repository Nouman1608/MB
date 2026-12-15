/**
 * /api/admin/admissions -- D-561, the admissions log's API.
 *
 * Same gate as /api/admin/search-demand (D-295): `Authorization: Bearer
 * <ADMIN_API_KEY>`, compared in constant time; no key set means 503 for
 * everyone. Used by /admin/admissions/.
 *
 *   GET  ?view=list&from=YYYY-MM&to=YYYY-MM[&status=][&uk=1][&resource=][&id=MB-...]
 *   GET  ?view=report&from=YYYY-MM&to=YYYY-MM[&uk=1][&resource=aqa-7405-checklist]
 *   GET  ?view=csv&...same filters as list   (text/csv download)
 *   POST {"action":"confirm"|"reschedule"|"attended"|"no_show"|"cancel", "enquiryId", "trialAt"?, "bookingRef"?, "note"?}
 *   POST {"action":"add_whatsapp", "source":"aqa-7405-checklist"|"unknown", "country", "course"?, "format"?, "note"?}
 *
 * A confirmed booking is sent to GA4 once (functions/_lib/ga4-booking.ts),
 * only if GA4_API_SECRET is set.
 */
import { authorise } from './search-demand.ts';
import {
  applyAction, insertEnquiry, listRecords, monthlyReport, toCsv, isMonth, getRecord,
  claimBookingSend, releaseBookingSend, ENQUIRY_ID_RE, ADM_ACTIONS,
  type AdmissionsDb, type AdmAction, type AdmStatus,
} from '../../_lib/admissions.ts';
import { sendBookingEvent } from '../../_lib/ga4-booking.ts';
import { newEnquiryId } from '../enquiry.ts';
import { TRIAL_RESOURCE_IDS, TRIAL_FORMATS } from '../../_lib/enquiry-validation.ts';

interface Env {
  DB?: AdmissionsDb;
  ADMIN_API_KEY?: string;
  GA4_API_SECRET?: string;
}

/** What admissions records when the checklist's prefilled WhatsApp message arrives. */
export const WHATSAPP_SOURCES: Record<string, { resourceId: string; attribution: string; course: string; qualification: string; board: string }> = {
  'aqa-7405-checklist': { resourceId: 'aqa-7405-checklist', attribution: 'AQA 7405 checklist / WhatsApp', course: 'aqa/a-level/chemistry', qualification: 'a-level', board: 'aqa' },
};

const STATUSES: readonly AdmStatus[] = ['requested', 'confirmed', 'attended', 'no_show', 'cancelled'];
const COURSE_RE = /^[a-z0-9-]{2,20}\/[a-z0-9-]{2,20}\/[a-z0-9-]{2,60}$/;

function json(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' },
  });
}

const thisMonth = () => new Date().toISOString().slice(0, 7);

function filters(url: URL) {
  const to = isMonth(url.searchParams.get('to')) ? url.searchParams.get('to')! : thisMonth();
  const from = isMonth(url.searchParams.get('from')) ? url.searchParams.get('from')! : to;
  const status = url.searchParams.get('status') as AdmStatus | null;
  const resource = url.searchParams.get('resource') ?? '';
  const id = (url.searchParams.get('id') ?? '').trim().toUpperCase();
  return {
    from: from <= to ? from : to,
    to,
    status: status && STATUSES.includes(status) ? status : undefined,
    ukOnly: url.searchParams.get('uk') === '1',
    resourceId: (TRIAL_RESOURCE_IDS as readonly string[]).includes(resource) ? resource : undefined,
    enquiryId: ENQUIRY_ID_RE.test(id) ? id : undefined,
  };
}

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }): Promise<Response> => {
  const denied = authorise(request, { ADMIN_API_KEY: env.ADMIN_API_KEY });
  if (denied) return denied;
  if (!env.DB) return json(503, { ok: false, message: 'DB (D1) binding is not configured.' });
  const url = new URL(request.url);
  const f = filters(url);
  try {
    const view = url.searchParams.get('view') ?? 'list';
    if (view === 'report') {
      return json(200, { ok: true, filter: f, ...(await monthlyReport(env.DB, f)) });
    }
    const records = await listRecords(env.DB, f);
    if (view === 'csv') {
      return new Response(toCsv(records), {
        status: 200,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Content-Disposition': `attachment; filename="admissions-${f.from}-to-${f.to}.csv"`,
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex',
        },
      });
    }
    return json(200, { ok: true, filter: f, records });
  } catch (err) {
    return json(500, { ok: false, message: missingTable(err) ? 'The admissions tables do not exist yet: apply migrations/admissions/0001_init.sql.' : 'Could not read the admissions log.' });
  }
};

const missingTable = (err: unknown) => /no such table/i.test(String((err as Error)?.message ?? err));

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }): Promise<Response> => {
  const denied = authorise(request, { ADMIN_API_KEY: env.ADMIN_API_KEY });
  if (denied) return denied;
  if (!env.DB) return json(503, { ok: false, message: 'DB (D1) binding is not configured.' });
  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 5000) return json(413, { ok: false, message: 'Request too large.' });
    body = JSON.parse(text);
    if (!body || typeof body !== 'object') throw new Error('not an object');
  } catch {
    return json(400, { ok: false, message: 'Send a JSON object.' });
  }
  const now = new Date().toISOString();
  try {
    if (body.action === 'add_whatsapp') {
      const src = typeof body.source === 'string' && Object.hasOwn(WHATSAPP_SOURCES, body.source) ? WHATSAPP_SOURCES[body.source] : null;
      const country = typeof body.country === 'string' ? body.country.replace(/[\x00-\x1F\x7F]/g, ' ').trim().slice(0, 80) : '';
      if (!country) return json(400, { ok: false, message: 'Enter the country the student gave.' });
      const course = typeof body.course === 'string' && COURSE_RE.test(body.course) ? body.course : undefined;
      const format = typeof body.format === 'string' && (TRIAL_FORMATS as readonly string[]).includes(body.format) ? body.format : undefined;
      const enquiryId = newEnquiryId();
      await insertEnquiry(env.DB, {
        enquiryId, createdAt: now, channel: 'whatsapp',
        course: course ?? src?.course,
        qualification: course ? undefined : src?.qualification,
        board: course ? undefined : src?.board,
        format, country,
        source: src ? 'resource' : undefined,
        resourceId: src?.resourceId,
        placement: src ? 'whatsapp' : undefined,
        attribution: src?.attribution ?? 'unknown',
      });
      return json(200, { ok: true, record: await getRecord(env.DB, enquiryId) });
    }

    const action = body.action as AdmAction;
    if (!ADM_ACTIONS.includes(action)) return json(400, { ok: false, message: 'Unknown action.' });
    const enquiryId = typeof body.enquiryId === 'string' ? body.enquiryId.trim().toUpperCase() : '';
    const result = await applyAction(env.DB, { enquiryId, action, trialAt: body.trialAt, bookingRef: body.bookingRef, note: body.note, now });
    if (!result.ok) return json(result.status, { ok: false, message: result.message });

    let analytics: 'sent' | 'not-configured' | 'failed' | 'not-applicable' = 'not-applicable';
    if (result.bookingConfirmedNow) {
      if (!env.GA4_API_SECRET) analytics = 'not-configured';
      else if (await claimBookingSend(env.DB, enquiryId, now)) {
        const sent = await sendBookingEvent(env.GA4_API_SECRET, result.record);
        if (!sent) await releaseBookingSend(env.DB, enquiryId);
        analytics = sent ? 'sent' : 'failed';
      }
    }
    return json(200, { ok: true, record: await getRecord(env.DB, enquiryId), analytics });
  } catch (err) {
    if (/immutable|cannot be changed/i.test(String((err as Error)?.message))) return json(409, { ok: false, message: 'The original enquiry and its source cannot be changed.' });
    return json(500, { ok: false, message: missingTable(err) ? 'The admissions tables do not exist yet: apply migrations/admissions/0001_init.sql.' : 'Could not update the admissions log.' });
  }
};
