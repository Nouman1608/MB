/**
 * D-286 -- optional revision emails: double opt-in subscription.
 *
 *   POST /api/subscribe               validate -> email a signed confirm link
 *   GET  /api/subscribe/confirm?t=    verify -> a page with one "confirm" button
 *   POST /api/subscribe/confirm?t=    verify -> add the contact in Resend
 *                                     -> 303 to /subscribe/confirmed/
 *   GET  /api/subscribe/unsubscribe?t=  verify -> a page with one button
 *   POST /api/subscribe/unsubscribe?t=  verify -> mark unsubscribed (the
 *                                     button, or a mail client's RFC 8058
 *                                     one-click request)
 *
 * Opening a link never changes anything. Mail scanners and link previews
 * open links in emails before the person sees them, so a link that acted on
 * GET could subscribe or unsubscribe someone who never clicked. The change
 * happens only when the button on the page is pressed (a POST).
 *
 * Nobody is added to a list until they click the confirmation link, and the
 * site says "subscribed" only after Resend accepted the contact. Until the
 * three settings below exist the endpoint answers 503 and the public form
 * stays hidden (src/data/newsletter.ts), so the feature cannot look like it
 * works when it does not:
 *   RESEND_API_KEY             (existing) sends the confirmation email
 *   RESEND_CONTACTS_API_KEY    a Resend key with full access (contacts)
 *   SUBSCRIBE_SIGNING_SECRET   a long random string that signs the links
 * Optional: RESEND_NEWSLETTER_SEGMENT_ID puts confirmed contacts in a segment.
 * Resend also needs two contact properties, `qualification` and `subjects`
 * (text), created before launch -- see docs/growth/newsletter-setup.md.
 *
 * This endpoint never sends a campaign. Campaigns are sent by a person from
 * Resend (Broadcasts), which adds its own unsubscribe link.
 */
import { validateSubscribe, isHoneypotTripped } from '../_lib/signup-validation.ts';
import { signToken, verifyToken } from '../_lib/signed-token.ts';
import { sendEmail, upsertContact, unsubscribeContact } from '../_lib/resend-client.ts';

const SITE_ORIGIN = 'https://marlbridge.com';
const CONFIRM_TTL_MS = 48 * 60 * 60 * 1000;
const UNSUB_TTL_MS = 5 * 365 * 24 * 60 * 60 * 1000;
const MAX_BODY_BYTES = 8_000;
const RATE_LIMIT_PER_HOUR = 5;

interface KVLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
}
export interface SubscribeEnv {
  RESEND_API_KEY?: string;
  RESEND_CONTACTS_API_KEY?: string;
  SUBSCRIBE_SIGNING_SECRET?: string;
  RESEND_NEWSLETTER_SEGMENT_ID?: string;
  TURNSTILE_SECRET_KEY?: string;
  ENQUIRY_RATE_LIMIT?: KVLike;
}

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const redirect = (path: string) => new Response(null, { status: 303, headers: { Location: `${SITE_ORIGIN}${path}`, 'Cache-Control': 'no-store' } });

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/**
 * The page a confirm or unsubscribe link opens: one sentence and one button.
 * The form has no action, so it posts back to this same address, signed
 * token included. The page is self-contained on purpose: no site scripts,
 * analytics or outside files, and no referrer, so the token in the address
 * bar is never sent anywhere else.
 */
function buttonPage(title: string, text: string, button: string): Response {
  const html = `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>${escapeHtml(title)} | Marlbridge</title>
<style>
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#0F2B4A;background:#F7F8FA;line-height:1.55}
main{max-width:32rem;margin:12vh auto 0;padding:2rem 1.5rem;background:#fff;border-top:4px solid #127F79;border-radius:4px}
.brand{margin:0 0 1rem;font-weight:700;letter-spacing:.02em}
h1{margin:0 0 .75rem;font-size:1.6rem;line-height:1.2}
p{margin:0 0 1.25rem}
button{font:inherit;font-weight:600;color:#fff;background:#0F2B4A;border:0;border-radius:4px;padding:.75rem 1.5rem;cursor:pointer}
button:focus-visible{outline:3px solid #127F79;outline-offset:2px}
.small{margin:1.5rem 0 0;font-size:.9rem;color:#4A5568}
a{color:#0F2B4A}
</style></head>
<body><main>
<p class="brand">Marlbridge</p>
<h1>${escapeHtml(title)}</h1>
<p>${escapeHtml(text)}</p>
<form method="post"><button type="submit" name="from" value="page">${escapeHtml(button)}</button></form>
<p class="small">Changed your mind? <a href="${SITE_ORIGIN}/">Go to marlbridge.com</a> and nothing changes.</p>
</main></body></html>`;
  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex',
      'Content-Security-Policy': `default-src 'none'; style-src 'unsafe-inline'; form-action 'self' ${SITE_ORIGIN}; base-uri 'none'; frame-ancestors 'none'`,
    },
  });
}

