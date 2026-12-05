import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-physical-safety';
export const figures = [fig({
  name: '01-hazard-cause-prevention', after: '## Heavy equipment falling and injuring people',
  title: 'Four hazards: causes and prevention',
  alt: 'A table of four physical safety hazards with their causes and prevention. Electrocution: drink spilled into equipment, or touching a live cable; prevent with no drinks near computers, replacing damaged cables, not opening cases while connected, a residual current breaker. Fire: overloaded sockets or equipment overheating; prevent by not overloading sockets, not daisy-chaining extension leads, keeping vents clear, ventilation, a CO2 fire extinguisher and smoke detectors. Tripping: cables trailing across floors; prevent with cable ducts or covers and routing cables along walls. Heavy equipment falling: weak or unstable desks, equipment overhanging the edge, stacking; prevent with sturdy desks and equipment well back from the edge.',
  caption: 'Electrocution, fire, tripping and falling equipment: the causes and the ways to prevent each.',
}, () => tableBody([150, 320, 390], ['Hazard', 'Causes', 'Prevention'], [
  ['Electrocution', 'Drink spilled into a computer, keyboard or socket; touching a live cable (insulation damaged, worn or cut; case opened while plugged in)', 'No drinks near computers; check and replace damaged cables; do not open cases while connected; residual current breaker (RCB); keep cables away from water'],
  ['Fire', 'Overloaded socket (too many devices or extension leads plugged into each other); equipment overheating (blocked vents, dust, failed fans, poor ventilation)', 'Do not overload sockets; never daisy-chain extension leads; keep vents clear and dust-free; ventilation or air conditioning; switch off when not in use; CO2 fire extinguisher; smoke detectors'],
  ['Tripping', 'Cables trailing across floors and walkways', 'Cable ducts or covers; route cables along walls or under desks; tie cables together; use wireless connections; put desks near sockets'],
  ['Heavy equipment falling', 'Weak or unstable desks; equipment overhanging the edge; stacking; equipment pulled off by a trip over its cable', 'Strong, sturdy desks; equipment well back from the edge; desks large enough; no stacking; secure brackets for mounted equipment'],
], { size: 14 }))];
