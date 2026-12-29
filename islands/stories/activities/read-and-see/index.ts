import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "The baby is asleep.>👶💤>👶🍼>👴💤",
      "The cat drinks.>🐱🥛>🐱💤>🐶🥛",
      "The girl jumps.>👧🤸>👧📖>👦🤸",
      "It is snowing.>🌨️>🌧️>☀️",
      "Dad is cooking.>👨🍳>👨📰>👩🍳",
      "The dog has a bone.>🐶🦴>🐱🦴>🐶⚽",
      "The moon shines.>🌙✨>☀️✨>⭐🌧️",
    ],
    2: [
      "The boy reads in his bed.>👦📖🛏️>👦📖🌳>👧📖🛏️",
      "The mouse nibbles a big cheese.>🐭🧀>🐱🧀>🐭🍎",
      "Mum waters the flowers in the garden.>👩🚿🌷>👩🚿🚗>👨🚿🌷",
      "The little bear looks for honey.>🐻🍯>🐻🐟>🐝🍯",
      "The children play in the rain.>🧒🧒🌧️>🧒🧒☀️>🧒🧒❄️",
      "The frog jumps into the pond.>🐸💦>🐸🌵>🐢💦",
      "The firefighter climbs the ladder.>👨‍🚒🪜>👮🪜>👨‍🚒🚲",
    ],
  },
});
