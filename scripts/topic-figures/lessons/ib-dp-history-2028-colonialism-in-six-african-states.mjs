import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-colonialism-in-six-african-states";
export const figures = [{
  name: "01-six-states",
  after: "## The six countries at a glance",
  alt: "Table: Colonial rule in six African states. Côte d'Ivoire: Power and rule, France; direct; Main exports, Cocoa, coffee; Independence, 1960. Kenya: Power and rule, Britain; settler; Main exports, Coffee, tea, sisal; Independence, 1963. Mozambique: Power and rule, Portugal; direct, companies; Main exports, Cotton, sugar, labour; Independence, 1975. Nigeria: Power and rule, Britain; indirect; Main exports, Palm oil, cocoa, groundnuts, tin; Independence, 1960. Senegal: Power and rule, France; assimilation; Main exports, Groundnuts; Independence, 1960. Uganda: Power and rule, Britain; indirect through kingdoms; Main exports, Cotton, coffee; Independence, 1962.",
  caption: "The same colonial power could rule in different ways in different territories.",
  svg: table(
    "Colonial rule in six African states",
    "Power, form of rule, exports and independence",
    ["Country","Power and rule","Main exports","Independence"],
    [["Côte d'Ivoire","France; direct","Cocoa, coffee","1960"],["Kenya","Britain; settler","Coffee, tea, sisal","1963"],["Mozambique","Portugal; direct, companies","Cotton, sugar, labour","1975"],["Nigeria","Britain; indirect","Palm oil, cocoa, groundnuts, tin","1960"],["Senegal","France; assimilation","Groundnuts","1960"],["Uganda","Britain; indirect through kingdoms","Cotton, coffee","1962"]],
    {"widths":[185,260,230,165]},
  ),
}];
