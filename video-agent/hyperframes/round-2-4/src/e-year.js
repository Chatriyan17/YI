// 2005, as big as a wall. The pin leans on it as if it owned the place, and you try the same.
import { THREE, PAL, E, seg, mix, actor, jolt, face, rain, shock, blob, hop } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const A = [130, 0, -82];
export function year(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LEAN, OUT } = CUE.year;
  const SZ = 1.6, top = add(O.standing("20", SZ, { depth: 1.1, track: 0.05 })), dn = add(O.standing("05", SZ, { depth: 1.1, track: 0.05 })), sh = add(blob(6, 3, 0.42)), pin = actor(add, O.pin(), { k: 0.68, sh: 1.8 }), you = actor(add, O.cursor(), { k: 0.62, sh: 0.01 }), ring = add(shock(PAL.white));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[IN + 0.66, 0.5], [LEAN + 0.12, 0.3]],
    views: [[IN + 0.42, { look: [A[0], 2.2, A[2]], d: 31, yaw: -0.16, pitch: 0.09 }, E.io4], [OUT, { look: [A[0], 2.2, A[2]], d: 28.5, yaw: 0.06, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), y = -7 * go, L = seg(T, LEAN - 0.12, LEAN + 0.12, E.in2), w = T > LEAN + 0.12 ? 0.05 * Math.exp(-6 * (T - LEAN - 0.12)) * Math.sin(26 * (T - LEAN - 0.12)) : 0;
      rain(dn, T, IN + 0.24, 6, 0.06); rain(top, T, IN + 0.38, 6, 0.06); dn.position.set(A[0] - 1.35, y, A[2]); top.position.set(A[0] - 1.35, y + SZ + 0.03, A[2]); dn.rotation.z = w * 0.25; top.rotation.z = w * 0.5 + 0.035 * L; top.position.x -= 0.06 * L; sh.position.set(A[0] - 1.2, 0.012, A[2] + 0.3); sh.visible = go < 0.4;
      // the pin comes hopping in and drops its shoulder against the 5
      const q = hop(T, IN + 0.28, IN + 0.62, [A[0] + 6, 0, A[2] + 0.4], [A[0] + 1.42, 0, A[2] + 0.5], 1.5); pin.show(T > IN + 0.2); pin.at(q.x, q.y + y, q.z, q.s); pin.o.rotation.set(0, -0.1, 0.27 * L + w); pin.u.talk(T, 1);
      // you lean on the 2, and slip
      const s = seg(T, LEAN + 0.3, LEAN + 0.5, E.io2), slip = seg(T, LEAN + 0.72, LEAN + 0.9, E.in2), up = seg(T, LEAN + 1.05, LEAN + 1.2); you.at(A[0] - 2.2 + 0.2 * s, y + 2 * SZ + 0.03 + 5 * (1 - seg(T, IN + 0.45, IN + 0.75, E.in2)) + jolt(T, LEAN + 0.12, 0.35) + jolt(T, LEAN + 1.05, 0.5), A[2] + 0.3); you.o.rotation.set(0, 0, 0); face(you.o, cam); you.u.pose(-0.25 * slip * (1 - up), -0.42 * s - 0.75 * slip * (1 - up) + 0.4 * up * s);
      ring.position.set(A[0] + 1.85, 0.03, A[2] + 0.5); ring.userData.run(T, IN + 0.62, { to: 4 });
    },
  };
}
