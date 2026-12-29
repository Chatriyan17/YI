// The running order. The doors, the titles, the button are the same in every round; everything else is this round's own.
// The piano stands twice along the way: for the first fifty seconds, and again further on for the last ten (room.js).
import { room } from "./room.js";
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { keys } from "./d-keys.js";
import { one } from "./e-clock.js";
import { ideas } from "./f-ideas.js";
import { crash } from "./g-crash.js";
import { things } from "./h-things.js";
import { verdict } from "./y-verdict.js";
import { sunday } from "./i-sunday.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";
import * as P from "./props.js";

export const SCENES = [
  room, hook, intro, titles, keys, one, ideas, crash, things,
  verdict({ won: [], lost: [O.keyboard, O.claude], before: [13, 13], after: [13, 13], x: 46, k: 0.32, prize: P.youCup }),
  sunday,
  button([O.pin, O.robot, P.clock, O.claude, O.keyboard], { x: 90 }),
];
