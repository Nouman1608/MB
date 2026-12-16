/**
 * Pure, framework-agnostic enquiry-form validation and sanitization.
 *
 * Deliberately has zero dependency on the Cloudflare Workers runtime (no
 * `Request`/`env`/KV/etc.) so it can be unit-tested with plain Node — see
 * functions/api/__tests__/enquiry-validation.test.mjs. functions/api/
 * enquiry.ts (the actual Pages Function) imports this and adds the
 * runtime-specific concerns (headers, KV rate limiting, Turnstile, email
 * dispatch) around it.
 */
import { TRIAL_TEACHERS } from './trial-teachers.ts';
import { individualTrial, programmeBoard, isStudyPage } from './trial-selection.ts';
import { DIAL_CODES, DIAL_OTHER, hasInternationalPrefix, joinPhone } from './dial-codes.ts';


export type EnquiryKind = 'student' | 'tutoring' | 'school' | 'schools' | 'trial' | 'correction';

/**
 * D-551 (owner, 29 Nov 2026) -- the For Schools register-interest form
 * (`schools`, English /schools/ page). The values a school can tick under
 * "What does your school need?". Anything else is dropped. The older
 * `school` kind stays for the translated /ar/ /ur/ /bn/ schools pages and
 * for a cached English page that still posts it.
 */
export const SCHOOL_NEEDS = [
  'exam-year-revision', 'teacher-cover', 'cohort-online-classes', 'resources-licence', 'other',
] as const;
export const SCHOOL_NEED_LABEL: Record<(typeof SCHOOL_NEEDS)[number], string> = {
  'exam-year-revision': 'Revision classes for an exam year',
  'teacher-cover': 'Teacher cover for a subject',
  'cohort-online-classes': 'Online classes for a cohort',
  'resources-licence': 'Licence to adapt study resources',
  other: 'Other',
};
/**
 * Fields a form may send more than once (checkboxes). The handler joins the
 * repeated values with commas before validation; every other field keeps
 * its last value, as before.
 */
export const MULTI_VALUE_FIELDS: ReadonlySet<string> = new Set(['needs']);

/**
 * Section 9 of the Flagship Dominance/Trust programme brief (2026-08-31,
 * D-095) asks for a corrections/error-report system "distinguishable from
 * tuition enquiries." Rather than build a second, parallel form-handling
 * pipeline, `correction` reuses this exact same validated, spam-hardened
 * endpoint (same-origin check, honeypot, Turnstile, rate limiting, Resend
 * delivery) as its own EnquiryKind, with its own field set below and its
 * own subject line (functions/api/enquiry.ts) and GA4 event name (a plain
 * `report_correction` custom event, NOT `generate_lead` -- a correction
 * report is not a sales lead, and no new GA4 KEY event is starred here
 * without the owner's explicit approval, matching this repo's established
 * practice for whatsapp_click, D-080).
 */
const ISSUE_TYPES = [
  'Wrong subject, board or qualification shown',
  'Outdated or incorrect syllabus information',
  'Factual error in the content',
  'Broken link or missing content',
  'Something else',
] as const;

/**
 * The exact field set EnquiryForm.astro renders for each kind. Anything
 * submitted outside this allowlist is silently dropped before it ever
 * reaches the email body — a payload cannot smuggle extra fields in.
 */