export const newsletterConfigured = (env: SubscribeEnv): boolean =>
  !!(env.RESEND_API_KEY && env.RESEND_CONTACTS_API_KEY && env.SUBSCRIBE_SIGNING_SECRET);

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('Origin');
  if (origin) return origin === SITE_ORIGIN;
  const referer = request.headers.get('Referer');
  return Boolean(referer && referer.startsWith(SITE_ORIGIN));
}

async function verifyTurnstile(secret: string, token: string, ip: string | null, fetchImpl: typeof fetch): Promise<boolean> {
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set('remoteip', ip);
    const res = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    return Boolean(((await res.json()) as { success?: boolean }).success);
  } catch {
    return false;
  }
}

async function rateLimited(kv: KVLike | undefined, ip: string | null): Promise<boolean> {
  if (!kv || !ip) return false; // fails open, like the enquiry limit (D-152)
  const key = `subscribe:${ip}:${new Date().toISOString().slice(0, 13)}`;
  const n = Number((await kv.get(key)) ?? '0');
  if (n >= RATE_LIMIT_PER_HOUR) return true;
  await kv.put(key, String(n + 1), { expirationTtl: 3600 });
  return false;
}

export async function onSubscribePost(ctx: { request: Request; env: SubscribeEnv; fetchImpl?: typeof fetch }): Promise<Response> {
  const { request, env } = ctx;
  const fetchImpl = ctx.fetchImpl ?? fetch;
  if (!newsletterConfigured(env)) return json(503, { ok: false, message: 'Revision emails are not available yet.' });
  if (!isSameOrigin(request)) return json(403, { ok: false, message: 'Request rejected.' });
  if (Number(request.headers.get('Content-Length') ?? '0') > MAX_BODY_BYTES) return json(413, { ok: false, message: 'Submission too large.' });

  let form: FormData;
  try { form = await request.formData(); } catch { return json(400, { ok: false, message: 'Could not read submission.' }); }
  if (isHoneypotTripped(form.get('website'))) return json(200, { ok: true, pending: true });

  const raw: Record<string, unknown> = { courses: form.getAll('courses') };
  for (const k of ['email', 'qualification', 'consent', 'source']) raw[k] = form.get(k) ?? undefined;
  const result = validateSubscribe(raw);
  if (!result.ok) return json(400, { ok: false, message: 'Please check the highlighted fields.', errors: result.errors });

  const ip = request.headers.get('CF-Connecting-IP');
  if (env.TURNSTILE_SECRET_KEY) {
    const token = form.get('cf-turnstile-response') as string | null;
    if (!token || !(await verifyTurnstile(env.TURNSTILE_SECRET_KEY, token, ip, fetchImpl))) {
      return json(400, { ok: false, message: 'Verification failed. Please try again.' });
    }
  }
  if (await rateLimited(env.ENQUIRY_RATE_LIMIT, ip)) return json(429, { ok: false, message: 'Too many attempts. Please try again later.' });

  const { email, qualification, courses } = result.data;
  const token = await signToken({ e: email, q: qualification, c: courses, exp: Date.now() + CONFIRM_TTL_MS }, env.SUBSCRIBE_SIGNING_SECRET!);
  const confirmUrl = `${SITE_ORIGIN}/api/subscribe/confirm?t=${encodeURIComponent(token)}`;
  try {
    await sendEmail(env.RESEND_API_KEY!, {
      to: [email],
      subject: 'Confirm your Marlbridge revision emails',
      text: [
        'Please confirm that you want revision emails from Marlbridge.',
        '',
        `Open this link and press the button to confirm: ${confirmUrl}`,
        '',
        'You will receive occasional practice questions, explanations and links to free resources for the qualification and subjects you chose. You can unsubscribe from any email.',
        '',
        'If you did not ask for this, ignore this email and you will not be added. The link expires in 48 hours.',
        '',
        'Marlbridge — marlbridge.com',
      ].join('\n'),
    }, fetchImpl);
  } catch {
    return json(502, { ok: false, message: 'We could not send the confirmation email. Please try again later.' });
  }
  return json(200, { ok: true, pending: true });
}

