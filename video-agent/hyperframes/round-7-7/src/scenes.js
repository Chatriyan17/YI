import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titlesAt } from "./c-titles.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titlesAt({ x: 69, close: true }),
];
