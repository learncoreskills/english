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
      "The cat is under the table.>🐱 under the table>🐱 on the table>🐶 under the table",
      "The dog is sleeping.>🐶💤>🐱💤>🐶🍖",
      "The apple is green.>🍏>🍎>🍌",
      "It is raining.>🌧️>☀️>❄️",
      "The girl reads a book.>👧📖>👦📖>👧⚽",
      "The baby drinks milk.>👶🍼>👶🧸>👧🍼",
      "The ball is blue.>🔵>🔴>🟢",
      "The fish is swimming.>🐟🌊>🐦☁️>🐟🍽️",
    ],
    1: [
      "Tap the circle, then the square.>🔵 then 🟦>🟦 then 🔵>🔵 then 🔺",
      "Put the book on the chair.>📖 on the 🪑>📖 under the 🪑>✏️ on the 🪑",
      "Point to the moon, then the sun.>🌙 then ☀️>☀️ then 🌙>⭐ then ☀️",
      "Wash your hands before you eat.>🧼 then 🍽️>🍽️ then 🧼>🧼 then 🛏️",
      "Draw three yellow flowers.>🌼🌼🌼>🌼🌼>🌹🌹🌹",
      "Put the pencils in the box.>✏️ in 📦>✏️ under 📦>📏 in 📦",
      "Open the door and turn on the light.>🚪 then 💡>💡 then 🚪>🚪 then 📺",
      "Take your hat and your gloves.>🧢 and 🧤>🧢 and 🧦>👓 and 🧤",
    ],
    2: [
      "Before going out, Leo puts on his boots because it is raining.>🌧️👢>☀️🩴>❄️🛷",
      "The little mouse hides behind the cheese.>🐭 behind 🧀>🐭 in front of 🧀>🐱 behind 🧀",
      "Grandma waters the flowers while Grandpa reads.>👵🚿 and 👴📰>👵📰 and 👴🚿>👵🍳 and 👴📰",
      "There are no apples left in the basket.>🧺 empty>🧺 full of 🍎>🧺 full of 🍐",
      "The fox waits until it gets dark.>🦊🌙>🦊☀️>🐺🌙",
      "Sam lost his teddy bear at the park.>🧸 at the 🌳>🧸 at 🏠>⚽ at the 🌳",
      "Nina eats her soup after her bath.>🛁 then 🥣>🥣 then 🛁>🛁 then 🛏️",
      "The biggest of the three bears wears a hat.>big 🐻 🎩>little 🐻 🎩>big 🐻 🧣",
    ],
  },
});
