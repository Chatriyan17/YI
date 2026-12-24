// Characters move with their own recording: how loud each one is at any film second (from src/timing.js).
import { SPOKEN } from "./timing.js";

/** 0 to 1: how loud this character is at film second T. A syllable comes at once and lets go over a few frames. */
export function loud(who, T) {
  const l = SPOKEN.find((x) => x.who === who && T >= x.from && T < x.from + x.length + 0.15); if (!l || !l.loud) return 0;
  const at = (i) => { let v = 0; for (let k = 0; k < 5; k += 1) v = Math.max(v, (+l.loud[i - k] || 0) * 0.72 ** k); return v / 9; }, u = (T - l.from) * 30, i = Math.floor(u);
  return at(i) + (at(i + 1) - at(i)) * (u - i);
}
