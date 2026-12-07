import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-enlightenment-absolutism";
export const figures = [{
  name: "01-four-rulers",
  after: "## Comparing other despots",
  alt: "Table: Four enlightened rulers compared. Catherine II: Strongest reform, Provincial Reform; education; Main limit, Serfdom, noble privilege. Frederick II: Strongest reform, Toleration; legal reform; Main limit, Army-based state, nobles. Joseph II: Strongest reform, Toleration; end of personal serfdom; Main limit, Revolts against rapid change. Charles III: Strongest reform, Administration, economy; Main limit, Popular riots, Jesuit expulsion. Whether \"enlightened despotism\" is a real category or a label for ordinary state-building is debated.",
  caption: "Compare what each ruler changed with what stood in the way.",
  svg: table(
    "Four enlightened rulers compared",
    "Reforms and their limits",
    ["Ruler","Strongest reform","Main limit"],
    [["Catherine II","Provincial Reform; education","Serfdom, noble privilege"],["Frederick II","Toleration; legal reform","Army-based state, nobles"],["Joseph II","Toleration; end of personal serfdom","Revolts against rapid change"],["Charles III","Administration, economy","Popular riots, Jesuit expulsion"]],
    {"widths":[200,320,320],"note":"Whether \"enlightened despotism\" is a real category or a label for ordinary state-building is debated."},
  ),
}];
