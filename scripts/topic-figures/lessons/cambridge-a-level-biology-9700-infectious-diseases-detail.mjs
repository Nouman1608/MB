// Cambridge 9700 10.1: pathogens and transmission (from the revision notes' two tables).
import { gridFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-infectious-diseases-detail';
export const figures = [
  fig('01-pathogens-and-transmission', '## Transmission as a chain',
    gridFig('Four diseases: pathogen and route of transmission', ['Disease', 'Pathogen (type)', 'Leaves host in / route', 'Enters next host by'], [
      ['Cholera', '‹Vibrio› ‹cholerae› (bacterium)', 'Faeces; water or food contaminated with sewage; unwashed hands', 'Swallowing'],
      ['Malaria', '‹Plasmodium› ‹falciparum›, ‹P.› ‹malariae›, ‹P.› ‹ovale›, ‹P.› ‹vivax› (protoctist)', 'Blood taken by a female ‹Anopheles› mosquito (the vector)', 'Mosquito saliva into blood'],
      ['TB', '‹Mycobacterium› ‹tuberculosis›, ‹M.› ‹bovis› (bacteria)', '‹M.› ‹tuberculosis›: droplets from coughs, sneezes, talking. ‹M.› ‹bovis›: infected cattle, unpasteurised milk, undercooked meat', '‹M.› ‹tuberculosis›: inhaling. ‹M.› ‹bovis›: swallowing'],
      ['HIV/AIDS', 'Human immunodeficiency virus (virus)', 'Blood, semen, vaginal fluids, breast milk', 'Into blood; infects T-helper cells'],
    ], { colW: [110, 230, 270, 210], size: 16,
      foot: 'Pathogen versus vector: ‹Plasmodium› causes malaria; the mosquito only carries it.' }),
    'A table of four diseases. Cholera: Vibrio cholerae, a bacterium; leaves the host in faeces, spread by water or food contaminated with sewage or unwashed hands; enters the next host by swallowing. Malaria: Plasmodium falciparum, P. malariae, P. ovale and P. vivax, protoctists; blood taken by a female Anopheles mosquito, the vector; enters in mosquito saliva into blood. TB: Mycobacterium tuberculosis and M. bovis, bacteria; M. tuberculosis in droplets from coughs, sneezes and talking and entered by inhaling, M. bovis from infected cattle, unpasteurised milk or undercooked meat and entered by swallowing. HIV/AIDS: human immunodeficiency virus; in blood, semen, vaginal fluids and breast milk; enters into blood and infects T-helper cells. Plasmodium causes malaria; the mosquito only carries it.',
    'Each disease has a named pathogen, a route out of one host and a way into the next.'),
];
