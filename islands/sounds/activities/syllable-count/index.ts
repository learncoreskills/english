import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "🐱 cat>1>2>3",
      "🦋 butterfly>3>2>4",
      "🐰 rabbit>2>1>3",
      "🍌 banana>3>2>4",
      "🐘 elephant>3>2>4",
      "🌞 sun>1>2>3",
      "🐯 tiger>2>1>3",
      "☂️ umbrella>3>2>4",
    ],
    1: [
      "🚁 helicopter>4>3>5",
      "🐊 crocodile>3>4>2",
      "🚜 tractor>2>3>1",
      "🦕 dinosaur>3>2>4",
      "🍓 strawberry>3>4>2",
      "🎃 pumpkin>2>3>1",
      "🌈 rainbow>2>1>3",
      "🐛 caterpillar>4>3>5",
    ],
  },
});
