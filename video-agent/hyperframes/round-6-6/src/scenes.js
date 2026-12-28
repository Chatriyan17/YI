// The running order. The doors, the titles, the scoreboard, the button are the same in every round; everything else is this round's own.
// The sets stand close together (about 15 units), so the next one is in the picture before the old one is gone: no somersault needed between them (t-travel.js).
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { moneyRail } from "./d-money.js";
import { sameCard, fiveCards } from "./e-mom.js";
import { luck } from "./f-luck.js";
import { bug } from "./g-bug.js";
import { verdict } from "./y-verdict.js";
import { test } from "./h-test.js";
import { decides } from "./i-cat.js";
import { wheel } from "./j-wheel.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, moneyRail, sameCard, fiveCards, luck, bug,
  verdict({ won: [O.chatgpt, O.claude], lost: [O.computer, O.keyboard], before: [11, 9], after: [11, 10], x: 163 }),
  test, decides, wheel,
  button([O.keyboard, O.chatgpt, O.computer, O.robot, O.claude], { x: 230 }),
];
