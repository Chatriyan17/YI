// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { room } from "./d-room.js";
import { wall } from "./e-wall.js";
import { twin } from "./f-twin.js";
import { verdict } from "./y-verdict.js";
import { seat } from "./g-chair.js";
import { undo } from "./h-undo.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, room, wall, twin,
  verdict({ won: [O.gamma, O.chatgpt], lost: [O.keyboard, O.powerpoint], before: [4, 4], after: [4, 5], k: 0.31, x: 178 }),
  seat, undo,
  button([O.powerpoint, O.gamma, O.computer, O.chatgpt, O.keyboard], { x: 256 }),
];
