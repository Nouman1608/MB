// Figure for OCR A Level Business H431, Technology: where technology is applied in operations.
import { table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-technology';

function stages() {
  const cols = [{ w: 180, bold: true }, { w: 330 }, { w: 330 }];
  const tb = table(30, 100, cols, [
    ['Stage', 'Technology', 'Effect'],
    ['Design', 'CAD; 3D printing for prototypes', 'Faster, cheaper development; easy changes'],
    ['Production', 'CAM; automation; robots', 'Higher output, consistent quality, less waste'],
    ['Stock and supply', 'Barcodes, radio-frequency tags, stock software', 'Real-time records, automatic reorders, supports JIT'],
    ['Quality', 'Sensors, cameras, machine data', 'Every item checked; faults predicted'],
    ['Selling and service', 'E-commerce, online booking, customer records, chat', 'Sales and service outside normal hours'],
    ['Management information', 'Sales and machine data', 'Better forecasting and capacity planning'],
  ], { size: 16, pad: 9 });
  const y = 100 + tb.h + 26;
  return fin('Where technology is applied in operations', [tb.svg], y, [
    'No technologies are named in the specification: use any that fit the case.',
    'In services, think of booking systems, self-service and records rather than robots.',
  ]);
}

export const figures = [
  { name: '01-where-applied', after: '## How technology is applied', svg: stages(),
    alt: 'Table of where technology is applied in operations. Design: CAD and 3D printing for prototypes give faster, cheaper development and easy changes. Production: CAM, automation and robots give higher output, consistent quality and less waste. Stock and supply: barcodes, radio-frequency tags and stock software give real-time records, automatic reorders and support just in time. Quality: sensors, cameras and machine data mean every item is checked and faults predicted. Selling and service: e-commerce, online booking, customer records and chat give sales and service outside normal hours. Management information: sales and machine data give better forecasting and capacity planning.',
    caption: 'Where technology is applied in operations and its effect at each stage.' },
];
