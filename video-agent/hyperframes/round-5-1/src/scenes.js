// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
// The staircase stays from its first step to the end of the film, so nothing has to bridge a gap and the somersault (t-travel.js) isn't used.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { stairs, climb } from "./d-climb.js";
import { top } from "./e-top.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, stairs, climb, top,
  button([O.gamma, O.chatgpt, O.computer, O.claude, O.keyboard], { x: 130 }),
];
