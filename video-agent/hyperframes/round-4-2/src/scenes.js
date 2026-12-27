// The running order. The doors, the titles, the scoreboard, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { scale } from "./d-scale.js";
import { hurt } from "./e-hurt.js";
import { airport } from "./f-airport.js";
import { pitch } from "./g-pitch.js";
import { travel } from "./t-travel.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

/** the same picture with the camera one whole turn back: it goes round the scale once later, and may not have to unwind for it */
const turnBack = (f) => (...a) => { const s = f(...a); s.views = s.views.map(([t, v, e]) => [t, { ...v, yaw: (v.yaw || 0) - Math.PI * 2 }, e]); return s; };
export const SCENES = [
  hook, intro, turnBack(titles), scale,
  verdict({ won: [O.keyboard, O.powerpoint], lost: [O.chatgpt, O.gamma], before: [6, 5], after: [7, 5], x: 128, apart: [2.4, 1.0], away: [1.0, 2.3] }),
  hurt, airport, pitch,
  button([O.powerpoint, O.chatgpt, O.keyboard, O.gamma, O.computer], { x: 222 }),
  travel(),
];
