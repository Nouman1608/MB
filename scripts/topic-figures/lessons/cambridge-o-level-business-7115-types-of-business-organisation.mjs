import { C, compare2 } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-types-of-business-organisation';
export const figures = [{
  name: '01-unincorporated-v-limited',
  svg: compare2('Unincorporated business v limited company',
    { head: 'Sole trader or partnership', fill: '#f3d9c8', edge: C.rust, rows: [
      ['Legal identity', 'No separate legal identity from its owners'],
      ['Debts', 'Owners personally responsible: unlimited liability'],
      ['If an owner leaves or dies', 'Sole trader: not as the same business. Partnership: usually has to be re-formed']] },
    { head: 'Private or public limited company', fill: C.tealLight, edge: C.tealDark, rows: [
      ['Legal identity', 'Separate legal entity: owns assets and signs contracts in its own name'],
      ['Debts', 'Owners can lose only the money invested in shares: limited liability'],
      ['If an owner leaves or dies', 'The company continues; shares pass to someone else']] },
    { foot: 'Limited liability limits what owners lose; it does not stop the business failing.' }),
  alt: 'Two columns compare unincorporated businesses with limited companies. A sole trader or partnership has no separate legal identity and unlimited liability, and a sole trader does not continue as the same business while a partnership usually has to be re-formed. A limited company is a separate legal entity with limited liability and continues when an owner leaves or dies.',
  caption: 'Limited liability limits what owners lose, but does not stop the business failing.',
  after: '## Four questions that separate the forms',
}];
