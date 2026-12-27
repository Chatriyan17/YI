// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
import { room } from "./props.js";
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { canyon } from "./d-canyon.js";
import { ask } from "./e-ask.js";
import { how } from "./f-how.js";
import { box } from "./g-box.js";
import { wait } from "./h-wait.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  room, hook, intro, titles, canyon, ask, how,
  verdict({ won: [O.gamma, O.chatgpt], lost: [O.powerpoint, O.computer], before: [1, 2], after: [1, 3], x: 151 }),
  box, wait,
  button([O.powerpoint, O.chatgpt, O.gamma, O.claude, O.computer], { x: 219 }),
];
