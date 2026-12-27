// The lesson: the more the AI decides, the bigger the undo key next to it. You turn the dial, and you jump on the key.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst, put, jumps, mat, kf } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [215, 0, -82];
export function dial(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, TURN, GROW, PRESS, OUT } = CUE.dial;
  const d = actor(add, P.dial(1.65), { k: 0.92, sh: 4.6, deep: 0.36 }), key = add(P.bigKey("", { w: 3.0, l: 3.0, tilt: 0.62, m: mat.brick(), icon: P.undoIcon })), you = add(O.cursor()), rg = add(shock(PAL.white)), bits = add(burst(26, 44, { size: 0.17, speed: 8, up: 4, colors: [PAL.white, PAL.brick, PAL.lav] }));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[GROW + 0.75, 0.3], [PRESS, 0.6]],
    views: [[IN + 0.42, { look: [B[0] - 0.6, 2.6, B[2]], d: 32, yaw: 0.16, pitch: 0.09 }, E.io4], [GROW - 0.1, { look: [B[0] - 0.4, 2.6, B[2]], d: 32, yaw: 0.06, pitch: 0.12 }, E.sine], [GROW + 0.7, { look: [B[0] + 0.45, 2.45, B[2]], d: 36.5, yaw: -0.06, pitch: 0.16 }, E.io3], [OUT, { look: [B[0] + 0.45, 2.4, B[2]], d: 34.5, yaw: -0.12, pitch: 0.17 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.32, OUT - 0.02, E.in3), v = kf(T, [TURN, 0.08], [TURN + 1.35, 0.62, E.io2], [GROW, 0.62], [GROW + 0.75, 1, E.io3]), k = kf(T, [TURN, 0.36], [TURN + 1.35, 0.62, E.io2], [GROW, 0.62], [GROW + 0.75, 1.08, E.back(1.6)]);
      d.at(B[0] - 1.75, -go, B[2] - 0.6); d.o.rotation.y = 0.12 + 0.03 * Math.sin(T * 1.7); d.u.turn(v);
      const x = T - PRESS, dn = x < -0.03 ? 0 : x < 0.03 ? seg(x, -0.03, 0.03) : 1 - 0.75 * seg(x, 0.12, 0.4, E.back(2)); key.userData.push(dn); key.scale.setScalar(k); key.position.set(B[0] + mix(1.3, 1.6, seg(k, 0.36, 1.12)), -go, B[2] + 1.9); key.rotation.y = -0.12; const f = key.userData.stand(0.15, -0.9);
      // you push the pointer round, then jump over and land on the key
      const tip = d.u.tip(v), hand = [B[0] - 1.75 + tip[0] * 0.92 + 0.42, tip[1] * 0.92 - 0.95, B[2] + 0.55], r = kf(T, [PRESS - 0.5, 0], [PRESS, 1]), q = T < PRESS - 0.5 ? { x: hand[0], y: hand[1], z: hand[2], s: 0 } : jumps(T, [[0, hand], [PRESS, [f[0], f[1] + go, f[2]], 1.7], [PRESS + 0.5, [f[0], f[1] + go, f[2]], 0.7]], 0.48); put(you, q.x, q.y - go, q.z, 0.68, q.s); you.userData.pose(0, r ? 0.08 * Math.sin(T * 6) : 0.12 * Math.sin(T * 9)); face(you, cam);
      rg.position.set(key.position.x, 0.03, key.position.z); rg.userData.run(T, PRESS, { from: 2, to: 5 }); bits.userData.run(T, PRESS, [key.position.x, 1.6, key.position.z + 0.6]);
    },
  };
}
