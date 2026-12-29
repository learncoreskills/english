import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "___ is Sam? (asking)>Where>where>Were",
      "the dog runs___>.>?>,",
      "how old are you___>?>.>!",
      "my name is ___>Sam>sam>SAm",
      "___ like apples.>I>i>l",
      "___ apple>an>a>and",
      "___ banana>a>an>are",
      "one cat, two ___>cats>cat>cat's",
    ],
    2: [
      "Which one is a noun?>fox>jump>red",
      "Which one is a verb?>run>happy>chair",
      "Which one is an adjective?>soft>sleep>book",
      "Yesterday I ___ football.>played>play>plays",
      "Every day she ___ milk.>drinks>drank>drinking",
      "Last night we ___ a film.>watched>watch>watches",
      "Look! The baby ___.>is sleeping>slept>sleeps yesterday",
      "Tomorrow is Sunday. Today ___ Saturday.>is>was>were",
    ],
  },
});
