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
      "cat>cat>cot>cap",
      "dog>dog>dig>bog",
      "pin>pin>pan>bin",
      "hat>hat>hot>bat",
      "bed>bed>bad>deb",
      "sun>sun>son>nus",
      "map>map>mop>nap",
    ],
    1: [
      "the>the>teh>het",
      "said>said>sad>siad",
      "was>was>saw>wos",
      "you>you>yuo>yoo",
      "they>they>thay>tehy",
      "are>are>aer>ar",
      "come>come>cam>cume",
    ],
    2: [
      "because>because>becos>becuase",
      "friend>friend>freind>frend",
      "people>people>peple>poeple",
      "would>would>wud>wolud",
      "laugh>laugh>laf>luagh",
      "again>again>agen>agian",
      "where>where>were>wher",
    ],
  },
});
