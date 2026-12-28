// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { kitchen } from "./d-kitchen.js";
import { three } from "./e-three.js";
import { tills } from "./f-till.js";
import { verdict } from "./y-verdict.js";
import { home } from "./g-home.js";
import { heads } from "./h-heads.js";
import { travel } from "./t-travel.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, kitchen, three, tills,
  verdict({ won: [O.computer, O.swiggy], lost: [O.chatgpt, O.robot], before: [7, 8], after: [8, 8], x: 162, apart: [2.42, 1.24] }),
  home, heads,
  button([O.swiggy, O.chatgpt, O.computer, O.robot, O.keyboard], { x: 230 }),
  travel(),
];
