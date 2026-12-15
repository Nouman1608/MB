/**
 * Checklist trial invitations (owner brief, 11 Dec 2026).
 *
 * A printable checklist can carry its own trial invitation: copy at the top
 * and the end of the page, a stable resource id the trial form and the
 * enquiry email carry through, and the defaults the trial form applies when a
 * visitor arrives from one of those two links. Only the checklists listed
 * here change; every other checklist keeps the generic tuition prompt.
 *
 * The resource ids must also be in TRIAL_RESOURCE_IDS
 * (functions/_lib/enquiry-validation.ts), which the server uses as its
 * allow-list; scripts/audit-trial-sources.mjs checks every built /trial/
 * link's resource_id and placement against it.
 *
 * Nothing here is personal data: every value is authored in this file.
 */
import type { TrialResourceId } from '../../functions/_lib/enquiry-validation';

export interface ChecklistInvite {
  resourceId: TrialResourceId;
  /** board/qualification/subject, as used by ?course= on the trial form. */
  course: string;
  /** Checklist page <h1>. */
  heading: string;
  /** Checklist page introduction under the heading. */
  intro: string;
  printLabel: string;
  top: { heading: string; body: string; button: string; note: string; ukLink: { label: string; href: string } };
  bottom: { heading: string; body: string; button: string; whatsappLabel: string };
  /** Editable WhatsApp prefill for the checklist's WhatsApp link (authored, never visitor data). */
  whatsappText: string;
  /** What admissions records for an enquiry that arrived by that WhatsApp message. */
  whatsappSourceLabel: string;
  /** Trial form defaults for arrivals from either invitation. */
  form: { heading: string; format: 'one-to-one' | 'group'; messageLabel: string; messagePlaceholder: string };
}

export const CHECKLIST_INVITES: Record<string, ChecklistInvite> = {
  'aqa/a-level/chemistry': {
    resourceId: 'aqa-7405-checklist',
    course: 'aqa/a-level/chemistry',
    heading: 'AQA A Level Chemistry revision checklist (7405)',
    intro: 'Work through the 34 topics and mark the ones you want to practise. Print the checklist or save it as a PDF to use during revision.',
    printLabel: 'Print or save as PDF',
    top: {
      heading: 'Which topic would you like help with?',
      body: 'Bring a topic such as Hess’s law or buffers to a free one-to-one Chemistry trial. Work through an AQA-style question with a teacher and see how to improve your answer.',
      button: 'Request my free AQA Chemistry trial',
      note: 'For UK students, we’ll agree a time with you in UK time.',
      ukLink: { label: 'See UK fees and lesson times', href: '/uk/' },
    },
    bottom: {
      heading: 'Which topic did you mark for more practice?',
      body: 'Bring it to a free one-to-one trial and work through a question with a Chemistry teacher.',
      button: 'Request my free AQA Chemistry trial',
      whatsappLabel: 'Prefer WhatsApp? Tell us your topic.',
    },
    whatsappText: 'Hi Marlbridge, I found the AQA A Level Chemistry revision checklist (7405) and would like a free trial. The topic I’d like help with is ___.',
    whatsappSourceLabel: 'AQA 7405 checklist / WhatsApp',
    form: {
      heading: 'Your free AQA A Level Chemistry trial (7405)',
      format: 'one-to-one',
      messageLabel: 'Which Chemistry topic would you like to practise?',
      messagePlaceholder: 'e.g. Hess’s law, buffers, or a question you got stuck on',
    },
  },
};

/** The trial link for one invitation: existing course + source params, plus the resource id and placement. */
export function checklistTrialHref(invite: ChecklistInvite, placement: 'top' | 'bottom'): string {
  return `/trial/?course=${encodeURIComponent(invite.course)}&source=resource&resource_id=${invite.resourceId}&placement=${placement}`;
}

/** Trial-form view of the invites, keyed by resource id (what the form's script needs, nothing more). */
export const TRIAL_FORM_RESOURCES = Object.fromEntries(
  Object.values(CHECKLIST_INVITES).map((i) => [i.resourceId, { course: i.course, ...i.form }]),
);
