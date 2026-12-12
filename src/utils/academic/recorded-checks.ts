// Use the same dated reports and last-record-wins order as academic-review-ledger.mjs.
const outcomes = {
  VERIFIED: 'Checked',
  VERIFIED_AFTER_CORRECTION: 'Checked after corrections',
  PARTIAL_UNVERIFIABLE: 'Partial check — some claims could not be verified',
  ISSUES_OPEN: 'Check recorded with unresolved issues',
};

interface Report {
  meta: { date: string };
  results: { slug: string; outcome: keyof typeof outcomes }[];
}

const reports = import.meta.glob<Report>('../../../docs/reports/academic-review/pending-review-*.json', {
  eager: true,
  import: 'default',
});

export const recordedChecks = new Map<string, { date: string; label: string }>();
for (const file of Object.keys(reports).sort()) {
  const { meta, results } = reports[file];
  for (const { slug, outcome } of results) {
    recordedChecks.set(slug, { date: meta.date, label: outcomes[outcome] ?? 'Check recorded' });
  }
}