const FIELDS_BY_KIND: Record<EnquiryKind, { required: string[]; optional: string[] }> = {
  // v1.x CLOSURE WS4 -- reduced to the approved five fields (name, email,
  // phone, country, message). program/subject/level/format were removed
  // from student and tutoring enquiries; visitors are asked in the
  // message hint to mention programme, board, subject and level there
  // instead. The school-partnership form is deliberately NOT reduced --
  // school/role are organisation-identifying fields a school enquiry
  // genuinely needs, not enrolment metadata (see the note above
  // FIELDS_BY_KIND).
  // Audit round 3 (owner, 25 Nov 2026): the contact form's phone is
  // required, with a country code, as on the trial form. `phone` stays in the
  // optional list so the generic "This field is required." check does not run
  // first; checkTrialPhone() below makes it compulsory (PHONE_REQUIRED_KINDS).
  student: {
    required: ['name', 'email', 'country', 'message'],
    optional: ['phone', 'phoneCountry'],
  },
  tutoring: {
    required: ['name', 'email', 'country', 'message'],
    optional: ['phone'],
  },
  school: {
    required: ['name', 'school', 'role', 'email', 'country', 'message'],
    optional: ['phone'],
  },
  // D-551 -- register interest (English /schools/). Role, phone and message
  // are optional; the phone, when given, needs a country code (checked
  // below, as on the trial form). `needs` is the ticked checkboxes, joined
  // with commas; a school must tick at least one or write a message.
  schools: {
    required: ['school', 'name', 'email', 'country'],
    optional: ['role', 'phone', 'phoneCountry', 'needs', 'message'],
  },
  // D-286 (2026-09-23, owner brief of that date) -- the trial request is
  // structured again. This deliberately REVERSES the v1.x CLOSURE WS1
  // five-field rule for the trial kind ONLY (student, tutoring and school
  // are unchanged): the owner asked for qualification, exam board (with
  // "Not sure"), subject, group / one-to-one preference (with "Help me
  // decide"), country, time zone, preferred availability, contact details
  // and an OPTIONAL message. Every structured value is checked against an
  // allow-list or a strict pattern below (TRIAL_RULES), so nothing a client
  // invents reaches the email as trusted data.
  //
  // `message` stays accepted and can stand in for the structured choice:
  // a request needs EITHER a subject OR a message. That keeps the
  // translated /ar/ /ur/ /bn/ trial pages, which still use the five-field
  // form, working unchanged.
  //
  // D-291 (2026-09-23, owner request after seeing the live form) -- the
  // visible form was shortened: no qualification dropdown, no time zone,
  // and the subject is typed by the student. `qualification` survives only
  // as a hidden value filled from ?course / ?program, and `timezone` stays
  // allow-listed so an older cached page still submits cleanly.
  trial: {
    // Every trial requires a phone. Email is optional in all languages.
    required: ['name', 'country'],
    optional: ['email', 'phone', 'phoneCountry', 'programme', 'qualification', 'board', 'subject', 'course', 'tier', 'format', 'timezone', 'availability', 'teacher', 'source', 'resourceId', 'placement', 'studyPage', 'message'],
  },
  // Deliberately NOT name/phone/country -- a correction report is not a
  // tuition enquiry and shouldn't ask for enrolment-shaped fields. pageUrl
  // is auto-captured client-side (CorrectionForm.astro) but still a real,
  // editable, required field so it degrades honestly if JS is off.
  correction: {
    required: ['pageUrl', 'issueType', 'description'],
    optional: ['email'],
  },
};

/** D-286 -- allowed values for the structured trial fields. */
export const TRIAL_QUALIFICATIONS = ['igcse', 'o-level', 'gcse', 'as-level', 'a-level', 'ib-myp', 'ib-dp', 'ap', 'ielts', 'sat', 'not-sure'] as const;
export const TRIAL_BOARDS = ['cambridge', 'edexcel', 'aqa', 'ocr', 'oxfordaqa', 'ib', 'college-board', 'not-sure'] as const;
export const TRIAL_FORMATS = ['group', 'one-to-one', 'help-me-decide'] as const;
/**
 * Audit round 3, owner decision D2 (25 Nov 2026): the English trial form asks
 * first whether the trial is for school subjects or for IELTS. IELTS has no
 * exam board and no subject list, so an IELTS request skips both questions
 * and needs neither (validateEnquiry below).
 */
const isExamPrep = (value?: string): value is 'ielts' | 'sat' => value === 'ielts' || value === 'sat';
export const TRIAL_PROGRAMMES = ['subjects', 'ielts', 'sat'] as const;
export const TRIAL_AVAILABILITY = [
  'weekday-morning', 'weekday-afternoon', 'weekday-evening',
  'weekend-morning', 'weekend-afternoon', 'weekend-evening',
] as const;
export const TRIAL_SOURCES = ['home', 'header', 'trial-page', 'teacher', 'tuition-page', 'hub', 'diagnostic', 'resource', 'planner', 'practice', 'program', 'pricing', 'region', 'other'] as const;
/**
 * Checklist invitations (owner brief, 11 Dec 2026). `source` says the kind of
 * page (resource); these say WHICH resource and which of its two invitations.
 * The URL carries them as ?resource_id= and ?placement=; the form posts them
 * as resourceId and placement. A value outside these lists is dropped (the
 * request is still accepted, with the attribution left unknown).
 * The copy for each id lives in src/data/checklist-invites.ts.
 */
