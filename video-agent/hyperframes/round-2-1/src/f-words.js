// The five signs fall off: too many answers and no name. Then the elephant gets three plates, still empty, each with a question mark.
import { THREE, PAL, E, seg, mix, kf, clamp, mat, mesh, group, rbox, text3, actor, face, pop, jolt, shock, size, put, blob, drop, hop, tint, ring } from "./lib.js";
import * as O from "./objects.js";
import { herd } from "./props.js";
import { CUE, DURATION } from "./script.js";

const F = [215, 0, -82], K = 0.8;
/** an empty name plate on its foot, with a question mark. light(0 to 1) */
function plate() {
  const w = 1.95, h = 1.7, face = mat.solid("#F3EFF2", { roughness: 0.7 }), ink = mat.solid("#1D191E", { roughness: 0.6 }), q = text3("?", ink, { size: 1.0, depth: 0.24, bevel: 0.04 }); q.position.set(0, h / 2 + 0.3, 0.3);
  const g = group(mesh(rbox(w + 0.2, h + 0.2, 0.3, 0.26, 5), mat.black(), { x: 0, y: h / 2 + 0.3, z: 0 }), mesh(rbox(w, h, 0.3, 0.2, 5), face, { x: 0, y: h / 2 + 0.3, z: 0.05 }), mesh(rbox(1.3, 0.24, 1.0, 0.1, 3), mat.black(), { x: 0, y: 0.12, z: 0 }), q); q.userData.letters.forEach((l) => { l.userData.mesh.material = ink; });
  g.userData = { q, light(p) { tint(face.color, "#F3EFF2", "#A083C2", p); face.emissive.set("#A98CC7").multiplyScalar(0.16 * p); } }; return g;
}
export function words(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), W = CUE.words, { IN, FALL, BETTER, PLATES, LIGHT, OUT } = W, at = (x, y, z) => [F[0] + x, y, F[2] + z];
  const beast = herd(add, [F[0] - 0.1, F[2]], { k: K, covered: false }), P = [-2.35, -0.1, 2.15].map((x) => ({ a: actor(add, plate(), { k: 0.86, sh: 2.4 }), x })), you = add(O.cursor()), rings = P.map(() => add(shock(PAL.white))), dust = FALL.map(() => add(shock(PAL.white)));
  const v = (t, x, y, z, d, yaw, pitch, e = E.io4) => [t, { look: at(x, y, z), d, yaw, pitch }, e];
  return { root, from: IN - 0.1, to: DURATION, shakes: PLATES.map((t, i) => [t, 0.4 + 0.1 * i]), quick: [[FALL[0], FALL[4] + 0.6, 3], ...PLATES.map((t) => [t - 0.2, t + 0.03, 3])],
    views: [v(IN + 0.42, 0, 2.55, 0, 37, -0.14, 0.07), v(BETTER - 0.2, -0.1, 2.55, 0, 34.5, 0.06, 0.08, E.sine), v(BETTER + 0.4, -0.85, 2.95, 0.6, 31, 0.02, 0.04, E.io3), v(PLATES[0] - 0.45, -0.85, 2.95, 0.6, 29.5, -0.03, 0.05, E.sine), v(PLATES[0], 0, 2.35, 1.5, 35, -0.05, 0.08), v(OUT, 0, 2.3, 1.5, 32, 0.06, 0.09, E.sine)],
    update(T) {
      const go = seg(T, OUT - 0.26, OUT + 0.04, E.in3), look = kf(T, [IN, -0.35], [FALL[0], -0.55, E.io2], [FALL[2], -0.3, E.io2], [FALL[4] + 0.3, 0.1, E.io2], [BETTER, -0.15, E.io2], [PLATES[0] - 0.1, -0.2], [PLATES[0] + 0.15, -0.6, E.out3], [PLATES[1] + 0.02, -0.45], [PLATES[1] + 0.18, -0.15, E.out3], [PLATES[2] - 0.05, -0.1], [PLATES[2] + 0.18, 0.35, E.out3], [LIGHT + 0.1, 0]);
      const down = seg(T, PLATES[0] - 0.1, PLATES[0] + 0.2, E.io2), ask = seg(T, BETTER - 0.2, BETTER + 0.25, E.io2) * (1 - seg(T, PLATES[0] - 0.3, PLATES[0])), joy = T > LIGHT ? 1 : 0;
      beast.run(T, { y: -7 * go + PLATES.reduce((s, t) => s + jolt(T, t, 0.16), 0) + 0.25 * Math.abs(Math.sin((T - LIGHT) * 9)) * joy, pose: { yaw: look, pitch: 0.02 + 0.13 * down + 0.05 * Math.sin(T * 3) * ask, roll: 0.2 * ask * E.sine(0.5 + 0.5 * Math.sin((T - BETTER) * 2.2)) - 0.03, ear: [0.55 + 0.25 * Math.sin(T * 4) + 0.2 * ask, 0.55 + 0.25 * Math.sin(T * 4) + 0.2 * ask], trunk: [mix(48, 30, ask), mix(100, 80, ask), mix(-40, -95, ask) + 25 * down], side: -0.55 + 0.25 * Math.sin(T * 1.7), tail: 0.5 * Math.sin(T * 5) }, signs: FALL.map((t) => ({ off: t, shake: 0.05 * Math.sin(T * 14) * seg(T, t - 0.5, t) })) });
      dust.forEach((r, i) => { const q = beast.at(i); r.position.set(q[0], 0.03, q[2] + 0.6); r.userData.run(T, FALL[i] + 0.42, { from: 0.3, to: 1.6, dur: 0.4 }); });
      P.forEach(({ a, x }, i) => { a.k = 0.86 * mix(0.25, 1, seg(T, PLATES[i] - 0.28, PLATES[i] - 0.04)); a.drop(T, PLATES[i], at(x, 0, 4.6), 3.1, { bounce: 0.12, amp: 0.16 }).sway(T, -0.06 * (i - 1), i); a.o.position.y += 0.18 * Math.abs(Math.sin((T - LIGHT) * 8 + i)) * joy - 7 * go; a.o.userData.light(seg(T, LIGHT, LIGHT + 0.3, E.io2)); a.o.userData.q.rotation.y = 0.35 * Math.sin(T * 2.2 + i * 1.2); rings[i].position.set(...at(x, 0.03, 4.6)); rings[i].userData.run(T, PLATES[i], { from: 0.8, to: 3 }); });
      // you jump aside for every sign, then from plate to plate
      const S = [[IN + 0.3, -2.7, 0, 4], [FALL[0] + 0.3, -1.6, 0, 4.6], [FALL[2] + 0.35, 0.3, 0, 4.6], [FALL[4] + 0.4, -1.5, 0, 4.6], [BETTER + 0.3, -2.75, 0, 2.4], [PLATES[0] + 0.3, -2.35, 1.86, 4.6], [PLATES[1] + 0.32, -0.1, 1.86, 4.6], [PLATES[2] + 0.36, 2.15, 1.86, 4.6]]; let i = S.length - 1; while (i > 0 && T < S[i][0] - 0.34) i -= 1; const a = S[Math.max(0, i - 1)], b = S[i], q = i ? hop(T, b[0] - 0.34, b[0], a.slice(1), b.slice(1), 0.9) : { x: b[1], y: b[2], z: b[3], s: 0 };
      put(you, ...at(q.x, q.y - 7 * go, q.z + (i > 4 ? 0 : 0.4)), 0.68, q.s * 0.5); you.userData.pose(0, 0.09 * Math.sin(T * 5)); face(you, cam);
    },
  };
}
/** behind the button at the very end: the elephant, because everybody's there */
export const guest = (scene) => {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { GO, PRESS } = CUE.button, beast = herd(add, [246.35, -86], { k: 0.72, covered: false });
  return { root, from: GO + 0.14, to: DURATION + 1, views: [], update(T) { const r = E.back(1.2)(seg(T, GO + 0.2, GO + 0.65)), on = seg(T, PRESS, PRESS + 0.15), f = 0.3 * Math.sin((T - PRESS) * 12) * on * (1 - 0.6 * seg(T, PRESS + 0.8, PRESS + 1.4)); beast.run(T, { y: mix(-6.5, 1.25, r) + 0.3 * Math.abs(Math.sin(T * 7)) * on, signs: [0, 1, 2, 3, 4].map(() => ({ in: 1e9 })), pose: { yaw: -0.05, pitch: 0.02, ear: [0.7 + f + 0.3 * on, 0.7 + f + 0.3 * on], trunk: [60, 100, 40], side: 0, tail: Math.sin(T * 6) } }); } };
};
