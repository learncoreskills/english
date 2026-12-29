import { listenGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default listenGame({
  manifest,
  strings: { en, fr },
  lang: "en",
  bank: {
    0: [
      "cat>hat>dog>sun",
      "dog>log>cat>pig",
      "sun>bun>sock>bed",
      "bed>red>bag>cup",
      "pig>wig>pen>fox",
      "fox>box>fan>net",
      "cake>lake>cup>fish",
      "star>car>moon>leg",
    ],
    1: [
      "train>rain>tree>road",
      "tree>bee>train>leaf",
      "moon>spoon>mouse>milk",
      "house>mouse>horse>hat",
      "light>night>lamp>leaf",
      "boat>coat>ball>bird",
      "chair>bear>chin>shoe",
      "king>ring>kite>duck",
    ],
  },
});
