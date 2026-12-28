// The running order. The doors, the titles, the verdict, the button and the somersault between the sets are the same in every round.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { lamps, work, check, deal } from "./d-exam.js";
import { site, shop } from "./f-site.js";
import { travel } from "./t-travel.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles,
  lamps, work, check, deal,
  verdict({ won: [O.robot, O.gamma], lost: [O.computer, O.keyboard], before: [7, 7], after: [7, 8], x: 140 }),
  site, shop,
  button([O.keyboard, O.gamma, O.robot, O.claude, O.computer], { x: 240 }),
  travel(),
];
