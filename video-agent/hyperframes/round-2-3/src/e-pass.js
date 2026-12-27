// The lesson, as a boarding pass bigger than you: three stamps, three steps.
import { THREE, PAL, E, seg, mix, actor, face, jolt, drop, shock, size, pop, blob, rbox, mat, mesh } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = [150, 0, -82], TILT = -0.62;
export function passes(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, NUMS, HITS, OUT } = CUE.pass;
  const desk = add(new THREE.Group()), card = P.pass(), st = P.stamper(), slab = mesh(rbox(7.9, 5.3, 0.6, 0.3, 5), mat.black(), { x: 0, y: 0, z: -0.62 }), rg = shock(PAL.white, { flat: false }), sh = blob(2.8, 1.2, 0.5); sh.rotation.x = 0; desk.add(slab, card, st, rg, sh); desk.rotation.x = TILT; const floorSh = add(blob(10, 5, 0.4)), you = actor(add, O.cursor(), { k: 0.6, sh: 1.2, deep: 0.55, dz: 0.05 }); st.rotation.x = Math.PI / 2;
  const LAND = IN + 0.55, Y = 2.15;
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[LAND, 0.5], ...HITS.map((t, i) => [t, 0.5 + 0.1 * i])], quick: HITS.map((t) => [t - 0.16, t + 0.03, 4]),
    views: [[IN + 0.42, { look: [X[0] - 0.2, 2.35, X[2]], d: 37, yaw: 0.16, pitch: 0.3 }, E.io4], [HITS[0] - 0.2, { look: [X[0] - 0.2, 2.35, X[2]], d: 34.5, yaw: 0.05, pitch: 0.34 }, E.sine], [HITS[2] - 0.25, { look: [X[0] - 0.2, 2.3, X[2]], d: 33.5, yaw: -0.06, pitch: 0.36 }, E.sine], [HITS[2] + 0.3, { look: [X[0] - 0.2, 2.35, X[2]], d: 35, yaw: -0.08, pitch: 0.38 }, E.io3], [OUT, { look: [X[0] - 0.2, 2.35, X[2]], d: 34, yaw: -0.13, pitch: 0.36 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.32, OUT - 0.02, E.in3), D = -9 * go, d = drop(T, LAND, 7, { fall: 0.34, bounce: 0.2 }), thump = HITS.reduce((s, t) => s - (T > t ? 0.14 * Math.exp(-9 * (T - t)) * Math.cos(18 * (T - t)) : 0), 0);
      desk.position.set(X[0] - 0.2, Y + d.y + thump + D, X[2]); floorSh.position.set(X[0] - 0.2, 0.012, X[2] + 0.2); floorSh.visible = go < 0.3; floorSh.userData.lift(d.y);
      card.userData.nums.forEach((m, i) => { size(m, pop(T, NUMS[i])); });
      card.userData.marks.forEach((m, i) => { m.visible = T >= HITS[i]; const x = T - HITS[i]; m.scale.setScalar(1 + (x > 0 ? 0.05 * Math.exp(-8 * x) * Math.cos(20 * x) : 0)); });
      // the stamp: hangs over the next row, comes down, goes up again
      let n = HITS.findIndex((t) => T < t + 0.3); if (n < 0) n = 2; const t = HITS[n], row = (i) => P.PASS.H / 2 - P.PASS.ROW[i], from = n ? row(n - 1) : row(0) + 0.0, y = mix(from, row(n), seg(T, t - 0.75, t - 0.3, E.io2)), h = T < t - 0.16 ? mix(1.5, 2.0, seg(T, t - 0.4, t - 0.16, E.io2)) + 0.08 * Math.sin(T * 4) : T < t ? mix(2.0, 0, seg(T, t - 0.16, t, E.in3)) : mix(0, 1.5, seg(T, t + 0.08, t + 0.3, E.io2)), leave = seg(T, HITS[2] + 0.12, HITS[2] + 0.55, E.in2), come = seg(T, LAND - 0.05, LAND + 0.4, E.out3);
      const aside = T < t ? (n ? 1 : 0) * (1 - seg(T, t - 0.55, t - 0.2, E.io2)) : seg(T, t + 0.08, t + 0.32, E.io2); st.position.set(-0.2 + 2.6 * aside, y + 7 * (1 - come) + 0, 0.05 + h + 1.6 * aside + 6 * (1 - come) + 9 * leave); st.visible = leave < 1 && come > 0; st.rotation.z = 0.06 * Math.sin(T * 2.2) * Math.min(1, h); sh.position.set(-0.2 + 2.6 * aside, y - 0.06, 0.06); sh.material.opacity = 0.5 * come * (1 - leave) * (1 - 0.3 * Math.min(1, h)); sh.scale.setScalar(1 + 0.16 * h);
      const hit = HITS[Math.min(n, 2)]; rg.position.set(-0.2, row(n), 0.09); rg.userData.run(T, hit, { from: 1.6, to: 4.4, o: 0.8, dur: 0.45 });
      you.at(X[0] + 2.45, jolt(T, LAND, 0.6) + HITS.reduce((s, q) => s + jolt(T, q, 0.6), 0) + D, X[2] + 3.9); you.u.pose(0, 0.1 * Math.sin(T * 5)); face(you.o, cam);
    },
  };
}
