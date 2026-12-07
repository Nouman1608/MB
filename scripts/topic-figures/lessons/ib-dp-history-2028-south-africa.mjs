import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-south-africa";
export const figures = [{
  name: "01-segregation-laws",
  after: "## 3. Emergence and development of apartheid",
  alt: "Table: Segregation and apartheid laws. Segregation before 1948: Natives Land Act 1913; Urban Areas Act 1923; removal of Cape African voters 1936. Petty apartheid: Prohibition of Mixed Marriages 1949; Immorality Amendment 1950; Separate Amenities 1953. Grand apartheid: Population Registration 1950; Group Areas 1950; Bantu Authorities 1951; Bantu Education 1953; Homelands 1959. Control: Suppression of Communism Act 1950; pass laws; detention without trial. The National Party, with its ally the Afrikaner Party, won a narrow majority of seats in 1948. Apartheid built on earlier segregation but legislated on a new scale.",
  caption: "Earlier segregation laws and the apartheid laws passed after 1948.",
  svg: table(
    "Segregation and apartheid laws",
    "Grouped by purpose",
    ["Type","Laws"],
    [["Segregation before 1948","Natives Land Act 1913; Urban Areas Act 1923; removal of Cape African voters 1936"],["Petty apartheid","Prohibition of Mixed Marriages 1949; Immorality Amendment 1950; Separate Amenities 1953"],["Grand apartheid","Population Registration 1950; Group Areas 1950; Bantu Authorities 1951; Bantu Education 1953; Homelands 1959"],["Control","Suppression of Communism Act 1950; pass laws; detention without trial"]],
    {"widths":[230,610],"note":"The National Party, with its ally the Afrikaner Party, won a narrow majority of seats in 1948. Apartheid built on earlier segregation but legislated on a new scale."},
  ),
}];
