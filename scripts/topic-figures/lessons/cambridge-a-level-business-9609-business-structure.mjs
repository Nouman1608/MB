import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-business-structure');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-eight-forms',
  table({ title: 'Eight forms of business ownership', head: ['Form', 'Liability', 'Control', 'Best suited to'], widths: [190, 190, 220, 240], size: 15,
    rows: [
      ['Sole trader', 'Unlimited', 'Full', 'Low-risk, small-scale work'],
      ['Partnership', 'Unlimited (usually)', 'Shared', 'Professional services pooling skills'],
      ['Private limited company', 'Limited', 'Kept by family or founders', 'Growing firms needing protection'],
      ['Public limited company', 'Limited', 'Spread among many shareholders', 'Large-scale expansion'],
      ['Franchise', "Depends on the franchisee's own form", "Limited by franchisor's rules", 'Entering a market with a proven brand'],
      ['Co-operative', 'Often limited, depending on registration', 'Members, often one vote each', 'Member benefit rather than profit'],
      ['Joint venture', 'Depends on the structure', 'Shared', 'A specific project needing combined resources'],
      ['Social enterprise', 'Depends on the legal form', 'Varies', 'A social or environmental mission'],
    ],
    take: 'Justify a recommendation with five questions: risk, finance needed, control wanted, aims and expertise.', takeHead: 'Appropriateness' }),
  'A table of the eight forms of ownership: sole trader, partnership, private limited company, public limited company, franchise, co-operative, joint venture and social enterprise, with the liability, control and best-suited use of each.',
  'Eight forms of ownership compared on liability, control and what each suits best.',
  '## 1.2.2 Choosing a form of ownership');
