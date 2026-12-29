// A block as tall as a door: on its front stands what was SAID, a train in a net. You turn it round, and there's what was MEANT.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst, blob, hop } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

export const SAID = [84, 0, -82];
export function said(scene, { cam }) {
  const B = SAID, root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LAND, TURN, ROUND, OUT } = CUE.block;
  const kb = O.keyboard(), k = 1.0, b = actor(add, P.saidBlock(kb), { k, sh: 6.6, deep: 0.5 }), coin = actor(add, O.coin(), { k: 0.5, sh: 1.9 }), you = actor(add, O.cursor(), { k: 0.95, sh: 1.5, deep: 0.55 }), bits = add(burst(26, 8, { size: 0.2, speed: 8, up: 3, colors: [PAL.white, PAL.lav] })), ring = add(shock(PAL.white));
  return { root, from: IN - 0.1, to: OUT + 0.45, shakes: [[LAND, 0.6], [ROUND, 0.4]], quick: [[LAND - 0.2, LAND + 0.04, 3]],
    views: [[IN + 0.42, { look: [B[0] - 0.3, 2.9, B[2]], d: 39, yaw: 0.2, pitch: 0.09 }, E.io4], [TURN, { look: [B[0] - 0.3, 2.85, B[2]], d: 38, yaw: 0.08, pitch: 0.09 }, E.sine], [ROUND + 0.1, { look: [B[0] - 0.3, 2.85, B[2]], d: 37.5, yaw: -0.1, pitch: 0.08 }, E.io2], [OUT, { look: [B[0] - 0.2, 2.85, B[2]], d: 37, yaw: -0.16, pitch: 0.08 }, E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.38, E.in3), t = E.back(1.3)(seg(T, TURN, ROUND)), a = Math.PI * t; b.k = k * mix(0.55, 1, seg(T, LAND - 0.26, LAND - 0.02)); b.drop(T, LAND, [B[0] + 0.15, 0, B[2]], 2.2); b.o.position.y += 0.35 * Math.sin(Math.PI * seg(T, TURN, ROUND)) - 9 * go; b.o.rotation.set(0, a - 0.1 + 0.04 * Math.sin(T * 1.8), 0.02 * Math.sin(T * 2.4)); b.s.visible = b.s.visible && go < 0.4;
      kb.userData.press(T, T > ROUND ? 1 : 0); kb.position.y = -0.5 + (T > ROUND ? 0.14 * Math.abs(Math.sin((T - ROUND) * 7)) : 0); kb.rotation.z = T > ROUND ? 0.09 * Math.sin((T - ROUND) * 8) : 0;
      coin.show(true); coin.hop(T, LAND + 0.1, LAND + 0.5, [B[0] - 6.5, 0.98, B[2] + 2.4], [B[0] - 3.1, 0.98, B[2] + 2.4], 1.4); coin.o.position.y += jolt(T, ROUND, 0.4) - 9 * go; coin.o.rotation.set(0, 0.35 + 0.12 * Math.sin(T * 2), 0.05 * Math.sin(T * 2.6)); coin.u.talk(T, 1); coin.s.visible = go < 0.4;
      // you put your shoulder to the edge and run round with it
      const h = hop(T, LAND + 0.15, LAND + 0.55, [B[0] + 6, 0, B[2] + 2], [B[0] + 2.75, 0, B[2] + 1.6], 1.5), push = seg(T, TURN - 0.02, TURN + 0.06) * (1 - seg(T, ROUND, ROUND + 0.1)), E0 = [B[0] + 2.75, 0, B[2] + 1.6];
      you.show(true); if (T < TURN) you.at(h.x, h.y, h.z, h.s); else you.at(mix(E0[0], B[0] - 1.3, seg(T, TURN, ROUND, E.io2)), 0.25 * Math.abs(Math.sin(T * 16)) * push + jolt(T, ROUND + 0.05, 0.6), B[2] + 2.5 + 0.8 * Math.sin(Math.PI * seg(T, TURN, ROUND)), 0); you.o.position.y -= 9 * go; you.s.visible = go < 0.4; you.u.pose(0, 0.35 * push + 0.08 * Math.sin(T * 5)); face(you.o, cam);
      ring.position.set(B[0] + 0.15, 0.03, B[2] + 0.4); ring.userData.run(T, LAND, { from: 2, to: 6 }); bits.userData.run(T, LAND, [B[0], 0.2, B[2] + 0.8]);
    },
  };
}
