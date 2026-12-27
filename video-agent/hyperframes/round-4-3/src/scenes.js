// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { service } from "./d-service.js";
import { byHand } from "./e-shelf.js";
import { withAI } from "./f-photo.js";
import { result, RESULT } from "./g-result.js";
import { lesson } from "./h-lesson.js";
import { rooms, lit, HANG } from "./i-rooms.js";
import { room } from "./props.js";
import { travel } from "./t-travel.js";
import { button } from "./z-button.js";
import { CUE, LIGHT } from "./script.js";
import * as O from "./objects.js";

/** where warm light burns: the finished lamp, then the three lamps in Claude's rooms that are nearest */
const lamps = (T) => (T < CUE.lesson.IN + 0.4 ? [[...RESULT, 1.5 * LIGHT(T) * (T < CUE.verdict.OUT ? 1 : 0)]] : lit(T).map((v, i) => [...HANG[i], v]).sort((a, b) => b[3] - a[3]).slice(0, 3));
export const SCENES = [
  room(lamps), hook, intro, titles, service, byHand, withAI, result, lesson, rooms,
  button([O.keyboard, O.chatgpt, O.swiggy, O.claude], { x: 278 }),
  travel(),
];
