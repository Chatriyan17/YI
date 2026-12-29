// A cloud of steam, and out of it rolls the Rocket of 1829. The printing press lands next to it: 1455. Faster is old. And Keyboard finds its grandma.
import { THREE, PAL, E, seg, mix, kf, actor, face, jolt, drop, blob, shock, pop, size } from "./lib.js";
import * as O from "./objects.js";
import { loco, press, LOCO, PRESS } from "./machines.js";
import { dust, trail } from "./props.js";
import { CUE } from "./script.js";

export const D = [125, 0, -82]; const LX = -2.7, PX = 3.05;
export function old(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LOCO: L, YEAR, PRESS: PR, SHEET, KB, TYPE, WIDE, OUT } = CUE.old, STOP = YEAR - 0.1;
  const l = add(loco()), ls = add(blob(11, 4, 0.4)), p = add(press(["1455"])), ps = add(blob(6.5, 5.5, 0.4)), kb = actor(add, O.keyboard(), { k: 0.52, sh: 2.7 }), you = actor(add, O.cursor(), { k: 0.66, sh: 1.2, deep: 0.55, dz: 0.05 }), coin = add(O.coin()), cs = add(blob(2.6, 1.2, 0.38)), rob = actor(add, O.robot(), { k: 0.68, sh: 1.2 });
  const caps = ["A", "B", "C"].map((c) => add(O.keycap(c, { w: 0.72, h: 0.72, d: 0.4 }))), cloud = add(trail(30, { r: 1.7, life: 1.9, o: 0.95 })), puffs = add(trail(26, { r: 0.6, life: 1.7, o: 0.9 })), low = add(trail(16, { r: 0.5, life: 1.0, o: 0.8 })), du = add(dust(16, 5, 3.4)), ring = add(shock(PAL.white));
  const way = (T) => mix(-9.2, LX, seg(T, IN - 0.1, STOP, E.out2)); // it takes its time
  return { root, from: IN - 0.25, to: OUT + 0.42, shakes: [[PR, 0.8], [KB + 0.42, 0.2]], quick: [[PR - 0.2, PR, 3]],
    views: [[IN + 0.42, { look: [D[0] - 2.6, 2.9, D[2]], d: 45, yaw: 0.22, pitch: 0.06 }, E.io4], [PR - 0.35, { look: [D[0] - 2.4, 2.9, D[2]], d: 41, yaw: 0.05, pitch: 0.07 }, E.sine], [PR - 0.02, { look: [D[0] - 0.1, 2.9, D[2]], d: 50, yaw: 0.0, pitch: 0.08 }, E.io3], [SHEET + 0.15, { look: [D[0] + 0.1, 2.9, D[2]], d: 49, yaw: -0.03, pitch: 0.085 }, E.sine], [KB + 0.05, { look: [D[0] + 2.2, 2.75, D[2]], d: 42, yaw: -0.05, pitch: 0.12 }, E.io2], [TYPE + 0.22, { look: [D[0] + PX - 0.2, 2.0, D[2] + 3.2], d: 22, yaw: -0.05, pitch: 0.6 }, E.io2], [WIDE - 0.25, { look: [D[0] + PX - 0.2, 2.0, D[2] + 3.2], d: 20.5, yaw: 0.05, pitch: 0.6 }, E.sine], [WIDE + 0.2, { look: [D[0], 2.9, D[2]], d: 50, yaw: 0.08, pitch: 0.08 }, E.io3], [OUT, { look: [D[0], 2.9, D[2]], d: 48.5, yaw: 0.12, pitch: 0.08 }, E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.06, OUT + 0.38, E.in3), dn = -9.5 * go, x = way(T), chug = 0.05 * Math.abs(Math.sin((T - IN) * 7.5)) * (1 - seg(T, STOP - 0.3, STOP + 0.1)), shy = go < 0.3;
      l.position.set(D[0] + x, dn + jolt(T, PR, 0.3), D[2]); l.userData.roll(x + 9.2); l.userData.talk(T, 1); l.userData.body.position.y = chug + 0.025 * Math.sin(T * 9); l.userData.body.rotation.z = 0.03 * Math.exp(-4 * Math.max(0, T - STOP)) * Math.sin(12 * Math.max(0, T - STOP)); ls.position.set(D[0] + x - 1.8, 0.012, D[2]); ls.visible = shy;
      // steam: first the whole stage full, then a puff from the chimney every beat
      cloud.userData.run(T, (i) => [D[0] - 9.5 + (i % 10) * 1.35 + 0.4 * Math.sin(i * 4), 0.9 + 1.55 * Math.floor(i / 10) + 0.4 * Math.sin(i * 2.3), D[2] + 2.6 + 1.6 * Math.sin(i * 1.7), IN - 0.2 + 0.03 * (i % 10) + 0.05 * Math.floor(i / 10)]);
      puffs.userData.run(T, (i) => { const t = IN + 0.35 + i * 0.36; return [D[0] + way(t) + LOCO.chimney[0] - 0.35 * Math.max(0, T - t), 6.45 + 0.5 * Math.max(0, T - t) * 0 - 0.0 + dn, D[2] - 0.6, t]; }); // they drift back over the boiler, a pale cloud behind the headline
      low.userData.run(T, (i) => { const t = i < 10 ? IN + 0.4 + i * 0.14 : STOP + (i - 10) * 0.04; return [D[0] + way(t) + 0.8 + 0.7 * Math.sin(i * 2), 0.5, D[2] + 1.9 + 0.4 * Math.sin(i), t]; });
      const d = drop(T, PR, 6.4, { fall: 0.3, bounce: 0.05, amp: 0.1 }), k = seg(T, PR - 0.3, PR - 0.16, E.out2); p.visible = k > 0; p.position.set(D[0] + PX, Math.min(d.y, 1.1) + dn, D[2] - 0.3); p.scale.set(k, k * (1 + d.s), k); p.rotation.y = -0.16; ps.position.set(D[0] + PX, 0.012, D[2] + 0.6); ps.visible = T > PR && shy; p.userData.turn(kf(T, [PR + 0.2, 0], [SHEET - 0.12, 1, E.io2], [SHEET + 0.2, 0.3, E.io2])); p.userData.sheet(seg(T, SHEET - 0.05, SHEET + 0.45) * (1 - seg(T, KB + 0.25, KB + 0.5))); p.userData.talk(T, 1); du.position.set(D[0] + PX, 0, D[2] + 1.2); du.userData.run(T, PR, 1.0); ring.position.set(D[0] + PX, 0.03, D[2]); ring.userData.run(T, PR, { from: 2, to: 9 });
      // Keyboard: runs from the left all the way to the lead letters
      const a0 = [D[0] - 3.0, 0, D[2] + 3.2], a1 = [D[0] + PX - 2.5, 0, D[2] + 3.0]; kb.show(T > STOP - 0.6); if (T < KB) kb.hop(T, STOP - 0.55, STOP - 0.1, [D[0] - 11, 0, D[2] + 3.2], a0, 1.2); else kb.walk(T, [[0, a0], [KB + 0.42, a1, 1.7]], 0.42); kb.o.position.y += jolt(T, PR, 0.7) + 0.35 * seg(T, TYPE, TYPE + 0.2) * (1 - seg(T, WIDE, WIDE + 0.2)) + dn; kb.o.rotation.set(-0.35 * seg(T, TYPE, TYPE + 0.2) * (1 - seg(T, WIDE, WIDE + 0.2)), T > KB ? 0.3 : 0.1, 0.04 * Math.sin(T * 3)); kb.u.talk(T, 1); kb.s.visible = kb.o.visible && shy;
      // its own A, B and C jump out and stand in front of the lead ones
      caps.forEach((c, i) => { const t = TYPE + 0.12 + 0.2 * i, q = E.back(1.6)(seg(T, t, t + 0.26)), back = seg(T, WIDE - 0.1, WIDE + 0.12, E.in2); size(c, q * (1 - back)); const px = D[0] + PX + (i - 1) * 0.78 - 0.42, pz = D[2] + 3.45 + 0.12 * (i - 1); c.position.set(mix(D[0] + PX - 2.9, px, q), 1.55 + 0.06 * Math.sin(T * 4 + i) + 0.5 * Math.sin(Math.PI * Math.min(1, q)), pz); face(c, cam); c.rotateZ(0.06 * Math.sin(T * 5 + i)); });
      const y0 = [D[0] - 2.4, 0, D[2] + 3.6]; you.walk(T, [[IN, [D[0] - 0.2, 0, D[2] + 3.2]], [L, y0, 0.8], [PR + 0.05, [D[0] - 0.4, 0, D[2] + 3.4], 1.3], [TYPE + 0.05, [D[0] + PX + 1.95, 0, D[2] + 2.9], 2.2], [WIDE + 0.25, [D[0] + 3.7, 0, D[2] + 4.2], 0.8]], 0.4); you.o.position.y += dn; you.u.pose(0, 0.09 * Math.sin(T * 5)); face(you.o, cam); you.s.visible = shy;
      // the host rolls in and points out what they all have in common
      const ck = 0.52, ci = seg(T, WIDE - 0.05, WIDE + 0.45, E.out3), cx = mix(-9, -1.6, ci); coin.visible = T > WIDE - 0.05; coin.scale.setScalar(ck); coin.position.set(D[0] + cx, 1.98 * ck + dn, D[2] + 4.2); coin.rotation.set(0, 0.2 * Math.sin(T * 1.8), -(cx + 1.6) / (1.95 * ck) + 0.04 * Math.sin(T * 2.5)); coin.userData.talk(T, 1); cs.position.set(D[0] + cx, 0.013, D[2] + 4.3); cs.visible = coin.visible && shy;
      rob.show(T > WIDE); rob.hop(T, WIDE + 0.05, WIDE + 0.4, [D[0] + 8, 0, D[2] + 4], [D[0] + 1.15, 0, D[2] + 4.0], 1.2); rob.o.position.y += dn; rob.o.rotation.y = -0.35; rob.u.arms(0.3, 0.3); rob.u.look(-0.4, 0.15); rob.u.wind(T, 0.5); rob.u.talk(T); rob.s.visible = rob.o.visible && shy;
    },
  };
}
