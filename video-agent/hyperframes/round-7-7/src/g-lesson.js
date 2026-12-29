// The lesson: two ways side by side. On the left plates that somebody laid out before, on the right stairs that came up by themselves. You stand in between.
import { THREE, PAL, E, seg, mix, actor, face, jolt, pop, blob, hop, jumps, stamp, size, card, print } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const UP = [[1, 1, 1.2], [8, 0, 2.15], [5, 0, 3.1], [11, 0, 4.05]];
export const lessonAt = ({ x = 157 } = {}) => (scene, { cam }) => {
  const Q = [x, 0, -82], root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PLATES, STAIRS, Q: ASK, OUT } = CUE.lesson;
  const pl = Array.from({ length: 7 }, (_, i) => { const p = add(P.plate(i + 1)), u = i / 6; p.userData.at = [x - 5.6 + 2.0 * u, Q[2] - 13 + 15.5 * u]; return p; }), st = UP.map(([p, b]) => add(P.stair(p, b, 1.55, 2.4))), pc = actor(add, O.computer({ s: ["STEP 7", "DONE."], n: ["STEP 8 ?"] }), { k: 0.62, sh: 2.8 }), gpt = actor(add, O.chatgpt(), { k: 0.5, sh: 2.2 }), coin = actor(add, O.coin(), { k: 0.44, sh: 1.7 }), you = actor(add, O.cursor(), { k: 1.1, sh: 1.7, deep: 0.55 });
  const ask = add(card(6.7, 1.95, 0.4, (c, w) => { print(c, "WHO DECIDES", w / 2, 0.86, 0.56, { set: "head", color: PAL.black }); print(c, "THE STEPS ?", w / 2, 1.66, 0.56, { set: "head", color: "#7E5FA3" }); }));
  return { root, from: IN - 0.1, to: OUT + 0.45, shakes: [...UP.map((_, i) => [STAIRS + 0.12 * i, 0.2]), [ASK, 0.4]], quick: [],
    views: [[IN + 0.42, { look: [x + 0.3, 3.0, Q[2]], d: 54, yaw: 0.1, pitch: 0.17 }, E.io4], [ASK, { look: [x + 0.3, 3.1, Q[2]], d: 53, yaw: 0.0, pitch: 0.15 }, E.sine], [OUT, { look: [x + 0.3, 3.1, Q[2]], d: 51, yaw: -0.1, pitch: 0.14 }, E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.38, E.in3), y = -10 * go, sh = go < 0.4;
      pl.forEach((p, i) => { p.position.set(p.userData.at[0], y, p.userData.at[1]); p.rotation.y = 0.12; const t = PLATES + 0.09 * i; p.userData.push(seg(T, t - 0.03, t + 0.03)); });
      const w = jumps(T, pl.map((p, i) => [i ? PLATES + 0.09 * i + 0.02 * i * i : 0, [p.userData.at[0], 0.26, p.userData.at[1]], 0.7]), 0.12), E7 = PLATES + 0.09 * 6 + 0.72; pc.show(true); pc.at(w.x, w.y + y + 0.1 * Math.abs(Math.sin((T - E7) * 3)) * (T > E7), w.z, w.s); pc.s.visible = sh; pc.s.position.y = 0.33 + y; pc.o.rotation.set(0, 0.2 + 0.06 * Math.sin(T * 2), 0.03 * Math.sin(T * 2.6)); pc.u.show(T < PLATES ? "idle" : T < E7 + 0.5 ? "s" : "n");
      const tops = st.map((s, i) => { const t = STAIRS + 0.12 * i, h = UP[i][2] * E.back(1.5)(seg(T, t - 0.05, t + 0.28)) + y; s.position.set(x + 0.35 + 1.58 * i, 0, Q[2] - 0.6); s.userData.up(Math.max(0, h)); s.userData.light(seg(T, t, t + 0.15)); return Math.max(0, h); });
      const gs = [[0, [x + 0.2, 0, Q[2] + 2.6], 0], ...UP.map((_, i) => [STAIRS + 0.12 * i + 0.1 + 0.12 * i, [x + 0.35 + 1.58 * i, 0, Q[2] - 0.5], 0.9])], g = jumps(T, gs, 0.22), k = gs.reduce((n, a, i) => (T >= a[0] - 0.1 ? i : n), 0); gpt.show(true); gpt.at(g.x, g.y + (k ? tops[k - 1] : y), g.z, g.s); gpt.s.visible = sh && k === 0; gpt.o.rotation.set(0, 0.06 * Math.sin(T * 1.7), 0.03 * Math.sin(T * 2.6)); gpt.u.turn(T, [...gs.slice(1).map((a) => a[0]), ASK, ASK + 0.6]);
      coin.show(true); coin.at(x - 1.6, 0.86 + y + jolt(T, ASK, 0.35), Q[2] + 3.4); coin.s.visible = sh; coin.o.rotation.set(0, 0.12 * Math.sin(T * 2), 0.05 * Math.sin(T * 2.6)); coin.u.talk(T, 1);
      const F0 = [x + 1.1, 0, Q[2] + 3.9], yq = T < STAIRS + 0.55 ? hop(T, IN + 0.25, IN + 0.65, [x + 5, 0, Q[2] + 5], F0, 1.4) : hop(T, STAIRS + 0.6, STAIRS + 1.0, F0, [x + 0.35, UP[0][2], Q[2] + 0.2], 1.3); /* you step up on the first stair */ you.show(true); you.at(yq.x, yq.y + y + jolt(T, ASK + 0.05, 0.5), yq.z, yq.s); you.s.visible = sh && T < STAIRS + 0.6; you.u.pose(0, 0.3 * Math.sin((T - PLATES) * 4.2) * (1 - seg(T, ASK, ASK + 0.3)) + 0.06 * Math.sin(T * 5)); face(you.o, cam);
      size(ask, stamp(T, ASK + 0.04, 1.6)); ask.position.set(x - 1.2, 5.0 + y + 0.05 * Math.sin(T * 2), Q[2] + 1.6); face(ask, cam); ask.rotateZ(-0.025 + 0.02 * Math.sin(T * 1.8));
    },
  };
};
