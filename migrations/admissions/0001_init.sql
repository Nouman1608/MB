-- migrations/admissions/0001_init.sql
--
-- D-561 (owner, 13 Dec 2026) -- the admissions log: one row per trial
-- enquiry, keyed by the enquiry ID the site gives every accepted request
-- (MB-YYMMDD-XXXXXX), so admissions can confirm, reschedule and mark trials
-- attended, and the owner can count them by month and by source.
--
-- Lives in the existing D1 database bound as DB (mb-search-demand), so no
-- new database or binding is needed. NOT applied by the code: run once,
--   npx wrangler d1 execute mb-search-demand --remote --file=migrations/admissions/0001_init.sql
-- Until it is applied the enquiry form still works (the email is the
-- primary record) and the staff email says the log entry was not saved.
--
-- NO PERSONAL DATA. Names, phone numbers, email addresses and the free-text
-- message (the topic) stay in the staff email only. A row holds the course,
-- format, the country as typed on the enquiry (the brief's test for "UK
-- student"), the original attribution and the booking status.

CREATE TABLE IF NOT EXISTS admissions_enquiries (
  enquiry_id      TEXT PRIMARY KEY,                 -- MB-YYMMDD-XXXXXX
  created_at      TEXT NOT NULL,                    -- ISO 8601 UTC
  channel         TEXT NOT NULL CHECK (channel IN ('form', 'whatsapp')),
  course          TEXT,                             -- e.g. aqa/a-level/chemistry
  qualification   TEXT,
  board           TEXT,
  format          TEXT,                             -- as requested: one-to-one / group / help-me-decide
  country         TEXT,                             -- as supplied on the enquiry
  is_uk           INTEGER NOT NULL DEFAULT 0 CHECK (is_uk IN (0, 1)),
  -- Original attribution. Never changed after insert (trigger below).
  source          TEXT,                             -- TRIAL_SOURCES value, e.g. resource
  resource_id     TEXT,                             -- e.g. aqa-7405-checklist
  placement       TEXT CHECK (placement IS NULL OR placement IN ('top', 'bottom', 'whatsapp')),
  attribution     TEXT NOT NULL,                    -- e.g. "AQA 7405 checklist / top", or "unknown"
  -- Booking. A booking exists once confirmed_at is set; it is set once.
  status          TEXT NOT NULL DEFAULT 'requested'
                  CHECK (status IN ('requested', 'confirmed', 'attended', 'no_show', 'cancelled')),
  trial_at        TEXT,                             -- agreed trial start, ISO 8601 UTC
  booking_ref     TEXT,                             -- optional reference in another tool
  confirmed_at    TEXT,
  attended_at     TEXT,
  closed_at       TEXT,                             -- no_show / cancelled
  reschedule_count INTEGER NOT NULL DEFAULT 0,
  ga_booking_sent_at TEXT,                          -- GA4 trial_booked sent (at most once)
  updated_at      TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_adm_created ON admissions_enquiries(created_at);
CREATE INDEX IF NOT EXISTS idx_adm_confirmed ON admissions_enquiries(confirmed_at);
CREATE INDEX IF NOT EXISTS idx_adm_attended ON admissions_enquiries(attended_at);
CREATE INDEX IF NOT EXISTS idx_adm_resource ON admissions_enquiries(resource_id, is_uk);

-- The original attribution (and when/where/how the enquiry arrived) cannot
-- be changed by confirming, rescheduling or marking attendance -- or by any
-- later UPDATE at all.
CREATE TRIGGER IF NOT EXISTS admissions_attribution_immutable
BEFORE UPDATE OF enquiry_id, created_at, channel, country, is_uk, source, resource_id, placement, attribution
ON admissions_enquiries
BEGIN
  SELECT RAISE(ABORT, 'admissions: the original enquiry and its attribution cannot be changed');
END;

-- Audit trail: every admissions action, in order.
CREATE TABLE IF NOT EXISTS admissions_events (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  enquiry_id  TEXT NOT NULL REFERENCES admissions_enquiries(enquiry_id),
  at          TEXT NOT NULL,
  action      TEXT NOT NULL,                        -- created / confirm / reschedule / attended / no_show / cancel
  trial_at    TEXT,
  detail      TEXT                                  -- short staff note; no personal data
);
CREATE INDEX IF NOT EXISTS idx_adm_events_enquiry ON admissions_events(enquiry_id);
