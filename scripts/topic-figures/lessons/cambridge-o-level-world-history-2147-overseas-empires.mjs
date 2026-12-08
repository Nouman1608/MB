import * as H from '../history-pakistan-helpers.mjs';
export const slug = 'cambridge-o-level-world-history-2147-overseas-empires';
export const figures = H.figure({
  name: '01-three-systems', after: "## How varied were the impacts on Africans?",
  title: 'Three systems of rule in Africa', sub: 'Compare each by system, key person and impact',
  alt: "Table comparing French direct rule in Senegal under Faidherbe, British indirect rule in Northern Nigeria under Lugard, and Leopold the Second's private rule of the Congo Free State, by system, methods and impact.",
  caption: 'Direct rule in Senegal, indirect rule in Northern Nigeria and private rule in the Congo.',
}, (add) => {
  add((y) => H.table(y, [{ text: 'Senegal (France)' }, { text: 'Northern Nigeria (Britain)' }, { text: 'Congo Free State' }], [
    { label: 'Key person', cells: ['Faidherbe, governor 1854-61 and 1863-65', 'Lugard, from 1900', 'King Leopold II, 1885-1908'] },
    { label: 'System', cells: ['Direct rule by French officials; aim of assimilation', 'Indirect rule through emirs, their courts and taxes', "The king's private possession, not a Belgian colony"] },
    { label: 'Methods', cells: ['River forts; war with the forces of Umar Tall; African troops raised', 'Kano and Sokoto conquered in 1903', 'Rubber quotas enforced by the Force Publique'] },
    { label: 'Impact', cells: ['Groundnut exports grew; citizenship only for a minority', 'Cheap and stable in the north; strengthened traditional elites', 'Hostage-taking, mutilation and killing; vast population losses (numbers disputed)'] },
  ], { labelW: 128, size: 18 }));
});
