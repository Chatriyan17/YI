// The running order. The doors, the titles, the verdict and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { gateRun } from "./d-gate.js";
import { passes } from "./e-pass.js";
import { home } from "./f-home.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { group } from "./lib.js";

// the verdict and the button set the size of everybody themselves, so the small ones come a little bigger here
const guard = () => { const pc = P.guard({ heart: P.heart }); pc.userData.show("heart"); return pc; }, theme = () => P.picker(1.45), coin = () => { const c = O.coin(), g = group(c); c.scale.setScalar(0.85); c.position.y = 1.66; g.userData = {}; return g; };
export const SCENES = [
  hook, intro, titles, gateRun,
  verdict({ won: [theme, guard], lost: [O.gamma], before: [1, 4], after: [2, 4], x: 120, k: 0.42, apart: [2.45, 1.2], away: [1.5] }),
  passes, home,
  button([O.keyboard, O.gamma, theme, guard, coin], { x: 204 }),
];
