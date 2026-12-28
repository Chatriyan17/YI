// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { plate, sure } from "./d-plate.js";
import { update } from "./e-update.js";
import { chairs } from "./f-chairs.js";
import { sides } from "./g-sides.js";
import { town } from "./h-town.js";
import { travel } from "./t-travel.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, plate, update, sure,
  verdict({ won: [O.computer, O.keyboard], lost: [O.robot, O.chatgpt], before: [11, 10], after: [12, 10], x: 160 }),
  chairs, sides, town,
  button([O.robot, O.chatgpt, O.computer, O.claude, O.keyboard], { x: 290 }),
  travel(),
];
