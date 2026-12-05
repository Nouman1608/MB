// Cambridge IGCSE Biology 0610 7.1: sources and importance of the nutrients.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'diet';
export const facts = ['bread, rice', 'butter', 'oranges', 'oily fish', 'milk, cheese', 'red meat', 'haemoglobin', 'wholemeal bread'];
export const figures = [{
  name: '01-sources', after: '## The seven nutrient groups',
  svg: grid('Nutrients: sources and importance', 'Vitamins C and D, and the mineral ions calcium and iron',
    ['Nutrient', 'Two good sources', 'Importance'],
    [['Carbohydrates', 'Bread, rice', 'Main energy source (glucose for respiration)'],
     ['Fats and oils', 'Butter, cooking oil', 'Energy source and store; insulation'],
     ['Proteins', 'Meat, beans', 'Growth and repair; enzymes and antibodies'],
     ['Vitamin C', 'Oranges, fresh vegetables', 'Healthy skin, gums and blood vessels; wound healing'],
     ['Vitamin D', 'Oily fish, egg yolk', 'Absorbing calcium for bones and teeth'],
     ['Calcium', 'Milk, cheese', 'Strong bones and teeth; blood clotting'],
     ['Iron', 'Red meat, spinach', 'Making haemoglobin to carry oxygen'],
     ['Fibre', 'Wholemeal bread, vegetables', 'Bulk for food to be pushed along the gut; prevents constipation'],
     ['Water', 'Drinks, fruit', 'Solvent for reactions; transport in plasma; urine; cooling by sweat']],
    [190, 270, 470], { W: 960, size: 19 }),
  alt: 'A table of nutrients, two good sources of each and their importance. Carbohydrates: bread and rice; main energy source. Fats and oils: butter and cooking oil; energy source and store, and insulation. Proteins: meat and beans; growth and repair, enzymes and antibodies. Vitamin C: oranges and fresh vegetables; healthy skin, gums and blood vessels, and wound healing. Vitamin D: oily fish and egg yolk; absorbing calcium for bones and teeth. Calcium: milk and cheese; strong bones and teeth, and blood clotting. Iron: red meat and spinach; making haemoglobin to carry oxygen. Fibre: wholemeal bread and vegetables; bulk for food to be pushed along the gut and prevents constipation. Water: drinks and fruit; solvent for reactions, transport in plasma, urine and cooling by sweat.',
  caption: 'Sources and importance of carbohydrates, fats and oils, proteins, vitamins C and D, calcium, iron, fibre and water.',
}];
