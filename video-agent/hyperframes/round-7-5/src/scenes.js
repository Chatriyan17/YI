// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
import * as O from "./objects.js";
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { theShow } from "./d-show.js";
import { finale } from "./e-finale.js";
import { button } from "./z-button.js";

export const SCENES = [
  hook, intro, titles, theShow, finale, button([O.gamma, O.chatgpt, O.robot, O.keyboard, O.computer], { x: 164 }),
];
