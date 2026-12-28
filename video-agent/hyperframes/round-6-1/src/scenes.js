// The running order. The doors, the titles, the button and the somersault between the sets are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { towers } from "./d-towers.js";
import { doors } from "./e-doors.js";
import { type } from "./f-type.js";
import { travel } from "./t-travel.js";
import { button } from "./z-button.js";
import { brain } from "./props.js";
import * as O from "./objects.js";

export const SCENES = [hook, intro, titles, towers, doors, type, button([O.keyboard, O.computer, brain, O.chatgpt], { x: 170 }), travel()];
