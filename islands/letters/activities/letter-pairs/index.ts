import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "A>a>e>o",
      "B>b>d>p",
      "D>d>b>q",
      "E>e>a>c",
      "G>g>q>j",
      "M>m>n>w",
      "R>r>n>v",
      "T>t>f>l",
    ],
    1: [
      "What comes after b?>c>d>a",
      "What comes after m?>n>l>o",
      "What comes after f?>g>e>h",
      "What comes after p?>q>o>r",
      "What comes after s?>t>r>u",
      "What comes before e?>d>f>c",
      "What comes before k?>j>l>i",
      "What comes before w?>v>x>u",
    ],
    2: [
      "𝒜>a>o>d",
      "ℬ>b>r>p",
      "𝒟>d>o>b",
      "ℰ>e>c>l",
      "ℱ>f>t>j",
      "𝒢>g>s>q",
      "ℋ>h>k>n",
      "ℳ>m>n>w",
    ],
  },
});
