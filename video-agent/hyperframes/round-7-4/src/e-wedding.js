// The small road and the wedding at its end. You look down the lane from the wedding: houses on both sides, a line full of washing, a market, an arch of flowers with
// the clock in it. Everything here follows from party(T), the wedding's own time, so the undo runs all of it backwards by itself.
import { THREE, PAL, E, seg, mix, kf, hash, rng, blob, face, jolt, drop, hop, put, size, pop, mat, mesh, group, rbox, shock } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { WED } from "./places.js";
import { party, drive, LEANING, DOWN, RINGUP } from "./b-rider.js";
import { CUE } from "./script.js";

const { system: S, ride: R, ten: X, lesson: M, vow: W, hat: Z } = CUE, [X0, , Z0] = WED;
/** paper snow out of two cones: white, lavender, brick. Starts at t0, falls slowly and lies on the floor. Wide sheets of paper that turn slowly, so nothing flickers */
function confetti(n, seed) {
  const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.24, 0.17), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), n), r = rng(seed), o = new THREE.Object3D(), c = new THREE.Color(), Q = Array.from({ length: n }, (_, i) => { const s = i % 2 ? 1 : -1; im.setColorAt(i, c.set(["#FFFFFF", "#A98CC7", "#D9C9EA", "#B4655E", "#E2B65A"][Math.floor(r() * 5)])); return { s, vx: -s * (0.6 + 3.4 * r()), vy: 7 + 4.5 * r(), vz: (r() - 0.35) * 3, a: r() * 6, w: 2 + 2.4 * r(), y: 0.02 + 0.03 * r() }; }); im.frustumCulled = false;
  im.userData.run = (w, t0) => { const x = w - t0; im.visible = x > 0; if (!im.visible) return; Q.forEach((q, i) => { const k = (1 - Math.exp(-2.2 * x)) / 2.2, y = Math.max(q.y, 0.9 + q.vy * k - 1.15 * x - 0.35 * x * x); const lie = y <= q.y + 0.001; o.position.set(X0 + q.s * 3.5 + q.vx * k + (lie ? 0 : 0.12 * Math.sin(x * 3 + q.a)), y, Z0 - 0.2 + q.vz * k); o.rotation.set(lie ? -Math.PI / 2 : q.a + x * q.w, lie ? 0 : q.a * 2 + x * q.w * 0.6, lie ? q.a : 0); o.scale.setScalar(seg(x, 0, 0.12)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; }; return im;
}
export function wedding(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const set = new THREE.Group(); root.add(set); const add = (o) => (set.add(o), o);
  // the lane: pale stones, from the bridge to the arch, and houses with their long sides to it
  const lane = add(mesh(rbox(3.1, 0.5, 46, 0.12, 3), mat.solid("#E9DFE8", { roughness: 0.95 }), { x: X0, y: -0.24, z: Z0 - 26 })), bank = add(new THREE.Group()); lane.renderOrder = 0;
  const HOUSES = [[-4.7, -27, 4.2, "#F3EAF0", "#A98CC7"], [4.9, -28.5, 4.9, "#E3D6EC", "#8D79A6"], [-5.1, -20.5, 3.4, "#EFE0D8", "#B4655E"], [5.0, -21.5, 3.6, "#F6F1F4", "#A98CC7"], [-5.4, -13.6, 3.9, "#E3D6EC", "#A98CC7"], [5.5, -13.8, 3.1, "#EFE0D8", "#8D79A6"]];
  HOUSES.forEach(([x, z, h, wall, roof], i) => { const q = P.house({ w: 3.7, h, d: 3.4, wall, roof, seed: i }); q.position.set(X0 + x, 0, Z0 + z); q.rotation.y = x < 0 ? 0.62 : -0.62; const s = blob(7, 5, 0.32); s.position.set(X0 + x, 0.012, Z0 + z + 0.5); bank.add(q, s); });
  const wash = add(P.washing(6.6)); wash.position.set(X0 + 0.1, 5.0, Z0 - 24.6); const st = [P.stall("#A98CC7", "#D9954F", 3), P.stall("#B4655E", "#A98CC7", 8)]; st.forEach((q, i) => { q.position.set(X0 + (i ? 3.35 : -3.4), 0, Z0 - (i ? 9.4 : 8.6)); q.rotation.y = i ? -0.55 : 0.55; q.scale.setScalar(0.92); const s = blob(4.6, 3, 0.34); s.position.set(q.position.x, 0.013, q.position.z + 0.2); bank.add(q, s); });
  // the party
  const arch = add(P.arch()), ash = add(blob(7, 2, 0.35)), clock = add(P.bigClock({ post: 0 })); arch.position.set(X0, 0, Z0 - 4); ash.position.set(X0, 0.014, Z0 - 3.9);
  const { ctrl, z: bride } = P.couple(); add(ctrl); add(bride); const cs = add(blob(2.2, 1.3, 0.42)), bs = add(blob(2.2, 1.3, 0.42)), kb = add(P.weddingKeyboard()), ks = add(blob(3.2, 1.6, 0.4)), desk = add(group(mesh(rbox(1.9, 1.0, 1.1, 0.12, 4), mat.white(), { x: 0, y: 0.5, z: 0 }), mesh(rbox(2.1, 0.14, 1.3, 0.06, 3), mat.lav(), { x: 0, y: 1.02, z: 0 }))), book = add(P.smallBook());
  const guests = add(O.crowd(12)), cones = [-1, 1].map((s) => { const c = add(group(mesh(new THREE.CylinderGeometry(0.42, 0.08, 1.0, 28, 1, true), new THREE.MeshStandardMaterial({ color: s < 0 ? "#A083C2" : "#A5443D", roughness: 0.6, side: THREE.DoubleSide })), mesh(new THREE.TorusGeometry(0.42, 0.05, 8, 32).rotateX(Math.PI / 2), mat.white(), { x: 0, y: 0.5, z: 0 }))); c.position.set(X0 + s * 3.45, 0.62, Z0 - 0.4); c.rotation.z = s * 0.35; return c; }), snow = add(confetti(64, 5)), pops = add(confetti(40, 17));
  const five = add(O.standing("5", 1.6, { color: "lav" })), right = add(O.standing("43", 1.6)), fs = add(blob(2, 1.1, 0.4)), rs = add(blob(3.6, 1.2, 0.4)), you = add(O.cursor()), ysh = add(blob(1.2, 0.6, 0.35)), hit = add(shock(PAL.white));
  return { root, from: S.DIVE - 0.02, to: Z.IN, views: [],
    update(T) {
      const first = T < M.IN + 0.45, second = T > W.IN - 0.35 && T < W.END + 0.5; root.visible = first || second; if (!root.visible) return;
      const w = party(T), p = drive(w), back = T > W.BACK, late = T > W.END - 0.15 ? seg(T, W.END - 0.15, W.END + 0.3, E.in2) : 0, come = first ? seg(T, S.DIVE + 0.15, S.DIVE + 0.55, E.out3) : 1; // the houses sink when the robot is back on the bridge
      set.position.y = -14 * late - 6 * (1 - come); bank.visible = true;
      wash.userData.wind(T, 1 + 2.6 * Math.exp(-((p - 0.45) ** 2) * 90)); clock.position.set(X0, 3.95, Z0 - 3.85); clock.scale.setScalar(0.72);
      const party0 = seg(w, R.GO + 0.7, R.GO + 1.1, E.back(1.3)); [arch, ash, clock, ctrl, bride, cs, bs, kb, ks, desk, guests, ...cones].forEach((o) => { o.visible = party0 > 0.01; }); arch.scale.setScalar(Math.max(0.001, party0)); // the party pops up as soon as you have driven past its place
      clock.scale.setScalar(0.72 * Math.max(0.001, party0)); clock.position.y = 2.95 * party0; // it hangs from the top of the arch
      const min = w < R.STOP ? mix(17, 59, seg(w, R.GO, R.STOP)) : w < X.CLOCK ? 59 : 60, tick = w > X.CLOCK ? Math.exp(-6 * (w - X.CLOCK)) * Math.sin(26 * (w - X.CLOCK)) : 0; clock.userData.time(min); clock.rotation.z = 0.12 * tick + 0.015 * Math.sin(w * 2);
      // the two of them: they stand apart, lean towards each other, and the ring pushes them together
      const lean = seg(w, LEANING, DOWN, E.io2) * 0.55 + seg(w, DOWN - 0.1, DOWN, E.in2) * 0.45, gap = mix(1.08, 0.69, lean), click = back ? 0 : w > DOWN ? 0.16 * Math.exp(-9 * (w - DOWN)) * Math.cos(24 * (w - DOWN)) : 0, shy = 0.05 * Math.sin(w * 2.2), hopA = jolt(w, R.STOP, 0.5) + jolt(w, X.CLOCK, 0.45) + jolt(w, X.FALL + 0.35, 0.3), C0 = X0 - 0.35;
      put(ctrl, C0 - gap, 0.02 + hopA, Z0 + 0.2, 1, -click); put(bride, C0 + gap, 0.02 + jolt(w, R.STOP + 0.07, 0.55) + jolt(w, X.CLOCK + 0.07, 0.5) + jolt(w, X.FALL + 0.4, 0.3), Z0 + 0.2, 1, -click); ctrl.rotation.set(0, 0.16 * (1 - lean), -0.13 * lean * (1 - seg(w, DOWN - 0.1, DOWN)) + shy * 0.4 * (1 - lean)); bride.rotation.set(0, -0.16 * (1 - lean), 0.13 * lean * (1 - seg(w, DOWN - 0.1, DOWN)) - shy * 0.4 * (1 - lean)); [[cs, ctrl], [bs, bride]].forEach(([s, o]) => s.position.set(o.position.x, 0.02, Z0 + 0.35));
      // Keyboard with its little book
      kb.scale.setScalar(0.54); kb.position.set(X0 + 2.55, 1.09 + jolt(w, R.STOP, 0.4) + jolt(w, X.CLOCK + 0.1, 0.35), Z0 - 1.5); kb.rotation.set(-0.04, -0.25, 0.03 * Math.sin(T * 2.4)); kb.userData.talk(T, 1); if (second && !back) kb.userData.tremble(T, 1); if (back) kb.userData.press(T, 1); desk.position.set(X0 + 2.55, 0, Z0 - 1.5); ks.position.set(X0 + 2.55, 0.02, Z0 - 1.3); const read = second ? pop(T, W.IN - 0.3, W.BACK + 0.05) : 0; size(book, 0.72 * read); book.position.set(X0 + 2.15, 1.35, Z0 - 0.75); book.rotation.set(-0.3, -0.2, 0.04 * Math.sin(T * 9));
      for (let i = 0; i < 12; i += 1) { const s = i % 2 ? 1 : -1, r = Math.floor(i / 2); guests.userData.put(i, X0 + s * (3.5 + 0.62 * (r % 3)) - (s > 0 ? -0.5 : 0.35), 0.02 + 0.32 * Math.abs(Math.sin(w * 6 + i)) * (w > R.STOP && w < R.STOP + 1.6 ? 1 : 0.12), Z0 - 3.6 - 1.1 * r, 0.6, 0.08 * Math.sin(w * 3 + i)); } guests.userData.done();
      snow.userData.run(w, R.STOP + 0.04); pops.userData.run(w, DOWN - 0.15); cones.forEach((c, i) => { c.scale.setScalar(1 + 0.25 * (w > R.STOP ? Math.exp(-7 * (w - R.STOP)) * Math.cos(20 * (w - R.STOP)) : 0)); });
      // the two answers, side by side in front. One of them falls over
      const up5 = drop(w, X.FIVE, 0.01, { fall: 0.16 }), g5 = seg(w, X.FIVE - 0.16, X.FIVE, E.out2), g43 = seg(w, X.RIGHT - 0.16, X.RIGHT, E.out2), up43 = drop(w, X.RIGHT, 0.01, { fall: 0.16 }), fall = w > X.FALL ? kf(w, [X.FALL, 0], [X.FALL + 0.34, 1, E.in2], [X.FALL + 0.44, 0.93, E.out2], [X.FALL + 0.55, 1, E.in2]) : 0, hide = first && !back ? 1 : 1 - seg(T, W.IN - 0.35, W.IN - 0.3), on = back ? 0 : hide;
      five.visible = fs.visible = g5 * on > 0.01; five.scale.set(g5, Math.max(0.001, g5 * (1 + up5.s)), g5); five.position.set(X0 - 1.85 - 0.45 * fall, 0.02 + 0.3 * fall, Z0 + 1.75); five.rotation.set(0, 0.12, 1.42 * fall); fs.position.set(X0 - 1.85 - 0.8 * fall, 0.025, Z0 + 1.85); fs.scale.setScalar(1 + 0.3 * fall);
      right.visible = rs.visible = g43 * on > 0.01; right.scale.set(g43, Math.max(0.001, g43 * (1 + up43.s)) * (1 + 0.08 * jolt(w, X.FALL + 0.34, 1)), g43); right.position.set(X0 + 0.95, 0.02 + jolt(w, X.FALL + 0.36, 0.35), Z0 + 1.75); right.rotation.y = -0.06; rs.position.set(X0 + 0.95, 0.025, Z0 + 1.85);
      hit.position.set(X0 + 0.95, 0.03, Z0 + 1.75); hit.userData.run(back ? -9 : w, X.RIGHT, { from: 0.8, to: 3.6 });
      // you let go when the robot stops, and stand between them for the picture
      const yv = (w > R.STOP + 0.02 && p >= 1); you.visible = ysh.visible = yv; if (yv) { const q = second ? { x: X0 - 3.0, y: 0, z: Z0 + 2.2, s: 0 } : hop(w, R.STOP, R.STOP + 0.42, [X0 - 1.4, 2.0, Z0 - 0.4], [X0 - 0.55, 0, Z0 + 2.5], 1.4); const push = first ? jolt(w, X.FALL - 0.1, 1, 0.3) : 0; put(you, q.x - 0.25 * push, q.y + (second && !back ? 0.12 * Math.abs(Math.sin(T * 4)) : 0), q.z, 0.55, q.s); face(you, cam); you.userData.pose(0, 0.09 * Math.sin(w * 5) + 0.35 * push); ysh.position.set(q.x, 0.03, q.z + 0.05); ysh.userData.lift(q.y); }
    } };
}
