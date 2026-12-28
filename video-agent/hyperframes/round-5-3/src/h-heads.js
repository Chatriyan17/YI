// The next round: three tall towers under cloths. On the roofs a brain, a computer and ChatGPT. You hold the first cloth by its corner.
import { THREE, PAL, E, seg, mix, actor, face, jolt, clamp, blob, shock } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const F = [208, 0, -82], X = [-2.5, -0.2, 2.1], W = 1.72, TALL = [3.35, 3.55, 3.4];
export function heads(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...F); const add = (o) => (root.add(o), o), { IN, HEADS, PULL } = CUE.heads, END = CUE.button.GO;
  const towers = X.map((x, i) => { const t = add(P.veiled(W, TALL[i], i * 1.7 + 0.4)); t.position.set(x, 0, -0.6); const b = add(blob(3.1, 2.2, 0.36)); b.position.set(x, 0.012, -0.4); return t; }), brain = add(P.brain()), pc = add(O.computer()), gpt = add(O.chatgpt()), top = [[brain, 0.74], [pc, 0.43], [gpt, 0.42]], rings = X.map(() => add(shock(PAL.white, { flat: true }))), you = actor(add, O.cursor(), { k: 0.8, sh: 1.3, deep: 0.5 }), at = (x, y) => [F[0] + x, y, F[2]];
  return { root, from: IN - 0.1, to: END + 0.4, shakes: HEADS.map((t) => [t, 0.35]),
    views: [[IN + 0.42, { look: at(-0.2, 2.55), d: 38, yaw: 0.14, pitch: 0.015 }, E.io4], [PULL - 0.1, { look: at(-0.25, 2.5), d: 36.5, yaw: 0.02, pitch: 0.02 }, E.sine], [END - 0.02, { look: at(-0.35, 2.5), d: 36, yaw: -0.06, pitch: 0.025 }, E.io2]],
    update(T) {
      root.position.y = -9 * seg(T, END - 0.1, END + 0.26, E.in3); const l = seg(T, PULL, PULL + 0.5, E.io2), tug = 0.55 * l + 0.05 * l * Math.sin(T * 5), k0 = X[0];
      towers.forEach((t, i) => { const s = T > HEADS[i] ? 0.05 * Math.exp(-7 * (T - HEADS[i])) * Math.cos(20 * (T - HEADS[i])) : 0; t.scale.set(1 + s * 0.5, 1 - s, 1 + s * 0.5); if (!i) t.userData.lift(tug); });
      top.forEach(([o, k], i) => { const t = HEADS[i], f = Math.max(0.01, E.back(1.8)(seg(T, t - 0.14, t + 0.14))), q = T > t ? Math.exp(-7 * (T - t)) * Math.cos(20 * (T - t)) : 0; k *= f; o.visible = T > t - 0.14; o.position.set(X[i], TALL[i] - 0.05 + (i ? jolt(T, PULL + 0.1 * i, 0.3) : jolt(T, PULL + 0.25, 0.4)), -0.6); o.scale.set(k * (1 + 0.1 * q), k * (1 - 0.18 * q), k * (1 + 0.1 * q)); o.rotation.set(0, [0.25, 0.1, -0.08][i] + 0.06 * Math.sin(T * 1.7 + i), 0.03 * Math.sin(T * 2.4 + i)); rings[i].position.set(X[i], TALL[i] + 0.05, -0.6); rings[i].userData.run(T, t, { from: 0.6, to: 1.9, dur: 0.4 }); }); pc.userData.show("idle");
      const c = towers[0].userData.corner(tug), hold = seg(T, IN + 0.5, PULL - 0.1, E.io2); you.at(mix(-0.9, k0 + c[0] + 0.62, hold), Math.abs(Math.sin(T * 7)) * 0.3 * (hold > 0 && hold < 1 ? 1 : 0) + (hold === 1 ? Math.max(0, c[1] - 1.05) : 0), mix(2.6, c[2] - 0.6 + 0.35, hold)); you.u.pose(0.05 * l, 0.05 * Math.sin(T * 3.4) + 0.18 * l); face(you.o, cam); you.show(T < END - 0.02);
    },
  };
}