export async function onSubscribeConfirm(ctx: { request: Request; env: SubscribeEnv; fetchImpl?: typeof fetch }): Promise<Response> {
  const { request, env } = ctx;
  if (!newsletterConfigured(env)) return redirect('/subscribe/error/');
  const t = new URL(request.url).searchParams.get('t') ?? '';
  const p = await verifyToken<{ e: string; q: string; c: string[]; exp: number }>(t, env.SUBSCRIBE_SIGNING_SECRET!);
  if (!p) return redirect('/subscribe/error/?reason=expired');
  if (request.method !== 'POST') {
    return buttonPage(
      'Confirm your revision emails',
      `Press the button to start Marlbridge revision emails to ${p.e}. You can unsubscribe from any email.`,
      'Yes, send me revision emails',
    );
  }
  try {
    await upsertContact(env.RESEND_CONTACTS_API_KEY!, {
      email: p.e,
      segmentId: env.RESEND_NEWSLETTER_SEGMENT_ID || undefined,
      // The visitor's own choices, so emails can be matched to them. These two
      // contact properties must exist in Resend first (docs/growth/newsletter-setup.md).
      properties: { qualification: p.q, subjects: p.c.join(',') },
    }, ctx.fetchImpl ?? fetch);
  } catch {
    return redirect('/subscribe/error/');
  }
  // A short "you're subscribed" note carrying this person's own unsubscribe
  // link. Best effort: the subscription already succeeded, so a failure here
  // does not turn it into an error.
  try {
    const unsub = await signToken({ e: p.e, exp: Date.now() + UNSUB_TTL_MS }, env.SUBSCRIBE_SIGNING_SECRET!);
    const unsubUrl = `${SITE_ORIGIN}/api/subscribe/unsubscribe?t=${encodeURIComponent(unsub)}`;
    await sendEmail(env.RESEND_API_KEY!, {
      to: [p.e],
      subject: 'You are subscribed to Marlbridge revision emails',
      text: [
        'Thank you for confirming. You will receive occasional practice questions, explanations and links to free resources.',
        '',
        `Unsubscribe at any time: ${unsubUrl}`,
        '',
        'Marlbridge — marlbridge.com',
      ].join('\n'),
      headers: { 'List-Unsubscribe': `<${unsubUrl}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
    }, ctx.fetchImpl ?? fetch);
  } catch { /* see comment above */ }
  return redirect('/subscribe/confirmed/?s=1');
}

export async function onUnsubscribe(ctx: { request: Request; env: SubscribeEnv; fetchImpl?: typeof fetch }): Promise<Response> {
  const { request, env } = ctx;
  if (!env.RESEND_CONTACTS_API_KEY || !env.SUBSCRIBE_SIGNING_SECRET) return redirect('/subscribe/error/');
  const t = new URL(request.url).searchParams.get('t') ?? '';
  const p = await verifyToken<{ e: string; exp: number }>(t, env.SUBSCRIBE_SIGNING_SECRET);
  if (!p) return redirect('/subscribe/error/?reason=link');
  if (request.method !== 'POST') {
    return buttonPage(
      'Unsubscribe from revision emails?',
      `Press the button and no more Marlbridge revision emails will go to ${p.e}.`,
      'Unsubscribe',
    );
  }
  // The page's button sends from=page and the person is shown a page. A mail
  // client's one-click request (RFC 8058: body "List-Unsubscribe=One-Click")
  // gets an empty 204, which is all it needs.
  let fromPage = false;
  try { fromPage = (await request.formData()).get('from') === 'page'; } catch { /* one-click or empty body */ }
  try {
    await unsubscribeContact(env.RESEND_CONTACTS_API_KEY, p.e, ctx.fetchImpl ?? fetch);
  } catch {
    return redirect('/subscribe/error/');
  }
  return fromPage ? redirect('/subscribe/unsubscribed/') : new Response(null, { status: 204 });
}
