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
      "sun>sock>moon>top",
      "moon>map>nose>sun",
      "ball>bed>dog>pan",
      "dog>duck>ball>tap",
      "fish>fan>van>pig",
      "net>nose>moon>leg",
      "top>tent>pot>cat",
      "pig>pen>big>dog",
    ],
    1: [
      "ship>shoe>sip>chip",
      "chair>cheese>share>car",
      "three>thumb>tree>free",
      "whale>wheel>vase>hat",
      "frog>frame>fog>grass",
      "star>stop>sat>car",
      "clock>cloud>lock>coat",
    ],
    2: [
      "splash>splint>plash>slash",
      "string>straw>sting>ring",
      "screen>scrub>seen>cream",
      "spring>spray>sing>ping",
      "three>throw>tree>free",
      "shrimp>shrub>ship>chip",
      "square>squid>scare>care",
    ],
  },
});
