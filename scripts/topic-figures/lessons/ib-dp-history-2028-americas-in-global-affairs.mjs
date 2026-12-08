import { table } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-americas-in-global-affairs";
export const figures = [{
  name: "01-four-approaches",
  after: "## Impact of US expansionist foreign policy",
  alt: "Table: Four US approaches to the hemisphere. Theodore Roosevelt: Approach, Roosevelt Corollary (1904): claim to act as \"police power\"; Examples, Dominican Republic customs (1905); Panama Canal. Taft: Approach, Dollar diplomacy: loans and investment; Examples, Marines in Nicaragua from 1912. Wilson: Approach, Moral diplomacy in name, but intervention in practice; Examples, Veracruz (1914); Haiti (from 1915); Dominican Republic (from 1916). Franklin Roosevelt: Approach, Good Neighbor Policy (from 1933): non-intervention; Examples, Haiti withdrawal (1934); Platt Amendment repealed; Mexican oil accepted (1938).",
  caption: "The stated approach changed over time. Whether the Good Neighbor Policy changed policy or only method is debated.",
  svg: table(
    "Four US approaches to the hemisphere",
    "From the Roosevelt Corollary to the Good Neighbor Policy",
    ["President","Approach","Examples"],
    [["Theodore Roosevelt","Roosevelt Corollary (1904): claim to act as \"police power\"","Dominican Republic customs (1905); Panama Canal"],["Taft","Dollar diplomacy: loans and investment","Marines in Nicaragua from 1912"],["Wilson","Moral diplomacy in name, but intervention in practice","Veracruz (1914); Haiti (from 1915); Dominican Republic (from 1916)"],["Franklin Roosevelt","Good Neighbor Policy (from 1933): non-intervention","Haiti withdrawal (1934); Platt Amendment repealed; Mexican oil accepted (1938)"]],
    {"widths":[190,310,340]},
  ),
}];
