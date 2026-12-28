// The lesson: a tower of your own. You go down from door to door and look in. Behind three it's light, behind one it's dark.
import { THREE, PAL, E, seg, mix, face, pop, jolt, jumps, shock, clamp, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 112, Z = -82, DARK = 1;
export function doors(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, OPEN, THAT, OUT } = CUE.doors, { DH } = P;
  const t = add(P.doorTower(DARK)), sh = add(O.blob(7.5, 4, 0.4)), sign = add(O.plank("YOUR AI", { w: 3.4, h: 0.85, d: 0.6, m: undefined })), you = add(O.cursor()), halo = add(shock(PAL.brick, { flat: false, w: 0.07 })), U = t.userData;
  const y = (r) => (3 - r) * DH + 0.16, v = (x, h, d, yaw, pitch = 0.05) => ({ look: [X + x + 0.02 * d, h, Z], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[THAT, 0.4]],
    views: [[IN + 0.46, v(-0.2, 4.95, 56, -0.14), E.io4], [OPEN[3], v(-0.2, 4.85, 54.5, 0.04), E.sine], [THAT - 0.05, v(-0.2, 4.85, 54, 0.05), E.sine], [THAT + 0.4, v(0, y(DARK) + 0.75, 35, 0.1), E.io3], [OUT, v(0, y(DARK) + 0.75, 33, 0.02), E.sine]],
    update(T) {
      const go = 13 * seg(T, OUT - 0.1, OUT + 0.26, E.in3); root.position.y = -go; const it = seg(T, THAT - 0.1, THAT + 0.05);
      t.position.set(X, 0, Z); t.rotation.z = wobble(T, THAT, 0.012, 3, 6); sh.position.set(X, 0.012, Z); sign.position.set(X, 4 * DH + 0.22 + jolt(T, THAT, 0.3), Z - 0.7); sign.rotation.z = 0.02 * Math.sin(T * 2.4);
      OPEN.forEach((o, r) => U.open(r, seg(T, o, o + 0.32, E.back(1.3)) + (r === DARK ? 0.04 * Math.sin(T * 6) * it : 0), r === DARK ? pop(T, o + 0.22) * (1 + 0.35 * it) : pop(T, o + 0.22)));
      halo.position.set(X + U.X, y(DARK) + 0.85, Z + 0.35); halo.userData.run(T, THAT, { from: 0.7, to: 2.3, dur: 0.55 });
      const at = (r) => [X + U.X + 0.92, y(r), Z + 0.75], q = jumps(T, [[0, [X + U.X + 1.0, 4 * DH + 0.24, Z + 0.1]], ...OPEN.map((o, r) => [o + 0.02, at(r), 0.45]), [THAT - 0.02, [X + U.X + 0.92, y(DARK), Z + 0.75], 0.7]], 0.32); you.position.set(q.x, q.y + 0.06 * Math.abs(Math.sin(T * 5)), q.z); you.scale.setScalar(0.72); you.userData.pose(q.s, -0.12 + 0.08 * Math.sin(T * 5) - 0.18 * it); face(you, cam); you.visible = T < OUT - 0.1;
    },
  };
}
