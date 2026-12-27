// What you take home: an empty chair, far too big, at a desk where the work is already done. What's left for the human?
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, size, hop, drop, blob, shock } from "./lib.js";
import * as O from "./objects.js";
import { chair, desk, pool } from "./props.js";
import { CUE } from "./script.js";

const C = [206, 0, -82];
export function seat(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, ASK, LEFT, HUMAN, OUT } = CUE.chair, z = C[2];
  const ch = actor(add, chair(), { k: 1.02, sh: 4.6, deep: 0.6 }), ds = actor(add, desk(), { k: 1, sh: 7, deep: 0.4 }), cards = ["title", "bullets", "timeline"].map((k) => add(O.slide(k, { w: 1.75 }))), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 }), glow = add(pool(8)), ok = cards.map(() => add(O.badge("check", 0.26))), r = add(shock(PAL.white)), CX = C[0] + 0.75, DX = C[0] - 0.75;
  return { root, from: IN + 0.05, to: OUT + 0.32, shakes: [[HUMAN, 0.3]],
    views: [[IN + 0.42, { look: [C[0], 2.4, z], d: 37, yaw: 0.26, pitch: 0.08 }, E.io4], [LEFT - 0.1, { look: [C[0], 2.4, z], d: 33, yaw: 0.02, pitch: 0.08 }, E.sine], [HUMAN + 0.1, { look: [C[0] + 0.1, 2.35, z], d: 30.5, yaw: -0.1, pitch: 0.07 }, E.sine], [OUT, { look: [C[0] + 0.1, 2.35, z], d: 29.5, yaw: -0.15, pitch: 0.07 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.28, OUT, E.in3), y = -7 * go, spin = Math.PI * 4.5 * (1 - seg(T, IN + 0.1, LEFT + 0.15, (p) => 1 - (1 - p) ** 2.4)); // it was only just left, and turns to a stop, its seat towards you
      ds.at(DX, y, z - 1.9); ch.at(CX, y + jolt(T, HUMAN, 0.1), z + 0.5); ch.u.top.rotation.y = spin - 0.28 + (T > LEFT ? 0.1 * Math.exp(-3 * (T - LEFT)) * Math.sin(7 * (T - LEFT)) : 0);
      cards.forEach((c, i) => { const t = IN + 0.45 + 0.22 * i; size(c, pop(T, t)); c.position.set(DX - 1.35 + i * 0.95, 3.3 + 0.06 * Math.sin(T * 2 + i) + y, z - 2.1 + 0.25 * i); c.rotation.set(-0.08, 0.1, [0.05, -0.03, 0.04][i]); size(ok[i], pop(T, t + 0.45)); ok[i].position.set(DX - 0.65 + i * 0.95, 3.85 + y, z - 1.7 + 0.25 * i); face(ok[i], cam); });
      glow.position.set(CX, 0.006, z + 0.5); glow.userData.run(seg(T, LEFT - 0.2, HUMAN + 0.3, E.out2), 0.4 * (1 - go));
      const q = hop(T, IN + 0.35, IN + 0.75, [C[0] - 6, 0, z + 2.6], [C[0] - 1.75, 0, z + 2.6], 1), u = T > LEFT ? hop(T, LEFT + 0.1, LEFT + 0.45, [C[0] - 1.75, 0, z + 2.6], [C[0] - 1.15, 0, z + 2.6], 0.5) : q; u.y += jolt(T, ASK, 0.35) + jolt(T, HUMAN + 0.08, 0.55); you.at(u.x, u.y + y, u.z, u.s); you.u.pose(0, T > HUMAN ? 0.05 * Math.sin(T * 4) : 0.1 * Math.sin(T * 4)); face(you.o, cam);
      r.position.set(CX, 0.03, z + 0.5); r.userData.run(T, HUMAN, { from: 1.4, to: 5.5 });
    },
  };
}
