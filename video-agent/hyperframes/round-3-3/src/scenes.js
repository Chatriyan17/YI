// The running order. The doors, the titles, the scoreboard and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { room } from "./d-room.js";
import { stone } from "./e-stone.js";
import { ring } from "./f-ring.js";
import { dial } from "./g-dial.js";
import { list } from "./h-list.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, room, stone,
  verdict({ won: [O.keyboard, O.computer], lost: [O.chatgpt, O.gamma], before: [4, 5], after: [5, 5], x: 162, apart: [2.4, 1.0], away: [1.0, 2.3] }),
  ring, dial, list,
  button([O.gamma, O.chatgpt, O.keyboard, O.claude, O.computer], { x: 270 }),
];
