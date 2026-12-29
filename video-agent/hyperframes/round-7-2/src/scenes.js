// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { kitchen } from "./kitchen.js";
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { cards, mic } from "./d-cards.js";
import { dinner, questions } from "./e-boxes.js";
import { tap } from "./g-tap.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  kitchen, hook, intro, titles, cards, mic, dinner,
  verdict({ won: [], lost: [O.computer, O.chatgpt], before: [12, 11], after: [12, 11], x: 24 }),
  questions, tap,
  button([O.computer, O.chatgpt, O.robot, O.claude, O.keyboard], { x: 44 }),
];
