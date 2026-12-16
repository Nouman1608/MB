# Internal files: where they are now

On 16 December 2026 these were moved out of this public repository into the owner's private
repository `mb-internal`, with the same paths (audit 5.8.1):

- `docs/growth/` (growth plans, Search Console methodology and notes)
- `docs/business-decisions-register.md`
- `docs/audit/` (the audit files)

and, the same day, the working reports that sat at the top of this repository, also with the same
names there:

- `AUDIT-*.md` (14 content-fix reports) and `OWNER-DECISIONS-*.md` (3 reports)
- `SEO-FIX-MAP.md` and `SEO-FIX-REPORT.md`

Code comments and report messages that mention `docs/growth/...` refer to those files there.
Nothing the site's build or checks read was moved. `docs/decision-log.md` stays here, with personal
email addresses replaced by a description.

New internal notes of this kind (business plans, search data, audits, anything with personal
details) go into `mb-internal`, not here: this repository is public.
