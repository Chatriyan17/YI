// "I have no button for that." Old Computer stands on its own chest of drawers and pulls out one after the other. Nothing in any of them. A moth. Then the count: 0.
import { THREE, PAL, E, seg, mix, actor, face, jolt, jumps, shock, burst, drop } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 110, Z = -82, CX = X - 2.15;
export function drawers(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PULL, MOTH, ZERO, OUT } = CUE.drawers;
  const c = P.chest(["BUTTONS", "MENUS", "COMMANDS", "SETTINGS"]), box = actor(add, c, { k: 1, sh: 5.4 }), pc = actor(add, O.computer({ look: ["WAIT_"], none: ["NONE."], zero: ["0"] }), { k: 0.58, sh: 0.1 }), zero = add(O.standing("0", 2.7, { depth: 0.95, bevel: 0.09 })), zsh = add(O.blob(3.4, 1.6, 0.42)), coin = actor(add, O.coin(), { k: 0.44, sh: 1.9 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55 }), m = add(P.moth()), ring = add(shock(PAL.white)), bits = add(burst(20, 6, { size: 0.15, speed: 7, up: 4, colors: [PAL.white, PAL.black, PAL.brick] }));
  const { D, TOP } = c.userData, spot = (i) => [CX + (i % 2 ? 0.1 : -0.7), D[i].y + c.userData.H / 2 - 0.06, Z + P.CHEST.d / 2 + P.CHEST.out * (0.42 + 0.19 * i)];
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [...PULL.map((t) => [t, 0.25]), [ZERO, 0.75]], quick: [[ZERO - 0.14, ZERO + 0.05, 4]],
    views: [[IN + 0.42, { look: [X - 1.2, 3.0, Z], d: 34, yaw: 0.28, pitch: 0.3 }, E.io4], [MOTH, { look: [X - 1.2, 2.95, Z], d: 31, yaw: 0.14, pitch: 0.32 }, E.sine], [ZERO - 0.3, { look: [X - 0.7, 2.95, Z], d: 32.5, yaw: 0.02, pitch: 0.24 }, E.sine], [ZERO, { look: [X - 0.5, 2.9, Z], d: 34, yaw: -0.03, pitch: 0.2 }, E.io2], [OUT, { look: [X - 0.5, 2.85, Z], d: 32.5, yaw: -0.12, pitch: 0.18 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.1, OUT + 0.26, E.in3), off = -9 * go, thud = PULL.reduce((v, t) => v + jolt(T, t, 0.14, 0.2), 0) + jolt(T, ZERO, 0.3);
      box.drop(T, IN + 0.32, [CX, 0, Z], 7); box.o.position.y += off; PULL.forEach((t, i) => { const x = T - t; c.userData.pull(i, x < -0.12 ? 0 : x < 0 ? E.in2((x + 0.12) / 0.12) : 1 - 0.12 * Math.exp(-9 * x) * Math.abs(Math.sin(18 * x))); });
      pc.at(CX, box.o.position.y + TOP + thud, Z - 0.1).show(box.o.visible); pc.o.rotation.set(0.1 * seg(T, PULL[0], PULL[0] + 0.2), 0.1 * Math.sin(T * 2), 0.04 * Math.sin(T * 3)); pc.s.visible = false; pc.u.talk(T, 1); pc.u.show(T < PULL[2] ? "look" : T < ZERO ? "none" : "zero");
      // you look into every single one
      const q = jumps(T, [[IN, [X + 1.5, 0, Z + 3]], ...PULL.map((t, i) => [t + 0.3, spot(i), 0.55]), [ZERO - 0.02, [X - 1.0, 0, Z + 4.2], 0.8]], 0.26); you.at(q.x, q.y + jolt(T, ZERO + 0.02, 0.5) + off, q.z, q.s); you.s.visible = q.y < 0.6; you.show(box.o.visible && T < OUT - 0.1); you.s.visible = you.o.visible && q.y < 0.6; you.u.pose(0, 0.12 + 0.1 * Math.sin(T * 6)); face(you.o, cam);
      // the only one at home
      const u = seg(T, MOTH, MOTH + 1.35), my = spot(3); m.visible = u > 0 && u < 1; m.position.set(mix(my[0] - 0.6, X + 1.2, u) + 0.5 * Math.sin(u * 13), mix(my[1] - 0.2, 6.6, u) + 0.35 * Math.sin(u * 19), Z + 3.1 - u); m.rotation.set(-0.3, 0.4 * Math.sin(u * 9), 0.5 * Math.sin(u * 11)); m.scale.setScalar(0.85); m.userData.fly(T);
      const z = drop(T, ZERO, 9, { fall: 0.26, bounce: 0.1 }); zero.visible = zsh.visible = T > ZERO - 0.26; zero.position.set(X + 0.72, z.y + off, Z + 1.2); zero.scale.set(1 - 0.4 * z.s, 1 + z.s * 0.6, 1); zero.rotation.y = -0.08 + 0.05 * Math.sin(T * 1.6); zsh.position.set(X + 0.72, 0.013, Z + 1.3); zsh.visible = zsh.visible && go < 0.1; zero.userData.letters.forEach((l) => { l.userData.mesh.material.color.set("#1D191E"); });
      // the coin counts, and sits down on the result
      coin.show(T > MOTH + 0.1); if (T < ZERO - 0.26) coin.drop(T, MOTH + 0.4, [X + 0.72, 0.86, Z + 1.2], 6); else { const b = seg(T, ZERO - 0.26, ZERO - 0.08, E.out2), t2 = seg(T, ZERO + 0.02, ZERO + 0.4); coin.at(X + 0.72, (T < ZERO + 0.02 ? mix(0.86, 5.8, b) : mix(5.8, 2.75 + 0.86, E.in2(t2)) + jolt(T, ZERO + 0.4, 0.25, 0.25)) + off, Z + 1.2); } coin.o.rotation.set(0, 0.3 * Math.sin(T * 2.2) + Math.PI * 2 * seg(T, ZERO - 0.2, ZERO + 0.35, E.io2), 0.05 * Math.sin(T * 4)); coin.u.talk(T, 1);
      ring.position.set(X + 0.72, 0.03, Z + 1.2); ring.userData.run(T, ZERO, { from: 1, to: 6 }); bits.userData.run(T, ZERO, [X + 0.72, 0.2, Z + 1.6]);
    },
  };
}
