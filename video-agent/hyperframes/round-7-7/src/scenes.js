// The running order. The doors, the titles, the scoreboard and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titlesAt } from "./c-titles.js";
import { said } from "./d-said.js";
import { hallScene } from "./e-hall.js";
import { stickerAt } from "./f-sticker.js";
import { lessonAt } from "./g-lesson.js";
import { lastAt } from "./h-last.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { THREE } from "./lib.js";

/** one of our big things as a passenger on the button at the end */
const small = (make, k) => () => { const o = make(), g = new THREE.Group(); o.scale.setScalar(k); g.add(o); return g; };

export const SCENES = [
  hook, intro, titlesAt({ x: 69, close: true }), said, hallScene,
  verdict({ won: [O.chatgpt], lost: [O.computer, O.keyboard], before: [13, 13], after: [13, 14], x: 125, close: true }),
  stickerAt({ x: 141 }), lessonAt({ x: 157 }), lastAt({ x: 173, gap: 17 }),
  button([O.computer, O.chatgpt, small(P.washer, 0.42), small(P.typewriter, 0.72), O.keyboard], { x: 212 }),
];
