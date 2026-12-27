// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { room } from "./props.js";
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { phone } from "./d-phone.js";
import { drawers } from "./e-drawers.js";
import { gemini } from "./f-gemini.js";
import { stand, fine } from "./g-stand.js";
import { halls } from "./h-halls.js";
import { steps } from "./i-steps.js";
import { travel } from "./t-travel.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  room, hook, intro, titles, phone, drawers, gemini, stand,
  verdict({ won: [O.chatgpt, O.gemini], lost: [O.computer, O.powerpoint], before: [7, 6], after: [7, 7], x: 205, apart: [2.3, 0.95], away: [1.15, 2.45] }),
  fine, halls, steps,
  button([O.powerpoint, O.chatgpt, O.computer, O.gemini, O.swiggy], { x: 320 }),
  travel(),
];
