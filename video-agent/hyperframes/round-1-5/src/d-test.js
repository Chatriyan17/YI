// The test is on you. A lane with a finish that says GO BACK; then a phone that says PAID, next to a hill of coins somebody would have to count.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, mesh, mat } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 80, Z = -82;
export function test(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, TEST, YOU, PHONE, PAID, COINS, PC, SLIP, OUT } = CUE.test;
  const lane = add(new THREE.Group()), white = mat.flat("#FFFFFF"), strip = (w, l, x, z, m = white) => { const s = mesh(new THREE.PlaneGeometry(w, l), m, { x, y: 0.015, z }); s.rotation.x = -Math.PI / 2; lane.add(s); return s; }; strip(5.4, 15, 0, -4.2, mat.flat("#EBD6BC")); strip(0.14, 15, -2.7, -4.2); strip(0.14, 15, 2.7, -4.2); strip(5.54, 0.2, 0, 3.2); lane.position.set(X, 0, Z);
  const gate = actor(add, P.gate("GO BACK", 6.2, 3.85), { k: 1, sh: 7.5, deep: 0.2 }), ref = actor(add, O.coin(), { k: 0.5, sh: 1.8 }), you = actor(add, O.cursor(), { k: 0.95, sh: 1.5, deep: 0.55, dz: 0.05 }), ph = actor(add, O.phone({ scan: P.SCREENS.scan, paid: P.SCREENS.paid }), { k: 0.86, sh: 2.8 }), hill = add(P.coins()), hsh = actor(add, new THREE.Group(), { sh: 5.2, deep: 0.5 }), pc = actor(add, O.computer({ maybe: P.shout("MAYBE."), hm: P.shout("...") }), { k: 0.5, sh: 1.6 }), s1 = add(shock(PAL.white)), s2 = add(shock(PAL.white));
  return { root, from: IN - 0.1, to: OUT + 0.35, shakes: [[TEST, 0.4], [YOU, 0.45], [PHONE, 0.35], [COINS + 0.4, 0.4]], quick: [],
    views: [[IN + 0.42, { look: [X, 2.5, Z - 2], d: 36, yaw: 0.2, pitch: 0.14 }, E.io4], [PHONE - 0.25, { look: [X, 2.4, Z - 1], d: 33, yaw: 0.08, pitch: 0.12 }, E.sine], [PHONE + 0.35, { look: [X - 0.3, 2.3, Z], d: 33, yaw: -0.1, pitch: 0.1 }, E.io3], [PC, { look: [X - 0.2, 2.3, Z], d: 32, yaw: 0.05, pitch: 0.1 }, E.sine], [OUT, { look: [X + 0.1, 2.4, Z], d: 30, yaw: 0.12, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), dn = -8 * go; lane.position.y = dn; // everything drops away before the camera leaves
      gate.drop(T, TEST, [X, 0, Z - 9], 8, { bounce: 0.1, amp: 0.08 }); gate.o.position.y += dn;
      ref.walk(T, [[IN, [X - 1.7, 0, Z + 0.4]], [PHONE - 0.1, [X - 0.15, 0, Z - 2.6], 1.6]]); ref.o.position.y += 1.95 * 0.5 + jolt(T, TEST, 0.4) + jolt(T, YOU, 0.4) + jolt(T, COINS + 0.4, 0.3) + dn; ref.o.rotation.set(0, 0.2 * Math.sin(T * 1.9), 0.07 * Math.sin(T * 2.8)); ref.u.talk(T, 1);
      you.walk(T, [[IN, [X + 2.0, 0, Z + 2.4]], [YOU, [X + 0.2, 0, Z + 2.6], 1.7], [PAID, [X - 0.55, 0, Z + 1.9], 0.9], [COINS + 0.75, [X + 0.15, 0, Z + 2.2], 0.9], [SLIP + 0.1, [X - 0.65, 0, Z + 1.9], 1.1]]); you.o.position.y += jolt(T, PHONE, 0.4) + jolt(T, COINS + 0.4, 0.35) + dn; you.u.pose(0.06 * Math.sin(T * 6), 0.1 * Math.sin(T * 4) + (T > COINS + 0.75 && T < SLIP ? -0.22 : 0)); face(you.o, cam);
      ph.drop(T, PHONE, [X - 1.95, 0, Z + 0.3], 7, { bounce: 0.2 }); ph.o.position.y += jolt(T, COINS + 0.4, 0.2) + dn; ph.sway(T, 0.22); ph.u.show(T > PAID ? "paid" : "scan"); const v = T > PAID ? 0.1 * Math.exp(-8 * (T - PAID)) * Math.cos(22 * (T - PAID)) : 0; ph.o.scale.multiplyScalar(1 + v);
      const sag = seg(T, SLIP, SLIP + 0.35, E.back(1.6)), H = hill.userData.H; hill.position.set(X + 1.5, dn, Z - 0.5); hill.userData.pour(T, COINS, sag); hsh.at(X + 1.5, 0, Z - 0.5); hsh.show(T > COINS && go < 0.3);
      const top = H * 0.86 * (1 - 0.34 * sag); pc.show(T > PC - 0.1); pc.hop(T, PC - 0.1, PC + 0.22, [X + 5, 0.4, Z - 1.4], [X + 1.5, top, Z - 0.6], 2.2); pc.s.visible = false; if (T > PC + 0.22) pc.o.position.y = top; pc.o.position.y += dn; pc.o.rotation.set(0, -0.12, 0.06 * Math.sin(T * 5) * (1 - sag) - 0.2 * sag); pc.u.show(T > SLIP + 0.2 ? "hm" : "maybe"); pc.u.talk(T, 1);
      s1.position.set(X + 0.2, 0.03, Z + 2.6); s1.userData.run(T, YOU, { to: 3 }); s2.position.set(X + 1.5, 0.03, Z - 0.5); s2.userData.run(T, COINS + 0.4, { from: 1.4, to: 5 });
    },
  };
}
