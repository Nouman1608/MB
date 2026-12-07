import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-political-economic-transitions";
export const figures = [{
  name: "01-two-transitions",
  after: "## Inquiry question 3: What challenges did society face after the transition?",
  alt: "Table: Meiji Japan and Russia compared. Starting point: Meiji Japan, Feudal-style shogunate under foreign pressure; Russia, Centrally planned economy and one-party state. Who led: Meiji Japan, Small oligarchy in the emperor's name; Russia, Gorbachev, then Yeltsin. Economic route: Meiji Japan, State-led industrialisation, then private sale; Russia, Rapid liberalisation and privatisation. Political outcome: Meiji Japan, Limited constitutional monarchy (1889); Russia, Strong presidential republic (1993). Main challenge: Meiji Japan, Rebellion and unrest; expansion abroad; Russia, Economic hardship, crime, war in Chechnya. Pace: Meiji Japan, Over decades; Russia, Within a few years.",
  caption: "The same headings show how differently the two transitions ran.",
  svg: table(
    "Meiji Japan and Russia compared",
    "Two political and economic transitions",
    ["Point","Meiji Japan","Russia"],
    [["Starting point","Feudal-style shogunate under foreign pressure","Centrally planned economy and one-party state"],["Who led","Small oligarchy in the emperor's name","Gorbachev, then Yeltsin"],["Economic route","State-led industrialisation, then private sale","Rapid liberalisation and privatisation"],["Political outcome","Limited constitutional monarchy (1889)","Strong presidential republic (1993)"],["Main challenge","Rebellion and unrest; expansion abroad","Economic hardship, crime, war in Chechnya"],["Pace","Over decades","Within a few years"]],
    {"widths":[200,320,320]},
  ),
}];
