// The running order. The doors, the titles, the verdict and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { pull } from "./d-pull.js";
import { gap } from "./e-gap.js";
import { over } from "./f-over.js";
import { apps } from "./g-apps.js";
import { wall } from "./h-switch.js";
import { travel } from "./t-travel.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, pull, gap,
  verdict({ won: [O.computer, O.keyboard], lost: [O.gamma, O.chatgpt], before: [3, 4], after: [4, 4], x: 145 }),
  over, apps, wall,
  button([O.powerpoint, O.gamma, O.computer, O.chatgpt, O.keyboard], { x: 246 }),
  travel,
];
