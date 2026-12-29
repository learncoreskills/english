import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "dog>🐶>🐱>🐭",
      "cat>🐱>🐶>🐷",
      "sun>☀️>🌙>⭐",
      "pig>🐷>🐮>🐔",
      "bus>🚌>🚗>🚲",
      "hat>🎩>👟>🧦",
      "cup>☕>🍽️>🥄",
      "bed>🛏️>🪑>🛋️",
    ],
    1: [
      "fish>🐟>🐸>🦆",
      "ship>🚢>✈️>🚂",
      "tree>🌳>🌵>🌷",
      "moon>🌙>☀️>🌧️",
      "frog>🐸>🐢>🐍",
      "milk>🥛>🧃>🍵",
      "star>⭐>🌙>❄️",
      "shoe>👟>🧦>🧤",
    ],
    2: [
      "cake>🎂>🍪>🍞",
      "knee>🦵>💪>👃",
      "kite>🪁>🎈>✈️",
      "bone>🦴>🥩>🪨",
      "comb>🪮>🪥>✂️",
      "lamb>🐑>🐐>🐄",
      "knife>🔪>🥄>🍴",
      "snake>🐍>🐌>🐛",
    ],
  },
});
