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
import { THREE } from "./lib.js";
import * as O from "./objects.js";
import { biryani } from "./props.js";

const plate = () => { const b = biryani({ grains: 1200, wisps: 2 }), g = new THREE.Group(); b.scale.setScalar(1.3); g.add(b); g.userData = { float: b.userData.float }; return g; }; // in the middle of the cast, a little bigger than the logos
export const SCENES = [hook, intro, titles, test, steps, home, dinner, counter, tags, button([O.swiggy, O.pin, plate, O.gamma, O.keyboard], { x: 202 })];
