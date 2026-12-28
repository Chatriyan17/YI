// The running order. The doors, the titles, the scoreboard, the button and the somersault are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { cut } from "./d-cut.js";
import { race } from "./e-race.js";
import { fog } from "./f-fog.js";
import { gate } from "./g-gate.js";
import { tank } from "./h-tank.js";
import { length } from "./i-length.js";
import { board } from "./j-board.js";
import { travel } from "./t-travel.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, cut, race,
  verdict({ won: [O.chatgpt], lost: [O.computer, O.keyboard], before: [8, 8], after: [8, 9], x: 160, away: [1.25, 2.55] }),
  fog, gate, tank, length, board,
  button([O.claude, O.chatgpt, O.computer, O.keyboard, O.robot], { x: 297 }),
  travel(),
];
