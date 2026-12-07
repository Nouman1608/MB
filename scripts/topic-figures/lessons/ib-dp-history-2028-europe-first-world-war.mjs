import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-europe-first-world-war";
export const figures = [{
  name: "01-causes-by-time",
  after: "## Reasons for the First World War",
  alt: "Table: Causes of the First World War. Long-term: Alliance blocs, naval and army rivalry, Balkan nationalism, imperial competition. Medium-term: Crises of 1905 to 1913. Short-term (1914): Sarajevo, blank cheque, ultimatum, mobilisations, Belgium. Historians disagree about responsibility: Fischer stresses German aims; Clark argues for shared responsibility.",
  caption: "Sort causes by time scale first, then rank them.",
  svg: table(
    "Causes of the First World War",
    "Sorted by time scale",
    ["Time scale","Causes"],
    [["Long-term","Alliance blocs, naval and army rivalry, Balkan nationalism, imperial competition"],["Medium-term","Crises of 1905 to 1913"],["Short-term (1914)","Sarajevo, blank cheque, ultimatum, mobilisations, Belgium"]],
    {"widths":[230,610],"note":"Historians disagree about responsibility: Fischer stresses German aims; Clark argues for shared responsibility."},
  ),
}];
