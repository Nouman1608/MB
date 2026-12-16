/**
 * POST /api/enquiry — Cloudflare Pages Function.
 *
 * v1.2 WS3 built this endpoint's validation/security shell (same-origin
 * check, strict field allowlist, honeypot, size limit, Turnstile gate,
 * rate limiting) against a Cloudflare Email Routing send binding that was
 * never actually configured, so it correctly returned an honest 503
 * rather than a false success.
 *
 * MARLBRIDGE v1.x WS1 replaces that unconfigured binding with Resend
 * (owner-confirmed: RESEND_API_KEY is already set as a Cloudflare Pages
 * secret). Email is sent via Resend's HTTP API rather than Cloudflare
 * Email Routing:
 *   - From: hello@marlbridge.com (the site's public, verified sender —
 *     same address already shown to visitors everywhere via
 *     src/utils/forms/submit.ts's FALLBACK_EMAIL)
 *   - To: the owner's confirmed private inbox for enquiry delivery (never
 *     shown publicly — kept as a named constant in this file, not an env
 *     var, since it's a routing decision rather than a secret)
 *   - Reply-To: the visitor's own validated email address, so replying
 *     goes straight back to them, never appearing to come from Marlbridge
 *
 * Defence in depth, unchanged from v1.2 WS3:
 *   - same-origin check (Origin/Referer against the real site origin)
 *   - strict field allowlist + length caps + header-injection stripping
 *     (functions/_lib/enquiry-validation.ts, framework-agnostic + unit
 *     tested — see functions/api/__tests__)
 *   - honeypot field (`website`) — a tripped honeypot returns a FAKE
 *     success so an automated submitter has no signal it was caught
 *   - payload size limit
 *   - Cloudflare Turnstile verification — ONLY runs if a
 *     `TURNSTILE_SECRET_KEY` binding exists. Owner-confirmed as
 *     configured server-side (v1.x WS1); the site key still needs to be
 *     wired into EnquiryForm.astro's widget once provided (it is a public
 *     value, not a secret, but has not yet been supplied) — see the v1.x
 *     decision log.
 *   - rate limiting via a `ENQUIRY_RATE_LIMIT` KV binding — ONLY runs if
 *     that binding exists; otherwise skipped and documented as a release
 *     follow-up rather than pretended
 *
 * Required Cloudflare Pages configuration for this to go live:
 *   1. `RESEND_API_KEY` — Pages environment variable/secret. Owner has
 *      confirmed this is already set.
 *   2. hello@marlbridge.com verified as a sending domain/address in Resend
 *      (SPF/DKIM configured on the marlbridge.com DNS zone — owner-
 *      confirmed as set up; DMARC recommended but not verified from this
 *      repository).
 *   3. `TURNSTILE_SECRET_KEY` — Pages environment variable/secret.
 *      Owner-confirmed as already set.
 *   4. The Turnstile SITE key (public, not secret) still needs to be
 *      supplied and wired into EnquiryForm.astro — pending in the v1.x
 *      decision log.
 *   5. (Recommended, optional) A KV namespace bound as
 *      `ENQUIRY_RATE_LIMIT` for distributed rate limiting across
 *      Cloudflare's edge — not yet configured; skipped honestly rather
 *      than blocking the release.
 * Until (1) exists, this endpoint validates and rejects spam correctly but
 * cannot actually deliver an email — it returns a truthful "not connected
 * yet" response rather than a false success.
 */
import {
  validateEnquiry,
  isHoneypotTripped,
  renderEmailBody,
  renderTrialAcknowledgement,
  attributionLabel,
  MULTI_VALUE_FIELDS,
  type EnquiryKind,
} from '../_lib/enquiry-validation.ts';
import { insertEnquiry, discardEnquiry, type AdmissionsDb } from '../_lib/admissions.ts';
import { mbIntakeBody, sendToPortal, PORTAL_KINDS, type IntakeEnv } from '../_lib/portal-intake.ts';

const SITE_ORIGIN = 'https://marlbridge.com';
const MAX_BODY_BYTES = 20_000;
const RATE_LIMIT_MAX_PER_HOUR = 5;

