/**
 * D-570 -- a copy of each accepted enquiry goes to the school's portal, where it appears in the
 * admissions list. Server to server, after the staff email, never in the visitor's way. Does
 * nothing until PORTAL_INTAKE_URL and PORTAL_INTAKE_SECRET are set.
 */
import { readable } from './enquiry-validation.ts';

const SITE = 'mb';

/** The enquiry kinds that become admissions. School interest and correction reports do not. */
export const PORTAL_KINDS = ['trial', 'student', 'tutoring'] as const;

export interface IntakeEnv {
  /** The portal's intake address, e.g. https://.../api/intake/leads */
  PORTAL_INTAKE_URL?: string;
  /** Shared with the portal, at least 32 characters. Never in the repository. */
  PORTAL_INTAKE_SECRET?: string;
}

export interface IntakeBody {
  enquiryId: string;
  site: typeof SITE;
  [field: string]: unknown;
}

const clip = (value: string | undefined, max: number): string | undefined => (value ? value.slice(0, max) : undefined);

const base64url = (bytes: Uint8Array): string => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

/** A 60-second HS256 pass for one enquiry, checked by the portal (backend/src/utils/leadIntake.ts there) */
export async function signIntakePass(secret: string, enquiryId: string, nowSeconds: number): Promise<string> {
  const encode = (part: unknown) => base64url(new TextEncoder().encode(JSON.stringify(part)));
  const unsigned = `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ iss: `web-${SITE}`, aud: 'lead-intake', jti: enquiryId, iat: nowSeconds, exp: nowSeconds + 60 })}`;
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(unsigned));
  return `${unsigned}.${base64url(new Uint8Array(signature))}`;
}

/** Off until both settings exist */
export function intakeSettings(env: IntakeEnv): { url: string; secret: string } | null {
  const url = env.PORTAL_INTAKE_URL?.trim() ?? '';
  const secret = env.PORTAL_INTAKE_SECRET?.trim() ?? '';
  return url.startsWith('https://') && secret.length >= 32 ? { url, secret } : null;
}

/**
 * Sends one enquiry to the portal, with one more try if the portal is slow or down. It never
 * throws: the staff email is the fallback, so a failure is only logged (no personal data).
 */
export async function sendToPortal(env: IntakeEnv, body: IntakeBody, timeoutMs = 4000): Promise<void> {
  const settings = intakeSettings(env);
  if (!settings) return;
  let failure = '';
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const pass = await signIntakePass(settings.secret, body.enquiryId, Math.floor(Date.now() / 1000));
      const response = await fetch(settings.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-intake-pass': pass },
        body: JSON.stringify(body),
        // A redirect would take the family's details somewhere else
        redirect: 'manual',
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (response.ok) return;
      failure = `status ${response.status}`;
      // Refused (bad secret, bad data, too many): asking again would get the same answer
      if (response.status < 500) break;
    } catch (error) {
      failure = String((error as Error)?.name ?? 'error');
    }
  }
  console.error('portal intake failed', body.enquiryId, failure);
}

/** The validated enquiry as the portal's intake expects it */
export function mbIntakeBody(kind: string, data: Record<string, string>, enquiryId: string, emailFailed: boolean, now = new Date()): IntakeBody {
  const board = data.board === 'not-sure' ? undefined : data.board === 'college-board' ? 'ap' : data.board;
  const said = (field: string, max: number) => (data[field] ? clip(readable(field, data[field]), max) : undefined);
  return {
    enquiryId,
    site: SITE,
    kind: kind === 'trial' ? 'trial' : 'enquiry',
    submittedAt: now.toISOString(),
    name: clip(data.name, 200),
    phone: clip(data.phone, 40),
    phoneCodeMissing: data.phone ? !/^\s*(\+|00)/.test(data.phone) : undefined,
    email: clip(data.email, 255),
    country: clip(data.country, 100),
    level: said('qualification', 200),
    board,
    subjects: clip(data.subject, 300),
    format: said('format', 40),
    availability: said('availability', 300),
    teacher: said('teacher', 150),
    message: clip(data.message, 5000),
    emailFailed: emailFailed || undefined,
    source: {
      page: kind === 'trial' ? `trial/${data.source ?? 'unknown'}` : kind === 'tutoring' ? 'tutoring' : 'contact',
      course: clip(data.course, 200),
      resourceId: clip(data.resourceId, 100),
      placement: clip(data.placement, 40),
    },
  };
}
