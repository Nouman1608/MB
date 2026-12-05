// Figure for OCR A Level Business H431, Services (productive quality): the four features of a service and what follows from each.
import { row, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-services-productive-quality';

function features() {
  const spec = (title, mean, cons) => ({ title, body: [mean, 'Consequence: ' + cons], tone: 'teal', size: 16, tsize: 20 });
  const W = 420;
  const r1 = row(20, 100, [W, W], [
    spec('Intangible', 'Cannot be touched or inspected beforehand.', 'customers rely on reputation and reviews.'),
    spec('Inseparable', 'Produced and consumed together.', 'staff behaviour is part of the product.'),
  ]);
  const r2 = row(20, 100 + r1.h + 20, [W, W], [
    spec('Variable', 'Quality depends on who delivers it and when.', 'hard to keep consistent.'),
    spec('Perishable', 'Cannot be stored.', 'unused capacity is lost revenue.'),
  ]);
  const y = 100 + r1.h + 20 + r2.h + 24;
  return fin('Four features of a service', [r1.svg, r2.svg], y, [
    'A service is an activity done for a customer where the benefit is the activity.',
    'Example: an empty seat is income that cannot be saved for later.',
  ]);
}

export const figures = [
  { name: '01-four-features', after: '## What a service is', svg: features(),
    alt: 'Four cards showing the features of a service and the consequence of each. Intangible: cannot be touched or inspected beforehand, so customers rely on reputation and reviews. Inseparable: produced and consumed together, so staff behaviour is part of the product. Variable: quality depends on who delivers it and when, so it is hard to keep consistent. Perishable: cannot be stored, so unused capacity is lost revenue.',
    caption: 'The four features of a service and what each means for the business.' },
];