/** Public sender shown to visitors everywhere — see FALLBACK_EMAIL in
 * src/utils/forms/submit.ts, the single source for that address. Kept as
 * a literal here (rather than importing from the Astro-side module) since
 * this file is a standalone Cloudflare Function with its own build step. */
const ENQUIRY_SENDER = 'Marlbridge <hello@marlbridge.com>';

/** Private delivery inbox for enquiry notifications, confirmed by the
 * owner directly (v1.x decision log, WS1). Never shown to visitors —
 * distinct from ENQUIRY_SENDER, which is the public-facing address. Not a
 * secret (an email address is a routing decision, not a credential), so
 * it is safe to keep as a plain constant rather than an env var. */
export const ENQUIRY_RECIPIENT = 'noumanahmed1989@gmail.com';

/**
 * Checklist brief (11 Dec 2026) -- one stable reference per accepted
 * enquiry, e.g. MB-261211-7KQ4XP: the date (UTC) plus six random characters
 * from an alphabet without 0/O/1/I, so it can be read aloud or retyped. It
 * goes in the staff email (subject and body) and the JSON response, so
 * admissions can carry it into whatever records the booking.
 */
const ID_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export function newEnquiryId(now = new Date(), random: (n: number) => Uint8Array = (n) => crypto.getRandomValues(new Uint8Array(n))): string {
  const ymd = now.toISOString().slice(2, 10).replace(/-/g, '');
  const tail = [...random(6)].map((b) => ID_ALPHABET[b % ID_ALPHABET.length]).join('');
  return `MB-${ymd}-${tail}`;
}

function jsonResponse(status: number, body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex',
    },
  });
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('Origin');
  if (origin) return origin === SITE_ORIGIN;
  // Some legitimate same-origin form posts (no-JS fallback, some browsers)
  // omit Origin but always send Referer; fall back to that.
  // D-295 -- compare the parsed origin exactly; a prefix test would accept
  // https://marlbridge.com.example.org.
  const referer = request.headers.get('Referer');
  if (!referer) return false;
  try {
    return new URL(referer).origin === SITE_ORIGIN;
  } catch {
    return false;
  }
}

/**
 * D-295 -- reads the body with a hard byte cap. Content-Length alone can be
 * absent (chunked uploads), so the stream itself is counted and abandoned
 * once it passes MAX_BODY_BYTES. Returns null when the body is too large.
 */
async function readCappedBody(request: Request): Promise<Uint8Array | null> {
  if (!request.body) return new Uint8Array();
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      return null;
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) { out.set(c, offset); offset += c.byteLength; }
  return out;
}

async function verifyTurnstile(secretKey: string, token: string, ip: string | null): Promise<boolean> {
  try {
    const body = new URLSearchParams({ secret: secretKey, response: token });
    if (ip) body.set('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });
    const result = (await res.json()) as { success?: boolean };
    return Boolean(result.success);
  } catch {
    // Fail closed: if we cannot reach Turnstile, treat as unverified rather
    // than silently letting the submission through.
    return false;
  }
}

async function checkRateLimit(kv: KVLike | undefined, ip: string | null): Promise<boolean> {
  if (!kv || !ip) return true; // no binding configured yet — documented gap, not a false block
  const key = `enquiry:${ip}:${new Date().toISOString().slice(0, 13)}`; // per-IP, per-hour bucket
  const current = Number((await kv.get(key)) ?? '0');
  if (current >= RATE_LIMIT_MAX_PER_HOUR) return false;
  await kv.put(key, String(current + 1), { expirationTtl: 3600 });
  return true;
}

/**
 * Sends the enquiry via the Resend HTTP API (https://resend.com/docs/api-reference/emails/send-email).
 * Kept as a plain fetch() call rather than adding the `resend` npm
 * dependency, matching this project's established pattern of not pulling
 * in a new dependency for a single Cloudflare Function call (see the
 * earlier decision to hand-write Cloudflare binding types instead of
 * depending on @cloudflare/workers-types).
 *
 * Throws on any non-2xx response so the caller's existing try/catch
 * produces the honest 502 failure path already in place.
 */
async function sendViaResend(apiKey: string, opts: { subject: string; text: string; replyTo?: string; to?: string }): Promise<void> {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: ENQUIRY_SENDER,
      to: [opts.to ?? ENQUIRY_RECIPIENT],
      subject: opts.subject,
      text: opts.text,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
    }),
  });
  if (!res.ok) {
    throw new Error(`Resend API responded ${res.status}`);
  }
}

