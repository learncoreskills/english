import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    1: [
      "Leo has a black cat. Who has a cat?>Leo>Lila>the dog",
      "Mia plays in the garden. Where does Mia play?>in the garden>in the kitchen>at school",
      "In the morning, Dad drinks tea. When does he drink it?>in the morning>in the evening>at night",
      "Lina laughs. She is playing. Who is she?>Lina>Mum>the ball",
      "Paul's dog is called Rex. What is the dog called?>Rex>Paul>Max",
      "We go to the sea in summer. When do we go?>in summer>in winter>on Monday",
      "Sam eats a pear. What does Sam eat?>a pear>an apple>some bread",
    ],
    2: [
      "Yesterday, Zoe went to the zoo with her uncle. She saw giraffes. Who did Zoe go with?>her uncle>her teacher>nobody",
      "Tom looks for his glasses. They were on his head. Where were the glasses?>on his head>in his bag>under the table",
      "Nora's grandma lives by the river. Every Sunday, Nora visits her. When does Nora visit?>on Sunday>on Monday>every night",
      "Max and Jules build a den. They hide it behind the big oak. Who are they?>Max and Jules>the trees>the parents",
      "The owl sleeps in the day. At night it goes hunting. When does it hunt?>at night>in the morning>at noon",
      "Clara planted a seed in spring. By summer the stem is taller than her. When is the stem tall?>in summer>in spring>in winter",
      "The baker gives Ali a bun because he helped. Why does Ali get a bun?>he helped>he paid>it is his birthday",
    ],
  },
});
