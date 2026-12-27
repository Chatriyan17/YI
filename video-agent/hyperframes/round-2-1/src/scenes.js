// The running order. The doors, the titles and the button are the same in every round; everything else is this round's own.
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { proof } from "./d-proof.js";
import { reveal } from "./e-reveal.js";
import { words, guest } from "./f-words.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import * as O from "./objects.js";

export const SCENES = [
  hook, intro, titles, proof, reveal,
  verdict({ won: [], lost: [O.powerpoint, O.gamma], before: [1, 4], after: [1, 4], x: 182, k: 0.4 }), // a draw: the cards only shiver
  words, guest, button([O.powerpoint, O.chatgpt, O.keyboard, O.claude, O.gamma], { x: 245 }),
];
