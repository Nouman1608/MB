/**
 * D-561 -- one GA4 `trial_booked` event per confirmed booking, sent from the
 * server when admissions confirms the trial (never from a visitor's browser,
 * never for a WhatsApp click, never again on a reschedule).
 *
 * GA4 Measurement Protocol. Needs the GA4_API_SECRET Worker secret (GA4 >
 * Admin > Data streams > the web stream > Measurement Protocol API secrets);
 * without it nothing is sent and the admissions log stays the record of
 * bookings. "Once" is enforced by the log (claimBookingSend), not by GA4.
 *
 * Privacy: the event carries the enquiry ID (a random reference), the
 * checklist id and button, the channel and whether the enquiry's country was
 * the UK. No name, phone, email or message. The client_id is a fresh random
 * value per event, so the event is not joined to the visitor's browser or
 * to any analytics cookie, whatever they chose in the cookie banner.
 */
import type { AdmRecord } from './admissions.ts';

/** Same property as ConsentAnalytics.astro (src/data/site.ts). */
export const GA4_MEASUREMENT_ID = 'G-TB89R669JL';

export function bookingEventBody(rec: AdmRecord, clientId: string) {
  return {
    client_id: clientId,
    non_personalized_ads: true,
    events: [{
      name: 'trial_booked',
      params: {
        booking_id: rec.enquiry_id,
        channel: rec.channel,
        resource_id: rec.resource_id ?? 'none',
        placement: rec.placement ?? 'none',
        trial_source: rec.source ?? 'unknown',
        uk: rec.is_uk ? 'yes' : 'no',
        engagement_time_msec: 1,
      },
    }],
  };
}

/** Resolves true when GA4 accepted the request (2xx); never throws. */
export async function sendBookingEvent(apiSecret: string, rec: AdmRecord): Promise<boolean> {
  try {
    const clientId = `${crypto.getRandomValues(new Uint32Array(1))[0]}.${Math.floor(Date.now() / 1000)}`;
    const url = `https://www.google-analytics.com/mp/collect?measurement_id=${GA4_MEASUREMENT_ID}&api_secret=${encodeURIComponent(apiSecret)}`;
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(bookingEventBody(rec, clientId)) });
    return res.ok;
  } catch {
    return false;
  }
}
