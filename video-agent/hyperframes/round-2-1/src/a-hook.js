// A sentence goes in, eight slides come out. Behind it all stands something huge under a cloth, and five of them put a sign on it.
import { THREE, PAL, E, seg, mix, kf, clamp, actor, face, pop, jolt, shock, burst, size, put, arc, ring, jumps, squash } from "./lib.js";
import * as O from "./objects.js";
import { herd, cast, alive, PAGES } from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], F = A[2] + 7.5; // F: the row in front, where Gamma does its trick
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), H = CUE.hook, X = CUE.touch, END = CUE.intro.SLAM, IN = [X.GAMMA, X.GPT, X.CLAUDE, X.KB, X.PPT], { STOP } = H;
  const beast = herd(add, [A[0], A[2]]), team = cast(add), [g, c, cl, kb, p] = team, you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  const wish = add(O.bubble("8 slides on AI in design", { h: 0.92, fill: PAL.white, edge: 0.05, side: -1 })), deck = PAGES.map((d) => add(O.slide(d, { w: 1.42, thin: 0.9 }))), rings = IN.map(() => add(shock(PAL.white, { w: 0.06 }))), bits = add(burst(22, 3, { size: 0.12, speed: 6, up: 3, colors: [PAL.white, PAL.lav] })), W = wish.userData.w;
  const at = (q) => [A[0] + q[0], q[1], A[2] + q[2]], G0 = [A[0] - 0.75, 0, F], P0 = [A[0] + 1.75, 0, F - 0.3];
  const v = (t, x, y, z, d, yaw, pitch, e = E.io4) => [t, { look: [A[0] + x, y, A[2] + z], d, yaw, pitch }, e];
  const close = [[-3.2, 1.75, 3.6, 21, -0.28, 0.06], [0.35, 5.7, 0.8, 19.5, 0.16, 0.05], [-1.35, 1.6, 4.2, 20, -0.14, 0.1], [0.95, 2.1, 4, 25.5, 0.16, 0.08], [2.95, 2.0, 2.8, 26.5, 0.36, 0.07]];
  return { root, from: -1, to: END, shakes: [[H.EAT, 0.3], [H.P, 0.45], ...X.SIGN.map((t) => [t, 0.5])], quick: [[H.EAT - 0.2, H.EAT + 0.05, 3], ...X.SIGN.map((t) => [t - 0.16, t + 0.03, 3])],
    views: [v(0, -0.2, 2.1, 7.5, 30, -0.1, 0.07), v(X.GO, -0.1, 2.1, 7.5, 28.5, 0.08, 0.09, E.sine),
      ...close.flatMap((q, i) => [v(i ? IN[i] + 0.12 : X.GO + 0.5, ...q), v((i < 4 ? IN[i + 1] : X.WIDE + 0.1) - 0.3, q[0] + 0.1, q[1] + 0.06, q[2], q[3] - 0.9, q[4] + 0.06, q[5] + 0.01, E.sine)]),
      v(X.WIDE + 0.55, 0, 3.05, 0, 47, -0.06, 0.08), v(STOP, 0, 3.05, 0, 45, 0.04, 0.09, E.sine), v(STOP + 0.12, 0, 3.2, 0, 40, 0.05, 0.1, E.out3)],
    update(now) {
      const T = Math.min(now, STOP + 0.03), go = seg(T, X.GO - 0.12, X.GO + 0.22, E.in3), argue = T > X.WIDE ? 1 : 0; // "Stop.": everybody freezes
      // the trick: the sentence goes in on the left, the slides come out on top
      const eat = seg(T, H.EAT - 0.75, H.EAT, E.in2), gone = seg(T, H.EAT - 0.16, H.EAT + 0.02, E.in2); wish.visible = gone < 1; wish.position.set(mix(A[0] - 0.42, G0[0], eat), mix(3.25 + 0.07 * Math.sin(T * 3), 1.5, eat) - 0.5 * gone, F + mix(0.7, 0.1, gone)); wish.scale.set(mix(1.02, 0.12, gone) * mix(1, 0.9, eat), mix(1.02, 0.4, gone), 1); face(wish, cam);
      const gulp = 0.3 * Math.exp(-6 * Math.max(0, T - H.EAT)) * Math.cos(20 * (T - H.EAT)) * (T > H.EAT ? 1 : 0), out = deck.reduce((a, _, i) => a + jolt(T, H.DEAL + 0.085 * i, 0.09, 0.12), 0);
      deck.forEach((d, i) => { const t = H.DEAL + 0.085 * i, u = seg(T, t, t + 0.42, E.out3), to = [A[0] - 2.72 + (i % 4) * 1.66, 3.98 - Math.floor(i / 4) * 1.02, F - 0.7], q = arc(u, [G0[0] + 0.3, 1.2, F - 0.5], to, 0.5); size(d, (T > t ? mix(0.15, 1, u) : 0)); d.position.set(q[0], q[1] + 0.05 * Math.sin(T * 2.4 + i * 0.7) + jolt(T, H.MAGIC + 0.03 * i, 0.22) - 9 * go, q[2]); face(d, cam); d.rotateZ((1 - u) * 2.2); });
      bits.userData.run(T, H.MAGIC, [G0[0], 1.9, F]);
      // Gamma and PowerPoint walk from the front row to their own side of the thing
      const last = (i) => T > X.WIDE + 0.45 ? 0.45 * Math.abs(Math.sin((T - X.WIDE) * 8 + i * 1.3)) : 0;
      g.show(T < X.GO + 0.18 || T > X.GAMMA - 0.45); if (T < X.GO + 0.18) g.at(G0[0], jolt(T, H.MAGIC, 0.5) + jolt(T, H.P, 0.2) - 6 * go, G0[2], gulp + out).sway(T, 0.1); else g.hop(T, X.GAMMA - 0.32, X.GAMMA + 0.06, at([-7, 0, 5]), at(g.p), 1.6).sway(T, 0.25); alive(g, T);
      if (T < X.GO + 0.18) { p.show(); p.walk(T, [[0, P0], [H.P, P0, 1.6], [H.LOOK + 0.22, [G0[0] - 1.75, 0, F - 1.5], 1.7], [H.LOOK + 0.75, [G0[0] - 2.0, 0, F - 1.0], 0.4]]).sway(T, T < H.LOOK ? -0.25 : 0.35, 1); p.o.rotation.z += T > H.LOOK + 0.2 ? -0.16 * seg(T, H.LOOK + 0.25, H.LOOK + 0.45, E.back(2)) : 0; p.o.position.y -= 6 * go; } else { p.show(T > X.PPT - 0.4); p.hop(T, X.PPT - 0.32, X.PPT + 0.06, at([8, 0, 5]), at(p.p), 1.8).sway(T, 0.2, 1); } alive(p, T);
      // the others jump in when they speak
      const duck = seg(T, X.KB - 0.3, X.KB, E.io2) * (1 - seg(T, X.WIDE + 0.1, X.WIDE + 0.45, E.back(1.6))); c.show(T > X.GPT - 0.3); c.drop(T, X.GPT + 0.08, at([c.p[0], c.p[1] - 2.2 * duck, c.p[2] - 1.6 * duck]), 6).sway(T, 0.05, 2); alive(c, T, [X.SIGN[1]]);
      cl.show(T > X.CLAUDE - 0.3); cl.hop(T, X.CLAUDE - 0.28, X.CLAUDE + 0.08, at([-5.5, 0, 6]), at(cl.p), 1.6).sway(T, 0.1, 3); alive(cl, T, [X.SIGN[2]]);
      kb.show(T > X.KB - 0.3); kb.hop(T, X.KB - 0.28, X.KB + 0.08, at([5.5, 0, 6.5]), at(kb.p), 1.5).sway(T, -0.1, 4); alive(kb, T);
      team.forEach((a, i) => { if (T > X.GO + 0.2) a.o.position.y += jolt(T, X.SIGN[i] - 0.24, 0.9, 0.3) + last(i); });
      beast.run(T, { signs: X.SIGN.map((t, i) => ({ in: t, gone: i === 1 ? duck : 0, shake: argue * 0.1 * Math.sin(T * 9 + i * 2) })), breath: 1 + 0.5 * argue, dents: X.SIGN.map((t, i) => [...[[-4.2, 2.2, 2.4], [-0.2, 5.6, 1.0], [-0.8, 1.6, 3], [0.9, 3.1, 2.7], [3.4, 3.1, 2]][i], T > t ? 0.3 + ring(T, t, 0.5, 2.6, 5) : 0, 1.1]), lift: [1.95, 0.9 * kf(T, [X.CLAUDE + 0.25, 0], [X.CLAUDE + 0.6, 1, E.out2], [X.SIGN[2] - 0.08, 1], [X.SIGN[2] + 0.05, 0])] });
      rings.forEach((r, i) => { const q = beast.at(i); r.rotation.set(0, 0, 0); r.position.set(q[0], q[1], q[2] + 0.1); r.userData.run(T, X.SIGN[i], { from: 0.8, to: 1.7, dur: 0.4 }); });
      // you push the sentence in, then run from one to the next, and look under the cloth
      if (T < X.GO + 0.18) { you.walk(T, [[0, [A[0] + 1.55, 3.66, F + 0.75]], [H.EAT - 0.42, [A[0] + 1.3, 3.4, F + 0.75], 0.9], [H.EAT + 0.02, [G0[0] + 0.25, 1.75, F + 0.7], 0.6], [H.DEAL + 0.5, [A[0] + 0.6, 0, F + 1.5], 1.2], [H.MAGIC + 0.35, [A[0] + 0.7, 0, F + 1.5], 0.9], [H.LOOK + 0.35, [A[0] + 0.55, 0, F + 1.4], 0.6]]); you.o.position.y -= 6 * go; }
      else you.walk(T, [[X.GO + 0.2, at([-2.35, 0, 5.2])], [X.SIGN[0] + 0.3, at([-2.2, 0, 5.2]), 0.7], [X.GPT + 0.2, at([-0.75, 5.75, 1.1]), 2.6], [X.SIGN[1] + 0.3, at([-0.75, 5.75, 1.1]), 0.6], [X.CLAUDE + 0.2, at([-0.35, 0, 5.0]), 1], [X.KB + 0.2, at([2.35, 0, 5.2]), 1.2], [X.SIGN[3] + 0.3, at([2.35, 0, 5.2]), 0.7], [X.PPT + 0.25, at([1.75, 0, 5.4]), 1], [X.SIGN[4] + 0.32, at([1.9, 0, 5.4]), 0.8], [X.WIDE + 0.75, at([-0.55, 0, 6.3]), 1.2]]);
      you.u.pose(0, 0.08 * Math.sin(T * 5) + (T > X.CLAUDE + 0.3 && T < X.SIGN[2] ? 0.3 : 0)); face(you.o, cam);
    },
  };
}
