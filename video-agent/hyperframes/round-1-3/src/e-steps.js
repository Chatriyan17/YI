// The lesson: you take a step, the computer takes exactly that step. You stop, it stops.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, stamp, jumps, ring, shock, size, mesh, group, rbox, mat, blob } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const A = [128, 0, -82], X = [-1.15, 0.0, 1.35], UP = 0.56;
export function steps(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, CARD, YOU, PC, MORE, OUT } = CUE.steps;
  const stairs = X.map((x, i) => { const w = i === 2 ? 1.95 : 1.15, h = UP * (i + 1), s = add(mesh(rbox(w, h, 3.4, 0.12, 4), i % 2 ? mat.black() : mat.white(), { x: A[0] + x, y: h / 2, z: A[2] })); s.userData = { h, y: h / 2 }; return s; }), ssh = add(blob(6.4, 5, 0.4)), one = add(O.term("Term 03/70", "Command based", "interaction")), pc = actor(add, O.computer({ ok: ["OK."], wait: ["_"], none: [" "] }), { k: 0.5, sh: 0.01 }), you = actor(add, O.cursor(), { k: 0.74, sh: 0.01 }), rings = [...YOU, ...PC].map((_, i) => add(shock(i < 3 ? PAL.brick : PAL.white)));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: PC.map((t) => [t, 0.35]),
    views: [[IN + 0.42, { look: [A[0], 2.75, A[2]], d: 30, yaw: 0.16, pitch: 0.08 }, E.io4], [YOU[0] - 0.4, { look: [A[0], 2.75, A[2]], d: 31, yaw: 0.08, pitch: 0.09 }, E.sine], [YOU[0], { look: [A[0], 2.35, A[2]], d: 32.5, yaw: 0.04, pitch: 0.12 }, E.io2], [OUT, { look: [A[0], 2.35, A[2]], d: 30.5, yaw: -0.14, pitch: 0.13 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.26, OUT, E.in3), stand = (i) => UP * (i + 1);
      stairs.forEach((s, i) => { s.position.y = s.userData.y - go - 0.1 * (jolt(T, YOU[i], 0.5, 0.2) + jolt(T, PC[i], 1.4, 0.25)); }); ssh.position.set(A[0] + 0.3, 0.012, A[2] + 0.2); ssh.visible = go < 1;
      const lean = seg(T, YOU[0] - 0.45, YOU[0] - 0.05, E.io3); size(one, stamp(T, CARD, 1.5) * mix(0.98, 0.74, lean)); one.position.set(A[0] + mix(-0.4, -1.55, lean), mix(4.0, 3.95, lean) - go, A[2] + mix(2.4, 0.2, lean)); face(one, cam); one.rotateZ(ring(T, CARD, 0.05, 2.2, 5) + 0.02 * Math.sin(T * 1.6));
      const path = (t, z) => [[-9, [A[0] - 2.75, 0, A[2] + z]], ...t.map((x, i) => [x, [A[0] + X[i], stand(i), A[2] + z], 0.75])];
      const y = jumps(T, path(YOU, 1.05), 0.24), c = jumps(T, path(PC, -0.55), 0.26), peek = seg(T, MORE, MORE + 0.25, E.io2);
      you.at(y.x + 0.25 * (T > YOU[2]), y.y - go, y.z, y.s); you.u.pose(0, 0.07 * Math.sin(T * 5) + 0.3 * peek); face(you.o, cam); you.s.visible = false;
      pc.at(c.x, c.y - go, c.z, c.s); pc.s.visible = false; pc.o.rotation.set(0, 0.1 - 0.1 * seg(T, PC[2], PC[2] + 0.2), 0); const n = PC.filter((t) => T >= t && T < t + 0.2).length; pc.u.show(n ? "ok" : T > MORE ? (Math.floor((T - MORE) / 0.42) % 2 ? "none" : "wait") : "idle"); pc.u.talk(T, 1);
      rings.forEach((r, i) => { const k = i % 3, z = i < 3 ? 1.05 : -0.55; r.position.set(A[0] + X[k], stand(k) + 0.02, A[2] + z); r.userData.run(T, i < 3 ? YOU[k] : PC[k], { from: 0.3, to: i < 3 ? 1.2 : 1.9, dur: 0.45 }); });
    },
  };
}
