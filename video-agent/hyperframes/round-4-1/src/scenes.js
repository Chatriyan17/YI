// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { load } from "./d-load.js";
import { sign } from "./e-sign.js";
import { puff } from "./f-puff.js";
import { tired } from "./g-tired.js";
import { travel } from "./t-travel.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import { room } from "./props.js";
import * as O from "./objects.js";

export const SCENES = [
  room, hook, intro, titles, load,
  verdict({ won: [O.computer, O.keyboard], lost: [O.chatgpt, O.gamma], before: [5, 5], after: [6, 5], x: 112, apart: [2.4, 1.0], away: [1.0, 2.3] }),
  sign, puff, tired,
  button([O.gamma, O.chatgpt, O.computer, O.claude, O.keyboard], { x: 222 }),
  travel(),
];