export const TRIAL_RESOURCE_IDS = ['aqa-7405-checklist'] as const;
export type TrialResourceId = (typeof TRIAL_RESOURCE_IDS)[number];
export const TRIAL_PLACEMENTS = ['top', 'bottom'] as const;
/** Short attribution names admissions sees, e.g. "AQA 7405 checklist / top". */
export const TRIAL_RESOURCE_LABEL: Record<TrialResourceId, string> = {
  'aqa-7405-checklist': 'AQA 7405 checklist',
};
/** "AQA 7405 checklist / top", or "" when no known resource is attributed. */
export function attributionLabel(data: Record<string, string>): string {
  const rid = data.resourceId as TrialResourceId | undefined;
  if (!rid || !Object.hasOwn(TRIAL_RESOURCE_LABEL, rid)) return '';
  return data.placement ? `${TRIAL_RESOURCE_LABEL[rid]} / ${data.placement}` : TRIAL_RESOURCE_LABEL[rid];
}

const TRIAL_RULES: Record<string, (v: string) => boolean> = {
  qualification: (v) => (TRIAL_QUALIFICATIONS as readonly string[]).includes(v),
  board: (v) => (TRIAL_BOARDS as readonly string[]).includes(v),
  format: (v) => (TRIAL_FORMATS as readonly string[]).includes(v),
  programme: (v) => (TRIAL_PROGRAMMES as readonly string[]).includes(v),
  course: (v) => /^[a-z0-9-]{2,20}\/[a-z0-9-]{2,20}\/[a-z0-9-]{2,60}$/.test(v),
  timezone: (v) => /^[A-Za-z_+\-/0-9: ]{2,60}$/.test(v),
  availability: (v) => v.split(',').every((x) => (TRIAL_AVAILABILITY as readonly string[]).includes(x.trim())),
  // D-330: must name a real teacher profile (TRIAL_TEACHERS), not just look like a slug.
  teacher: (v) => /^[a-z0-9-]{3,60}$/.test(v) && Object.hasOwn(TRIAL_TEACHERS, v),
  source: (v) => (TRIAL_SOURCES as readonly string[]).includes(v),
  studyPage: isStudyPage,
  tier: (v) => ['Core', 'Extended', 'Foundation', 'Higher'].includes(v),
  resourceId: (v) => (TRIAL_RESOURCE_IDS as readonly string[]).includes(v),
  placement: (v) => (TRIAL_PLACEMENTS as readonly string[]).includes(v),
  subject: (v) => v.length <= 300,
  // D-466: the phone field's country-code select (ISO id, or "other").
  phoneCountry: (v) => v === DIAL_OTHER || DIAL_CODES.some((d) => d.id === v),
};

/**
 * D-295 -- short single-line trial fields are capped well below the general
 * limit. `subject` is deliberately not here: D-286/D-292 allow up to 300
 * characters and report a friendly error above that.
 */
const SHORT_FIELDS = new Set(['phone', 'phoneCountry', 'programme', 'timezone', 'availability', 'course', 'teacher', 'source', 'resourceId', 'placement', 'role', 'needs']);
const SHORT_FIELD_LENGTH = 200;

/**
 * A person's name, a country and an email address are short, and the name and country are
 * repeated in the acknowledgement email the visitor receives, so they are capped tightly (16
 * December 2026; they used to share the general 2,000-character limit).
 */
const NAME_FIELDS = new Set(['name', 'country']);
export const NAME_FIELD_LENGTH = 100;
const EMAIL_FIELD_LENGTH = 254;

const MAX_FIELD_LENGTH = 2000;
const MAX_MESSAGE_LENGTH = 5000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Strips characters that could be used for email-header injection (CRLF,
 * other control characters) from any field that could end up in an email
 * header or a header-adjacent context, trims whitespace, and caps length.
 * Applied to every field, not just the ones we expect to be short, since
 * an attacker controls what's actually submitted regardless of what the
 * form's HTML asks for.
 */
