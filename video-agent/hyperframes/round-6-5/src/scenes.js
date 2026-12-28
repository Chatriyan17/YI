// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { rhyme } from "./d-rhyme.js";
import { capital } from "./e-capital.js";
import { chest } from "./f-chest.js";
import { lesson } from "./g-lesson.js";
import { castle } from "./h-castle.js";
import { machine } from "./i-machine.js";
import { travel } from "./t-travel.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";
import * as P from "./props.js";

export const SCENES = [
  hook, intro, titles, rhyme, capital,
  verdict({ won: [O.pin, O.keyboard], lost: [P.sureRobot], before: [10, 9], after: [11, 9], x: 150 }),
  chest, lesson, castle, machine,
  button([O.pin, O.chatgpt, P.sureRobot, O.keyboard, O.claude], { x: 276 }),
  travel(),
];
