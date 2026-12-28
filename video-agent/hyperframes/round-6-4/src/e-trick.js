// Line d1 and the first half of "win": Old Computer's drawer, as long as a corridor, then two counters side by side.
import { THREE, PAL, E, seg, mix, actor, face, jolt, show, pop, drop, jumps, shock } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

const X = 114, Z = -82, CZ = -89; // CZ = the chest's front
export function trick(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PULL, SHUT, ZERO, ONE } = CUE.trick, OUT = CUE.verdict.IN;
  const dr = add(R.drawer()), dsh = add(O.blob(6.4, 4.4, 0.42)), dsh2 = add(O.blob(5.4, 15, 0.3)), pc = actor(add, O.computer({ mine: ["MY TRICK.", "SINCE", "FOREVER."] }), { k: 0.62, sh: 2.4 }), you = actor(add, O.cursor(), { k: 0.72, sh: 1.2, deep: 0.55, dz: 0.05 });
  const C = [["LEARNED", [0], true, -1.45, ZERO], ["WRITTEN DOWN", [1], false, 1.45, ONE]].map(([t, v, n, x, when]) => ({ a: actor(add, R.counter(t, v, { neu: n, w: 2.85 }), { k: 1, sh: 3.4 }), x, when, ring: add(shock(PAL.white)) }));
  dr.position.set(X, 0, CZ); dsh.position.set(X, 0.012, CZ - 1);
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[SHUT + 0.38, 0.35], [ZERO, 0.4], [ONE, 0.5]], quick: [[SHUT, SHUT + 0.4, 3]],
    views: [[IN + 0.42, { look: [X + 0.1, 1.95, CZ + 2.4], d: 41, yaw: 0.2, pitch: 0.3 }, E.io4], [SHUT - 0.05, { look: [X + 0.1, 1.95, CZ + 2.4], d: 39.5, yaw: -0.06, pitch: 0.28 }, E.sine], [SHUT + 0.5, { look: [X + 0.4, 2.35, CZ + 2.5], d: 37.5, yaw: -0.05, pitch: 0.09 }, E.io3], [OUT, { look: [X + 0.4, 2.35, CZ + 2.5], d: 36, yaw: 0.04, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.1, OUT + 0.26, E.in3), off = -7 * go, p = seg(T, PULL, PULL + 0.95, E.io2) * (1 - seg(T, SHUT, SHUT + 0.4, E.in2)), dz = CZ + 0.1 + (R.DR.L - 0.6) * 0.52 * p;
      dr.position.y = off; dr.userData.pull(p); dr.userData.notes.forEach((_, i) => dr.userData.bow(i, 0.16 * Math.sin(T * 6 - i * 0.8) * p + 0.32 * seg(T, SHUT, SHUT + 0.1) * (1 - seg(T, SHUT + 0.3, SHUT + 0.5)))); dsh2.position.set(X, 0.011, CZ + 6 * p); dsh2.scale.y = Math.max(0.01, p); dsh2.visible = p > 0.05 && go < 0.2; dsh.visible = go < 0.2;
      pc.at(X, R.DR.h + 0.12 + jolt(T, PULL, 0.5) + jolt(T, at("d1", 3), 0.35) + jolt(T, SHUT + 0.38, 0.3) + jolt(T, ONE, 0.4) + off, CZ - 1.3).sway(T, 0.02); pc.s.visible = false; pc.u.show(T > at("d1", 3) ? "mine" : "idle"); pc.u.talk(T, 1);
      C.forEach(({ a, x, when, ring }, i) => { const t = SHUT + 0.52 + 0.14 * i, s = seg(T, t - 0.24, t, E.out2), d = drop(T, t, 1.6, { fall: 0.24, bounce: 0.1 }); if (a.show(s > 0)) { a.at(X + x, d.y + jolt(T, when, 0.22) + off, CZ + 3.0, d.s * 0.5, Math.max(0.01, s)); a.o.rotation.set(0, x < 0 ? 0.1 : -0.06, 0.05 * Math.exp(-6 * Math.max(0, T - when)) * Math.sin(20 * Math.max(0, T - when))); a.u.set(0, T < when - 0.08 ? 0 : 1 + 0.55 * Math.exp(-9 * Math.max(0, T - when)) * Math.cos(16 * (T - when))); } ring.position.set(X + x, 0.02, CZ + 3.2); ring.userData.run(T, when, { from: 1.2, to: 4.4 }); });
      // you ride on the drawer's front, then jump onto the counter that isn't empty
      const ride = T < SHUT + 0.4, w = jumps(T, [[0, [X + 1.1, 1.66, CZ + 0.15]], [SHUT + 1.0, [X + 2.25, 2.97, CZ + 3.0], 1.2]], 0.42); you.at(w.x, ride ? 1.66 + 0.06 * Math.abs(Math.sin(T * 9)) + off : w.y + jolt(T, ZERO, 0.25) + jolt(T, ONE, 0.6) + off, ride ? dz + 0.05 : w.z, ride ? 0 : w.s); you.s.visible = false; you.u.pose(0, ride ? -0.3 * p + 0.1 * Math.sin(T * 7) : 0.09 * Math.sin(T * 5)); face(you.o, cam); you.show(T < OUT + 0.05); you.s.visible = false;
    },
  };
}
