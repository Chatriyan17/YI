// What the washing machine does with whatever gets into it: shared by the first scene and the last one, so that the joke looks the same twice.
import { E, seg, mix, clamp, hash } from "./lib.js";
import * as P from "./props.js";

export const M = P.WM, F = M.D / 2, KK = 0.78, N = 8, PITCH = P.WL * KK, RING = 1.7;
/** the way of the train: along the rails from the right, up in an arch like a noodle, down into the drum, then round and round. In the machine's own measures */
export const RAIL = 3.2;
export const way = P.track([[40, 1.02, F + RAIL], [10, 1.02, F + RAIL], [7.4, 1.1, F + RAIL], [5.6, 2.3, F + RAIL - 0.3], [4.6, 4.5, F + RAIL - 1.0], [3.3, 5.75, F + 1.3], [2.1, 5.1, F + 0.1], [RING, M.CY, F - 1.15]], [0, M.CY, F - 1.15, RING, 0]);
/** the machine shakes: how far its body leans and lifts, for a strength a */
export const shaking = (o, T, a) => { o.rotation.z = 0.012 * a * Math.sin(T * 12); o.position.x += 0.07 * a * Math.sin(T * 9.1); o.position.y += 0.09 * a * Math.abs(Math.sin(T * 7.4)); };
/** soap in the lower half of the drum: bubbles i0 to i0 + 34 of a foam(), high = 0 to 1, in the machine's place [x, y, z] */
export function suds(f, i0, T, high, [x, y, z], a = 0) {
  const n = 34; for (let i = 0; i < n; i += 1) { const h = hash(i + 3), u = 2 * hash(i + 51) - 1, top = -1.9 + 1.85 * high + 0.22 * a * Math.sin(T * 5 + u * 3), v = mix(-2.2, top, h ** 0.7), r = 0.34 + 0.3 * hash(i + 91), w = Math.sqrt(Math.max(0, 2.2 * 2.2 - v * v)) - 0.1; f.userData.put(i0 + i, x + u * w, y + M.CY + v + 0.06 * Math.sin(T * 2.3 + i), z + F - 0.42 + 0.1 * hash(i + 7), high <= 0.01 ? 0 : r * seg(high, 0, 0.3)); } return i0 + n;
}
/** foam that squeezes out all around the door: 30 bubbles, p = how much */
export function squeeze(f, i0, T, p, [x, y, z], go = 0) {
  const n = 30; for (let i = 0; i < n; i += 1) { const a = -Math.PI / 2 + (i / n - 0.5) * 5.4, q = seg(p, 0.55 * hash(i + 11), 0.55 * hash(i + 11) + 0.45, E.out2), r = M.R + 0.42 + 0.25 * hash(i + 5); f.userData.put(i0 + i, x + r * Math.cos(a), y + M.CY + r * Math.sin(a) - 1.5 * go, z + F + 0.35 + 0.2 * hash(i), q * (1 - go) * (0.32 + 0.34 * hash(i + 23)) * (1 + 0.08 * Math.sin(T * 6 + i))); } return i0 + n;
}
/** the wave: n bubbles pour out of the open door from t on and lie in front of the machine. away = 0 to 1 blows them off to the left. low = how far they reach */
export function pour(f, i0, n, T, t, [x, y, z], { away = 0, w = 5.2, deep = 5.6, x0 = 0, pile = 2.3 } = {}) {
  for (let i = 0; i < n; i += 1) {
    const u = 2 * hash(i + 200) - 1, d = Math.sqrt(hash(i + 300)), p = clamp((T - t - 0.25 * hash(i + 400)) / (0.55 + 0.35 * d)), e = E.out2(p), s = (0.42 + 0.5 * hash(i + 500)) * (1 - 0.3 * d), X = x0 + u * w * Math.sqrt(1 - 0.45 * d * d), Z = F + 0.7 + d * deep, Y = 0.18 + pile * (1 - d ** 1.6) * hash(i + 600) ** 0.8, a = seg(away, 0.35 * hash(i + 700), 0.35 * hash(i + 700) + 0.65, E.in2);
    f.userData.put(i0 + i, x + mix(0.9 * u, X, e) - 3.5 * a + 0.05 * Math.sin(T * 1.8 + i), y + Math.max(0.12, mix(2.4, Y, E.in2(p)) + 1.1 * 4 * p * (1 - p) * 0.35) + 3.4 * a * hash(i + 800), z + mix(F - 0.4, Z, e), p <= 0 ? 0 : s * seg(p, 0, 0.25) * (1 - seg(a, 0.1, 0.75)));
  } return i0 + n;
}
