import { THREE, E } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { CUE } from "./script.js";
export function hook(scene) { const root = new THREE.Group(); scene.add(root); const m = X.ballMachine(), c = X.cat(), b = X.ball(), g = O.chatgpt(); root.add(m, c, g); m.add(b); m.position.set(-2, 0, -82); c.position.set(2.9, 0, -81.4); c.rotation.y = -0.25; g.scale.setScalar(0.5); g.position.set(-2, 6.95, -82); const w = X.way([1, -1, 1, 1, -1, 1], 0.4);
  return { root, from: -1, to: 99, views: [[0, { look: [0.1, 4.6, -82], d: 48, yaw: -0.1, pitch: 0.06 }], [2, { look: [0.1, 4.6, -82], d: 48, yaw: -0.1, pitch: 0.06 }], [2.4, { look: [2.9, 3, -82], d: 26, yaw: -0.1, pitch: 0.06 }], [3.2, { look: [2.9, 3, -82], d: 26, yaw: 0.5, pitch: 0.06 }], [3.6, { look: [-2, 4.5, -82], d: 27, yaw: 0.1, pitch: 0.06 }], [9, { look: [-2, 2.5, -82], d: 27, yaw: 0.1, pitch: 0.12 }]],
    update(T) { b.userData.set(w, T); m.userData.hit(T, [w]); m.userData.mark(1); c.userData.tail(T); c.userData.breathe(T); c.userData.eyes(T < 2.6 ? 0.55 : T < 3 ? 0 : 1); } }; }
