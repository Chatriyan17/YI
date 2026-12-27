// Your slide, huge. Gamma turns it into a timeline, you hate it, you hammer CTRL and Z, and ChatGPT says it's decided.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst, put, kf, jumps, stamp, size, blob, clamp } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82];
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { FOLD, NOW, KB, HOPS, GPT, MARK, STOP } = CUE.hook, END = CUE.intro.SLAM, STEP = (NOW + 0.05 - FOLD - 0.34) / 3;
  const s = add(P.turning(P.MINE, O.SLIDES.timeline, { w: 6.1 })), ssh = add(blob(7.4, 2, 0.36)), g = actor(add, O.gamma(), { k: 0.4, sh: 0.1 }), kb = actor(add, O.keyboard(), { k: 0.52, sh: 0.1 }), gpt = actor(add, O.chatgpt(), { k: 0.47, sh: 0.1 }), you = add(O.cursor()), ysh = add(blob(1.3, 0.7, 0.4));
  const keys = [["CTRL", -1.75, 3.0], ["Z", 1.45, 2.6]].map(([t, x, w]) => { const k = add(P.bigKey(t, { w })); k.position.set(A[0] + x * 0.94, 0, A[2] + 3.4); k.scale.setScalar(0.94); k.userData.push(0); return k; }), dec = add(P.mark("DECIDED", 1.15));
  const rings = HOPS.map(() => add(shock(PAL.white))), ringD = add(shock(PAL.white, { flat: false })), bits = add(burst(26, 3, { size: 0.17, speed: 8, up: 3, colors: [PAL.white, PAL.brick, PAL.black] }));
  const hits = HOPS.map((t, i) => [t, i % 2]), push = (T, k) => hits.reduce((v, [t, q]) => { if (q !== k || T < t - 0.03) return v; const x = T - t; return Math.max(v, x < 0.03 ? seg(x, -0.03, 0.03) : 1 - seg(x, 0.1, 0.32, E.back(2.4))); }, 0);
  const Y = 3.95;
  return { root, from: -1, to: END, shakes: [...HOPS.map((t, i) => [t, 0.22 + 0.03 * i]), [GPT, 0.4], [MARK, 0.7]], quick: [[MARK - 0.12, MARK + 0.05, 3]],
    views: [[0, { look: [A[0] + 0.1, 3.0, A[2]], d: 36, yaw: -0.1, pitch: 0.12 }], [KB + 0.1, { look: [A[0] + 0.1, 3.0, A[2]], d: 34.5, yaw: 0.05, pitch: 0.13 }, E.sine], [HOPS[0] - 0.55, { look: [A[0] + 0.1, 3.0, A[2]], d: 34.5, yaw: 0.08, pitch: 0.14 }, E.sine],
      [HOPS[0] - 0.05, { look: [A[0], 3.12, A[2] + 2], d: 32.5, yaw: -0.09, pitch: 0.24 }, E.io3], [HOPS[6], { look: [A[0], 3.12, A[2] + 2], d: 31.5, yaw: 0.09, pitch: 0.26 }, E.sine], [GPT, { look: [A[0], 3.1, A[2]], d: 34, yaw: 0.02, pitch: 0.14 }, E.io3], [STOP, { look: [A[0], 3.15, A[2]], d: 32.5, yaw: -0.06, pitch: 0.12 }, E.sine], [STOP + 0.12, { look: [A[0], 3.1, A[2]], d: 28, yaw: -0.06, pitch: 0.12, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03);
      // the strips: over they go, then every jump turns them one notch back, until it's decided
      s.position.set(A[0], Y - 0.4 * seg(T, HOPS[0] - 0.55, HOPS[0] - 0.05, E.io2) * (1 - seg(T, HOPS[6] + 0.1, GPT, E.io2)) + 0.06 * Math.sin(T * 1.9), A[2] - 0.6); s.rotation.y = 0.03 * Math.sin(T * 1.3); ssh.position.set(A[0], 0.012, A[2] - 0.5);
      s.userData.strips.forEach((_, i) => { const p = seg(T, FOLD + i * STEP, FOLD + i * STEP + 0.34, E.back(1.3)), back = hits.reduce((v, [t]) => v + 0.043 * seg(T, t + 0.03 * i, t + 0.03 * i + 0.24, E.back(2)), 0) * (1 - seg(T, MARK - 0.05, MARK + 0.04)); s.userData.turn(i, p - back); });
      // first the keys, because whoever stands on them needs to know how deep they are now
      keys.forEach((k, i) => k.userData.push(Math.max(push(T, i), i ? 0 : seg(T, GPT - 0.02, GPT + 0.05))));
      g.at(A[0] - 2.3, 2.15 + 0.12 * Math.sin(T * 2.2) + jolt(T, NOW, 0.6), A[2] + 1.9).sway(T, 0.18).u.talk(T, 1); g.u.float(T); g.o.rotation.z += 0.12 * seg(T, KB, KB + 0.3);
      kb.show(T > KB - 0.45); kb.walk(T, [[0, [A[0] + 7, 0, A[2] + 1.9]], [KB - 0.05, [A[0] + 1.75, 1.95, A[2] + 1.9], 2.2]], 0.42).sway(T, -0.15, 1); kb.u.talk(T, 1); const pr = Math.max(push(T, 0), push(T, 1)); if (pr > 0.02) { kb.u.press(T, 1, 9); kb.u.keys.forEach((k, i) => { if (i % 2 === (push(T, 0) > 0.02 ? 0 : 1)) k.position.z = 0.3 - 0.17 * pr; }); kb.o.position.y += 0.25 * pr; }
      const aside = seg(T, GPT - 0.5, GPT - 0.05, E.in2); g.o.position.x -= 5.5 * aside; g.s.position.x -= 5.5 * aside; g.show(aside < 1); const G = keys[0].userData.stand(-0.1, -0.35); gpt.drop(T, GPT, G, 8).sway(T, 0.05, 2); if (T > GPT) { gpt.u.talk(T, 1); gpt.u.turn(T, [GPT + 0.1, MARK]); }
      // you: proud, then shocked, then hammering, then knocked off
      const a = keys[0].userData.stand(1.1, 0.2), b = keys[1].userData.stand(1.0, 0.2), c = keys[1].userData.stand(-0.85, 0.2), q = jumps(T, [[0, a], [KB + 0.35, a, 0.6], ...HOPS.map((t, i) => [t, i % 2 ? b : a, 1.25 + 0.12 * i]), [GPT + 0.33, c, 0.8], [MARK + 0.3, c, 0.5]], 0.33);
      put(you, q.x, q.y, q.z, 0.86, q.s + 0.05 * Math.sin(T * 6) * (T < FOLD ? 1 : 0)); you.userData.pose(0, kf(T, [0, 0.1 * Math.sin(T * 7)], [NOW, 0.1], [NOW + 0.12, -0.28, E.out3], [HOPS[0] - 0.4, -0.18], [HOPS[0], 0], [MARK, 0], [MARK + 0.3, -0.3])); face(you, cam); ysh.position.set(q.x, 0.02, q.z); ysh.visible = q.y < 1.2;
      rings.forEach((r, i) => { const k = keys[i % 2]; r.position.set(k.position.x, 0.03, k.position.z); r.userData.run(T, HOPS[i], { from: 1.6, to: 4.4, dur: 0.4 }); });
      size(dec, stamp(T, MARK, 2.4)); dec.position.set(A[0] + 0.55, Y + 0.45, A[2] - 0.1); dec.rotation.set(0, 0, 0.13); ringD.position.set(A[0], Y + 0.6, A[2] + 0.1); ringD.userData.run(T, MARK, { from: 1.6, to: 5 }); bits.userData.run(T, MARK, [A[0], Y + 0.6, A[2] + 0.4]);
    },
  };
}