// Minimal local shape for the Cloudflare bindings this function may use,
// kept local rather than depending on @cloudflare/workers-types so this
// one file doesn't pull a new dependency into the project.
interface KVLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
}
interface Env extends IntakeEnv {
  TURNSTILE_SECRET_KEY?: string;
  ENQUIRY_RATE_LIMIT?: KVLike;
  RESEND_API_KEY?: string;
  /** D-561 -- the admissions log (D1, same database as the search-demand store). */
  DB?: AdmissionsDb;
}

export const onRequestPost = async (context: { request: Request; env: Env; waitUntil?: (work: Promise<unknown>) => void }): Promise<Response> => {
  const { request, env } = context;

  if (!isSameOrigin(request)) {
    return jsonResponse(403, { ok: false, message: 'Request rejected.' });
  }

  const contentLength = Number(request.headers.get('Content-Length') ?? '0');
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse(413, { ok: false, message: 'Submission too large.' });
  }

  const bodyBytes = await readCappedBody(request);
  if (bodyBytes === null) {
    return jsonResponse(413, { ok: false, message: 'Submission too large.' });
  }

  let form: FormData;
  try {
    form = await new Request(request.url, {
      method: 'POST',
      headers: { 'Content-Type': request.headers.get('Content-Type') ?? '' },
      body: bodyBytes as unknown as BodyInit,
    }).formData();
  } catch {
    return jsonResponse(400, { ok: false, message: 'Could not read submission.' });
  }

  if (isHoneypotTripped(form.get('website'))) {
    // Fake success — never signal detection to an automated submitter.
    return jsonResponse(200, { ok: true });
  }

  const kindValue = form.get('enquiryKind');
  const kind = (typeof kindValue === 'string' ? kindValue : '') as EnquiryKind;
  const raw: Record<string, unknown> = {};
  for (const [key, value] of form as unknown as Iterable<[string, FormDataEntryValue]>) {
    // D-551: checkbox groups (MULTI_VALUE_FIELDS) arrive once per ticked box; join them.
    if (MULTI_VALUE_FIELDS.has(key) && typeof raw[key] === 'string' && typeof value === 'string') raw[key] = `${raw[key]},${value}`;
    else raw[key] = value;
  }

  const result = validateEnquiry(kind, raw);
  if (!result.ok) {
    return jsonResponse(400, { ok: false, message: 'Please check the highlighted fields.', errors: result.errors });
  }

  const ip = request.headers.get('CF-Connecting-IP');

  const turnstileToken = form.get('cf-turnstile-response') as string | null;
  if (env.TURNSTILE_SECRET_KEY) {
    if (!turnstileToken || !(await verifyTurnstile(env.TURNSTILE_SECRET_KEY, turnstileToken, ip))) {
      return jsonResponse(400, { ok: false, message: 'Verification failed. Please try again.' });
    }
  }

  if (!(await checkRateLimit(env.ENQUIRY_RATE_LIMIT, ip))) {
    return jsonResponse(429, { ok: false, message: 'Too many submissions. Please try again later, or email us directly.' });
  }

  if (!env.RESEND_API_KEY) {
    // Truthful — matches the "not connected yet" message shape rather
    // than claiming success. See the required-configuration list in this
    // file's header comment and the v1.x decision log.
    return jsonResponse(503, {
      ok: false,
      message: 'Online enquiries are not connected yet. Please email hello@marlbridge.com.',
    });
  }

  const enquiryId = newEnquiryId();
  // D-561 -- the admissions log: every trial request gets a row (no personal
  // data) before the staff email goes, and loses it again if that email
  // fails, so the log never holds a request the visitor was told had failed.
  // A log failure never blocks the request: the email says it was not saved.
  let logged: boolean | undefined;
  if (kind === 'trial' && env.DB) {
    try {
      const d = result.data;
      logged = await insertEnquiry(env.DB, {
        enquiryId, createdAt: new Date().toISOString(), channel: 'form',
        course: d.course, qualification: d.qualification, board: d.board, format: d.format, country: d.country,
        source: d.source, resourceId: d.resourceId, placement: d.placement,
        attribution: attributionLabel(d) || 'unknown',
      });
    } catch (err) {
      console.error('admissions log insert failed', String((err as Error)?.message ?? err));
      logged = false;
    }
  }
  // D-570 -- the same enquiry to the portal's admissions list, after the staff email, whether or
  // not that email went. The visitor never waits for it (waitUntil) and never sees it fail.
  const toPortal = async (emailFailed: boolean) => {
    if (!(PORTAL_KINDS as readonly string[]).includes(kind)) return;
    const sending = sendToPortal(env, mbIntakeBody(kind, result.data, enquiryId, emailFailed));
    if (context.waitUntil) context.waitUntil(sending);
    else await sending;
  };
  try {
    const body = renderEmailBody(kind, result.data, { enquiryId, logged });
    const attribution = kind === 'trial' ? attributionLabel(result.data) : '';
    // Corrections are labelled distinctly (D-095, Flagship Dominance/Trust
    // programme) -- they have no `name` field, and the point of Section 9's
    // "distinguishable from tuition enquiries" requirement is exactly that
    // the owner's inbox should never confuse the two at a glance.
    const subject = kind === 'correction'
      ? `Marlbridge correction report — ${result.data.issueType ?? 'unspecified'}`
      : kind === 'trial'
        ? `Marlbridge trial request — ${result.data.name ?? 'unknown'}${result.data.subject ? ` — ${result.data.subject}` : ''}${attribution ? ` [${attribution}]` : ''} (${enquiryId})`
        : kind === 'schools'
          ? `Marlbridge schools interest — ${result.data.school ?? 'unknown'} (${result.data.country ?? 'unknown'})`
          : `Marlbridge enquiry — ${result.data.name ?? 'unknown'}`;
    await sendViaResend(env.RESEND_API_KEY, {
      subject,
      text: body,
      replyTo: typeof result.data.email === 'string' ? result.data.email : undefined,
    });
  } catch (err) {
    // A line in the Worker's logs for every enquiry whose staff email did not go: its reference,
    // its kind and the mail service's status, never what the family typed. Trial and contact
    // enquiries also reach the portal's admissions list, marked as having no email.
    console.error('enquiry email failed', JSON.stringify({ enquiryId, kind, portalCopy: (PORTAL_KINDS as readonly string[]).includes(kind), error: String((err as Error)?.message ?? err).slice(0, 200) }));
    if (logged && env.DB) await discardEnquiry(env.DB, enquiryId).catch(() => undefined);
    await toPortal(true);
    return jsonResponse(502, { ok: false, message: 'Something went wrong sending your enquiry. Please try again, or email us.' });
  }

  // D-330 -- the request is accepted once the staff notification above has
  // been accepted by Resend. Only then, and only for trial requests, the
  // family gets an acknowledgement. Its failure never turns an accepted
  // request into an error: the response just reports `acknowledged: false`,
  // and the page then says we will reply by email instead of claiming a copy
  // was sent. "Accepted by Resend" is not "arrived in the inbox"; the page
  // wording reflects that.
  let acknowledged = false;
  if (kind === 'trial' && typeof result.data.email === 'string') {
    try {
      const ack = renderTrialAcknowledgement(result.data);
      await sendViaResend(env.RESEND_API_KEY, { to: result.data.email, subject: ack.subject, text: ack.text, replyTo: 'hello@marlbridge.com' });
      acknowledged = true;
    } catch (err) {
      acknowledged = false;
      console.error('trial acknowledgement failed', JSON.stringify({ enquiryId, error: String((err as Error)?.message ?? err).slice(0, 200) }));
    }
  }
  await toPortal(false);
  return jsonResponse(200, kind === 'trial' ? { ok: true, acknowledged, enquiryId } : { ok: true });
};

export const onRequestGet = async (): Promise<Response> => jsonResponse(405, { ok: false, message: 'Method not allowed.' });
