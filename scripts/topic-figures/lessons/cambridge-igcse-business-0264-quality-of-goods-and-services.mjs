// Cambridge IGCSE Business 0264, 4.5 Quality of goods and services: control versus assurance (notes comparison; "choose when" rows from the lesson table).
import { C } from '../style.mjs';
import { tableRows, finish } from './_cambridge-igcse-commerce-helpers.mjs';

export const slug = 'cambridge-igcse-business-0264-quality-of-goods-and-services';
function fig() {
  const o = [];
  const y = tableRows(o, ['', 'Quality control', 'Quality assurance'], [170, 315, 315], [
    ['Idea', 'Check products to find and remove faults', 'Organise every stage to prevent faults'],
    ['When', 'After production, or at checkpoints', 'Throughout the process, from suppliers to delivery'],
    ['Who', 'Inspectors or supervisors', 'Every employee'],
    ['Methods', 'Inspecting finished items or a sample; testing', 'Training; set procedures and checklists; choosing and checking suppliers'],
    ['Choose when', 'Small workshop, simple products; tight budget and no time to retrain staff', 'Food or medicine; services; costly rejects; brand built on reliability'],
  ], { y0: 110, size: 16 });
  return finish(o, y, 'Quality control or quality assurance?', ['Many businesses use both approaches.', ['Even with assurance, some final checks are sensible; justify the choice from the situation.', { fill: C.tealDark }]]);
}
export const figures = [
  { name: '01-control-vs-assurance', after: '## Choosing between control and assurance', svg: fig(),
    alt: 'Table comparing quality control and quality assurance. Control checks products to find and remove faults, after production or at checkpoints, by inspectors or supervisors, by inspecting finished items or a sample. Assurance organises every stage to prevent faults, throughout the process, by every employee, through training, procedures, checklists and supplier checks. Choose control for a small workshop with simple products or a tight budget. Choose assurance for food or medicine, services, costly rejects or a brand built on reliability.',
    caption: 'Control detects faults at the end; assurance prevents them at every stage.' },
];
