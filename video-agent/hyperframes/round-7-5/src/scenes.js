// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { theShow } from "./d-show.js";

export const SCENES = [
  hook, intro, titles, theShow,
];
