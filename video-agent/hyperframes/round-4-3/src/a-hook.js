// The pitch. A stage, ten seconds on the clock, a judge. ChatGPT holds up an idea as big as itself, and it stays dark.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, size, hop, ring as wob } from "./lib.js";
import * as O from "./objects.js";
import { theatre, bulb, paddle, desk, stopwatch, TOP } from "./props.js";
import { relit } from "./logos.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], S = [0, 0, -84.4];
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { HOLD, X, THIS, THAT, ASK, ALL, SINK, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const th = add(theatre()), gpt = actor(add, relit(O.chatgpt(), 2), { k: 0.62, sh: 0.1 }), b = add(bulb({ word: "AI" })), tb = add(desk(2.5)), sw = actor(add, relit(O.swiggy(), 2), { k: 0.44, sh: 0.1 }), pd = [0, 1, 2].map(() => add(paddle(0.6))), clock = actor(add, stopwatch(0.7), { k: 1, sh: 2.2 }), you = actor(add, O.cursor(), { k: 0.74, sh: 1.3, deep: 0.55, dz: 0.05 }), ring = add(shock(PAL.white));
  th.position.set(...S); tb.position.set(A[0] + 1.75, 0, A[2] + 1.9); const JX = A[0] + 2.05, JZ = A[2] + 1.9, LAND = SINK + 0.3;
  return { root, from: -1, to: END, shakes: [[X, 0.35], [LAND, 0.3]],
    views: [[0, { look: [A[0], 2.85, S[2]], d: 34, yaw: -0.1, pitch: 0.07 }], [X - 0.4, { look: [A[0], 2.85, S[2]], d: 32.5, yaw: 0.02, pitch: 0.075 }, E.sine], [X, { look: [A[0] + 0.1, 2.75, S[2]], d: 31, yaw: 0.07, pitch: 0.08 }, E.out3], [THIS - 0.35, { look: [A[0], 2.85, S[2]], d: 32, yaw: 0.04, pitch: 0.08 }, E.io2], [THAT + 0.3, { look: [A[0] - 0.1, 2.95, S[2]], d: 30, yaw: -0.07, pitch: 0.07 }, E.sine], [ASK[0], { look: [A[0] + 0.1, 2.75, S[2]], d: 32, yaw: 0.06, pitch: 0.085 }, E.io2], [ALL, { look: [A[0], 2.8, S[2]], d: 31, yaw: 0.02, pitch: 0.08 }, E.sine], [STOP, { look: [A[0] + 0.1, 2.7, S[2]], d: 29.5, yaw: -0.05, pitch: 0.09 }, E.sine], [STOP + 0.12, { look: [A[0] + 0.1, 2.7, S[2]], d: 26.5, yaw: -0.05, pitch: 0.09, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03);
      // ChatGPT, very sure of itself; the idea floats next to it
      const up = seg(T, HOLD - 0.15, HOLD + 0.2, E.back(2)), sad = seg(T, LAND, LAND + 0.3, E.out2);
      gpt.at(S[0] - 1.6, TOP + 0.06 + jolt(T, HOLD, 0.4) + jolt(T, ALL, 0.45), S[2] + 0.35, -0.1 * sad); gpt.o.rotation.set(0, 0.1 + 0.07 * Math.sin(T * 1.7), 0.04 * Math.sin(T * 2.4) + 0.09 * sad); gpt.u.talk(T, 1); gpt.u.turn(T, [HOLD, THIS, THAT, ALL]); gpt.s.visible = false;
      // shaken on "this", turned round on "that", let go at the end
      const sh = wob(T, THIS, 0.36, 3.1, 4.2) + wob(T, THAT, 0.2, 3.1, 4.5), fall = seg(T, SINK, LAND, E.in2), bump = T > LAND ? 0.22 * Math.abs(Math.sin((T - LAND) * 12)) * Math.exp(-6 * (T - LAND)) : 0;
      b.scale.setScalar(0.73); b.position.set(S[0] + 0.72 + 0.5 * sh, mix(TOP + 0.45 + 0.3 * up + 0.08 * Math.sin(T * 2.3) + 0.25 * Math.abs(sh), TOP + 0.06, fall) + bump, S[2] + 0.35); b.rotation.set(0, 0.25 * Math.sin(T * 0.9) + Math.PI * 2 * seg(T, THAT - 0.1, THAT + 0.7, E.io3), -0.05 + sh + 0.03 * Math.sin(T * 2) - 0.13 * seg(T, LAND, LAND + 0.4, E.back(3)));
      th.userData.aim(-0.1 + 0.25 * Math.sin(T * 0.8));
      // the judge: one X for the pitch, three for the questions
      sw.at(JX, 1.05 + jolt(T, X, 0.3) + ASK.reduce((v, t) => v + jolt(T, t, 0.22), 0), JZ - 0.1); sw.s.visible = false; /* it looks at the lens, or its S closes */ sw.o.rotation.set(0, Math.atan2(cam.position.x - sw.o.position.x, cam.position.z - sw.o.position.z) + 0.05 * Math.sin(T * 1.9), 0.05 * Math.sin(T * 2.7)); sw.u.talk(T, 1);
      pd.forEach((p, i) => { const on = i === 0 ? pop(T, X - 0.06, THIS - 0.7) + pop(T, ASK[0]) : pop(T, ASK[i]); size(p, Math.min(1.1, on) * [1, 0.86, 0.86][i]); p.position.set(JX - 1.0, 0.95, JZ + 0.1); if (T > ASK[0] - 0.1) p.position.set(JX + [-1.85, -0.98, 0.1][i], [0.0, 0.6, 1.75][i], JZ + [0.8, 0.35, -0.35][i]); p.rotation.set(0, 0, 0.12 * Math.sin(T * 5 + i) - 0.08); });
      clock.at(A[0] - 2.75, jolt(T, X, 0.15), A[2] + 2.4); clock.u.set(10 - T); clock.o.rotation.set(0, 0.2, T > 9 ? 0.05 * Math.sin(T * 30) * (T < 10.05) : 0);
      // you: in the front row; you hop up when it's shaken, and duck when it falls
      const q = hop(T, THIS + 0.35, THIS + 0.8, [A[0] - 0.85, 0, A[2] + 3.0], [A[0] - 0.85, 0, A[2] + 3.0], 1.1); you.at(q.x, q.y + jolt(T, X + 0.08, 0.5) + jolt(T, LAND + 0.05, 0.7) + jolt(T, HOLD + 0.1, 0.35), q.z, q.s); you.u.pose(q.s * 0.5, 0.09 * Math.sin(T * 5)); face(you.o, cam);
      ring.position.set(S[0] + 0.72, TOP + 0.09, S[2] + 0.4); ring.userData.run(T, LAND, { from: 0.4, to: 2.6 }); void size;
    },
  };
}
