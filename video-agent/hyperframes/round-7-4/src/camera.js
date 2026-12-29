// Where the camera is at which moment, for every set of this round (the doors, the titles, the scoreboard and the button bring their own views).
import { THREE, E } from "./lib.js";
import { J0, road, COW, DOOR, CITY, WED, LESSON, HAT } from "./places.js";
import { CUE } from "./script.js";

const { hook: H, titles: C, door: D, data: A, patterns: P, cow: K, predict: F, system: S, ride: R, ten: X, lesson: M, vow: W, again: G, hat: Z, button: N } = CUE;
const eye = (views, o = {}) => (scene) => { const root = new THREE.Group(); scene.add(root); return { root, from: 1e9, to: 1e9, views, update() {}, ...o }; };
const L = ([x, , z], dx, y, dz = 0) => [x + dx, y, z + dz], C0 = road(COW[0], COW[1]);
export const hookEye = eye([
  [0, { look: L(J0, 2.3, 3.3, -1), d: 42, yaw: -0.1, pitch: 0.17 }], [0.35, { look: L(J0, 2.2, 3.2, -1), d: 41, yaw: -0.09, pitch: 0.165 }, E.sine], [1.5, { look: L(J0, 1.0, 2.75), d: 27, yaw: -0.02, pitch: 0.1 }, E.io3], [H.MAPS - 0.75, { look: L(J0, 0.8, 2.75), d: 26, yaw: 0.02, pitch: 0.1 }, E.sine],
  [H.MAPS - 0.15, { look: L(J0, 3.7, 2.7), d: 41, yaw: 0.0, pitch: 0.12 }, E.io3], [H.ROLL + 0.5, { look: L(J0, 3.7, 2.7), d: 40, yaw: -0.05, pitch: 0.12 }, E.sine], [H.KNOCK - 0.75, { look: L(J0, 3.9, 2.7), d: 39.5, yaw: -0.05, pitch: 0.12 }, E.sine], [H.KNOCK, { look: L(J0, 4.7, 2.7), d: 34, yaw: 0.06, pitch: 0.1 }, E.io3],
  [H.STOP, { look: L(J0, 4.7, 2.7), d: 32.5, yaw: 0.1, pitch: 0.1 }, E.sine], [H.STOP + 0.12, { look: L(J0, 4.8, 2.7), d: 28, yaw: 0.1, pitch: 0.1, roll: 0.03 }, E.out3],
], { shakes: [[H.MAPS, 0.5], [H.MIN, 0.7]], quick: [[H.MAPS - 0.12, H.MAPS + 0.05, 4], [H.MIN - 0.1, H.MIN + 0.05, 3]] });
export const cityEye = eye([
  [D.IN + 0.42, { look: L(DOOR, 0, 2.7), d: 33, yaw: 0.1, pitch: 0.09 }, E.io4], [D.THRU, { look: L(DOOR, 0, 2.7), d: 29, yaw: 0.02, pitch: 0.09 }, E.sine], [D.THRU + 0.75, { look: L(CITY, 0, 2.3), d: 38, yaw: 0, pitch: 0.62 }, E.io2], [A.ON, { look: L(CITY, 0, 2.3), d: 36, yaw: -0.05, pitch: 0.62 }, E.sine], [A.FAST + 0.4, { look: L(CITY, 0, 2.1, 0.5), d: 31, yaw: -0.12, pitch: 0.56 }, E.sine],
  [P.LIFT - 0.1, { look: L(CITY, 0, 2.1, 0.5), d: 31, yaw: -0.12, pitch: 0.56 }, E.sine], [P.LIFT + 0.6, { look: L(CITY, 0, 3.0), d: 37, yaw: 0.05, pitch: 0.3 }, E.io3], [K.IN, { look: L(CITY, 0, 3.0), d: 35.5, yaw: 0.14, pitch: 0.29 }, E.sine],
  [K.IN + 0.62, { look: L(C0, 0, 3.7), d: 36, yaw: -0.98, pitch: 0.14 }, E.io3], [K.BLINK + 0.3, { look: L(C0, 0.5, 4.0), d: 28, yaw: -0.86, pitch: 0.12 }, E.sine], [K.OUT, { look: L(C0, 0.5, 4.0), d: 27.5, yaw: -0.84, pitch: 0.12 }, E.sine],
  [K.OUT + 0.6, { look: L(CITY, 0, 2.0), d: 35, yaw: 0.1, pitch: 0.55 }, E.io3], [S.LANE, { look: L(CITY, 0, 1.9), d: 33, yaw: -0.06, pitch: 0.56 }, E.sine], [S.DIVE, { look: L(CITY, 0, 1.9), d: 32, yaw: -0.07, pitch: 0.56 }, E.sine],
  [S.DIVE + 0.55, { look: [0.5, 2.7, -76], d: 34, yaw: 0, pitch: 0.12 }, E.io3], [R.GO + 0.45, { look: [0.3, 2.7, -72], d: 33, yaw: 0, pitch: 0.12 }, E.in2], [R.STOP - 0.1, { look: L(WED, -0.4, 2.6), d: 33.5, yaw: 0, pitch: 0.12 }, E.out2], [X.FALL + 0.3, { look: L(WED, -0.4, 2.55), d: 32, yaw: 0.06, pitch: 0.12 }, E.sine], [CUE.verdict.IN, { look: L(WED, -0.4, 2.55), d: 31.5, yaw: 0.07, pitch: 0.12 }, E.sine],
]);
export const lateEye = eye([
  [M.IN + 0.45, { look: L(LESSON, 0, 2.2), d: 34, yaw: -0.12, pitch: 0.24 }, E.io4], [M.SEE, { look: L(LESSON, 0, 2.2), d: 31, yaw: 0, pitch: 0.16 }, E.sine], [M.OUT, { look: L(LESSON, 0, 2.2), d: 31, yaw: 0.06, pitch: 0.17 }, E.sine],
  [W.IN + 0.45, { look: L(WED, -0.2, 2.6), d: 32, yaw: -0.05, pitch: 0.12 }, E.io4], [W.CLICK, { look: L(WED, -0.3, 2.4), d: 26.5, yaw: 0.05, pitch: 0.11 }, E.sine], [W.BACK, { look: L(WED, -0.3, 2.4), d: 26, yaw: 0.05, pitch: 0.11 }, E.sine], [W.BACK + 0.5, { look: L(WED, -0.3, 2.6), d: 33.5, yaw: 0, pitch: 0.12 }, E.io2], [W.END - 0.4, { look: [0.3, 2.7, -70], d: 34, yaw: 0, pitch: 0.12 }, E.io2],
  [W.END + 0.35, { look: L(J0, 2.2, 3.2, -1), d: 32, yaw: -0.85, pitch: 0.13 }, E.io2], [G.OUT, { look: L(J0, 2.4, 3.2, -1), d: 30, yaw: -0.82, pitch: 0.13 }, E.sine],
  [Z.IN + 0.5, { look: L(HAT, 0, 2.6), d: 36, yaw: 0.12, pitch: 0.1 }, E.io3], [N.GO - 0.02, { look: L(HAT, 0, 2.7), d: 32, yaw: -0.05, pitch: 0.11 }, E.sine],
], { shakes: [[W.CLICK, 0.5]] });
