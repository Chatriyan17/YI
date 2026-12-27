// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { streets } from "./d-map.js";
import { verdict } from "./y-verdict.js";
import { year } from "./e-year.js";
import { photos } from "./f-photos.js";
import { plug } from "./g-plug.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, streets,
  verdict({ won: [O.pin], lost: [O.chatgpt, O.claude], before: [2, 4], after: [3, 4], x: 108 }),
  year, photos, plug,
  button([O.gamma, O.chatgpt, O.pin, O.claude, O.keyboard], { x: 200 }),
];
