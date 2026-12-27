// The lesson for the viewer: AI ideas come along like suitcases. Both look light. Then the checking lands on them: one is too heavy and goes back,
// the other one stays lighter and goes through, with you on top.
import { THREE, PAL, E, seg, mix, kf, actor, face, pop, jolt, shock, size, show, mesh, rbox, mat, blob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [172, 0, -82], Y = P.BELT;
export function airport(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, ON1, C1, BACK, ON2, C2, GO, OK, OUT } = CUE.airport;
  const set = add(new THREE.Group()), bl = P.belt(15), mt = P.meter(2.35), post = [-1, 1].map((k) => mesh(rbox(0.3, 3.7, 0.3, 0.1, 3), mat.black(), { x: k * 2.15, y: 1.85, z: -1.5 })), c1 = P.suitcase(2.5, 1.6), c2 = P.suitcase(1.95, 1.3), w1 = P.weight("CHECKING", { w: 2.5, h: 1.05, d: 1.3, m: mat.lav(), ink: PAL.black }), w2 = P.weight("CHECKING", { w: 1.8, h: 0.7, d: 0.8, m: mat.lav(), ink: PAL.black }), no = O.badge("cross", 0.5), yes = O.badge("check", 0.5), sh = add(blob(15, 3, 0.36));
  mt.position.set(0, 3.55, -1.5); set.add(bl, mt, ...post, c1, c2, w1, w2, no, yes); set.position.set(...A); sh.position.set(A[0], 0.012, A[2] + 0.2); const you = add(O.cursor()), wh = add(shock(PAL.white, { flat: false, w: 0.06 }));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[C1, 0.5], [C2, 0.25]],
    views: [[IN + 0.42, { look: [A[0] - 0.2, 3.1, A[2]], d: 40, yaw: 0.18, pitch: 0.08 }, E.io4], [BACK, { look: [A[0] - 0.2, 3.05, A[2]], d: 37.5, yaw: 0.05, pitch: 0.08 }, E.sine], [GO, { look: [A[0], 3.05, A[2]], d: 37, yaw: -0.05, pitch: 0.08 }, E.sine], [OUT, { look: [A[0] + 0.4, 3.05, A[2]], d: 38, yaw: -0.16, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.32, OUT - 0.02, E.in3); set.position.y = -go; sh.visible = go === 0;
      const x1 = kf(T, [IN - 0.2, -5.2], [ON1, 0, E.out2]), x2 = kf(T, [ON2 - 0.55, -8.5], [ON2, 0, E.out2], [GO, 0], [OK + 0.12, 2.05, E.io2], [OUT, 2.5]); bl.userData.go(T < BACK ? x1 : x2);
      // case one: light, then the checking, then it's thrown back over the next one
      const land = (w, t, y, x) => { const p = seg(T, t - 0.28, t, E.in2), k = T > t ? 0.14 * Math.exp(-8 * (T - t)) * Math.cos(20 * (T - t)) : 0; w.visible = T > t - 0.28; w.position.set(x, y + 5 * (1 - p), 1.6 * (1 - p)); w.rotation.z = 0; w.scale.set(1 + k / 2, 1 - k, 1); };
      const u = Math.max(0, T - BACK), sag = 0.1 * seg(T, C1, C1 + 0.08); c1.position.set(x1 - 13 * u, Y + 9 * u - 12 * u * u, 1.2 * Math.min(1, 3 * u)); c1.rotation.z = 3.2 * u; c1.scale.set(1 + sag * 0.6, 1 - sag, 1); land(w1, C1, Y + c1.userData.TOP * (1 - sag) - 0.02, x1); if (u > 0) { w1.position.set(x1 - 11 * u, Y + 1.7 + 11 * u - 12 * u * u, 1.2); w1.rotation.z = 4.2 * u; } show(u < 0.75, c1); if (u >= 0.75) w1.visible = false;
      c2.position.set(x2, Y + jolt(T, OK, 0.35), 0); c2.visible = T > ON2 - 0.55; land(w2, C2, Y + c2.userData.TOP - 0.02 + jolt(T, OK, 0.35), x2 + 0.12);
      const sway = 0.03 * Math.sin(T * 5); mt.userData.set(kf(T, [ON1 - 0.1, 0], [ON1 + 0.12, -0.62, E.out3], [C1, -0.55], [C1 + 0.16, 0.88, E.back(1.6)], [BACK + 0.05, 0.84], [BACK + 0.25, 0, E.io2], [ON2, 0], [ON2 + 0.14, -0.86, E.back(1.6)], [C2, -0.86], [C2 + 0.2, -0.45, E.back(1.8)], [OUT, -0.45]) + sway);
      size(no, pop(T, C1 + 0.14, BACK + 0.1)); no.position.set(1.75, 3.2, 1.2); size(yes, pop(T, OK - 0.02)); yes.position.set(x2 - 1.35, 2.75, 1.2); face(no, cam); face(yes, cam);
      wh.position.set(A[0] + x2, 1.7 - go, A[2] + 1); face(wh, cam); wh.userData.run(T, OK, { from: 1, to: 3.6 });
      // you: at the belt, then you ride through on the light one
      const ride = seg(T, GO - 0.3, GO, E.io2), k = 0.72, px = mix(-3.0, x2 - 0.75, ride), py = mix(Y - 0.05, Y + c2.userData.TOP + 0.02, ride) + 3.4 * ride * (1 - ride) + jolt(T, C1, 0.5) + jolt(T, ON2 - 0.2, 0.7) + jolt(T, OK, 0.6), duck = seg(T, BACK, BACK + 0.12) * (1 - seg(T, BACK + 0.4, BACK + 0.6)); you.position.set(A[0] + px, py - go, A[2] + mix(1.5, 0.4, ride)); you.scale.setScalar(k); face(you, cam); you.userData.pose(-0.35 * duck, 0.08 * Math.sin(T * 5) + 0.3 * duck);
    },
  };
}
