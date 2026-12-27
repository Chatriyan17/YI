// The count by hand. Seven commands make one slide; then all eight stacks climb at once and you stand in a canyon of 56.
// The stacks pull out like ladders, slowly and together: many small black things moving one by one would flicker.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, size, hop, blob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const C = [80, 0, -82], AT = [[-0.95, -3, 0], [0.95, -3, 0], [-2.86, -2.7, 0.14], [2.86, -2.7, -0.14], [-3.75, 0.4, 0.42], [3.75, 0.4, -0.42], [-4.15, 3.4, 0.55], [4.15, 3.4, -0.55]];
export function canyon(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, COUNT, SAY, ONE, UP, ALL, FULL, OUT } = CUE.canyon, D = FULL - ALL - 0.2;
  const coin = actor(add, O.coin(), { k: 0.5, sh: 2 }), cl = actor(add, P.clicker(), { k: 1, sh: 4.4 }), ppt = actor(add, O.powerpoint(), { k: 0.56, sh: 2.8 }), you = actor(add, O.cursor(), { k: 0.72, sh: 0.9 }), say = add(O.bubble("...", { h: 1.0, side: -1 })), stacks = AT.map((_, i) => add(P.stack(i + 1))), sh = AT.map(() => add(blob(2.9, 2.1, 0.4))), ring = add(shock(PAL.white));
  const count = (T) => (T < UP + 0.1 ? 0 : T < ALL + 0.2 ? Math.min(7, Math.floor((T - UP - 0.1) / 0.09) + 1) : T >= FULL ? 56 : 7 * Math.min(7, 2 + Math.floor(((T - ALL - 0.2) / D) * 6)));
  return { root, from: IN - 0.1, to: OUT + 0.25, shakes: [[UP + 0.7, 0.3], [FULL, 0.7]],
    views: [[IN + 0.42, { look: [C[0] - 0.2, 2.0, C[2]], d: 30, yaw: 0.16, pitch: 0.09 }, E.io4], [ONE - 0.1, { look: [C[0] - 0.2, 2.0, C[2]], d: 28.5, yaw: 0.02, pitch: 0.1 }, E.sine], [UP + 0.75, { look: [C[0] - 0.3, 3.1, C[2]], d: 39, yaw: -0.1, pitch: 0.07 }, E.io3], [ALL, { look: [C[0] - 0.3, 3.1, C[2]], d: 38, yaw: -0.04, pitch: 0.07 }, E.sine], [FULL, { look: [C[0] + 0.15, 3.45, C[2]], d: 47, yaw: 0.02, pitch: 0.08 }, E.io2], [OUT, { look: [C[0] + 0.15, 3.4, C[2]], d: 44, yaw: 0.07, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.34, OUT, E.io2);
      const grown = stacks.map((s, i) => { const p = (i ? seg(T, ALL + 0.05, FULL, E.io2) : seg(T, UP, UP + 0.7, E.back(1.15))) * (1 - go), k = pop(T, i ? ALL - 0.12 : ONE) * (1 - go); size(s, k); const [x, z, a] = AT[i]; s.position.set(C[0] + x, 0, C[2] + z); s.rotation.y = a; s.children.forEach((b, j) => { b.position.y = j * P.BH * p + (j === 7 ? 0.5 * P.BH * (1 - p) : 0); b.position.z = -0.012 * j * (1 - p); }); sh[i].visible = k > 0.01; sh[i].position.set(C[0] + x, 0.011, C[2] + z + 0.2); return (7 * P.BH * p + 0.48 + 0.3 * (1 - p)) * k; });
      // PowerPoint rides up on the first stack and is very proud of it
      ppt.hop(T, ONE - 0.75, ONE - 0.1, [C[0] - 7, 0, C[2] - 3], [C[0] - 0.95, 0, C[2] - 3], 2).show(T > ONE - 0.75 && go < 0.98); if (T > ONE - 0.1) ppt.at(C[0] - 0.95, grown[0] + jolt(T, FULL, 0.55, 0.42) - 1.5 * go, C[2] - 3, 0, 0.56 * (1 - go) + 0.001); ppt.s.visible = T < UP; ppt.sway(T, 0.06).u.talk(T, 1);
      const away = seg(T, ONE - 0.2, UP + 0.4, E.io2), cx = mix(0.35, 1.15, away) + 0; cl.drop(T, IN + 0.36, [C[0] + cx, 0, C[2] + 2.2], 6); cl.o.scale.multiplyScalar(1 - go + 0.001); cl.o.rotation.y = -0.05 + 0.03 * Math.sin(T * 1.6); cl.u.set(count(T)); cl.u.press(T, [COUNT, SAY, ONE + 0.1, FULL]);
      // the host shows how it works, then leaves the stage to PowerPoint
      const q = hop(T, ONE - 0.15, ONE + 0.4, [C[0] - 2.4, 1.0, C[2] + 2], [C[0] - 7.5, 1.0, C[2] + 2], 1.6); coin.at(q.x, q.y + jolt(T, COUNT, 0.6) + jolt(T, SAY, 0.4), q.z).show(T < ONE + 0.4); coin.o.rotation.set(0, 0.16 * Math.sin(T * 1.9) + 5 * (1 - seg(T, IN, IN + 0.6, E.out3)), 0.06 * Math.sin(T * 2.6) - 0.16 * jolt(T, COUNT, 1)); coin.u.talk(T, 1);
      const top = cl.u.TOP; you.at(C[0] + cx + 0.05, top + jolt(T, COUNT, 0.7, 0.42) + jolt(T, FULL, 0.9, 0.5) + (T > IN + 0.36 ? 0 : 6 * (1 - seg(T, IN + 0.1, IN + 0.36, E.in2))) + jolt(T, IN + 0.36, 0.5), C[2] + 2.2, 0, 0.72 * (1 - go) + 0.001); you.s.visible = false; const awe = seg(T, ALL + 0.2, FULL); you.u.pose(-0.18 * awe, 0.08 * Math.sin(T * (T > ALL ? 9 : 5)) - 0.2 * awe); face(you.o, cam);
      size(say, 1.05 * pop(T, SAY - 0.35, ONE - 0.05)); say.position.set(C[0] + cx + 1.05, 3.9, C[2] + 2.2); face(say, cam); ring.position.set(C[0] + 0.4, 0.03, C[2] + 2); ring.userData.run(T, T < ALL ? COUNT : FULL, { from: 1.5, to: T < ALL ? 5 : 9 });
    },
  };
}
