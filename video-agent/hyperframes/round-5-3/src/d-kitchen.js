// A week of food, at home. The fridge is as tall as a house and holds one empty carton. Then the work: three keys, and you jump from one to the next.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, clamp, blob, shock } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [80, 0, -82], X = [-2.5, -0.42, 1.66], K = 0.94, ZK = 2.5;
export function kitchen(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), { IN, OPEN, CARTON, KB, JOBS, OUT } = CUE.kitchen;
  const fr = add(P.openFridge()), sh = add(blob(7.4, 3.6, 0.36)), glow = add(blob(5.6, 5, 0.001)), carton = add(P.milk()), keys = P.JOBS.map(([n, d]) => add(P.job(n, d))), ks = X.map(() => add(blob(2.9, 1.9, 0.3))), kb = actor(add, O.keyboard(), { k: 0.55, sh: 0.1 }), you = actor(add, O.cursor(), { k: 0.8, sh: 1.3, deep: 0.5 });
  glow.visible = false; fr.position.set(0.25, 0, -0.6); sh.position.set(0.25, 0.012, -0.4); const S = [0.25 - 1.25, P.FRIDGE.SHELF, -1.5];
  // the round and round of it: which key you land on, and when
  const beat = [...JOBS, ...[0.26, 0.48, 0.68, 0.86, 1.02].map((d) => JOBS[2] + d)].filter((t) => t < OUT - 0.02), on = beat.map((_, i) => i % 3), start = [0.1, 0, 2.6], TOP = 1.68 * K;
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[CARTON, 0.25], ...JOBS.map((t) => [t, 0.35])],
    views: [[IN + 0.42, { look: [B[0], 2.5, B[2]], d: 33, yaw: 0.15, pitch: 0.08 }, E.io4], [CARTON - 0.2, { look: [B[0] - 0.1, 2.75, B[2]], d: 30.5, yaw: 0.05, pitch: 0.08 }, E.sine], [KB, { look: [B[0] - 0.1, 2.75, B[2]], d: 30, yaw: 0, pitch: 0.08 }, E.sine], [JOBS[0] - 0.15, { look: [B[0], 2.35, B[2]], d: 36, yaw: -0.05, pitch: 0.1 }, E.io2], [OUT, { look: [B[0], 2.35, B[2]], d: 34.5, yaw: -0.12, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.1, OUT + 0.26, E.in3); root.position.y = -go; fr.userData.door(mix(0.04, 1, seg(T, OPEN - 0.15, OPEN + 0.75, E.io3)) + 0.02 * Math.sin(T * 1.4) * seg(T, OPEN + 0.8, OPEN + 1.2));
      const f = seg(T, CARTON - 0.35, CARTON, E.in2), b = T > CARTON ? 0.12 * Math.exp(-7 * (T - CARTON)) * Math.abs(Math.sin(18 * (T - CARTON))) : 0; carton.scale.setScalar(1.18); carton.position.set(S[0] - 0.42 * f * 0.2, S[1] + 0.06 + 0.45 * f, S[2] + 0.2); carton.rotation.set(0, 0.25 * (1 - f) + 0.02 * Math.sin(T * 2), (Math.PI / 2 - b) * f + 0.03 * Math.sin(T * 9) * (T < CARTON - 0.35 ? 1 : 0)); if (f > 0) carton.position.x += 0.5 * f;
      kb.show(T > KB - 0.38); kb.hop(T, KB - 0.38, KB, [6, 3, 0.3], [0.25 + 0.95, S[1] + 0.05, -1.0], 1.2); kb.s.visible = false; kb.o.position.y += JOBS.reduce((v, t) => v + jolt(T, t - 0.05, 0.3), 0); kb.o.rotation.set(0, -0.08 + 0.05 * Math.sin(T * 1.8), 0.04 * Math.sin(T * 3)); kb.u.talk(T, 1);
      keys.forEach((k, i) => { const up = E.back(1.4)(seg(T, KB + 0.12 * i, KB + 0.12 * i + 0.32)), dn = beat.reduce((v, t, j) => (on[j] === i && T > t - 0.02 ? Math.max(v, seg(T, t - 0.02, t + 0.04) * (1 - seg(T, t + 0.16, t + 0.32, E.out2))) : v), 0); k.visible = up > 0.01; k.position.set(X[i], -2.2 * (1 - up), ZK); k.scale.setScalar(K); k.userData.push(dn); ks[i].visible = up > 0.5; ks[i].position.set(X[i], 0.012, ZK + 0.2); });
      // you: up on tiptoe to look in, then round and round
      const q = T < JOBS[0] - 0.4 ? { x: start[0], y: jolt(T, OPEN + 0.5, 0.5) + jolt(T, CARTON + 0.12, 0.6, 0.4) + (T > KB - 0.1 ? TOP * seg(T, KB, KB + 0.3, E.out2) : 0), z: start[2], s: 0 } : jumps(T, [[0, [start[0], TOP, ZK + 0.1]], ...beat.map((t, j) => [t, [X[on[j]] + 0.1, TOP - 0.3 * K, ZK + 0.1], Math.abs(X[on[j]] - (j ? X[on[j - 1]] : start[0])) > 3 ? 1.1 : 0.75])], Math.min(0.36, T > JOBS[2] ? 0.15 : 0.36));
      you.at(q.x, q.y + 0.02, q.z, q.s); you.u.pose(0, 0.06 * Math.sin(T * 4) + (T > JOBS[2] ? 0.16 * Math.sin(T * 15) : 0)); face(you.o, cam); you.s.visible = q.y < 1; you.o.visible = T < OUT - 0.1;
    },
  };
}
