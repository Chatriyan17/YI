// Part one: the service. A plan of three parts hangs in the air, the foot of the lamp comes out of the floor, and a list as big as a door says what it's for.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, burst, size, hop } from "./lib.js";
import * as O from "./objects.js";
import { fridge, lamp, plan, cart } from "./props.js";
import { CUE } from "./script.js";

const B = [80, 0, -82], K = 0.74, LX = B[0] - 2.35;
export function service(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PARTS, ONE, LIST, CART, CLICK, OUT } = CUE.service;
  const fr = add(fridge()), ls = fr.userData.list, l = add(lamp()), pl = add(plan()), ct = actor(add, cart(), { k: 0.82, sh: 3.4 }), sw = actor(add, O.swiggy(), { k: 0.44, sh: 1.6 }), coin = actor(add, O.coin(), { k: 0.4, sh: 1.2 }), you = actor(add, O.cursor(), { k: 0.72, sh: 1.2, deep: 0.55, dz: 0.05 }), r1 = add(shock(PAL.white)), r2 = add(shock(PAL.white)), bits = add(burst(18, 5, { size: 0.16, speed: 6, up: 3, colors: [PAL.black, PAL.white] }));
  l.userData.show(1, 0); l.userData.show(2, 0); l.scale.setScalar(K); pl.scale.setScalar(K); const UP = ONE + 0.32;
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[UP, 0.5], [CLICK, 0.12]],
    views: [[IN + 0.42, { look: [B[0] - 0.75, 2.75, B[2]], d: 36, yaw: 0.12, pitch: 0.08 }, E.io4], [LIST - 0.35, { look: [B[0] - 0.7, 2.7, B[2]], d: 34, yaw: 0.02, pitch: 0.09 }, E.sine], [LIST + 0.15, { look: [B[0] + 0.7, 2.95, B[2]], d: 30, yaw: -0.07, pitch: 0.06 }, E.io3], [CART - 0.4, { look: [B[0] + 0.7, 2.95, B[2]], d: 28.5, yaw: -0.02, pitch: 0.06 }, E.sine], [CART + 0.1, { look: [B[0] - 0.1, 2.6, B[2]], d: 35, yaw: 0.05, pitch: 0.09 }, E.io3], [OUT, { look: [B[0] - 0.2, 2.55, B[2]], d: 33.5, yaw: 0.1, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = 11 * seg(T, OUT - 0.14, OUT + 0.2, E.in3);
      fr.scale.setScalar(0.92); fr.position.set(B[0] + 0.75, -go, B[2] - 1.8);
      const up = seg(T, ONE - 0.1, UP, E.back(1.6)), click = jolt(T, CLICK, 0.18, 0.26); l.position.set(LX, mix(-1.4, 0, up) + click - go, B[2] + 0.6); l.userData.show(0, T > ONE - 0.12); l.rotation.y = 0.1 * Math.sin(T * 1.3) + 0.5 * (1 - seg(T, ONE, CLICK, E.io2));
      pl.position.set(LX, -go + 0.02, B[2] + 0.6); [0, 1, 2].forEach((i) => pl.userData.show(i, seg(T, PARTS + 0.13 * i, PARTS + 0.13 * i + 0.22, E.back(1.6)) * (i ? 1 : 1 - seg(T, ONE, ONE + 0.2)))); pl.rotation.y = 0;
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach((i) => ls.userData.mark(i, 0)); ls.rotation.z = 0.05 * Math.exp(-3 * Math.max(0, T - LIST)) * Math.sin(16 * Math.max(0, T - LIST)); ls.position.z = 0.3; ls.scale.setScalar(Math.max(0.001, 1 - seg(T, OUT - 0.2, OUT - 0.04, E.in2))); // the small letters go before the drop, or they flicker
      // Swiggy knocks on the list, then hops aside for the cart
      const s = hop(T, LIST - 0.35, LIST, [B[0] - 0.5, 0, B[2] + 2.4], [B[0] - 0.85, 0, B[2] + 1.6], 1.1); sw.at(s.x, s.y + jolt(T, CART, 0.4) - go, s.z, s.s); sw.o.rotation.set(0, Math.atan2(cam.position.x - sw.o.position.x, cam.position.z - sw.o.position.z) + 0.05 * Math.sin(T * 1.9), 0.05 * Math.sin(T * 2.6)); sw.u.talk(T, 1);
      const c = seg(T, CART - 0.45, CART + 0.1, E.out3), cx = mix(B[0] + 8, B[0] + 1.15, c); ct.show(T > CART - 0.45); ct.at(cx, -go, B[2] + 2.6, 0.05 * Math.sin(c * Math.PI)); ct.o.rotation.set(0, -0.1, 0.05 * (1 - c)); ct.u.roll(cx); ct.u.set(0);
      coin.at(B[0] - 3.6, 1.98 * 0.4 + jolt(T, PARTS, 0.3) + jolt(T, UP, 0.5) + jolt(T, CLICK, 0.5) - go, B[2] + 2.2); coin.o.rotation.set(0, 0.3 + 0.1 * Math.sin(T * 1.9) + Math.PI * 2 * seg(T, ONE - 0.1, ONE + 0.4, E.io2), 0.05 * Math.sin(T * 2.6)); coin.u.talk(T, 1);
      const y0 = [B[0] - 2.0, 0, B[2] + 2.6], y1 = [B[0] + 1.7, 0, B[2] + 2.6], q = hop(T, UP - 0.05, UP + 0.4, y0, y1, 2.0); // the foot comes up right behind you and throws you
      const cy = hop(T, CART + 0.02, CART + 0.4, y1, [B[0] + 0.95, 1.55, B[2] + 2.6], 1.4), w = T < CART ? q : cy; you.at(w.x, w.y + jolt(T, LIST + 0.1, 0.4) - go, w.z, w.s); you.s.visible = T < CART; you.u.pose(w.s * 0.5, 0.09 * Math.sin(T * 5) + (T > UP - 0.05 && T < UP + 0.4 ? -Math.PI * 2 * seg(T, UP - 0.05, UP + 0.4) : 0)); face(you.o, cam); if (T > OUT - 0.1 || T < IN + 0.35) you.show(0); else you.o.visible = true;
      r1.position.set(LX, 0.03, B[2] + 0.6); r1.userData.run(T, UP, { from: 1, to: 4.5 }); r2.position.set(LX, 0.4, B[2] + 0.6); r2.userData.run(T, CLICK, { from: 0.9, to: 2.6 }); bits.userData.run(T, UP - 0.1, [LX, 0.2, B[2] + 1.2]); void size; void pop;
    },
  };
}
