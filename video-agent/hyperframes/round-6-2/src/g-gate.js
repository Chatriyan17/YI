// The counting house: the question rolls in and is counted, piece by piece. The answer comes out in front, and its number is a question mark until the last piece has landed.
import { THREE, PAL, E, seg, mix, kf, actor, face, pop, jolt, jumps, hop, clamp, mat, mesh, rbox, group, shock } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [207, 0, -82], c = CUE.gate, H = 0.62, RZ = 1.1, X0 = -2.1, Z0 = 1.0, BX = -0.55, BW = 4.0, BH = 1.72, BY = 0.62, QH = 0.9;
export function gate(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), k = mat.black(), w = mat.white(), IN = BX + BW / 2;
  const house = add(group(mesh(rbox(BW, BH, 2.4, 0.3, 5), k, P.at(BX, BH / 2, -1.2)), mesh(rbox(3.3, 0.8, 0.2, 0.18, 4), w, P.at(BX, 0.5, 0.0)), mesh(rbox(3.0, 0.58, 0.24, 0.14, 4), mat.flat("#0B090B"), P.at(BX, 0.46, 0.0)), mesh(rbox(0.24, 1.5, 1.9, 0.12, 4), w, P.at(IN, BY + 0.55, -1.2)), mesh(rbox(0.28, 1.24, 1.6, 0.1, 4), mat.flat("#0B090B"), P.at(IN + 0.01, BY + 0.58, -1.2)))), belt = add(group(mesh(rbox(12, 0.4, 1.5, 0.19, 4), k, P.at(IN + 6, BY - 0.2, -1.2)), mesh(rbox(0.3, BY - 0.3, 1, 0.06, 2), k, P.at(IN + 1.6, (BY - 0.3) / 2, -1.2)))), dots = Array.from({ length: 10 }, () => { const m = mesh(rbox(0.45, 0.09, 0.05, 0.03, 2), w, P.at(0, BY - 0.2, -0.43)); add(m); return m; });
  const cin = add(P.counter("IN", ["0", "1", "2", "3", "4", "5"])), cout = add(P.counter("OUT", ["0", "?", "9"])), road = add(P.paper(4.0)), q = P.QUESTION.map((t) => add(P.piece(t, QH, { m: mat.white() }))), all = P.answer(H).map((e) => { add(e.o); return { ...e, X: X0 + e.x, Z: Z0 + e.row * RZ }; }), you = actor(add, O.cursor(), { k: 0.72, sh: 1.2, deep: 0.5 }), sb = add(O.blob(9, 4, 0.36)), sr = add(O.blob(6, 8, 0.3)), rg = add(shock(PAL.white)); sb.position.set(BX + 1, 0.012, -0.9); sr.position.set(BX, 0.011, 2.6); road.position.set(BX, 0.02, -0.1);
  // where each block of the question sits in the train; the train moves so that block i is swallowed at Q[i]
  const wall = new THREE.Plane(new THREE.Vector3(1, 0, 0), -(B[0] + IN - 0.4)); q.forEach((b) => b.traverse((o) => { if (o.material) o.material.clippingPlanes = [wall]; })); // inside the house nothing is drawn
  let x = 0; const spot = q.map((b) => { const v = x + b.userData.w / 2; x += b.userData.w + 0.14; return [v, x]; });
  return { root, from: c.IN - 0.1, to: c.OUT + 0.3, shakes: [[c.A[8], 0.35]], quick: [],
    views: [[c.IN + 0.42, { look: [B[0] + 2.1, 1.75, B[2] - 0.6], d: 36, yaw: 0.14, pitch: 0.26 }, E.io4], [c.Q[4] + 0.1, { look: [B[0] + 0.9, 1.75, B[2] - 0.6], d: 33, yaw: 0.06, pitch: 0.28 }, E.sine], [c.ASK + 0.35, { look: [B[0] - 0.05, 0.95, B[2] + 1.2], d: 40, yaw: -0.05, pitch: 0.55 }, E.io2], [c.OUT, { look: [B[0] - 0.05, 0.95, B[2] + 1.2], d: 38.5, yaw: -0.11, pitch: 0.55 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, c.OUT - 0.3, c.OUT - 0.02, E.in3); root.position.y = -go;
      const shift = kf(T, [c.IN, -0.8], [c.Q[0] - 0.4, -0.55], ...c.Q.map((t, i) => [t, spot[i][1]])); q.forEach((b, i) => { b.position.set(0, BY, -1.2); });
      q.forEach((b, i) => { b.position.x = IN - 0.4 - shift + spot[i][1] - q[i].userData.w / 2; }); // the front of the train is on the left: the question can be read
      dots.forEach((d, i) => { d.position.x = IN + 11.4 - ((((i * 1.2 + shift) % 11.4) + 11.4) % 11.4); });
      const n = c.Q.filter((t) => T >= t).length, out = c.A.filter((t) => T >= t).length; cin.userData.show(n); cout.userData.show(out === 9 ? 2 : T > c.ASK ? 1 : 0); const kick = (l) => l.reduce((v, t) => v + jolt(T, t, 0.16, 0.2), 0), end = Math.max(0, T - c.A[8]);
      cin.position.set(BX + 1.0, BH + kick(c.Q), -0.9); cout.position.set(BX - 1.0, BH + (T > c.A[8] ? jolt(T, c.A[8], 0.45, 0.4) : 0), -0.9); cin.scale.setScalar(1 + 0.12 * Math.exp(-7 * Math.max(0, T - c.Q[4])) * (T > c.Q[4])); cout.scale.setScalar((1 + (T > c.A[8] ? 0.3 * Math.exp(-5 * end) : 0)) * (1 + 0.04 * Math.sin(T * 9) * (T > c.ASK && T < c.A[8]))); cout.rotation.z = T > c.ASK && T < c.A[8] ? 0.06 * Math.sin(T * 7) : 0; house.scale.y = 1 - 0.03 * Math.abs(Math.sin(T * 9)) * (T > c.Q[0] && T < c.A[8] ? 1 : 0);
      const tail = c.A.reduce((v, t, i) => mix(v, all[i].row, seg(T, t - 0.2, t)), 0); road.userData.set(T > c.ASK - 0.3 ? mix(0.02, 1.9 + tail * RZ, seg(T, c.ASK - 0.3, c.ASK)) : 0.001); sr.visible = T > c.ASK;
      all.forEach((e, i) => { const h = hop(T, c.A[i] - 0.24, c.A[i], [BX, 0.1, -0.5], [e.X, 0.03, e.Z], 0.7); e.o.visible = T > c.A[i] - 0.2; e.o.position.set(h.x, h.y + jolt(T, c.A[8] + 0.06 + 0.04 * i, 0.35, 0.3), h.z); e.o.scale.set(1 - 0.4 * h.s, 1 + h.s, 1 - 0.4 * h.s); }); rg.position.set(BX, 0.03, 3); rg.userData.run(T, c.A[8], { from: 1.5, to: 5 });
      const y = jumps(T, [[0, [3.3, 0, 1.6]], [c.Q[0] + 0.1, [2.9, 0, 1.6], 0.5], [c.Q[2] + 0.1, [2.5, 0, 1.6], 0.5], [c.Q[4] + 0.15, [2.1, 0, 1.6], 0.9], [c.ASK + 0.3, [2.1, 0, 2.4], 0.8], [c.A[5], [2.1, 0, 3.4], 0.5], [c.A[8] + 0.25, [2.1, 0, 4.0], 1.0]], 0.32); you.at(y.x, y.y, y.z, y.s); face(you.o, cam); you.u.pose(0, 0.08 * Math.sin(T * 4.4));
    },
  };
}