export function sanitizeField(value: unknown, maxLength = MAX_FIELD_LENGTH, keepLineBreaks = false): string {
  if (typeof value !== 'string') return '';
  if (keepLineBreaks) {
    // D-295 -- long free-text fields (message, description) only ever go
    // into the plain-text email BODY, never a header, so their line breaks
    // are kept for readability. Every other control character is still
    // stripped, and more than two blank lines in a row are collapsed.
    // eslint-disable-next-line no-control-regex
    const body = value.replace(/\r\n?/g, '\n').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    return body.slice(0, maxLength);
  }
  // eslint-disable-next-line no-control-regex
  const stripped = value.replace(/[\r\n\x00-\x08\x0B\x0C\x0E-\x1F]/g, ' ').trim();
  return stripped.slice(0, maxLength);
}

/**
 * The enquiry kinds whose phone number is compulsory, with a country code:
 * every trial request (D-517) and, since audit round 3 (owner, 25 Nov 2026),
 * the contact form (kind `student`, English and translated). Tutoring and
 * school enquiries keep an optional phone.
 */
export const PHONE_REQUIRED_KINDS: readonly EnquiryKind[] = ['trial', 'student'];

/**
 * D-517 -- the trial form's phone rule, in one place (also used for the
 * contact form, PHONE_REQUIRED_KINDS). Returns the message to
 * show, or null when the number is acceptable.
 *
 * A number is well formed when it holds only digits, spaces and the usual
 * separators ( + - . ( ) ), is at most 30 characters and has at least 7
 * digits: the same test the form runs in the browser. It must also carry a
 * country code, either from the form's country-code select or typed in front
 * of the number (+ or 00). `phoneCountry` has already been checked against
 * the allow-list (TRIAL_RULES); an unknown value arrives here as undefined.
 */
const PHONE_RE = /^\+?[\d\s\-().]{7,30}$/;
export function checkTrialPhone(phone: string | undefined, phoneCountry: string | undefined): string | null {
  if (!phone) return 'Please enter a phone or WhatsApp number.';
  if (!PHONE_RE.test(phone) || phone.replace(/\D/g, '').length < 7) {
    return 'Please enter a valid phone or WhatsApp number: digits only, at least 7 of them.';
  }
  if (hasInternationalPrefix(phone)) return null;
  if (phoneCountry === DIAL_OTHER) return 'Please type your number with its country code, starting with +.';
  if (!phoneCountry) return 'Please choose your country code, or type your number with its country code, starting with +.';
  return null;
}

/** Fields whose line breaks are preserved (body-only, never headers). */
const MULTILINE_FIELDS = new Set(['message', 'description']);

export interface ValidationSuccess {
  ok: true;
  data: Record<string, string>;
}
export interface ValidationFailure {
  ok: false;
  errors: Record<string, string>;
}

/**
 * `honeypotValue` is the value of a hidden field real users never see or
 * fill in (see the `website` field added to EnquiryForm.astro). A non-empty
 * value means an automated submission — the caller should return a fake
 * success response rather than a rejection, so the bot doesn't learn the
 * honeypot was detected and adapt.
 */
export function isHoneypotTripped(honeypotValue: unknown): boolean {
  return typeof honeypotValue === 'string' && honeypotValue.trim().length > 0;
}

