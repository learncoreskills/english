import { pickGame } from "../../../../shared/games.js";

import manifest from "./activity.json";
import en from "./strings.en.json";
import fr from "./strings.fr.json";

export default pickGame({
  manifest,
  strings: { en, fr },
  bank: {
    0: [
      "🌙 _oon>m>n>w",
      "🐶 _og>d>b>p",
      "☀️ _un>s>z>f",
      "🐟 _ish>f>v>th",
      "🎩 _at>h>n>a",
      "🛏️ _ed>b>d>p",
      "🐷 _ig>p>b>q",
      "🥅 _et>n>m>r",
    ],
    1: [
      "🚢 _ip>sh>ch>s",
      "🪑 _air>ch>sh>th",
      "👍 _umb>th>f>t",
      "🌳 tr_>ee>ea>i",
      "🐑 sh_p>ee>i>e",
      "🌙 m_n>oo>ou>u",
      "🦆 du_>ck>k>c",
      "👑 ki_>ng>n>g",
    ],
    2: [
      "🌧️ r_n>ai>ay>a",
      "📅 d_>ay>ai>ey",
      "🚤 b_t>oa>ow>o",
      "❄️ sn_>ow>oa>o",
      "🌃 n_t>igh>ie>i",
      "🐦 b_d>ir>ur>er",
      "🪙 c_n>oi>oy>io",
      "👦 b_>oy>oi>oe",
    ],
  },
});
