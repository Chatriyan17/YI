// The lesson, on two tracks: you take three steps below, and the computer takes exactly the same three above. You stop, it stops.
import { THREE, PAL, E, seg, mix, actor, face, jolt, stamp, jumps, ring, shock, size, tint, mesh, rbox, mat, blob } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const A = [128, 0, -82], X = [-1.6, 0.05, 1.7], X0 = -3.15, UP = 1.0, PAD = 0.24, ZY = 1.7, ZC = -0.9;
export function steps(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, CARD, YOU, PC, MORE, OUT } = CUE.steps;
  const deck = add(mesh(rbox(7.6, UP, 2.2, 0.16, 4), mat.white())), dsh = add(blob(9, 4, 0.4)), pads = [0, 1].flatMap((lane) => X.map((x) => { const m = mat.black(), p = add(mesh(rbox(1.42, PAD, 1.5, 0.1, 4), m)); p.userData = { m, x, lane }; return p; }));
  const one = add(O.term("Term 03/70", "Command based", "interaction")), big = (t) => (x, w, h) => { x.fillStyle = PAL.black; x.beginPath(); x.roundRect(0, 0, w, h, 0.12); x.fill(); if (t) O.print(x, t, w / 2, h / 2 + 0.45, 0.9, { set: "head" }); }, pc = actor(add, O.computer({ ok: big("OK"), wait: big("_"), none: big("") }), { k: 0.44, sh: 0.01 }), you = actor(add, O.cursor(), { k: 0.74, sh: 1.4 }), rings = pads.map((p) => add(shock(p.userData.lane ? PAL.black : PAL.brick)));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: PC.map((t) => [t, 0.35]),
    views: [[IN + 0.42, { look: [A[0], 2.02, A[2]], d: 29, yaw: 0.16, pitch: 0.1 }, E.io4], [YOU[0] - 0.4, { look: [A[0], 2.02, A[2]], d: 30, yaw: 0.08, pitch: 0.11 }, E.sine], [YOU[0], { look: [A[0], 2.02, A[2]], d: 32, yaw: 0.04, pitch: 0.12 }, E.io2], [OUT, { look: [A[0], 2.02, A[2]], d: 30.5, yaw: -0.1, pitch: 0.13 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.18, OUT + 0.08, E.in3), lane = [YOU, PC];
      deck.position.set(A[0], UP / 2 - go, A[2] + ZC); dsh.position.set(A[0], 0.012, A[2] - 0.4); dsh.visible = go < 1;
      pads.forEach((p, i) => { const { m, x, lane: l } = p.userData, t = lane[l][i % 3]; p.position.set(A[0] + x, (l ? UP : 0) + PAD / 2 - 0.1 * jolt(T, t, 1, 0.24) - go, A[2] + (l ? ZC : ZY)); tint(m.color, "#1D191E", l ? "#A083C2" : "#A5443D", seg(T, t, t + 0.06)); rings[i].position.set(A[0] + x, (l ? UP : 0) + PAD + 0.02, p.position.z); rings[i].userData.run(T, t, { from: 0.3, to: 1.4, dur: 0.45 }); });
      const up = seg(T, YOU[0] - 0.45, YOU[0] - 0.05, E.io3); size(one, stamp(T, CARD, 1.15) * mix(0.8, 0.56, up)); one.position.set(A[0] - mix(0.25, 0.8, up), mix(2.95, 3.62, up) - go, A[2] + mix(2.6, -0.4, up)); face(one, cam); one.rotateZ(ring(T, CARD, 0.05, 2.2, 5) + 0.02 * Math.sin(T * 1.6));
      const path = (t, y, z) => [[-9, [A[0] + X0, y - (y ? PAD : 0), A[2] + z]], ...t.map((x, i) => [x, [A[0] + X[i], y || PAD, A[2] + z], 0.8])], y = jumps(T, path(YOU, 0, ZY), 0.24), c = jumps(T, path(PC, UP + PAD, ZC), 0.26), peek = seg(T, MORE, MORE + 0.25, E.io2);
      you.at(y.x, y.y - go, y.z, y.s); you.u.pose(0, 0.07 * Math.sin(T * 5) + 0.28 * peek); face(you.o, cam); you.s.visible = T < YOU[0] - 0.24;
      pc.at(c.x, c.y - go, c.z, c.s); pc.s.visible = false; pc.o.rotation.set(0, 0.12 * Math.sin(T * 1.6) * (1 - peek), 0); const n = PC.filter((t) => T >= t && T < t + 0.25).length; pc.u.show(n ? "ok" : T > MORE + 0.2 ? (Math.floor((T - MORE) / 0.42) % 2 ? "none" : "wait") : "idle"); pc.u.talk(T, 1);
    },
  };
}
