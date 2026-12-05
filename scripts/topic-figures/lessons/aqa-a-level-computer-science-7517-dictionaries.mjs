// Dictionary operations traced one statement at a time (revision notes 4.2.7). States are produced by running the operations on a Map.
import assert from 'node:assert/strict';
import { tableFig } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-dictionaries';
export const keys = ['ant', 'bee', 'overwritten'];

const d = new Map();
const show = (m) => '{' + [...m].map(([k, v]) => `'${k}': ${v}`).join(', ') + '}';
const rows = [['Statement', 'Dictionary afterwards']];
rows.push(['d = {}', show(d)]);
d.set('ant', 6); rows.push(['d["ant"] = 6', show(d)]);
d.set('bee', 6); rows.push(['d["bee"] = 6', show(d) + '   (values may repeat)']);
d.set('ant', 8); rows.push(['d["ant"] = 8', show(d) + '   (overwritten, still one \'ant\')']);
d.delete('bee'); rows.push(['del d["bee"]', show(d)]);
const got = d.has('bee') ? d.get('bee') : 0;
assert.equal(got, 0); assert.equal(d.size, 1);
rows.push(['d.get("bee", 0)', 'Returns 0; dictionary unchanged']);
assert.equal(rows[2][1], "{'ant': 6}"); assert.equal(rows[4][1].startsWith("{'ant': 8, 'bee': 6}"), true); assert.equal(rows[5][1], "{'ant': 8}");
export const figures = [{
  name: '01-dictionary-trace',
  after: '## Operations',
  svg: tableFig('Tracing dictionary operations', [260, 580], rows, { size: 19, aligns: ['l', 'l'], foot: ['len(d) is now 1. Writing d["bee"] at this point would raise a KeyError.'] }),
  alt: 'Trace of dictionary statements. d = {} gives {}. d["ant"] = 6 gives {ant: 6}. d["bee"] = 6 gives {ant: 6, bee: 6}, values may repeat. d["ant"] = 8 gives {ant: 8, bee: 6}, overwritten, still one ant. del d["bee"] gives {ant: 8}. d.get("bee", 0) returns 0 and the dictionary is unchanged. len(d) is now 1.',
  caption: 'Dictionary operations traced one statement at a time: keys are unique, so storing under an existing key overwrites.',
}];
