// The running order.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titlesAt } from "./c-titles.js";
import { sum } from "./d-sum.js";
import { keys } from "./e-piano.js";
export const SCENES = [hook, intro, titlesAt({ x: 60, close: true }), sum, keys];
