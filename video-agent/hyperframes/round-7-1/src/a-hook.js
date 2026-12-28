import { THREE, E } from "./lib.js";
import { CUE } from "./script.js";
import { S } from "./town.js";
export function hook(scene) {
  const root = new THREE.Group(); scene.add(root);
  return { root, from: -1, to: CUE.intro.SLAM, views: [[0, { look: S(0, 2, 8), d: 34, yaw: -0.14, pitch: 0.3 }], [2, { look: S(0, 1, 0), d: 58, yaw: -0.1, pitch: 0.5 }], [8.4, { look: S(-4.1, 2.4, 7.2), d: 28, yaw: 0, pitch: 0.2 }], [9.4, { look: S(-4.1, 2.4, 7.2), d: 28, yaw: 0, pitch: 0.35 }], [10, { look: S(0, 1, 0), d: 60, yaw: -0.1, pitch: 0.5 }], [58, { look: S(0, 1, 0), d: 56, yaw: -0.1, pitch: 0.4 }], ], update() {} };
}
