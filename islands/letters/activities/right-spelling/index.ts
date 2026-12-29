import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "jump + ing>jumping>jumpping>jumpin",
      "play + ed>played>playd>plaied",
      "cat + s>cats>cates>catz",
      "rain + ing>raining>rainning>raning",
      "look + ed>looked>lookt>lookked",
      "frog + s>frogs>froges>frogz",
      "help + ing>helping>helpping>helpin",
    ],
    2: [
      "run + ing>running>runing>runeing",
      "make + ing>making>makeing>makking",
      "hop + ed>hopped>hoped>hopd",
      "ride + ing>riding>rideing>ridding",
      "swim + ing>swimming>swiming>swimeing",
      "like + ed>liked>likeed>likked",
      "sit + ing>sitting>siting>siteing",
      "smile + ed>smiled>smileed>smilled",
    ],
  },
});
