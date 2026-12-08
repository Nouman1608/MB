import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'oxfordaqa-igcse-pakistan-studies-9236-tropical-cyclones';
export const figures = H.figure({
  name: '01-formation-steps', after: "## How a cyclone forms",
  title: 'How a tropical cyclone forms', sub: 'Needs a warm sea (above about 26.5 °C) and low wind shear',
  alt: 'Six-step flow: warm sea evaporates water; warm moist air rises creating low pressure; condensation releases latent heat; air spirals inward anticlockwise; a calm eye and a violent eye wall form; over land or cool water the cyclone weakens.',
  caption: 'The six steps of cyclone formation in the northern hemisphere.',
}, (add) => {
  add((y) => H.flow(y, [
    { items: ['1. Warm sea heats the air; rapid evaporation'], tone: 'teal' },
    { items: ['2. Warm, moist air rises, leaving low pressure at the surface'], tone: 'teal' },
    { items: ['3. Condensation forms clouds and releases latent heat, so air rises faster'], tone: 'teal' },
    { items: ['4. Surface air spirals inward, anticlockwise in the northern hemisphere'], tone: 'teal' },
    { items: ['5. A calm eye forms; the eye wall has the strongest winds and rain'], tone: 'mustard' },
    { items: ['6. Over land or cool water it loses heat and moisture, and weakens'], tone: 'rust' },
  ], { x: 60, w: 780 }));
  add(H.note('Also needed: at least about 5 degrees from the equator (Coriolis effect), moist mid-level air and an existing disturbance.', 'white'));
});
