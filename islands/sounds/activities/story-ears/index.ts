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
      "Tom has a dog. The dog eats a bone. Who eats a bone?>the dog>Tom>the cat",
      "Lila goes to the beach. She builds a castle. Where does Lila go?>to the beach>to school>to bed",
      "Dad makes a cake. It is a chocolate cake. Who is cooking?>Dad>Mum>the baby",
      "The rabbit is hungry. It finds a carrot. What does the rabbit find?>a carrot>an apple>a bone",
      "It is snowing. Zoe puts on her coat. What does Zoe put on?>her coat>her swimsuit>her sandals",
      "The bird makes a nest in the tree. Where is the nest?>in the tree>in the water>under the bed",
      "Max has a red balloon. The balloon flies away. What colour is the balloon?>red>blue>green",
    ],
    1: [
      "Emma looks for her cat. She looks under the bed. The cat is asleep in the basket. Where is the cat?>in the basket>under the bed>in the garden",
      "Hugo and Jade play football. Jade scores a goal. Who scores?>Jade>Hugo>the dog",
      "In the morning, Noah drinks some milk and then goes to school. What does Noah do first?>he drinks>he leaves>he sleeps",
      "Lucy plants a seed. She waters it. A flower grows. What does Lucy do after planting?>she waters it>she picks it>she eats it",
      "The postman brings Grandma a letter. Who gets the letter?>Grandma>the postman>Grandpa",
      "It is dark. Paul switches on his lamp to read. Why does he switch it on?>to read>to eat>to go out",
      "The tortoise and the hare have a race. The tortoise gets there first. Who wins?>the tortoise>the hare>nobody",
    ],
    2: [
      "Sara wanted to go to the park, but it was raining. So she drew a picture. Why did she stay at home?>it was raining>she was asleep>the park was closed",
      "The dog buried his bone. By night he had forgotten where. Next day he digs everywhere. What is he looking for?>his bone>his ball>his kennel",
      "Milo broke the vase while playing. He told his mum the truth. What did Milo do next?>he owned up>he hid>he blamed the cat",
      "The baker gets up very early so the bread is ready. Why does she get up early?>to bake bread>to go swimming>to see a film",
      "Lea lent Tim her pencil because his was broken. Whose pencil was broken?>Tim's>Lea's>the teacher's",
      "The squirrel hides nuts before winter. It will eat them when it is cold. When will it eat them?>in winter>in summer>in spring",
      "At the market, Grandpa buys pears and plums but no apples. What does Grandpa not buy?>apples>pears>plums",
    ],
  },
});
