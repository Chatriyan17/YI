// The next round: four giant steps rise out of the museum's floor, one after the other, and with each of them it gets lighter.
import { THREE, PAL, E, seg, mix, actor, face, jumps, shock, jolt } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 285, Z = -82, H = 1.3, D = 2.4;
export function steps(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, UP } = CUE.steps, END = CUE.button.GO;
  const hall = add(P.hall({ n: 9, half: 8.2, z0: 1, rug: false })); hall.position.set(X, 0, Z); const all = [1, 2, 3, 4].map((n) => add(P.step(n, { h: H * n, face: H, l: 3.4 }))), rings = UP.map(() => add(shock(PAL.white))), you = actor(add, O.cursor(), { k: 0.78, sh: 1.5, deep: 0.55, dz: 0.05 }), beam = add(P.spot(22, 5.6, { o: 0.6, floor: 0.55, r: 1.6 })), air = add(P.specks(80, 5, 12, 21)), coin = add(O.coin());
  beam.position.set(X, 0, Z - 6); air.position.set(X, 0, Z - 3);
  return { root, from: IN - 0.1, to: END + 0.34, shakes: UP.map((t, i) => [t + 0.12, 0.35 + 0.1 * i]),
    views: [[IN + 0.42, { look: [X, 2.6, Z], d: 38, yaw: 0.16, pitch: 0.05 }, E.io4], [UP[1], { look: [X, 2.8, Z - 1], d: 40, yaw: 0.08, pitch: 0.08 }, E.sine], [UP[3] + 0.1, { look: [X - 0.1, 2.9, Z - 4], d: 45, yaw: -0.05, pitch: 0.13 }, E.io2], [END - 0.02, { look: [X - 0.1, 2.95, Z - 4], d: 44, yaw: -0.12, pitch: 0.13 }, E.sine]],
    update(T) {
      const go = seg(T, END - 0.02, END + 0.3, E.in3), y = (i) => { const x = T - UP[i]; return mix(-H * (i + 1) - 0.3, 0, E.back(1.3)(seg(x, -0.12, 0.2))); }; root.position.y = -9 * go;
      all.forEach((s, i) => { s.visible = T > UP[i] - 0.13; s.position.set(X, y(i), Z - i * D); rings[i].position.set(X, 0.03, Z - i * D + 0.6); rings[i].userData.run(T, UP[i] + 0.1, { from: 2.5, to: 6.5 }); });
      const q = jumps(T, [[IN, [X - 2.2, 0, Z + 3]], ...UP.map((t, i) => [t + 0.36, [X - 1.9 + i * 0.5, H * (i + 1), Z - i * D - 1.1], 0.9])], 0.3); you.at(q.x, q.y + jolt(T, UP[3] + 0.42, 0.5), q.z, q.s); you.s.position.y = q.y + 0.03; you.s.visible = false; you.u.pose(0, 0.09 * Math.sin(T * 5)); face(you.o, cam);
      coin.visible = true; coin.scale.setScalar(0.5); coin.position.set(X + 2.05, Math.max(...UP.map((t, i) => (T > t - 0.12 && i === 0 ? H + y(0) : 0))) + 0.99, Z + (T > UP[0] - 0.12 ? -1.0 : 0)); coin.rotation.set(0, -0.25 + 0.2 * Math.sin(T * 2), 0.06 * Math.sin(T * 4)); coin.userData.talk(T, 1);
      const day = seg(T, UP[0], UP[3] + 0.3); beam.userData.on(0.5 + 0.35 * day * (1 - 0.9 * seg(T, UP[3], UP[3] + 0.4))); air.userData.run(T, 1 - seg(T, UP[3], UP[3] + 0.4));
    },
  };
}
