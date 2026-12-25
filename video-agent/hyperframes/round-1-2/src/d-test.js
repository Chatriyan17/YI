// The test, first half: one wrong letter for the old computer. dit for dir, and nothing happens. You have to learn its language first.
import { THREE, PAL, E, seg, mix, clamp, ring, label, blob, decal, print, face, pop, drop, hop, jolt, put, size, shock, floor, mesh, group, rbox, mat } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const X0 = [150, 0, -82], BOOKS = ["DIR", "COPY", "DEL", "REN", "CD"], PI = Math.PI;
export function test(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const { IN, TEST, WRONG, LETTER, BAD, THROW, KB, NOTHING, LEARN, BOOKS: BK, EXACT, OUT } = CUE.test;
  add(floor(X0[0], X0[2], 72, 60));
  const pc = add(O.computer()), psh = add(blob(5.4, 2.4, 0.42)), kb = add(O.keyboard()), ksh = add(blob(3, 1.2, 0.38)), nil = add(label("NOTHING", { h: 0.78, fill: PAL.brick })), s1 = add(shock(PAL.white));
  // three keys: d, i, and an r that turns into a t
  const side = (ch, c, m) => { const g = group(mesh(rbox(1.22, 1.22, 0.55, 0.2, 5), m)), d = decal(1, 1, (x) => print(x, ch, 0.5, 0.78, 0.56, { set: "head", color: c }), { ppu: 200 }); d.position.z = 0.285; g.add(d); return g; }, keys = ["d", "i", "r"].map((ch) => add(group(side(ch, PAL.black, mat.white())))), bad = side("t", PAL.white, mat.brick()), good = keys[2].children[0]; keys[2].add(bad);
  const ksd = keys.map(() => add(blob(1.8, 0.9, 0.36))), books = BOOKS.map((t, i) => { const w = 2.15 - 0.08 * (i % 3), g = add(group(mesh(rbox(w, 0.5, 1.5, 0.09, 3), i % 2 ? mat.white() : mat.black(), { x: 0, y: 0.25, z: 0 }))), d = decal(w - 0.1, 0.44, (x, a, b) => print(x, t, a / 2, b / 2 + 0.12, 0.24, { set: "head", color: i % 2 ? PAL.black : PAL.white }), { ppu: 200 }); d.position.set(0, 0.25, 0.762); g.add(d); return g; }), bsh = add(blob(3, 1.5, 0.38)), you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4));
  return { root, from: IN - 0.25, to: OUT + 0.35, shakes: [[LETTER, 0.4], [BAD, 0.4], ...BK.map((t) => [t, 0.3])], quick: [[THROW, THROW + 0.3, 4]],
    views: [
      [IN + 0.42, { look: [X0[0], 2.15, X0[2]], d: 31, yaw: 0.16, pitch: 0.09 }, E.io4], [BAD - 0.15, { look: [X0[0], 2.15, X0[2]], d: 29, yaw: 0.02, pitch: 0.1 }, E.sine], [BAD + 0.2, { look: [X0[0], 2.3, X0[2]], d: 26.5, yaw: 0, pitch: 0.09 }, E.io3], [KB - 0.1, { look: [X0[0], 2.3, X0[2]], d: 26, yaw: -0.08, pitch: 0.09 }, E.sine],
      [KB + 0.3, { look: [X0[0] - 0.3, 2.1, X0[2]], d: 32, yaw: -0.12, pitch: 0.1 }, E.io3], [LEARN - 0.1, { look: [X0[0] - 0.3, 2.1, X0[2]], d: 31.5, yaw: 0, pitch: 0.1 }, E.sine], [LEARN + 0.4, { look: [X0[0] + 0.15, 2.1, X0[2]], d: 32.5, yaw: 0.08, pitch: 0.1 }, E.io3], [OUT, { look: [X0[0] + 0.15, 2.1, X0[2]], d: 31, yaw: 0.16, pitch: 0.11 }, E.sine],
    ],
    update(T) {
      const show = (v, ...o) => { o.forEach((x) => { x.visible = v; }); return v; }, s = seg(T, KB - 0.05, KB + 0.3, E.io2), s2 = seg(T, LEARN - 0.05, LEARN + 0.25, E.io2), px = X0[0] + mix(0.95, -0.95, s2) * s;
      put(pc, px, jolt(T, EXACT, 0.35), X0[2], mix(1.12, 0.92, s)); pc.userData.show(T < TEST + 0.35 ? "idle" : T < LETTER ? "right" : T < BAD ? "typed" : T < LEARN ? "bad" : "learn"); pc.rotation.y = 0.05 * Math.sin(T * 1.3); pc.rotation.z = ring(T, BAD, 0.06, 3, 5); pc.userData.talk(T, 1); psh.position.set(px, 0.012, X0[2] + 0.3);
      keys.forEach((k, i) => { const t = TEST + 0.1 + 0.1 * i, d = drop(T, t, 6, { fall: 0.26 }), go = seg(T, BAD - 0.05 + 0.04 * i, BAD + 0.25 + 0.04 * i, E.in2); k.visible = ksd[i].visible = T > t - 0.26 && go < 1; put(k, X0[0] + (i - 1) * 1.42, 0.62 + d.y - 2.2 * go + (i === 2 ? jolt(T, LETTER, 0.4) : 0), X0[2] + 2.5, 1, d.s); ksd[i].position.set(X0[0] + (i - 1) * 1.42, 0.012, X0[2] + 2.55); ksd[i].userData.lift(d.y); });
      const f = seg(T, WRONG, LETTER, E.io2); keys[2].rotation.x = -PI * 2 * f; good.visible = f < 0.5; bad.visible = f >= 0.5;
      const kh = hop(T, KB - 0.18, KB + 0.2, [X0[0] - 7, 0, X0[2] + 2], [X0[0] - 2.1, 0, X0[2] + 1.5], 1.5), kx = kh.x - 5.5 * seg(T, LEARN - 0.1, LEARN + 0.25, E.in2); if (show(T > KB - 0.18 && T < LEARN + 0.26, kb, ksh)) { put(kb, kx, kh.y, kh.z, 0.54, kh.s); kb.rotation.set(-0.08, 0.25, 0); kb.userData.talk(T, 1); ksh.position.set(kx, 0.012, kh.z + 0.1); }
      size(nil, pop(T, NOTHING, LEARN - 0.1)); nil.position.set(X0[0] - 1.8, 2.35, X0[2] + 1.6); face(nil, cam); nil.rotateZ(0.07);
      const bx = X0[0] + 2.2, bz = X0[2] + 0.9; bsh.position.set(bx, 0.012, bz + 0.1); bsh.visible = T > BK[0] - 0.1; books.forEach((b, i) => { const d = drop(T, BK[i], 6, { fall: 0.24, bounce: 0.06 }); b.visible = T > BK[i] - 0.24; put(b, bx + [0, 0.1, -0.07, 0.06, -0.03][i], 0.51 * i + d.y, bz, 1, d.s * 0.5); b.rotation.y = [0.05, -0.08, 0.1, -0.04, 0.06][i]; });
      s1.position.set(X0[0], 0.03, X0[2] + 2.5); s1.userData.run(T, LETTER, { from: 1, to: 5 });
      // you: on the key, thrown out by the error, back for the books
      let q, lean = 0.08 * Math.sin(T * 5); if (T < THROW) { q = hop(T, IN + 0.3, IN + 0.65, [X0[0] + 6, 0, X0[2] + 3], [X0[0] + 2.3, 0, X0[2] + 3], 1.2); if (T > LETTER) q.y += jolt(T, LETTER, 0.5); } else if (T < KB + 0.05) { const p = seg(T, THROW, THROW + 0.55); q = { x: X0[0] + 2.3 - 0.1 * p, y: 4 * 2.6 * p * (1 - p), z: X0[2] + 3 + 0.8 * p, s: T > THROW + 0.55 ? -0.35 * Math.exp(-7 * (T - THROW - 0.55)) : 0 }; lean = -PI * 2 * p; } else { q = hop(T, LEARN, LEARN + 0.4, [X0[0] + 2.4, 0, X0[2] + 3.8], [X0[0] + 0.75, 0, X0[2] + 2.7], 1.0); BK.forEach((t) => { q.y += jolt(T, t, 0.25); }); }
      put(you, q.x, q.y, q.z, 0.68); you.userData.pose(q.s, lean); face(you, cam); ush.position.set(q.x, 0.013, q.z + 0.05); ush.userData.lift(q.y);
    },
  };
}
