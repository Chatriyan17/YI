// The running order. The doors, the titles, the scoreboard, the button and the somersault are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { whiteboard } from "./d-board.js";
import { verdict } from "./y-verdict.js";
import { lesson } from "./e-fix.js";
import { travel } from "./t-travel.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, whiteboard,
  verdict({ won: [O.computer, O.keyboard], lost: [O.chatgpt], before: [8, 9], after: [9, 9], x: 108 }),
  lesson,
  button([O.keyboard, O.chatgpt, O.computer, O.claude, O.youtube], { x: 172 }),
  travel("files"), // from the whiteboard to the scoreboard nothing has to bridge the way: the board stands there until the last moment
];
