import { town } from "./town.js";
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";
export const SCENES = [town, hook, intro, titles, button([O.photos, O.gemini, O.chatgpt, O.claude, O.keyboard], { x: 74 })];
