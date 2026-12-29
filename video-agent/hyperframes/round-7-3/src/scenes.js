// The running order. The doors, the titles, the scoreboard and the button are the same in every round; everything else is this round's own.
// The kitchen (kitchen.js) is one set: hook and powers only move the camera in it. Behind its wall, 38 further back, stand the scoreboard and all that follows.
import { hook, kitchen, powers } from "./kitchen.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { verdict } from "./y-verdict.js";
import { lesson } from "./e-lesson.js";
import { sleep } from "./f-sleep.js";
import { ending } from "./g-jam.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const morning = (make) => (...a) => ({ ...make(...a), from: CUE.gate.OPEN - 0.1 }); // it waits out there while the gate opens
export const SCENES = [
  kitchen, hook, intro, titles, powers,
  morning(verdict({ won: [O.chatgpt], lost: [O.youtube, O.computer], before: [12, 11], after: [12, 12], x: 0, z: -120, apart: [1.5], away: [0.95, 2.25], k: 0.36 })),
  lesson, sleep, ending,
  button([O.keyboard, O.chatgpt, O.robot, O.computer, O.youtube], { x: 72, z: -104 }),
];
