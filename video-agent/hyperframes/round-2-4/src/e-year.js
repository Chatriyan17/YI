// 2005, as big as a wall. The pin leans on it as if it owned the place, and you try the same.
import { THREE, PAL, E, seg, mix, actor, jolt, face, rain, shock, blob, hop } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const A = [130, 0, -82];
export function year(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LEAN, OUT } = CUE.year;
  const n = add(O.standing("2005", 1.95, { depth: 1.1, track: 0.06 })), sh = add(blob(8.5, 3, 0.42)), pin = actor(add, O.pin(), { k: 0.6, sh: 1.8 }), you = actor(add, O.cursor(), { k: 0.66, sh: 1.2 }), ring = add(shock(PAL.white));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[IN + 0.66, 0.5], [LEAN + 0.12, 0.3]],
    views: [[IN + 0.42, { look: [A[0], 2.2, A[2]], d: 34, yaw: -0.2, pitch: 0.09 }, E.io4], [OUT, { look: [A[0], 2.2, A[2]], d: 31.5, yaw: 0.06, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), y = -7 * go, L = seg(T, LEAN - 0.12, LEAN + 0.12, E.in2), w = T > LEAN + 0.12 ? 0.05 * Math.exp(-6 * (T - LEAN - 0.12)) * Math.sin(26 * (T - LEAN - 0.12)) : 0;
      rain(n, T, IN + 0.3, 6, 0.06); n.position.set(A[0] - 1.25, y, A[2]); n.rotation.z = w * 0.5; const last = n.userData.letters[3]; last.rotation.z = -0.07 * L; sh.position.set(A[0] - 0.9, 0.012, A[2] + 0.3); sh.visible = go < 0.4;
      // the pin comes hopping in and drops its shoulder against the 5
      const q = hop(T, IN + 0.28, IN + 0.62, [A[0] + 6, 0, A[2] + 0.4], [A[0] + 2.75, 0, A[2] + 0.5], 1.5); pin.show(T > IN + 0.2); pin.at(q.x, q.y + y, q.z, q.s); pin.o.rotation.set(0, -0.1, 0.34 * L + w); pin.u.talk(T, 1);
      // you lean on the 2, and slip
      const s = seg(T, LEAN + 0.3, LEAN + 0.5, E.io2), slip = seg(T, LEAN + 0.72, LEAN + 0.9, E.in2), up = seg(T, LEAN + 1.05, LEAN + 1.2); you.at(A[0] - 2.35 + 0.2 * s, y + 2.35 * 0 + jolt(T, IN + 0.62, 0.5) + jolt(T, LEAN + 1.05, 0.5), A[2] + 1.9); you.o.rotation.set(0, 0, 0); face(you.o, cam); you.u.pose(-0.25 * slip * (1 - up), -0.42 * s - 0.75 * slip * (1 - up) + 0.4 * up * s);
      ring.position.set(A[0] + 2.4, 0.03, A[2] + 0.5); ring.userData.run(T, IN + 0.62, { to: 4 });
    },
  };
}
