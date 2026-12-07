import { tline } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-spain-democracy-authoritarianism";
export const figures = [{
  name: "01-transition",
  after: "## Transition to democracy (to 1982)",
  alt: "Timeline: Spain's transition to democracy. Nov 1975: Franco dies; Juan Carlos becomes king. 1976: Suárez appointed; Law for Political Reform. 1977: Communist Party legalised; first free elections; Moncloa Pacts. 1978: Constitution. Feb 1981: Attempted coup. 1982: NATO membership; PSOE election victory.",
  caption: "Reform came through negotiation and was tested by violence and a coup attempt.",
  svg: tline(
    "Spain's transition to democracy",
    "1975 to 1982 (not to scale)",
    [["Nov 1975","Franco dies; Juan Carlos becomes king"],["1976","Suárez appointed; Law for Political Reform"],["1977","Communist Party legalised; first free elections; Moncloa Pacts"],["1978","Constitution"],["Feb 1981","Attempted coup"],["1982","NATO membership; PSOE election victory"]],
    {"dateW":150},
  ),
}];
