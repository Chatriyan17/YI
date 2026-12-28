// The running order. The doors, the titles, the scoreboard, the button and the somersault are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { library } from "./d-ice.js";
import { trick } from "./e-trick.js";
import { wall } from "./f-wall.js";
import { hotelEnd } from "./g-hotel.js";
import { verdict } from "./y-verdict.js";
import { travel } from "./t-travel.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, library, trick,
  verdict({ won: [O.computer, O.keyboard], lost: [O.chatgpt], before: [9, 9], after: [10, 9], x: 136 }),
  wall, hotelEnd,
  button([O.keyboard, O.chatgpt, O.computer, O.claude, O.photos], { x: 196 }),
  travel(),
];
