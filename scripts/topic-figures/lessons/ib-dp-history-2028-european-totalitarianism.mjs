import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-european-totalitarianism";
export const figures = [{
  name: "01-rise-to-power",
  after: "## Thinking about \"totalitarianism\"",
  alt: "Table: How three leaders gained power. Conditions: Mussolini, Weak liberal state; fear of socialism; Hitler, Weimar's weakness; Depression; Stalin, Power vacuum after Lenin. Key actions: Mussolini, Squadristi violence; March on Rome; Acerbo Law; Hitler, Propaganda, mass party; Reichstag fire decree; Enabling Act; Stalin, General Secretary's patronage; alliances; Socialism in One Country. Helped by: Mussolini, King's refusal of martial law; elites' calculation; Hitler, Hindenburg and conservatives; voters' fear and hope; Stalin, Opponents' errors; party loyalty.",
  caption: "Read across a row to compare the three leaders on the same point.",
  svg: table(
    "How three leaders gained power",
    "Mussolini, Hitler and Stalin compared",
    ["Point","Mussolini","Hitler","Stalin"],
    [["Conditions","Weak liberal state; fear of socialism","Weimar's weakness; Depression","Power vacuum after Lenin"],["Key actions","Squadristi violence; March on Rome; Acerbo Law","Propaganda, mass party; Reichstag fire decree; Enabling Act","General Secretary's patronage; alliances; Socialism in One Country"],["Helped by","King's refusal of martial law; elites' calculation","Hindenburg and conservatives; voters' fear and hope","Opponents' errors; party loyalty"]],
    {"widths":[150,230,230,230]},
  ),
}];
