import { figure, row, label, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-formation-of-rocks-5014-2027';
const s = (title, body, style) => ({ title, body, tsize: 16, bsize: 15, style });
export const figures = [{
  name: '01-rock-cycle-processes',
  after: '## The rock cycle: processes in order',
  alt: 'The sedimentary order of rock cycle processes: weathering, erosion, transportation, deposition, sedimentation, compaction, cementation. Crystallisation makes igneous rock from cooling magma or lava; melting turns rock to magma; metamorphism under heat and/or pressure makes metamorphic rock.',
  caption: 'The eight rock cycle processes. Seven act in order to make sedimentary rock; crystallisation makes igneous rock.',
  svg: figure('The rock cycle processes in order', null, [
    label('Sedimentary rock: seven processes in order', { size: 19, fill: '#7a3a14' }),
    row([
      s('1. Weathering', 'Breakdown of rock where it is'),
      s('2. Erosion', 'Removal of the broken material'),
      s('3. Transportation', 'Carrying by rivers, wind, ice or the sea'),
      s('4. Deposition', 'Dropping when the agent loses energy'),
    ], { arrows: true, gap: 30 }),
    row([
      s('5. Sedimentation', 'Settling and build-up of sediment in layers'),
      s('6. Compaction', 'Squeezing by the weight above; water pushed out'),
      s('7. Cementation', 'Minerals crystallise between grains and glue them'),
      { title: 'Sedimentary rock', body: ['For example limestone, sandstone, shale'], tsize: 17, bsize: 15, style: F.cream },
    ], { arrows: true, gap: 30 }),
    label('Other routes needed to read a rock cycle diagram', { size: 19, fill: '#7a3a14' }),
    row([
      s('Crystallisation', 'Minerals form as magma or lava cools, making igneous rock', F.rust),
      s('Melting', 'Rock to magma', F.plain),
      s('Metamorphism', 'Heat and/or pressure makes metamorphic rock', F.teal),
    ]),
  ]),
}];
