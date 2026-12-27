// The running order. The doors, the titles, the scoreboard and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { wall } from "./d-wall.js";
import { steps } from "./e-steps.js";
import { lists } from "./f-lists.js";
import { next } from "./g-next.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, wall, steps,
  verdict({ won: [O.computer, O.powerpoint], lost: [O.chatgpt, O.claude], before: [0, 2], after: [1, 2], x: 146 }),
  lists, next,
  button([O.powerpoint, O.chatgpt, O.computer, O.claude, O.youtube], { x: 212 }),
];
