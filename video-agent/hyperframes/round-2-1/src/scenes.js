// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { proof } from "./d-proof.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [hook, intro, titles, proof, button([O.powerpoint, O.chatgpt, O.keyboard, O.claude, O.gamma], { x: 245 })];
