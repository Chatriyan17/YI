// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { story } from "./d-story.js";
import { travel } from "./t-travel.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, story,
  verdict({ won: [O.computer, O.powerpoint], lost: [O.chatgpt, O.gamma], before: [0, 2], after: [1, 2], x: 100 }),
  button([O.powerpoint, O.chatgpt, O.computer, O.claude, O.swiggy], { x: 122 }),
  travel(),
];
