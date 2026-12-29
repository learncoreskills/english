import { orderGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default orderGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "🐸>f|r|o|g",
      "🐱>c|a|t",
      "🐶>d|o|g",
      "🛏️>b|e|d",
      "🚌>b|u|s",
      "🐟>f|i|s|h",
      "🥛>m|i|l|k",
      "⭐>s|t|a|r",
    ],
    2: [
      "🏠>h|o|u|s|e",
      "🌳>t|r|e|e",
      "🍞>b|r|e|a|d",
      "🐰>r|a|b|b|i|t",
      "🧑‍🤝‍🧑>f|r|i|e|n|d",
      "🏫>s|c|h|o|o|l",
      "💧>w|a|t|e|r",
      "🐭>m|o|u|s|e",
    ],
  },
});
