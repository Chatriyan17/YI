// The lesson as one picture: the same room twice, off and on, with one sign over both. The three jobs hop over the wall from your
// head onto Gamma. The sign doesn't move an inch.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, shock, size, hop, drop, ring, mat, mesh, rbox, blob, group } from "./lib.js";
import * as O from "./objects.js";
import { emptyBox, wallSwitch, sign } from "./props.js";
import { CUE } from "./script.js";

const B = [150, 0, -82];
export function twin(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, OFF, ON, SAY, SAME, WHO, WORK, OUT } = CUE.twin, z = B[2], F = 0.3, XL = B[0] - 2.05, XR = B[0] + 1.75;
  const set = add(new THREE.Group()), at = (o, x, y, zz) => { o.position.set(x, y, zz); set.add(o); return o; }, offM = mat.solid("#DCC6AA"), onM = mat.solid("#BBA3D2");
  at(mesh(rbox(3.9, F, 4.6, 0.12, 4), offM), B[0] - 2.03, F / 2, z); at(mesh(rbox(3.9, F, 4.6, 0.12, 4), onM), B[0] + 2.03, F / 2, z); at(mesh(rbox(3.9, 3.1, 0.24, 0.1, 4), offM), B[0] - 2.03, F + 1.55, z - 2.15); at(mesh(rbox(3.9, 3.1, 0.24, 0.1, 4), onM), B[0] + 2.03, F + 1.55, z - 2.15); at(mesh(rbox(0.26, 2.0, 4.0, 0.1, 4), mat.white()), B[0], F + 1.0, z - 0.15); at(blob(11, 6.4, 0.34), B[0], 0.013, z + 0.4);
  const sL = wallSwitch(), sR = wallSwitch(); sL.scale.setScalar(0.4); sR.scale.setScalar(0.4); at(sL, B[0] - 3.2, F + 1.15, z - 1.95); at(sR, B[0] + 0.85, F + 1.15, z - 1.95); sR.userData.set(1);
  const heads = ["AI IN DESIGN", "WHY NOW ?", "THE TOOLS"], bx = [0, 1].map((r) => heads.map((t, i) => { const b = emptyBox(t); b.scale.setScalar(0.62); at(b, B[0] + (r ? 1.95 : -2.1) + (i % 2) * 0.92 + (i === 2 ? 0.46 : 0), F + 0.4 + (i === 2 ? 0.8 : 0), z - 1.35); return b; }));
  const plate = sign("THE OUTLINE", { w: 6.6, h: 1.0, y: 4.35, legs: 3.0 }); at(plate, B[0], 0, z - 2.5);
  const g = actor(add, O.gamma(), { k: 0.42, sh: 1.8 }), you = actor(add, O.cursor(), { k: 0.66, sh: 1.3, deep: 0.55, dz: 0.05 }), jobs = ["THINK", "TYPE", "SPLIT"].map((t) => add(O.plank(t, { w: 1.75, h: 0.5, d: 0.95 }))), wish = add(O.bubble("8 SLIDES, PLEASE", { h: 0.92, fill: PAL.lav, edge: 0.05, side: 1 })), r = add(shock(PAL.lav, { flat: false, w: 0.03 })), hopT = [0, 1, 2].map((i) => ON + 0.1 + 0.17 * i); // the top one goes first
  return { root, from: IN - 0.05, to: OUT + 0.32, shakes: [[SAME, 0.3], [hopT[2] + 0.3, 0.3], [WORK, 0.3]],
    views: [[IN + 0.42, { look: [B[0] - 0.1, 2.5, z], d: 40, yaw: 0.2, pitch: 0.12 }, E.io4], [OFF + 0.35, { look: [B[0] - 0.6, 2.45, z], d: 36, yaw: 0.12, pitch: 0.12 }, E.io3], [ON - 0.1, { look: [B[0] - 0.6, 2.4, z], d: 34.5, yaw: 0.06, pitch: 0.12 }, E.sine], [ON + 0.5, { look: [B[0] + 0.15, 2.4, z], d: 35, yaw: -0.08, pitch: 0.12 }, E.io3], [SAME - 0.35, { look: [B[0] + 0.15, 2.45, z], d: 35, yaw: -0.12, pitch: 0.12 }, E.sine],
      [SAME, { look: [B[0], 3.75, z - 2.5], d: 30.5, yaw: 0, pitch: 0.03 }, E.io3], [WHO - 0.2, { look: [B[0], 3.75, z - 2.5], d: 29, yaw: 0.03, pitch: 0.03 }, E.sine], [WHO + 0.3, { look: [B[0] + 0.45, 2.2, z], d: 33, yaw: -0.14, pitch: 0.12 }, E.io3], [OUT, { look: [B[0] + 0.45, 2.2, z], d: 30, yaw: -0.02, pitch: 0.12 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.28, OUT, E.in3), rise = E.back(1.2)(seg(T, IN - 0.02, IN + 0.4)); set.position.y = mix(-6, 0, rise) - 8 * go; const Y = set.position.y;
      sL.userData.set(0.05 * Math.exp(-6 * Math.max(0, T - OFF)) * Math.sin(24 * (T - OFF)) * (T > OFF ? 1 : 0)); sR.userData.set(1);
      bx.forEach((row, k) => row.forEach((b, i) => { b.userData.gape(k ? 1.2 : 0.8 + 0.2 * Math.sin(T * 6 - i)); const p = k ? seg(T, ON + 0.5 + 0.12 * i, ON + 0.95 + 0.12 * i) : 0; b.userData.fill(p, seg(T, ON + 0.8 + 0.12 * i, ON + 1.2 + 0.12 * i) * k); }));
      plate.userData.board.scale.setScalar(1 + (T > SAME ? 0.07 * Math.exp(-7 * (T - SAME)) * Math.cos(20 * (T - SAME)) : 0)); r.position.set(B[0], 4.35, z - 2.2); r.userData.run(T, SAME, { from: 2.6, to: 5.2 });
      // where a stack of n stands on you and on Gamma
      const free = seg(T, hopT[2], hopT[2] + 0.12), n = hopT.filter((t) => T < t).length, sag = [0, 1, 2].reduce((q, i) => q + (T > hopT[i] + 0.34 ? 0.05 * Math.exp(-9 * (T - hopT[i] - 0.34)) : 0), 0), push = 0.09 * Math.abs(Math.sin((T - OFF) * 5.2)) * (1 - free), gh = 1.47 * (1 - sag), gy = F + 0.1 + 0.06 * Math.sin(T * 2.6) + jolt(T, WORK, 0.35), gx = XR, yTop = F + 0.98 - 0.07 * n - push;
      jobs.forEach((j, i) => { const t = hopT[2 - i], p = seg(T, t, t + 0.34), a = [XL + 0.03 * Math.sin(T * 6 + i) * (i + 1), yTop + 0.52 * i, z + 0.9], b = [gx + 0.02 * Math.sin(T * 3 + i) * (i + 1), gy + gh + 0.52 * (2 - i) + 0.02, z + 0.7]; j.visible = Y > -4 && go < 0.9; j.position.set(mix(a[0], b[0], p), mix(a[1], b[1], p) + 4 * 1.1 * p * (1 - p) + Y, mix(a[2], b[2], p)); j.rotation.z = -Math.PI * 2 * E.io2(p) + (p === 0 ? 0.03 * Math.sin(T * 5 + i) : 0.015 * Math.sin(T * 3 + i)); });
      g.show(Y > -4); g.at(gx, gy + Y, z + 0.7, -sag); g.sway(T, -0.12, 1); g.o.rotation.z *= 0.5; g.u.talk(T, 1); g.u.float(T);
      // you: under the jobs, then relieved, then up on the wall between the rooms
      const q = T < WHO ? { x: XL, y: F + jolt(T, hopT[2] + 0.1, 0.8, 0.5) + jolt(T, SAY, 0.3), s: -(0.07 * n + push) } : hop(T, WHO, WHO + 0.4, [XL, F, 0], [B[0] + 0.05, F + 2.0, 0], 1.0); if (T > WHO + 0.4) q.y += 0.26 * Math.abs(Math.sin((T - WHO - 0.4) * 7)); you.at(q.x, q.y + Y, z + 0.95, q.s); you.u.pose(0, n ? 0.04 * Math.sin(T * 11) : 0.12 * Math.sin(T * 5)); face(you.o, cam);
      size(wish, pop(T, SAY - 0.02, SAME - 0.4)); wish.position.set(XL - 0.1, 2.35, z + 1.3); face(wish, cam);
    },
  };
}
