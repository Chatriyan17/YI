// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [hook, intro, titles, button([O.keyboard, O.chatgpt, O.computer, O.claude, O.gamma], { x: 170 })];
