// What comes next: three huge closed boxes, and twelve cards that hover above them and wait. bigBox and powerCard are in things.js.
import { THREE, E, PAL, seg, actor, drop, pop, face, jolt, shock } from "./lib.js";
import * as O from "./objects.js";
import * as Q from "./things.js";
import { CUE } from "./script.js";

export const AT = [47, 0, -82];
export function boxes(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LAND, CARDS, WAIT } = CUE.boxes, OUT = CUE.button.GO;
  const box = LAND.map(() => actor(add, Q.bigBox(), { k: 0.8, sh: 3.6, deep: 0.7 })), cards = Array.from({ length: 12 }, () => add(Q.powerCard())), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55 }), ring = LAND.map(() => add(shock(PAL.white))), X = (i) => AT[0] - 0.4 + (i - 1) * 2.42;
  return { root, from: IN, to: OUT + 0.4, shakes: LAND.map((t, i) => [t, 0.35 + 0.1 * i]),
    views: [[IN + 0.42, { look: [AT[0], 2.35, AT[2]], d: 39, yaw: 0.12, pitch: 0.1 }, E.io4], [OUT - 0.02, { look: [AT[0], 2.35, AT[2]], d: 36.5, yaw: -0.08, pitch: 0.12 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.16, OUT + 0.12, E.in3);
      box.forEach((b, i) => { const p = seg(T, LAND[i] - 0.26, LAND[i] - 0.06, E.out2), d = drop(T, LAND[i], 2.2, { fall: 0.26, bounce: 0.1, amp: 0.1 }); b.show(p > 0); b.at(X(i), d.y - 7 * go, AT[2] + 0.3 * (i === 1 ? 1 : 0), d.s, 0.8 * Math.max(0.01, p)); b.o.rotation.y = 0.05 * (1 - i); b.o.userData.lid(0.02 * Math.max(0, Math.sin((T - WAIT) * 9)) * seg(T, WAIT, WAIT + 0.1) * (i === 1 ? 1 : 0.4)); ring[i].position.set(X(i), 0.03, AT[2] + 0.3); ring[i].userData.run(T, LAND[i], { to: 3.4 }); });
      cards.forEach((c, i) => { const col = i % 6, row = Math.floor(i / 6), t = CARDS + 0.07 * i, k = pop(T, t); c.visible = k > 0.01; c.scale.setScalar(Math.max(0.01, 0.8 * k)); c.position.set(AT[0] - 0.4 + (col - 2.5) * 1.17, 4.75 - row * 1.42 + 0.09 * Math.sin(T * 2.2 + i * 0.9) - 8 * go, AT[2] + 0.9); c.rotation.set(0, 0.22 * Math.sin(T * 1.6 + i * 0.7) + Math.PI * (1 - Math.min(1, k)), 0.05 * Math.sin(T * 1.9 + i)); });
      you.hop(T, IN + 0.1, IN + 0.5, [AT[0] - 7, 0, AT[2] + 3.4], [AT[0] - 1.6, 0, AT[2] + 3.4], 1.6); LAND.forEach((t) => { you.o.position.y += jolt(T, t, 0.45, 0.3); }); you.o.position.y -= 7 * go; you.u.pose(0.06 * seg(T, CARDS, CARDS + 0.4), 0.09 * Math.sin(T * 4) - 0.1); face(you.o, cam);
    },
  };
}
