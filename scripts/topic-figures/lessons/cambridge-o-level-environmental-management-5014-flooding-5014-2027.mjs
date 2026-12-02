import { figure, row, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-flooding-5014-2027';
export const figures = [{
  name: '01-causes-by-mechanism',
  after: '## Causes of flooding (6.3.1)',
  alt: 'Causes of flooding sorted by mechanism: water arrives faster, the channel holds less, water collects, more water, and the sea rises, each with its named causes.',
  caption: 'Flood causes sorted by mechanism, using the named causes in the syllabus.',
  svg: figure('Flood causes sorted by mechanism', null, [
    row([
      { title: 'Water arrives faster', body: ['Land relief (steep slopes): rain runs off quickly', 'Saturated soil: no room left for infiltration', 'Compacted soil: pores closed, so infiltration is slow', 'Deforestation: no interception or root uptake', 'Agricultural practices: ploughing downslope, overgrazing, machinery, drained wetlands', 'Urbanisation: impermeable surfaces; drains send water straight to rivers'], bullets: true, style: F.teal, bsize: 16 },
    ]),
    row([
      { title: 'Channel holds less', body: ['Soil erosion: sediment deposited in the river bed'], style: F.cream, bsize: 16 },
      { title: 'Water collects', body: ['Land relief (low, flat land): floodplains and deltas fill first'], style: F.blue, bsize: 16 },
      { title: 'More water', body: ['Climate change: extreme weather events bring more intense rain and storms'], style: F.blue, bsize: 16 },
    ]),
    row([
      { title: 'Sea rises', body: ['Climate change: sea-level rise exposes low coasts', 'Storm surges: low pressure and wind push sea onshore', 'Tsunamis: displaced sea water floods the coast'], bullets: true, style: F.rust, bsize: 16 },
    ]),
  ]),
}];
