import { THREE } from "./lib.js";
import * as P from "./props.js";
import { CUE } from "./script.js";
export function hook(scene) {
  const root = new THREE.Group(); scene.add(root); const tap = P.bigTap(); root.add(tap); tap.position.set(-1.1, 0, -82);
  return { root, from: -1, to: CUE.intro.SLAM, views: [[0, { look: [0, 2.3, -82], d: 32, yaw: -0.1, pitch: 0.1 }]], update(T) { tap.userData.drip(T, [1.9, 4.2]); tap.userData.turn(T * 0.3); } };
}
