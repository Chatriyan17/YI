// The running order. Each scene owns its own set and camera; one studio draws them all.
import { s1 } from "./s1.js";
import { s2 } from "./s2.js";
import { s3 } from "./s3.js";
import { s5 } from "./s5.js";
import { s6 } from "./s6.js";
import { s7 } from "./s7.js";
import { s8 } from "./s8.js";
import { s9 } from "./s9.js";
import { s10 } from "./s10.js";
import { toScript } from "./script.js";
const PLAN = [[0, 5, s1], [5, 13, s2], [13, 23, s3], [23, 31, s5], [31, 43.9, s6], [43.9, 51, s7], [51, 54, s8], [54, 57.4, s9], [57.4, 65, s10]];
// the hardest hits: twice the blur passes, so nothing breaks up into separate copies
const HITS = [[1.36, 1.6], [4.84, 5.16], [11.7, 12.94], [13.82, 14.24], [17.98, 18.22], [28.6, 28.94], [32.3, 32.66], [36.26, 36.64], [38, 38.2], [43.62, 43.9], [46.86, 47.16], [47.3, 47.62], [60.9, 61.4]];
export function makeFilm(stage, only) {
  const live = new Map();
  const get = (i) => { if (!live.has(i)) live.set(i, PLAN[i][2](stage)); return live.get(i); };
  if (!only) PLAN.forEach((_, i) => get(i));
  return {
    /** the frame at film second T. Scenes run on the script's clock, which waits for the voices; the second argument is the film's own */
    draw(T, forceBlur) {
      const t = toScript(T) + 1e-6; let i = PLAN.findIndex(([a, b]) => t >= a && t < b); if (i < 0) i = PLAN.length - 1;
      const s = get(i), lt = t - PLAN[i][0];
      const n = forceBlur || (s.blur ? s.blur(lt) : 1);
      stage.draw(s.scene, s.cam, (d) => s.update((d ? toScript(T + d) : t) - PLAN[i][0], T + d), !forceBlur && n > 4 && HITS.some(([a, b]) => t >= a && t < b) ? 16 : n);
      return i;
    },
  };
}
