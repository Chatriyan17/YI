// The running order. The doors, the titles, the scoreboard, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { town } from "./town.js";
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { ask } from "./c-ask.js";
import { gemini, claude, count } from "./d-new.js";
import { big } from "./e-big.js";
import { morning } from "./f-morning.js";
import { boxes } from "./g-boxes.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import { travel } from "./t-travel.js";
import * as O from "./objects.js";

export const SCENES = [
  town, hook, intro, titles, ask, gemini, claude, count,
  verdict({ won: [O.claude, O.gemini], lost: [O.photos, O.keyboard], before: [12, 10], after: [12, 11], x: 27, k: 0.3, apart: [2.25, 1.2], away: [1.25, 2.5] }),
  big, morning, boxes,
  button([O.photos, O.gemini, O.chatgpt, O.claude, O.keyboard], { x: 74 }),
  travel(),
];
