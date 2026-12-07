import { chain } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-french-revolution";
export const figures = [{
  name: "01-four-regimes",
  after: "## Decline and defeat of the First French Empire",
  alt: "Flow diagram: France, 1789 to 1814: four regimes. 1789 to 1791: constitutional monarchy: Danger: divisions over Church and king. 1792 to 1794: republic, then Terror: Dangers: war, civil war, factions. 1795 to 1799: Directory: Dangers: weakness, reliance on the army. 1799 to 1814: Consulate and Empire: Danger: endless war.",
  caption: "Each regime faced a different main danger.",
  svg: chain(
    "France, 1789 to 1814: four regimes",
    "Form of government and the main danger to it",
    [["1789 to 1791: constitutional monarchy","Danger: divisions over Church and king"],["1792 to 1794: republic, then Terror","Dangers: war, civil war, factions"],["1795 to 1799: Directory","Dangers: weakness, reliance on the army"],["1799 to 1814: Consulate and Empire","Danger: endless war"]],
  ),
}];
