// The hook: a ball machine as big as a house, a cat as big as a car. The same question goes in twice, at the same place, and lands in two cups.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, pop, hop, size, put } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { CUE } from "./script.js";

export const LEFT = [-1, 1, -1, -1, 1, -1], RIGHT = [1, -1, 1, 1, -1, 1]; // BISCUIT and PROF. PAWS
const M = [-2.3, 0, -82], Z = -82;
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { UP, IN, BACK, PC, SIGN, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const m = add(X.ballMachine()), msh = add(O.blob(9, 4.4, 0.42)), b = X.ball(), cat = add(X.cat()), csh = add(O.blob(6.4, 4.2, 0.42)), gpt = actor(add, O.chatgpt(), { k: 0.37, sh: 2.2 }), kb = actor(add, O.keyboard(), { k: 0.4, sh: 2.4 }), pc = actor(add, O.computer({ no: ["ERROR"] }), { k: 0.5, sh: 2.5 }), you = add(O.cursor()), ring = add(shock(PAL.white)), sign = add(X.sign());
  m.add(b); m.position.set(...M); msh.position.set(M[0], 0.012, Z + 0.5); cat.position.set(2.85, 0, Z + 0.2); csh.position.set(2.95, 0.012, Z + 0.4);
  const w1 = X.way(LEFT, UP[0], { hop: 0.17 }), w2 = X.way(RIGHT, UP[1], { hop: 0.17 }), tags = [X.plate(["BISCUIT"], { w: 3.0, h: 1.0 }), X.plate(["PROFESSOR", "PAWS"], { w: 3.3, h: 1.35, k: 0.38 })].map(add), S = X.BM;
  const view = (x, y, d, yaw = 0, pitch = 0.07) => ({ look: [x, y, Z], d, yaw, pitch });
  return { root, from: -1, to: END, shakes: [[IN[0], 0.2], [IN[1], 0.2], [PC, 0.3], [SIGN, 0.45]],
    views: [[0, view(-0.1, 4.05, 48.5, -0.12)], [UP[0], view(-0.4, 4.05, 48, -0.06), E.sine], [IN[0], view(-1.75, 3.35, 41.5, 0.05), E.io2], [BACK + 0.2, view(-1.7, 3.4, 41.5, 0.08), E.sine], [UP[1], view(-1.6, 3.45, 41.5, 0.02), E.sine], [IN[1] - 0.1, view(-1.0, 3.3, 40.5, -0.08), E.sine], [IN[1] + 0.75, view(-0.3, 3.35, 41, -0.13), E.io2], [PC + 0.1, view(-0.4, 4.05, 48.8, -0.04), E.io3], [STOP, view(-0.4, 4.05, 48.2, 0.06), E.sine], [STOP + 0.12, view(-0.4, 4.05, 48, 0.06, 0.08), E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03); // "Stop.": everybody freezes
      // the ball: held at the top, hops down, carried back to exactly the same place, hops the other way
      const up = seg(T, BACK, BACK + 0.62, E.io2), held = T < UP[0] || (T > BACK && T < UP[1]); let q = T < BACK ? w1.at(T) : w2.at(T); if (T > BACK && T < UP[1]) { const a = w1.at(BACK); q = { x: mix(a.x, 0, up) + 0.6 * Math.sin(Math.PI * up), y: mix(a.y, S.START, up), z: S.z + 0.7 * Math.sin(Math.PI * up), s: 0 }; }
      b.position.set(q.x, q.y + (held && up === 1 | T < UP[0] ? 0.03 * Math.sin(T * 6) : 0), q.z); b.scale.set(1 - 0.5 * q.s, 1 + q.s, 1 - 0.5 * q.s); b.rotation.z = -0.5 * Math.sin(q.x * 2.4); m.userData.hit(T, T < BACK + 0.6 ? [w1] : [w2]); m.userData.mark(pop(T, BACK + 0.55));
      // you hold it, let go, and watch
      const k = 0.72, hold = [M[0] + q.x + 0.28 + 0.69 * k, q.y - 0.12 - 1.56 * k, Z + q.z + 0.35], rest = [[M[0] + 0.75, 5.2], [M[0] - 1.9, 5.2]], go = held ? 0 : T < BACK ? seg(T, UP[0], UP[0] + 0.3, E.out3) * (1 - seg(T, BACK - 0.35, BACK, E.io2)) : seg(T, UP[1], UP[1] + 0.3, E.out3), free = [M[0] - 0.95, 5.35 + 0.1 * Math.sin(T * 5), Z + 1.5], from = held ? hold : T < BACK - 0.35 ? [M[0] + 0.28 + 0.5, S.START - 0.12 - 1.56 * k, Z + S.z + 0.35] : hold;
      put(you, mix(from[0], free[0], go), mix(from[1], free[1], go), mix(from[2], free[2], go), k); you.userData.pose(0, 0.08 * Math.sin(T * 5) - 0.25 * go); face(you, cam);
      // the names come out of their cups, big
      tags.forEach((t, i) => { const p = pop(T, IN[i] + 0.02, i ? 1e9 : BACK + 0.1, 0.32); size(t, p); t.position.set(M[0] + S.h * 2 * (i ? 1 : -1) * mix(1, 0.62, p), mix(0.9, 1.75, p) + 0.05 * Math.sin(T * 4), Z + 2.3); t.rotation.set(-0.06, 0, 0.05 * Math.sin(T * 3 + i) + (i ? 0.05 : -0.05)); });
      // ChatGPT jumps down to look, and is back on its machine as soon as somebody complains
      const back = T > PC - 0.15; if (back) gpt.hop(T, PC - 0.05, PC + 0.4, [M[0] - 3.35, 0, Z + 1.6], [M[0], S.TOP, Z + 0.1], 1.4); else gpt.hop(T, UP[0], UP[0] + 0.5, [M[0], S.TOP, Z + 0.1], [M[0] - 3.35, 0, Z + 1.6], 0.5); gpt.o.position.y += jolt(T, IN[0], 0.4) + jolt(T, IN[1], 0.5); gpt.s.visible = gpt.o.position.y < 5; gpt.sway(T, 0.1).u.talk(T, 1); gpt.u.turn(T, [IN[0], IN[1], IN[1] + 0.4]);
      kb.at(2.2, jolt(T, 0.36, 0.45) + jolt(T, UP[1] - 0.5, 0.45) + jolt(T, SIGN, 0.3), Z + 3.4).sway(T, -0.12, 1).u.talk(T, 1);
      // the cat. Half a second late, every time
      const c = cat.userData, late = seg(T, IN[1] + 0.55, IN[1] + 1.5, E.io2), away = seg(T, PC + 0.5, PC + 1.4, E.io2), tw = Math.max(0, Math.sin(Math.PI * 3 * seg(T, IN[0] + 0.5, IN[0] + 0.95))); c.breathe(T); c.tail(T, 0.6); c.ear(0, tw); c.head(-0.15 - 0.75 * late * (1 - 0.4 * away), 0.03 * Math.sin(T * 0.8), 0.02); c.eyes(mix(0.6, 0.42, late) * (1 - Math.sin(Math.PI * seg(T, IN[0] + 1.1, IN[0] + 1.5)))); cat.rotation.y = -0.2;
      // Old Computer and its sign
      pc.show(T > PC - 0.4); pc.hop(T, PC - 0.36, PC, [-11, 0, Z + 3.4], [-4.35, 0, Z + 3.4], 1.6); pc.o.position.y += jolt(T, SIGN, 0.25); pc.sway(T, 0.2, 2).u.talk(T, 1); pc.u.show("no");
      const f = seg(T, SIGN - 0.42, SIGN, E.io2), sw = T > SIGN ? 0.2 * Math.exp(-2.4 * (T - SIGN)) * Math.cos(8 * (T - SIGN)) : 0.2; size(sign, f > 0 ? mix(0.2, 1, f) : 0); sign.position.set(mix(-4.4, M[0], f), mix(2.6, 5.35, f) + 1.2 * f * (1 - f), Z + mix(3.4, 1.35, f)); sign.rotation.z = sw;
      ring.position.set(-4.35, 0.02, Z + 3.4); ring.userData.run(T, PC, { to: 4 });
    },
  };
}
