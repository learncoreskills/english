import { orderGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default orderGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "🐶🏃>The|dog|runs.",
      "🐱💤>The|cat|sleeps.",
      "👧📖>Lina|reads|a|book.",
      "👦⚽>Tom|plays|football.",
      "🐟🌊>The|fish|swims.",
      "🌞✨>The|sun|is|hot.",
      "👶🍼>The|baby|drinks|milk.",
    ],
    2: [
      "🐦🌳>The|birds|sing|in|the|tree.",
      "👵🌷>Grandma|waters|her|pretty|flowers.",
      "🐭🧀>The|little|mouse|eats|the|cheese.",
      "🚲🏫>I|go|to|school|by|bike.",
      "❄️⛄>We|are|making|a|snowman.",
      "🌧️☂️>It|is|raining|so|I|need|my|umbrella.",
      "🦊🌙>The|fox|comes|out|when|it|gets|dark.",
    ],
  },
});
