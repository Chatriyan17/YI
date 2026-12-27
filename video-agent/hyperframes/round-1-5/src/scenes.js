// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { test } from "./d-test.js";
import { rain } from "./e-rain.js";
import { arrow } from "./f-arrow.js";
import { traitor } from "./g-traitor.js";
import { tools } from "./h-tools.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, test, rain, arrow,
  verdict({ won: [O.claude, O.chatgpt], lost: [O.computer, O.powerpoint], before: [1, 3], after: [1, 4], x: 185, k: 0.3 }),
  traitor, tools,
  button([O.powerpoint, O.chatgpt, O.computer, O.claude], { x: 274 }),
];
