// The lesson, as two halls side by side. BETTER: full and cosy, everything that already existed, each with a lavender glow. POSSIBLE: wide, bright, one phone,
// and empty stands as far as you can see. In the first one there's a handrail for you. In the second you put your own name on a stand.
import { THREE, PAL, E, seg, mix, actor, face, jolt, stamp, shock, burst, mat, mesh, group, rbox, jumps } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 235, Z = -82;
export function halls(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, TWO, BETTER, POSS, RAIL, SAFE, GO2, PLATE, OUT } = CUE.halls;
  // ---- BETTER, to the left of the wall: warm floor, a low ceiling with lamps, three rows of cases
  const W = 9.8, warm = mesh(new THREE.PlaneGeometry(W, 15), mat.flat("#E3C9A9"), { x: X - 0.2 - W / 2, y: 0.008, z: Z - 4.4 }); warm.rotation.x = -Math.PI / 2; add(warm);
  add(mesh(rbox(0.4, 7.4, 15, 0.12, 3), mat.black(), { x: X, y: 3.7, z: Z - 4.4 })); add(mesh(rbox(W, 7.4, 0.4, 0.1, 3), mat.solid("#CBAF92"), { x: X - 0.2 - W / 2, y: 3.7, z: Z - 11.9 }));
  const thing = (o, y = 0, k = 1) => { o.position.y = y * k; o.scale.setScalar(k); return group(o); }, sl = (n) => thing(O.slide(n, { w: 2.0, thin: 0.8 }), 0.86), bag = () => thing(P.groceries(), 0, 1.05), sp = () => thing(P.shop(), 0, 0.84);
  const things = [[-1.75, 0.4, sl("title"), "SLIDES"], [-4.55, 0.4, bag(), "FOOD"], [-7.35, 0.4, sp(), "SHOPS"], [-1.95, -5.5, sl("chart"), "CHARTS"], [-4.85, -5.5, thing(O.phone({ a: P.SCREENS.none }, { w: 1.05, h: 1.75 })), "PHONES"], [-7.75, -5.5, sl("photo"), "PHOTOS"]];
  const cases = things.map(([x, z, o, t], i) => { const c = add(P.glassCase(o, i > 2 ? [] : [t], { w: 2.35, h: 1.95, d: 1.4, foot: 1.7 + (i > 2 ? 1.75 : 0), glow: true, cone: false })); c.position.set(X + x, 0, Z + z); return c; });
  const lamps = [-1.9, -4.7, -7.5].map((x) => { const l = add(group(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 8), mat.black(), { x: 0, y: 0.95 }), mesh(new THREE.SphereGeometry(0.46, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat.lav({ side: THREE.DoubleSide }), { x: 0, y: -0.05 }), mesh(new THREE.SphereGeometry(0.19, 20, 14), mat.flat("#FFF6E0"), { x: 0, y: -0.06 }))); l.position.set(X + x, 6.7, Z + 1.2); return l; });
  // the handrail in front
  const rail = add(group(...[-7.9, -5.6, -3.2, -0.9].map((x) => mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.0, 16), mat.black(), { x, y: 0.5 })), mesh(new THREE.CapsuleGeometry(0.15, 7.4, 8, 18).rotateZ(Math.PI / 2), mat.lav(), { x: -4.4, y: 0.9 }))); rail.position.set(X, 0, Z + 3.1);
  // ---- POSSIBLE, to the right: a huge white floor, stands far apart
  const lit = mesh(new THREE.PlaneGeometry(70, 80), mat.flat("#FFFDF8"), { x: X + 35.2, y: 0.006, z: Z - 34 }); lit.rotation.x = -Math.PI / 2; add(lit);
  const spots = []; for (let r = 0; r < 6; r += 1) for (let i = 0; i < 6; i += 1) spots.push([3.6 + i * 8 + (r % 2) * 3.4, -r * 11]); const empty = spots.map(([x, z]) => { const s = add(P.stand(null, { w: 1.7, h: 1.7, d: 1.3 })), sh = add(O.blob(3, 1.6, 0.3)); s.position.set(X + x, 0, Z + z); sh.position.set(X + x, 0.02, Z + z + 0.2); return s; });
  const TOP = empty[0].userData.TOP, ph = add(O.phone({ english: P.SCREENS.english }, { w: 1.3, h: 2.0 })), halo = add(P.pool(3.2, PAL.lav, 0.8)); ph.position.set(X + 3.6, TOP, Z); halo.position.set(X + 3.6, 0.03, Z); halo.userData.on(1);
  const board = (t, w) => { const b = O.plank(t, { w, h: 1.05, d: 0.5 }); return add(b); }, b1 = board("BETTER", 4.3), b2 = add(O.plank("POSSIBLE", { w: 4.5, h: 1.05, d: 0.5, m: mat.lav(), ink: PAL.black }));
  // your own stand, the second in the first row
  const M = [X + 11.6, 0, Z], name = add(O.plank("YOURS", { w: 1.95, h: 0.72, d: 0.3, m: mat.brick() })), ring = add(shock(PAL.black)), bits = add(burst(24, 14, { size: 0.15, speed: 7, up: 4, colors: [PAL.black, PAL.lav, PAL.brick] })), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  return { root, from: IN - 0.1, to: OUT + 0.35, shakes: [[BETTER, 0.4], [POSS, 0.4], [PLATE, 0.6]],
    views: [[IN + 0.42, { look: [X - 0.9, 4.1, Z], d: 62, yaw: 0, pitch: 0.12 }, E.io4], [BETTER - 0.35, { look: [X - 0.9, 4.0, Z], d: 59, yaw: 0, pitch: 0.12 }, E.sine], [BETTER + 0.15, { look: [X - 4.3, 3.7, Z], d: 41, yaw: 0.05, pitch: 0.1 }, E.io3], [POSS - 0.55, { look: [X - 4.4, 3.6, Z], d: 39, yaw: 0.0, pitch: 0.1 }, E.sine], [POSS + 0.05, { look: [X + 6.6, 3.0, Z - 2], d: 43, yaw: -0.1, pitch: 0.16 }, E.io3], [RAIL - 0.45, { look: [X + 7.4, 2.9, Z - 2], d: 41, yaw: -0.16, pitch: 0.17 }, E.sine],
      [RAIL + 0.1, { look: [X - 4.2, 2.8, Z + 2], d: 36, yaw: 0.05, pitch: 0.08 }, E.io3], [GO2, { look: [X - 4.0, 2.7, Z + 2], d: 34, yaw: -0.02, pitch: 0.08 }, E.sine], [GO2 + 0.6, { look: [M[0] - 1.0, 2.2, Z], d: 30, yaw: -0.14, pitch: 0.12 }, E.io3], [PLATE, { look: [M[0] - 0.5, 2.05, Z], d: 25.5, yaw: -0.08, pitch: 0.12 }, E.sine], [OUT, { look: [M[0] - 0.4, 2.0, Z], d: 23.5, yaw: 0.05, pitch: 0.12 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.1, OUT + 0.26, E.in3); root.position.y = -7 * go;
      const drop1 = stamp(T, TWO, 1.6) * (1 - seg(T, BETTER - 0.4, BETTER - 0.2, E.in2)), k2 = stamp(T, TWO + 0.18, 1.6) * (1 - seg(T, BETTER - 0.4, BETTER - 0.2, E.in2)); b1.visible = drop1 > 0.01; b1.scale.setScalar(Math.max(0.01, drop1) * (1 + 0.1 * jolt(T, BETTER, 1, 0.3))); b1.position.set(X - 4.0, 7.35, Z + 3.0); b2.visible = k2 > 0.01; b2.scale.setScalar(Math.max(0.01, k2) * (1 + 0.1 * jolt(T, POSS, 1, 0.3))); b2.position.set(X + 4.0, 7.35, Z + 3.0);
      cases.forEach((c, i) => { const b = seg(T, BETTER + 0.06 * i, BETTER + 0.06 * i + 0.3); c.userData.better(b); c.userData.glow.userData.on(0.35 + 0.65 * seg(T, BETTER + 0.05 * i, BETTER + 0.05 * i + 0.25)); c.position.y = jolt(T, BETTER + 0.05 * i, 0.28); }); rail.visible = T > RAIL + 0.05; rail.position.y = mix(-1.6, 0, E.back(1.5)(seg(T, RAIL + 0.05, RAIL + 0.35))); lamps.forEach((l, i) => { l.rotation.z = 0.06 * Math.sin(T * 1.8 + i); l.visible = T < POSS + 0.4; }); // up and away for the close view, where they would hang in the headline
      ph.rotation.y = 0.12 * Math.sin(T * 1.6); ph.position.y = TOP + jolt(T, POSS, 0.4); ph.userData.show("english");
      const ps = stamp(T, PLATE, 2.4), up = empty[1].userData.TOP; name.visible = ps > 0; name.scale.setScalar(Math.max(0.01, ps)); name.position.set(M[0], 0.6, Z + 0.84); ring.position.set(M[0], 0.03, Z + 0.6); ring.userData.run(T, PLATE, { from: 0.8, to: 5 }); bits.userData.run(T, PLATE, [M[0], 1.6, Z + 0.9]);
      // you: stand at the wall between the two, visit the first, look at the second, hold on to the rail, then run over and climb your own stand
      const q = jumps(T, [[IN, [X - 0.2, 0, Z + 5.2]], [BETTER + 0.1, [X - 5.2, 0, Z + 4.4], 1.4], [POSS + 0.1, [X + 6.6, 0, Z + 1.5], 1.7], [RAIL + 0.15, [X - 5.6, 0, Z + 4.1], 1.7], [GO2 + 0.55, [M[0] - 2.4, 0, Z + 1.6], 1.8], [PLATE + 0.5, [M[0], up, Z], 1.3]], 0.42), sl2 = 2.4 * seg(T, RAIL + 0.3, SAFE + 0.6, E.io2) * (T < GO2 + 0.05 ? 1 : 1 - seg(T, GO2 + 0.05, GO2 + 0.4)); you.show(T < OUT - 0.1); you.at(q.x + sl2, q.y, q.z, q.s); you.s.visible = you.o.visible && q.y < 1; you.u.pose(0, T > RAIL && T < GO2 ? 0.2 + 0.04 * Math.sin(T * 5) : 0.09 * Math.sin(T * 5)); face(you.o, cam);
    },
  };
}
