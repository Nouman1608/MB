import { tline } from './_ib-wh-helpers.mjs';

export const slug = "ib-dp-history-2028-central-asian-republics";
export const figures = [{
  name: "01-independence-1991",
  after: "## Reasons for the establishment of independent republics",
  alt: "Timeline: Independence in 1991. 31 August: Kyrgyzstan declares independence. 31 August: Uzbekistan declares independence. 9 September: Tajikistan declares independence. 27 October: Turkmenistan declares independence. 16 December: Kazakhstan declares independence. 26 December: USSR dissolved. All five declarations came after the August 1991 coup in Moscow, which weakened the centre.",
  caption: "All dates are in 1991. Whether independence came from popular nationalism or an elite decision is debated.",
  svg: tline(
    "Independence in 1991",
    "Declarations by the five republics, and the end of the USSR",
    [["31 August","Kyrgyzstan declares independence"],["31 August","Uzbekistan declares independence"],["9 September","Tajikistan declares independence"],["27 October","Turkmenistan declares independence"],["16 December","Kazakhstan declares independence"],["26 December","USSR dissolved"]],
    {"note":"All five declarations came after the August 1991 coup in Moscow, which weakened the centre."},
  ),
}];
