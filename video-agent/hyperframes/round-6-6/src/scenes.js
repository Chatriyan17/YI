// The running order. The doors, the titles, the scoreboard, the button and the somersault are the same in every round; everything else is this round's own.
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
import { travel } from "./t-travel.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, moneyRail, sameCard, fiveCards, luck, bug,
  verdict({ won: [O.chatgpt, O.claude], lost: [O.computer, O.keyboard], before: [11, 9], after: [11, 10], x: 216 }),
  test, decides, wheel,
  button([O.keyboard, O.chatgpt, O.computer, O.robot, O.claude], { x: 312 }),
  travel("money", "cards", "poems", "luck", "bug", "test", "shelf", "wheel"), // there the old set stands until the camera leaves, nothing has to bridge the way
];
