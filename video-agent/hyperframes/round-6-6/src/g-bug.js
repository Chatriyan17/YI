// The word for it. The term card lands in front of the machine, and OUT OF ORDER drops off.
import { THREE, PAL, E, seg, mix, actor, face, jolt, drop, shock, pop, hop, size, put } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { CUE } from "./script.js";

const B = [147, 0, -82];
export function bug(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, CARD, DROP, OUT } = CUE.bug, Z = B[2], M = [B[0] - 0.4, 0, Z];
  const m = add(X.ballMachine()), msh = add(O.blob(9, 4.4, 0.42)), sign = add(X.sign()), card = add(O.term("Term 18/70", "Non-determinism")), coin = actor(add, O.coin(), { k: 0.46, sh: 1.7 }), pc = actor(add, O.computer({ hm: ["HM."] }), { k: 0.5, sh: 2.5 }), you = add(O.cursor()), ring = add(shock(PAL.white)), b = X.ball(); m.add(b);
  const NAIL = 5.75, GO = DROP - 0.36, loop = [IN - 0.6, IN + 0.95, IN + 2.5].map((t, i) => X.way(i % 2 ? [1, -1, 1, 1, -1, -1] : [-1, 1, 1, -1, -1, 1], t, { hop: 0.17 })), view = (x, y, d, yaw = 0, pitch = 0.07) => ({ look: [B[0] + x, y, Z], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: [[CARD, 0.25], [DROP, 0.4]], views: [[IN + 0.42, view(-0.3, 3.35, 41.5, 0.12), E.io4], [DROP, view(-0.3, 3.3, 40.5, -0.02), E.sine], [OUT, view(-0.3, 3.3, 40.5, -0.08), E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.38, E.in3), dn = -10 * go; m.position.set(M[0], dn, Z); msh.position.set(M[0], 0.012, Z + 0.5); msh.visible = go < 0.3; m.userData.hit(T, loop); const w = loop.filter((q) => T > q.hits[0] - 0.4).pop() || loop[0]; b.userData.set(w, T);
      // the string gives way on one side, then the sign falls off and hangs itself on Old Computer
      const lose = seg(T, GO - 0.28, GO, E.io2), f = seg(T, GO, DROP, E.in2); const sk = mix(1, 0.56, f), wob = 0.1 * Math.exp(-6 * Math.max(0, T - DROP)) * Math.sin(20 * Math.max(0, T - DROP)); sign.scale.setScalar(sk); sign.position.set(mix(M[0], B[0] - 3.72, f), mix(NAIL, 2.1, f) + 1.3 * f * (1 - f) + jolt(T, DROP + 0.03, 0.2) + dn, Z + mix(1.35, 4.2, Math.min(1, f * 2.2))); sign.rotation.set(-0.12 * f, 0.18 * f, 0.06 * Math.sin(T * 3) * (1 - lose) - 0.3 * lose * (1 - f) + 0.07 * f + wob);
      const p = pop(T, CARD - 0.05, 1e9, 0.32); size(card, p * 0.98); card.position.set(M[0] + 0.45, 2.35 + 0.05 * Math.sin(T * 3) + dn, Z + 3.4); card.rotation.set(-0.05, 0.05 * Math.sin(T * 2), -0.02);
      const q = hop(T, IN + 0.1, IN + 0.5, [B[0] + 8, 0, Z + 2], [B[0] + 3.35, 0, Z + 1.8], 1.5); coin.at(q.x, 1.95 * 0.46 + q.y + dn, q.z, q.s); coin.s.position.y = 0.012; coin.o.rotation.set(0, -0.15 + 0.14 * Math.sin(T * 2), 0.05 * Math.sin(T * 2.6)); coin.u.talk(T, 1); coin.o.position.y += jolt(T, DROP, 0.4);
      pc.at(B[0] - 4.0, jolt(T, DROP, 0.45) + dn, Z + 2.2).sway(T, 0.25); pc.u.show("hm"); ring.position.set(B[0] - 3.9, 0.03, Z + 2.4); ring.userData.run(T, DROP, { to: 5.5 });
      put(you, B[0] + 2.2, dn + 0.08 * Math.abs(Math.sin(T * 5)) + jolt(T, DROP, 0.5), Z + 4.4, 0.6); you.userData.pose(0, 0.1 * Math.sin(T * 5)); face(you, cam);
    },
  };
}
