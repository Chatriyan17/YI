// The next round: a stage, a light, a stopwatch at ten. ChatGPT comes out with a cue card and swallows.
import { THREE, PAL, E, seg, mix, actor, face, pop, jumps, size, jolt } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [200, 0, -82];
export function pitch(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LIGHT, WALK, TEN, GULP } = CUE.pitch, END = CUE.button.GO;
  const th = add(P.theatre({ sign: false })), gp = actor(add, O.chatgpt(), { k: 0.58, sh: 0.1 }), cue = add(P.cue()), sw = add(P.stopwatch(1.05)), you = actor(add, O.cursor(), { k: 0.95, sh: 1.6 }); th.userData.curtain(1); cue.scale.setScalar(1.25);
  const X = 0.75, F = P.TOP + 0.06;
  return { root, from: IN - 0.1, to: END + 0.35, shakes: [[TEN, 0.35]],
    views: [[IN + 0.42, { look: [A[0] - 0.1, 2.5, A[2]], d: 38, yaw: 0.16, pitch: 0.07 }, E.io4], [WALK, { look: [A[0] - 0.05, 2.45, A[2]], d: 36, yaw: 0.05, pitch: 0.07 }, E.sine], [TEN, { look: [A[0], 2.45, A[2]], d: 34, yaw: -0.05, pitch: 0.06 }, E.sine], [END - 0.02, { look: [A[0], 2.4, A[2]], d: 32.5, yaw: -0.1, pitch: 0.06 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, END - 0.04, END + 0.26, E.in3); th.position.set(A[0], -go, A[2]); th.userData.light(0.12 + 0.88 * seg(T, LIGHT, LIGHT + 0.22)); th.userData.aim(X);
      const s = [0, 1, 2].map((i) => [WALK + 0.38 + 0.36 * i, [A[0] + [2.6, 1.6, X][i], F, A[2] + 0.2], 0.28]), q = jumps(T, [[0, [A[0] + 5.4, F, A[2] + 0.2]], ...s], 0.3), g = T - GULP, gulp = g > 0 ? -0.2 * Math.sin(Math.PI * Math.min(1, g / 0.2)) + (g > 0.2 ? 0.1 * Math.exp(-7 * (g - 0.2)) * Math.sin(20 * (g - 0.2)) : 0) : 0;
      gp.at(q.x, q.y - go, q.z, q.s * 0.7 + gulp); gp.show(T > WALK - 0.1); gp.s.visible = false; gp.o.rotation.set(0, -0.12 - 0.3 * (1 - seg(T, s[2][0] - 0.2, s[2][0])), 0.035 * Math.sin(T * 2.4)); gp.u.turn(T, [s[0][0], s[2][0]]);
      const nerves = 0.03 * Math.sin(T * 17) * seg(T, TEN, TEN + 0.2); cue.visible = gp.o.visible; cue.position.set(q.x - 1.55, q.y + 0.78 + 0.05 * Math.sin(T * 3) - go, A[2] + 1.0); cue.rotation.set(-0.1, 0.25, 0.1 + nerves);
      size(sw, pop(T, TEN - 0.55, 1e9, 0.3) * (1 + 0.12 * Math.exp(-8 * Math.max(0, T - TEN)) * (T > TEN ? Math.cos(22 * (T - TEN)) : 0))); sw.position.set(A[0] - 1.65, 3.55 - go + jolt(T, TEN, 0.25), A[2] + 1.0); sw.rotation.set(0, 0.14, 0.05 * Math.sin(T * 3)); sw.userData.run(T > TEN ? Math.floor((T - TEN) / 0.5) * 0.05 : 0);
      const c = jumps(T, [[0, [A[0] - 1.9, 0, A[2] + 3.6]], [LIGHT + 0.3, [A[0] - 1.9, 0, A[2] + 3.6], 0.6], [TEN + 0.3, [A[0] - 1.9, 0, A[2] + 3.6], 0.5]], 0.34); you.at(c.x, c.y - go, c.z, c.s); you.s.visible = go === 0; face(you.o, cam); you.u.pose(0, 0.07 * Math.sin(T * 4)); // you sit in the first row
    },
  };
}
