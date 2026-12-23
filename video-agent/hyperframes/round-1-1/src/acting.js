// Personalities, as movement only. Each takes an object from objects.js and the time.
import { clamp, hash, ring, seg, E } from "./lib.js";

/** ChatGPT, overconfident: dots bounce like it can't wait to answer. */
export function gptTalk(o, t, a, b) {
  const on = seg(t, a, a + 0.15) * (1 - seg(t, b - 0.15, b));
  o.userData.dots.forEach((d, i) => { const s = Math.max(0, Math.sin(2 * Math.PI * (t * 2.1 - i * 0.17))); d.position.y = 0.02 + 0.34 * s * on; d.scale.setScalar(1 + 0.12 * s * on); });
}
/** Claude, calm: three lines write themselves, once, without hurry. */
export function claudeWrite(o, t, t0, step = 0.2) {
  o.userData.lines.forEach((l, i) => { l.scale.x = Math.max(0.12, seg(t, t0 + i * step, t0 + i * step + 0.42, E.out3)); });
}
/** Keyboard, argumentative: real key presses in quick mechanical bursts. */
export function kbTalk(o, t, a, b, rate = 13) {
  const keys = o.userData.keys;
  keys.forEach((k) => { k.position.z = k.userData.z; });
  if (t < a || t > b) return 0;
  const n = Math.floor((t - a) * rate), f = (t - a) * rate - n;
  for (let j = 0; j < 3; j += 1) {
    const k = keys[Math.floor(hash(n * 3 + j + 1) * keys.length)];
    k.position.z = k.userData.z - 0.15 * Math.sin(Math.PI * clamp(f * 1.15));
  }
  return (n % 2 ? 1 : -1) * 0.025;
}
/** YouTube, attention seeker: the play button pumps, the bar runs. */
export function ytTalk(o, t, a, b) {
  const on = t >= a && t < b;
  const p = on ? Math.pow(Math.max(0, Math.sin(2 * Math.PI * (t - a) * 2.4)), 3) : 0;
  o.userData.btn.scale.setScalar(1 + 0.26 * p);
  return p;
}
/** Google Maps, veteran: a slow, sure lean, like a compass settling. */
export const pinLean = (t, t0) => ring(t, t0, 0.2, 1.5, 2.6);
