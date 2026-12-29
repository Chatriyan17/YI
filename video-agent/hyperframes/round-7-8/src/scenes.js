// The running order. The doors, the titles, the scoreboard and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titlesAt } from "./c-titles.js";
import { sum } from "./d-sum.js";
import { keys } from "./e-piano.js";
import { old } from "./f-old.js";
import { quiz } from "./g-quiz.js";
import { copy } from "./h-copy.js";
import { slow } from "./i-slow.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import { miniLoco, miniPress } from "./machines.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titlesAt({ x: 60, close: true }), sum, keys, old, quiz,
  verdict({ won: [miniLoco, miniPress], lost: [O.robot], before: [13, 14], after: [14, 14], x: 157, close: true, apart: [2.5, 0.95], away: [1.35] }),
  copy, slow, button([O.keyboard, miniLoco, O.robot, miniPress, O.computer], { x: 214 }),
];
