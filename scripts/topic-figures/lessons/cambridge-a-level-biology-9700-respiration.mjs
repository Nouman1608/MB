// Cambridge 9700 12.2: four stages of aerobic respiration with sites and totals (from the revision notes).
import { rowsFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-respiration';
export const figures = [
  fig('01-respiration-stages', '## Following the carbon',
    rowsFig('Aerobic respiration: four stages and where they happen', [
      { head: 'Glycolysis (cytoplasm)', text: 'Glucose is split via fructose 1,6-bisphosphate (6C) into 2 triose phosphate (3C), then oxidised to pyruvate. Net: 2 ATP, 2 reduced NAD, 2 pyruvate.' },
      { head: 'Link reaction (mitochondrial matrix)', text: 'Pyruvate is decarboxylated (CO₂ out) and dehydrogenated (NAD reduced). Acetyl (2C) joins coenzyme A.' },
      { head: 'Krebs cycle (mitochondrial matrix)', text: 'Acetyl (2C) + oxaloacetate (4C) gives citrate (6C). Per turn: 2 CO₂, 3 reduced NAD, 1 reduced FAD, 1 ATP.' },
      { head: 'Oxidative phosphorylation (inner mitochondrial membrane)', text: 'Electron transport chain moves H⁺ into the intermembrane space; H⁺ return through ATP synthase to make ATP. Oxygen is the final electron acceptor and forms water.' },
    ], { per: 2, size: 16, gapX: 50,
      foot: 'Totals per glucose: 6 CO₂, 10 reduced NAD, 2 reduced FAD and 4 ATP made directly (before oxidative phosphorylation).' }),
    'Four boxes in order. Glycolysis in the cytoplasm: glucose is split via fructose 1,6-bisphosphate into 2 triose phosphate and oxidised to pyruvate, with a net of 2 ATP, 2 reduced NAD and 2 pyruvate. Link reaction in the mitochondrial matrix: pyruvate is decarboxylated and dehydrogenated and acetyl joins coenzyme A. Krebs cycle in the mitochondrial matrix: acetyl joins oxaloacetate to give citrate; per turn 2 carbon dioxide, 3 reduced NAD, 1 reduced FAD and 1 ATP. Oxidative phosphorylation on the inner mitochondrial membrane: the electron transport chain moves hydrogen ions into the intermembrane space, they return through ATP synthase to make ATP, and oxygen is the final electron acceptor forming water. Totals per glucose are 6 carbon dioxide, 10 reduced NAD, 2 reduced FAD and 4 ATP made directly.',
    'Respiration runs glycolysis, link reaction, Krebs cycle and oxidative phosphorylation.'),
];
