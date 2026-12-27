// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { test } from "./d-test.js";
import { steps } from "./e-steps.js";
import { home } from "./f-home.js";
import { dinner } from "./g-dinner.js";
import { counter } from "./h-counter.js";
import { tags } from "./i-tags.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";
import { biryani } from "./props.js";

const plate = () => biryani({ grains: 700, wisps: 2 });
export const SCENES = [hook, intro, titles, test, steps, home, dinner, counter, tags, button([O.swiggy, O.pin, plate, O.gamma, O.keyboard], { x: 202 })];
