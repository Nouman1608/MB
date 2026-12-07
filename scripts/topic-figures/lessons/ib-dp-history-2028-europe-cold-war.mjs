import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-europe-cold-war";
export const figures = [{
  name: "01-opposition",
  after: "## Opposition to Soviet control",
  alt: "Table: Opposition to Soviet control. Yugoslavia, 1948: What happened, Tito's break with Moscow; Outcome or response, Self-management, non-alignment, Western aid. Hungary, 1956: What happened, Nagy; promise to leave the Warsaw Pact; Outcome or response, Soviet invasion. Czechoslovakia, 1968: What happened, Dubček: \"socialism with a human face\"; Outcome or response, Invasion; Brezhnev Doctrine. Poland, 1980 to 1989: What happened, Solidarity, an independent trade union; Outcome or response, Martial law, then the Round Table (1989).",
  caption: "Compare the form each challenge took and how it ended.",
  svg: table(
    "Opposition to Soviet control",
    "Four challenges in Central and Eastern Europe",
    ["Case","What happened","Outcome or response"],
    [["Yugoslavia, 1948","Tito's break with Moscow","Self-management, non-alignment, Western aid"],["Hungary, 1956","Nagy; promise to leave the Warsaw Pact","Soviet invasion"],["Czechoslovakia, 1968","Dubček: \"socialism with a human face\"","Invasion; Brezhnev Doctrine"],["Poland, 1980 to 1989","Solidarity, an independent trade union","Martial law, then the Round Table (1989)"]],
    {"widths":[220,300,320]},
  ),
}];
