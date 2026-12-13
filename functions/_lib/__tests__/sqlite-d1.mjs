// Test helper (no tests of its own): a D1-shaped wrapper around node:sqlite
// with the admissions migration applied, so the admissions SQL, CHECKs and
// trigger run for real in plain `node --test`.
import { readFileSync } from 'node:fs';

export async function admissionsTestDb() {
  let DatabaseSync;
  try {
    ({ DatabaseSync } = await import('node:sqlite'));
  } catch {
    return null; // Node without node:sqlite: callers skip
  }
  const raw = new DatabaseSync(':memory:');
  raw.exec(readFileSync(new URL('../../../migrations/admissions/0001_init.sql', import.meta.url), 'utf8'));
  const plain = (row) => (row ? { ...row } : null);
  const db = {
    prepare(sql) {
      const st = raw.prepare(sql);
      const make = (args) => ({
        bind: (...a) => make(a),
        run: async () => ({ meta: { changes: Number(st.run(...args).changes) } }),
        first: async () => plain(st.get(...args)),
        all: async () => ({ results: st.all(...args).map(plain) }),
      });
      return make([]);
    },
  };
  return { db, raw };
}
