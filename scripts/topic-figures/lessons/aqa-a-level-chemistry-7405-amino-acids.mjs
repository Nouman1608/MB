// Figure for AQA A-level Chemistry 7405, Amino acids: cation, zwitterion and anion forms.
import { C, t, tc, arrow, finish, pnl, rect } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-amino-acids';
function fig() {
  const o = []; pnl(o, 110, 470, 'Three forms of an amino acid H₂N–CH(R)–COOH');
  const rows = [
    { y: 225, name: 'Cation', when: 'in acid solution', f: '^+^H₃N–CH(R)–COOH', chg: 'overall 1+' },
    { y: 355, name: 'Zwitterion', when: 'solid, near neutral', f: '^+^H₃N–CH(R)–COO^−^', chg: 'overall 0 (both + and −)' },
    { y: 485, name: 'Anion', when: 'in alkaline solution', f: 'H₂N–CH(R)–COO^−^', chg: 'overall 1−' },
  ];
  rows.forEach((r, i) => {
    o.push(rect(70, r.y - 48, 760, 96, i === 1 ? '#e3efe2' : C.tealLight, C.tealDark, 2.5, 12));
    o.push(t(90, r.y - 8, r.name, { size: 21, weight: 700, fill: C.tealDark }));
    o.push(t(90, r.y + 20, r.when, { size: 16, fill: C.muted }));
    o.push(t(330, r.y + 8, r.f, { size: 26, weight: 700 }));
    o.push(t(330, r.y + 36, r.chg, { size: 15, fill: C.muted }));
  });
  // arrows from the zwitterion to the other forms
  o.push(arrow(740, 307, 740, 277, { w: 4 })); o.push(t(750, 270, '', {}));
  o.push(arrow(740, 403, 740, 433, { w: 4 }));
  o.push(t(655, 292, '+ H^+^', { size: 17, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(t(655, 422, '+ OH^−^', { size: 17, weight: 700, anchor: 'end', fill: C.rust }));
  return finish(o, 580, 'Amino acids: cation, zwitterion and anion', ['Acid: –COO^−^ takes H^+^. Alkali: –NH₃^+^ loses H^+^ to OH^−^, forming water. In the zwitterion the –NH₃^+^ and –COO^−^ groups are charged; R carries no charge.']);
}
export const figures = [{ name: '01-three-forms', after: '## The zwitterion', svg: fig(),
  alt: 'The three forms of an amino acid. In acid solution the cation H3N+-CH(R)-COOH has overall charge 1+. The zwitterion H3N+-CH(R)-COO- is found in the solid and near neutral and has overall charge 0. In alkaline solution the anion H2N-CH(R)-COO- has overall charge 1-. Adding H+ to the zwitterion gives the cation; adding OH- gives the anion.',
  caption: 'Amino acid forms: cation in acid (1+), zwitterion (0), anion in alkali (1−).' }];
