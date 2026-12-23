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
const PLAN = [[0, 5, s1], [5, 13, s2], [13, 23, s3], [23, 31, s5], [31, 43.9, s6], [43.9, 51, s7], [51, 54, s8], [54, 57.4, s9], [57.4, 65, s10]];
export function makeFilm(stage, only) {
  const live = new Map();
  const get = (i) => { if (!live.has(i)) live.set(i, PLAN[i][2](stage)); return live.get(i); };
  if (!only) PLAN.forEach((_, i) => get(i));
  return {
    draw(t, forceBlur) {
      let i = PLAN.findIndex(([a, b]) => t >= a && t < b); if (i < 0) i = PLAN.length - 1;
      const s = get(i), lt = t - PLAN[i][0];
      stage.draw(s.scene, s.cam, s.update, lt, forceBlur || (s.blur ? s.blur(lt) : 1));
      return i;
    },
  };
}
