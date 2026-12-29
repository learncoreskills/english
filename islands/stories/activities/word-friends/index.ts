import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "☀️ day>🌙 night>🌧️ rain>🌳 tree",
      "🐘 big>🐭 small>🦒 long>🐻 fat",
      "🔥 hot>❄️ cold>💧 wet>🌬️ wind",
      "😀 happy>😢 sad>😴 tired>😮 surprised",
      "⬆️ up>⬇️ down>➡️ along>🔄 around",
      "🔓 open>🔒 closed>🚪 door>🔑 key",
      "🐇 fast>🐢 slow>🐕 strong>🐈 soft",
    ],
    1: [
      "big>small>large>tall",
      "hot>cold>warm>dry",
      "up>down>high>over",
      "full>empty>heavy>round",
      "clean>dirty>new>nice",
      "open>close>push>break",
      "first>last>second>only",
    ],
    2: [
      "happy (same meaning)>glad>cross>tired",
      "fast (opposite)>slow>quick>busy",
      "little (same meaning)>small>huge>long",
      "begin (same meaning)>start>end>leave",
      "wet (opposite)>dry>damp>cold",
      "home (same meaning)>house>garden>door",
      "pretty (opposite)>ugly>lovely>tall",
    ],
  },
});
