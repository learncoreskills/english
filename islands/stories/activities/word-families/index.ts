import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "🍎 🍌 (fruit)>🍐>🥕>👟",
      "👕 👖 (clothes)>🧦>🍞>🪑",
      "🐶 🐱 (animals)>🐰>🚗>🌳",
      "🚗 🚲 (transport)>🚂>🏠>🐟",
      "🥕 🥦 (vegetables)>🧅>🍓>🧢",
      "🪑 🛏️ (furniture)>🛋️>🍴>🐭",
      "⚽ 🪁 (toys)>🧸>🥄>🍋",
    ],
    1: [
      "apple, pear, …>banana>chair>dog",
      "cat, dog, …>rabbit>table>bus",
      "red, blue, …>green>round>big",
      "Monday, Tuesday, …>Thursday>June>winter",
      "hand, foot, …>nose>jumper>bed",
      "table, chair, …>bed>milk>wolf",
      "train, bus, …>plane>house>lion",
    ],
    2: [
      "rain + …>coat>table>jump",
      "sun + …>flower>chair>run",
      "foot + …>ball>spoon>tall",
      "tooth + …>brush>window>sing",
      "butter + …>fly>door>happy",
      "snow + …>man>pencil>quick",
      "book + …>case>banana>swim",
    ],
  },
});
