// STANDARD: whenever one set has dropped away and the next one isn't there yet, you somersault across the empty floor. It follows the OUT of
// every scene in CUE by itself. If a scene has its own bridge (something that carries you over), name it: travel("story").
import { THREE, seg, mix } from "./lib.js";
import * as O from "./objects.js";
import { CUE, DURATION } from "./script.js";

export const travel = (...not) => (scene) => {
  const root = new THREE.Group(), you = O.cursor(), v = new THREE.Vector3(); root.add(you); scene.add(root);
  const JUMPS = Object.entries(CUE).filter(([k, c]) => c.OUT && !["hook", "intro", "titles", ...not].includes(k)).map(([, c]) => c.OUT);
  return { root, from: 0, to: DURATION, views: [],
    update(T, cam) {
      const t = JUMPS.find((j) => T > j - 0.1 && T < j + 0.25); you.visible = t !== undefined; if (!you.visible) return;
      const p = seg(T, t - 0.1, t + 0.25); v.set(mix(-1.1, 1.5, p), -2.6 + 12 * p * (1 - p), -24).applyQuaternion(cam.quaternion).add(cam.position); you.position.copy(v); you.quaternion.copy(cam.quaternion); you.scale.setScalar(0.85);
      you.userData.pose(0.12 * Math.sin(Math.PI * p), 0.3 - Math.PI * 2 * p);
    },
  };
};
