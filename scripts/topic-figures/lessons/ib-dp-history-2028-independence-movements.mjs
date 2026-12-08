import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-independence-movements";
export const figures = [{
  name: "01-causes",
  after: "## Reasons for the emergence of independence movements",
  alt: "Table: Why independence movements emerged. Colonial power: United States, Taxes after 1763; Coercive Acts; Spanish America, Bourbon reforms; crisis of 1808; Haiti, French control; racial divisions. Economic: United States, Trade limits, debt; Spanish America, Trade monopoly, taxation; Haiti, Plantation wealth, slavery. Social or religious: United States, Local assemblies; Protestant networks; Spanish America, Criollo resentment; clergy split; Haiti, Planters, free people of colour, enslaved people. Ideas: United States, Locke, Paine; Spanish America, Enlightenment, US and French models; Haiti, Rights of man, abolition.",
  caption: "Similar kinds of cause took different forms in each place.",
  svg: table(
    "Why independence movements emerged",
    "United States, Spanish America and Haiti",
    ["Factor","United States","Spanish America","Haiti"],
    [["Colonial power","Taxes after 1763; Coercive Acts","Bourbon reforms; crisis of 1808","French control; racial divisions"],["Economic","Trade limits, debt","Trade monopoly, taxation","Plantation wealth, slavery"],["Social or religious","Local assemblies; Protestant networks","Criollo resentment; clergy split","Planters, free people of colour, enslaved people"],["Ideas","Locke, Paine","Enlightenment, US and French models","Rights of man, abolition"]],
    {"widths":[165,225,225,225]},
  ),
}];
