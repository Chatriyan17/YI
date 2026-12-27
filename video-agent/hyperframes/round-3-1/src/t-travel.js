// You travel along: whenever one set has dropped away and the next isn't there yet, you somersault across the empty space.
import { THREE, seg, mix } from "./lib.js";
import * as O from "./objects.js";
import { CUE, DURATION } from "./script.js";

export function travel(scene) {
  const root = new THREE.Group(), you = O.cursor(), v = new THREE.Vector3(); root.add(you); scene.add(root);
  const JUMPS = [CUE.pull.OUT, CUE.gap.OUT, CUE.verdict.OUT, CUE.over.OUT, CUE.apps.OUT];
  return { root, from: 0, to: DURATION, views: [],
    update(T, cam) {
      const t = JUMPS.find((j) => T > j - 0.17 && T < j + 0.27); you.visible = t !== undefined; if (!you.visible) return;
      const p = seg(T, t - 0.17, t + 0.27); v.set(mix(-1.1, 1.5, p), -2.6 + 4 * 3.0 * p * (1 - p), -24).applyQuaternion(cam.quaternion).add(cam.position); you.position.copy(v); you.quaternion.copy(cam.quaternion); you.scale.setScalar(0.85);
      you.userData.pose(0.12 * Math.sin(Math.PI * p), 0.3 - Math.PI * 2 * p);
    },
  };
}