export function validateEnquiry(
  kind: EnquiryKind,
  raw: Record<string, unknown>,
): ValidationSuccess | ValidationFailure {
  // D-295 -- own-property check, so a kind such as '__proto__' or
  // 'constructor' is rejected cleanly instead of crashing the handler.
  if (typeof kind !== 'string' || !Object.hasOwn(FIELDS_BY_KIND, kind)) {
    return { ok: false, errors: { kind: 'Unrecognised enquiry type.' } };
  }
  const spec = FIELDS_BY_KIND[kind];

  const errors: Record<string, string> = {};
  const data: Record<string, string> = {};

  for (const field of [...spec.required, ...spec.optional]) {
    const maxLength = field === 'message' ? MAX_MESSAGE_LENGTH
      : NAME_FIELDS.has(field) ? NAME_FIELD_LENGTH
        : field === 'email' ? EMAIL_FIELD_LENGTH
          : SHORT_FIELDS.has(field) ? SHORT_FIELD_LENGTH : MAX_FIELD_LENGTH;
    const clean = sanitizeField(raw[field], maxLength, MULTILINE_FIELDS.has(field));
    if (spec.required.includes(field) && clean.length === 0) {
      errors[field] = 'This field is required.';
      continue;
    }
    if (clean.length > 0) data[field] = clean;
  }

  if (data.email && !EMAIL_RE.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (kind === 'trial') {
    for (const [field, ok] of Object.entries(TRIAL_RULES)) {
      if (data[field] !== undefined && !ok(data[field])) {
        // An out-of-list value is a tampered or stale client: drop it rather
        // than reject the whole request, except where the visitor must fix it.
        if (field === 'format') errors[field] = 'Please choose one of the listed options.';
        else if (field === 'subject') errors[field] = 'Please keep the subjects under 300 characters.';
        else delete data[field];
      }
    }
    // D2 (audit round 3): "IELTS" chosen on the form, or a stale page that
    // sent only the hidden qualification from ?program=ielts. Choosing
    // "School subjects" overrides an IELTS value carried over from a link.
    // A placement means nothing without the resource it belongs to.
    if (!data.resourceId) delete data.placement;
    if (data.programme === 'ielts' || data.programme === 'sat') data.qualification = data.programme;
    else if (data.programme === 'subjects' && isExamPrep(data.qualification)) delete data.qualification;
    delete data.programme;
    const examPrep = isExamPrep(data.qualification);
    if (examPrep) {
      delete data.board;
      delete data.course;
      delete data.subject;
    } else if (data.subject) {
      const expected = programmeBoard(data.qualification || '');
      if (expected && (!data.board || data.board === 'not-sure')) data.board = expected;
      if (expected && expected !== data.board) delete data.qualification;
      if (data.board === 'college-board') data.qualification = 'ap';
      if (data.board === 'ib' && !['ib-dp', 'ib-myp'].includes(data.qualification)) delete data.qualification;
      if (data.course) {
        const [board, level] = data.course.split('/');
        if (board !== data.board || level !== data.qualification) delete data.course;
      }
      if (individualTrial(data.board || '', data.course || '', data.subject)) {
        if (data.format === 'group') errors.format = 'This course is one-to-one only. Please choose one-to-one.';
        else data.format = 'one-to-one';
      }
    }
    if (!data.course) delete data.tier;
    if (!examPrep && !data.subject && !data.message && !errors.subject) {
      errors.subject = 'Please tell us which subjects you need help with.';
    }
    // D-438/D-439 (owner, 5 Nov 2026) relax D-293: on the English structured
    // form subjects, name, phone/WhatsApp and country are compulsory; email is
    // optional. A missing board or format means "Not sure" / "Help me decide".
    // The translated five-field forms send a message instead of a subject.
    // An IELTS request comes from the English structured form, so it follows
    // the same rule (email optional), with no board.
    if (data.subject || examPrep) {
      if (!data.board && !examPrep) data.board = 'not-sure';
      if (!data.format && !errors.format) data.format = 'help-me-decide';
    }
  }

  // D-517 (owner, 22 Nov 2026): a phone number with a country code is
  // compulsory on EVERY trial form, the translated five-field ones included.
  // Audit round 3 (owner, 25 Nov 2026): on the contact form too.
  if (PHONE_REQUIRED_KINDS.includes(kind)) {
    if (data.phoneCountry !== undefined && !TRIAL_RULES.phoneCountry(data.phoneCountry)) delete data.phoneCountry;
    const phoneError = checkTrialPhone(data.phone, data.phoneCountry);
    if (phoneError) errors.phone = phoneError;
    else if (data.phoneCountry && data.phoneCountry !== DIAL_OTHER) {
      // D-466: join the selected country code and the number, so the team
      // always gets an international number.
      const joined = joinPhone(data.phoneCountry, data.phone);
      if (joined) data.phone = joined;
    }
    delete data.phoneCountry;
  }

  // D-551 -- schools register interest: optional phone, but a number that is
  // given must carry a country code (same rule and joining as the trial form).
  if (kind === 'schools') {
    if (data.phoneCountry !== undefined && !TRIAL_RULES.phoneCountry(data.phoneCountry)) delete data.phoneCountry;
    if (data.phone) {
      const phoneError = checkTrialPhone(data.phone, data.phoneCountry);
      if (phoneError) errors.phone = phoneError;
      else if (data.phoneCountry && data.phoneCountry !== DIAL_OTHER) {
        const joined = joinPhone(data.phoneCountry, data.phone);
        if (joined) data.phone = joined;
      }
    }
    delete data.phoneCountry;
    if (data.needs !== undefined) {
      const picked = [...new Set(data.needs.split(',').map((x) => x.trim()))]
        .filter((x) => (SCHOOL_NEEDS as readonly string[]).includes(x));
      if (picked.length > 0) data.needs = SCHOOL_NEEDS.filter((x) => picked.includes(x)).join(',');
      else delete data.needs;
    }
    if (!data.needs && !data.message && !errors.message) {
      errors.needs = 'Please tick what your school needs, or tell us in the message.';
    }
  }

  if (kind === 'correction' && data.issueType && !(ISSUE_TYPES as readonly string[]).includes(data.issueType)) {
    errors.issueType = 'Please choose one of the listed issue types.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }
  return { ok: true, data };
}

export const CORRECTION_ISSUE_TYPES = ISSUE_TYPES;

const KIND_LABEL: Record<EnquiryKind, string> = {
  student: 'Student / parent enquiry',
  tutoring: 'Tutoring enquiry',
  school: 'School enquiry',
  schools: 'School register-interest form',
  trial: 'Free trial class request',
  correction: 'Correction report (not a tuition enquiry)',
};

const FIELD_LABEL: Record<string, string> = {
  name: 'Name', school: 'School', role: 'Role', email: 'Email', phone: 'Phone',
  country: 'Country', message: 'Message',
  qualification: 'Qualification', board: 'Exam board', subject: 'Subjects',
  availability: 'Preferred times', course: 'Course id', format: 'Group or one-to-one',
  timezone: 'Time zone', teacher: 'Teacher asked for', source: 'Came from',
  resourceId: 'Resource', placement: 'Resource invitation',
  studyPage: 'Original study page', tier: 'Exam tier',
  pageUrl: 'Page', issueType: 'Issue type', description: 'What looks wrong',
  needs: 'What the school needs',
};

/** Plain-text email body. Every value was already sanitized by validateEnquiry. */
/** D-286 -- readable values for the structured trial fields in the owner's email. */
const VALUE_LABEL: Record<string, Record<string, string>> = {
  qualification: { igcse: 'IGCSE', 'o-level': 'O Level', gcse: 'GCSE', 'as-level': 'AS Level', 'a-level': 'A Level', 'ib-myp': 'IB MYP', 'ib-dp': 'IB Diploma', ap: 'AP (Advanced Placement)', ielts: 'IELTS', sat: 'SAT', 'not-sure': 'Not sure' },
  board: { cambridge: 'Cambridge', edexcel: 'Pearson Edexcel', aqa: 'AQA', ocr: 'OCR', oxfordaqa: 'OxfordAQA', ib: 'IB', 'college-board': 'College Board (AP)', 'not-sure': 'Not sure' },
  format: { group: 'Group classes', 'one-to-one': 'One-to-one', 'help-me-decide': 'Help me decide' },
  resourceId: { 'aqa-7405-checklist': 'AQA A Level Chemistry revision checklist (7405)' },
  placement: { top: 'Top of the checklist', bottom: 'End of the checklist' },
};
export const readable = (field: string, value: string): string => {
  if (field === 'needs') return value.split(',').map((x) => SCHOOL_NEED_LABEL[x.trim() as keyof typeof SCHOOL_NEED_LABEL] ?? x.trim()).join(', ');
  if (field === 'availability') return value.split(',').map((x) => x.trim().replace('-', ' ')).join(', ');
  // D-330: the staff email names the teacher, and flags it as a preference.
  if (field === 'teacher') return Object.hasOwn(TRIAL_TEACHERS, value) ? `${TRIAL_TEACHERS[value]} (preference, not yet checked for availability)` : value;
  return VALUE_LABEL[field]?.[value] ?? value;
};

export function renderEmailBody(kind: EnquiryKind, data: Record<string, string>, meta: { enquiryId?: string; logged?: boolean } = {}): string {
  if (!Object.hasOwn(FIELDS_BY_KIND, kind)) return '';
  const spec = FIELDS_BY_KIND[kind];
  const lines = [`${KIND_LABEL[kind]} via marlbridge.com`, ''];
  // Checklist brief (11 Dec 2026): the enquiry ID and the attribution go first,
  // so admissions can copy both into the booking record as they are.
  if (meta.enquiryId) lines.push(`Enquiry ID: ${meta.enquiryId}`);
  if (kind === 'trial') lines.push(`Attribution: ${attributionLabel(data) || 'unknown'}`);
  // D-561 -- where admissions confirms, reschedules and marks it attended.
  if (meta.logged === true && meta.enquiryId) lines.push(`Admissions log: https://marlbridge.com/admin/admissions/?id=${meta.enquiryId}`);
  if (meta.logged === false) lines.push('Admissions log: NOT saved (the log could not be reached). This email is the only record.');
  if (meta.enquiryId || kind === 'trial') lines.push('');
  for (const field of [...spec.required, ...spec.optional]) {
    if (data[field]) lines.push(`${FIELD_LABEL[field] ?? field}: ${readable(field, data[field])}`);
  }
  if (kind === 'trial') lines.push('', 'This is a request for a free trial class, not a confirmed booking.');
  return lines.join('\n');
}

export const ALLOWED_FIELDS_BY_KIND = FIELDS_BY_KIND;

/**
 * D-330 (2026-09-25) -- the acknowledgement emailed to the family after the
 * staff notification for a trial request has been accepted by the email
 * provider. Plain text only (values were sanitized by validateEnquiry and go
 * into the body, never a header except the family's own address as `to`).
 *
 * It restates only what the family entered, says plainly that nothing is
 * booked, and gives the response commitment and the correction routes. It
 * never states a teacher, time or price as agreed: those come from a person.
 */
// D-346: 8am to 11pm every day. Must equal PRICING_TERMS.enquiryResponse.summary
// (src/data/pricing.ts); a unit test checks they match.
export const ACK_RESPONSE_SUMMARY = 'We reply to WhatsApp messages within an hour, between 8am and 11pm Pakistan time every day, and to email enquiries the same day.';
export const ACK_WHATSAPP = '+92 323 9149918';
export function renderTrialAcknowledgement(data: Record<string, string>): { subject: string; text: string } {
  const lines: string[] = [];
  const firstName = (data.name ?? '').split(' ')[0] || 'there';
  lines.push(`Hello ${firstName},`, '');
  lines.push('Thank you. We have received your request for a free trial class with Marlbridge.');
  // Audit round 3 (item 15): the form has no time-zone field; the time is set from the country given.
  lines.push('Next, we will match you with a specialist teacher and confirm a time with you, in the time zone of the country you gave.', '');
  lines.push('What you asked for:');
  const rows: [string, string][] = [
    ['Programme', data.qualification ? readable('qualification', data.qualification) : ''],
    ['Subjects', data.subject ?? ''],
    ['Exam tier', data.tier ?? ''],
    ['Exam board', data.board ? readable('board', data.board) : ''],
    ['Group or one-to-one', data.format ? readable('format', data.format) : ''],
    ['Teacher preference', data.teacher && Object.hasOwn(TRIAL_TEACHERS, data.teacher) ? `${TRIAL_TEACHERS[data.teacher]} (we will tell you honestly whether they have room at your level and time)` : ''],
    ['Preferred times', data.availability ? readable('availability', data.availability) : ''],
    ['Country', data.country ?? ''],
  ];
  for (const [label, value] of rows) if (value) lines.push(`- ${label}: ${value}`);
  lines.push('', 'What happens next:');
  lines.push(`- ${ACK_RESPONSE_SUMMARY}`);
  lines.push('- We will propose a teacher and a time, with the date and time shown in the time zone of the country you gave. The class is only booked once you have agreed.');
  lines.push('- The trial class is free, and there is no obligation to continue afterwards.', '');
  lines.push(`Need to change something? Reply to this email, or message us on WhatsApp at ${ACK_WHATSAPP}.`, '');
  lines.push('Marlbridge', 'https://marlbridge.com', '');
  lines.push('You are receiving this because this email address was entered in the free trial form on marlbridge.com. If that was not you, you can ignore this message; nothing further will be sent unless you reply.');
  return { subject: 'We have received your free trial request - Marlbridge', text: lines.join('\n') };
}
