import { figure, row, banner, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-water-sources-and-supply-5014-2027';
const st = (n, title, body, style) => ({ title: `${n}. ${title}`, body: [body], tsize: 16, bsize: 16, style });
export const figures = [{
  name: '01-treatment-stages',
  after: '## Making water potable',
  alt: 'Four stages of water treatment in order: screening removes large floating objects, sedimentation lets suspended particles settle out in still tanks, filtration traps fine particles in sand and gravel, chlorination kills bacteria and other microorganisms. The result is potable water, which is safe to drink.',
  caption: 'Water treatment: screening, sedimentation, filtration and chlorination give potable (safe to drink) water.',
  svg: figure('Making water potable: four stages', null, [
    row([
      st(1, 'Screening', 'Removes large floating objects'),
      st(2, 'Sedimentation', 'Suspended particles settle out in still tanks'),
      st(3, 'Filtration', 'Sand and gravel trap fine particles'),
      st(4, 'Chlorination', 'Kills bacteria and other microorganisms'),
    ], { arrows: true, gap: 30 }),
    banner({ title: 'Potable water', body: ['Water that is safe to drink'], center: true, style: F.teal }),
  ]),
}];
