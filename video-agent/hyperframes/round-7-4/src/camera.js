// Where the camera is at which moment, for every set of this round (the doors, the titles, the scoreboard and the button bring their own views).
import { THREE, E, seg, mix } from "./lib.js";
import { party } from "./b-rider.js";
import { J0, road, COW, DOOR, CITY, WED, LESSON, HAT } from "./places.js";
import { CUE } from "./script.js";

const { hook: H, titles: C, door: D, data: A, patterns: P, cow: K, predict: F, system: S, ride: R, ten: X, lesson: M, vow: W, again: G, hat: Z, button: N } = CUE;
const eye = (views, o = {}) => (scene) => { const root = new THREE.Group(); scene.add(root); return { root, from: 1e9, to: 1e9, views, update() {}, ...o }; };
const L = ([x, , z], dx, y, dz = 0) => [x + dx, y, z + dz], C0 = road(COW[0], COW[1]);
/** the camera during the ride, for any second of it: it waits by the bridge, then runs ahead of the robot, always in front of everything */
const RIDE = (w) => { const p = seg(w, R.GO + 0.15, R.GO + 1.75, E.io2); return { look: [mix(0.5, -0.4, p), mix(2.7, 2.45, p), mix(-55, WED[2], p)], d: mix(33, 33.5, p), yaw: 0, pitch: 0.12 }; }, between = (a, b) => { const n = Math.ceil((b - a) * 30); return Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1)); };
export const hookEye = eye([
  [0, { look: L(J0, 1.5, 3.1, -0.6), d: 36, yaw: -0.08, pitch: 0.15 }], [0.35, { look: L(J0, 1.4, 3.1, -0.6), d: 35.4, yaw: -0.08, pitch: 0.15 }, E.sine], [1.6, { look: L(J0, 0.35, 2.75), d: 28.5, yaw: -0.02, pitch: 0.1 }, E.io3], [H.MAPS - 1.2, { look: L(J0, 0.35, 2.75), d: 27.5, yaw: 0.02, pitch: 0.1 }, E.sine],
  [H.MAPS - 0.15, { look: L(J0, 3.7, 2.7), d: 41, yaw: 0.0, pitch: 0.12 }, E.io3], [H.ROLL + 0.5, { look: L(J0, 3.7, 2.7), d: 40, yaw: -0.05, pitch: 0.12 }, E.sine], [H.KNOCK - 0.75, { look: L(J0, 3.9, 2.7), d: 39.5, yaw: -0.05, pitch: 0.12 }, E.sine], [H.KNOCK, { look: L(J0, 5.1, 2.7), d: 34, yaw: 0.06, pitch: 0.1 }, E.io3],
  [H.STOP, { look: L(J0, 5.1, 2.7), d: 32.5, yaw: 0.1, pitch: 0.1 }, E.sine], [H.STOP + 0.12, { look: L(J0, 5.1, 2.7), d: 28, yaw: 0.1, pitch: 0.1, roll: 0.03 }, E.out3],
], { shakes: [[H.MAPS, 0.2], [H.MIN, 0.25]], quick: [[H.MAPS - 0.12, H.MAPS + 0.05, 4], [H.MIN - 0.1, H.MIN + 0.05, 3]] });
export const cityEye = eye([
  [D.IN + 0.42, { look: L(DOOR, 0, 2.7), d: 33, yaw: 0.1, pitch: 0.09 }, E.io4], [D.THRU, { look: L(DOOR, 0, 2.7), d: 29, yaw: 0.02, pitch: 0.09 }, E.sine], [D.THRU + 0.45, { look: L(CITY, 0, 2.5), d: 36, yaw: 0, pitch: 0.04 }, E.in2], [D.THRU + 0.95, { look: L(CITY, 0, 0, -1.6), d: 37, yaw: 0, pitch: 0.7 }, E.out2], [A.ON, { look: L(CITY, 0, 0, -1.8), d: 35, yaw: -0.05, pitch: 0.7 }, E.sine], [A.FAST + 0.4, { look: L(CITY, -0.3, 0, -1.6), d: 30, yaw: -0.12, pitch: 0.66 }, E.sine],
  [P.LIFT - 0.1, { look: L(CITY, -0.3, 0, -1.6), d: 30, yaw: -0.12, pitch: 0.66 }, E.sine], [P.LIFT + 0.6, { look: L(CITY, 0.1, 2.25), d: 44, yaw: 0.03, pitch: 0.26 }, E.io3], [K.IN, { look: L(CITY, 0.1, 2.25), d: 43, yaw: 0.1, pitch: 0.26 }, E.sine],
  [K.IN + 0.62, { look: L(C0, 1.3, 3.9, 1.9), d: 38, yaw: -0.98, pitch: 0.14 }, E.io3], [K.BLINK + 0.3, { look: L(C0, 2.1, 4.2, 2.6), d: 30, yaw: -0.88, pitch: 0.12 }, E.sine], [K.OUT, { look: L(C0, 2.1, 4.2, 2.6), d: 29.5, yaw: -0.86, pitch: 0.12 }, E.sine],
  [K.OUT + 0.6, { look: L(CITY, 0.1, 0, -4.1), d: 34, yaw: 0.08, pitch: 0.76 }, E.io3], [S.LANE, { look: L(CITY, 0.1, 0, -4.1), d: 32.5, yaw: -0.04, pitch: 0.76 }, E.sine], [S.DIVE, { look: L(CITY, 0.1, 0, -4.1), d: 32, yaw: -0.05, pitch: 0.76 }, E.sine],
  [S.DIVE + 0.65, RIDE(S.DIVE + 0.65), E.io3], ...between(S.DIVE + 0.7, R.STOP - 0.1).map((t) => [t, RIDE(t), E.lin]), [X.FALL + 0.3, { look: L(WED, -0.4, 2.35), d: 32, yaw: 0.06, pitch: 0.12 }, E.sine], [CUE.verdict.IN, { look: L(WED, -0.4, 2.35), d: 31.5, yaw: 0.07, pitch: 0.12 }, E.sine],
]);
export const lateEye = eye([
  [M.IN + 0.45, { look: L(LESSON, 0, 1.9), d: 29, yaw: -0.12, pitch: 0.2 }, E.io4], [M.SEE, { look: L(LESSON, 0, 1.9), d: 27.5, yaw: 0, pitch: 0.14 }, E.sine], [M.OUT, { look: L(LESSON, 0, 1.9), d: 27.5, yaw: 0.06, pitch: 0.15 }, E.sine],
  [W.IN + 0.5, { look: L(WED, -0.2, 2.7), d: 32, yaw: -0.05, pitch: 0.12 }, E.io4], [W.CLICK, { look: L(WED, -0.3, 2.55), d: 26.5, yaw: 0.05, pitch: 0.11 }, E.sine], [W.BACK, { look: L(WED, -0.3, 2.55), d: 26, yaw: 0.05, pitch: 0.11 }, E.sine], [W.BACK + 0.35, RIDE(R.STOP), E.io2], ...between(W.BACK + 0.4, W.END - 0.05).map((t) => [t, RIDE(party(t)), E.lin]), // the camera drives back as well, the same way
  [W.END + 0.2, RIDE(R.GO), E.lin], [W.END + 0.85, { look: L(J0, 3.9, 4.0, 0.4), d: 43, yaw: -0.85, pitch: 0.13 }, E.io2], [G.OUT, { look: L(J0, 3.9, 4.0, 0.4), d: 41.5, yaw: -0.82, pitch: 0.13 }, E.sine],
  [Z.IN + 0.5, { look: L(HAT, -0.2, 3.25), d: 47, yaw: 0.12, pitch: 0.1 }, E.io3], [N.GO - 0.02, { look: L(HAT, -0.2, 3.25), d: 45, yaw: -0.05, pitch: 0.12 }, E.sine],
], { shakes: [[W.CLICK, 0.5]] });
