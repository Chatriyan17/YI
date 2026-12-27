// The climb: four steps rise out of the floor, one after the other. On each of them one thing is done, and the staircase stays.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, arc, shock, burst, size, stamp, label, put, clamp } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { ST, on } from "./props.js";
import { CUE } from "./script.js";

const X = ST.X, Z = ST.Z, { UP, IN } = CUE.stairs, a = CUE.one, b = CUE.two, c = CUE.three, w = CUE.weigh, d = CUE.four, F = CUE.all, G = CUE.chat, Q = CUE.gate, END = CUE.button.GO;
/** how far step i has risen */
export const risen = (T, i) => seg(T, UP[i] - 0.44, UP[i], (p) => E.in2(p)) + (T > UP[i] ? 0 : 0);
/** all four sink away before the button comes */
export const leave = (T) => 13 * seg(T, END - 0.06, END + 0.3, E.in3);
const look = (x, y, i = 0) => [X + x, y, Z - 1.9 * i];

/** the staircase, from the first step to the end of the film */
export function stairs(scene) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), all = [0, 1, 2, 3].map((i) => add(P.step(i))), rings = UP.map(() => add(shock(PAL.white))), dust = UP.map((_, i) => add(burst(16, 50 + i, { size: 0.24, speed: 6, up: 1.5, life: 0.9, colors: [PAL.white, "#E2CFB9"] }))), sh = add(O.blob(12, 5, 0.34));
  return { root, from: IN - 0.1, to: END + 0.35, shakes: UP.map((t) => [t, 0.7]), quick: UP.map((t) => [t - 0.3, t + 0.02, 3]), views: [],
    update(T) {
      const y = leave(T), dim = seg(T, Q.IN + 0.1, Q.IN + 0.6, E.io2);
      all.forEach((s, i) => { const x = T - UP[i]; s.userData.rise(risen(T, i)); s.position.y += (x > 0 ? 0.05 * Math.exp(-8 * x) * Math.sin(26 * x) : 0) - y; s.userData.lit(1 - dim * (1 - seg(T, Q.LIT[i], Q.LIT[i] + 0.16, E.out2))); const k = 1 + 0.16 * Math.exp(-6 * Math.max(0, T - Q.LIT[i])) * (T > Q.LIT[i]) + 0.22 * Math.exp(-6 * Math.max(0, x)) * (x > 0); s.userData.n.scale.setScalar(k); });
      sh.position.set(X - 0.3, 0.012, Z + 3.2); sh.visible = T > UP[0] - 0.3 && y < 0.5; sh.material.opacity = 0.34 * seg(T, UP[0] - 0.3, UP[0]);
      rings.forEach((r, i) => { r.position.set(X, i ? ST.H * i + 0.03 : 0.03, Z + ST.F(i)); r.userData.run(T, UP[i], { from: 2, to: 6 }); dust[i].userData.run(T, UP[i], [X - 0.4, ST.H * i + 0.15, Z + ST.F(i) + 0.15]); });
    },
  };
}

/** what happens on the steps while they rise: the goal, the work, what AI takes away, and the design */
export function climb(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), STOP = F.IN + 0.6;
  const bill = add(P.bill()), bat = add(P.baton()), you = actor(add, O.cursor(), { k: 0.78, sh: 1.5, deep: 0.5 }), kb = actor(add, O.keyboard(), { k: 0.42, sh: 2.4 }), cl = actor(add, O.claude(), { k: 0.42, sh: 1.9 }), cal = add(P.calendar()), scan = add(P.bill());
  const date = add(P.DATE()), type = add(P.TYPE()), chk = add(P.CHECK(1.25)), board = add(O.plank("", { w: 4.1, h: 0.16, d: 1.1 })), bal = add(P.balance()), keep = add(P.mark("KEEP", 0.95)), sD = P.DATE(), sT = P.TYPE(), sC = P.CHECK(0.95), tags = [["BY HAND", PAL.black, PAL.white], ["WITH AI", PAL.lav, PAL.black]].map(([t, f, i]) => add(label(t, { h: 0.46, fill: f, ink: i, edge: PAL.black, ppu: 230 }))), phone = add(P.phone());
  phone.userData.keys.forEach(add); const hit = add(shock(PAL.white, { flat: false })); [sD, sT].forEach((o, i) => { o.scale.setScalar(0.62); o.position.set(0, -1.35 + (i ? 0.92 : 0), 0); bal.userData.pans[0].add(o); }); sC.position.set(0, -1.35, 0); bal.userData.pans[1].add(sC);
  const at2 = on(1, 1.2), top2 = at2[1] + 1.32;
  return { root, from: IN - 0.1, to: STOP, shakes: [[b.DATE, 0.5], [b.TYPE, 0.55], [w.LOAD, 0.35], [w.KEEP, 0.55]], quick: [[b.DATE - 0.15, b.DATE + 0.03, 3], [b.TYPE - 0.15, b.TYPE + 0.03, 3], [a.CATCH - 0.4, a.CATCH, 3], [w.KEEP - 0.1, w.KEEP + 0.03, 3]],
    views: [[IN + 0.42, { look: look(-0.2, 2.35), d: 33, yaw: -0.16, pitch: 0.08 }, E.io4], [UP[0] - 0.1, { look: look(-0.2, 2.35), d: 32.5, yaw: -0.1, pitch: 0.08 }, E.sine], [UP[0] + 0.5, { look: look(-0.1, 2.55), d: 33.5, yaw: -0.02, pitch: 0.07 }, E.io2], [a.FOLD, { look: look(-0.1, 2.5), d: 32.5, yaw: 0.06, pitch: 0.08 }, E.sine], [a.CATCH, { look: look(-0.6, 2.35), d: 29, yaw: 0.1, pitch: 0.08 }, E.io2],
      [UP[1] - 0.45, { look: look(-0.6, 2.35), d: 28, yaw: 0.12, pitch: 0.08 }, E.sine], [UP[1] + 0.3, { look: look(-0.1, 3.4, 0.5), d: 32, yaw: 0.04, pitch: 0.07 }, E.io3], [b.DATE - 0.2, { look: look(0.25, 3.9, 0.5), d: 31.5, yaw: -0.04, pitch: 0.07 }, E.io2], [UP[2] - 0.5, { look: look(0.25, 3.95, 0.5), d: 30.5, yaw: -0.12, pitch: 0.07 }, E.sine],
      [UP[2] + 0.35, { look: look(0.1, 5.15, 1.3), d: 34, yaw: -0.04, pitch: 0.06 }, E.io3], [c.CHECK - 0.3, { look: look(0.05, 5.15, 1.3), d: 32.5, yaw: 0.1, pitch: 0.06 }, E.sine], [c.CHECK + 0.1, { look: look(0.3, 4.95, 1.2), d: 29.5, yaw: 0.12, pitch: 0.07 }, E.io3],
      [w.IN + 0.45, { look: look(0.5, 5.35, 1.5), d: 31, yaw: 0.05, pitch: 0.05 }, E.io3], [w.OUT, { look: look(0.5, 5.35, 1.5), d: 29.5, yaw: -0.06, pitch: 0.05 }, E.sine],
      [UP[3] + 0.35, { look: look(0.0, 6.7, 2.4), d: 32, yaw: -0.1, pitch: 0.05 }, E.io3], [d.PUT[0] - 0.1, { look: look(0.3, 6.75, 2.4), d: 29.5, yaw: -0.06, pitch: 0.05 }, E.io2], [d.PUT[2] + 0.4, { look: look(0.3, 6.75, 2.4), d: 28.5, yaw: 0.06, pitch: 0.05 }, E.sine]],
    update(T) {
      // ---- you climb: every step lifts you up or is jumped onto the moment it stands
      const s1 = [X - 2.3, -0.001, Z + 1.6], r0 = ST.H * risen(T, 0), q = jumps(T, [[0, s1], [UP[0] + 0.02, s1, 0.001], [UP[1] + 0.24, at2.map((v, i) => (i === 1 ? v - ST.H : v)), 1.5], [w.IN + 0.4, [on(1, 2.55)[0], ST.H, on(1, 2.55)[2]], 0.6], [w.CHECK + 0.05, [on(1, 2.55)[0], ST.H, on(1, 2.55)[2]], 0.3], [UP[3] - 0.3, on(2, 1.0).map((v, i) => (i === 1 ? v - ST.H : v)), 1.0], [UP[3] + 0.22, on(3, -0.75).map((v, i) => (i === 1 ? v - ST.H : v)), 1.2]], 0.38);
      const heavy = seg(T, b.DATE, b.DATE + 0.08) * 0.6 * (1 - seg(T, c.DATE, c.DATE + 0.3)) + seg(T, b.TYPE, b.TYPE + 0.08) * 0.55 * (1 - seg(T, c.READ, c.READ + 0.3)), light = pop(T, c.CHECK) * (T < w.CHECK - 0.4), sq = -0.3 * heavy - 0.05 * light, wob = heavy * (0.13 * Math.sin(T * 5.2) + 0.05 * Math.sin(T * 11)), tip = -0.2 * (seg(T, b.DATE, b.DATE + 0.1, E.out3) - seg(T, b.TYPE, b.TYPE + 0.12, E.out3)) + 0.2 * (seg(T, c.DATE, c.DATE + 0.14, E.out3) - seg(T, c.READ, c.READ + 0.14, E.out3)), pushes = d.PUT.reduce((v, t) => v + 0.5 * Math.sin(Math.PI * clamp((T - t + 0.24) / 0.4)), 0);
      you.at(q.x + wob * 0.9 + pushes, q.y + r0 + jolt(T, UP[0], 0.35) + jolt(T, a.CATCH, 0.45) + jolt(T, c.CHECK + 0.45, 0.4) + jolt(T, w.KEEP, 0.7) + (T > d.PUT[2] + 0.2 ? 0.4 * Math.abs(Math.sin((T - d.PUT[2]) * 7)) * seg(T, d.PUT[2] + 0.2, d.PUT[2] + 0.4) : 0), q.z, q.s); face(you.o, cam); you.u.pose(sq, wob * 0.7 + 0.06 * Math.sin(T * 4) + tip * 0.8); you.s.visible = T > UP[0]; you.s.position.y = you.o.position.y - (q.y - ST.H * Math.round(q.y / ST.H)) + 0.015; you.s.material.opacity = 0.3;
      // ---- one: the bill stands there, folds itself up and becomes the baton
      const f = seg(T, a.FOLD, a.FOLD + 0.5, E.io2); bill.visible = T < a.FOLD + 0.52; bill.scale.setScalar(0.76); bill.position.set(X + 0.95, r0 + 0.03 + jolt(T, UP[0], 0.25), Z + 0.55); bill.rotation.set(0, -0.12 + 0.05 * Math.sin(T * 1.6), 0.015 * Math.sin(T * 2.3)); bill.userData.fold(f); if (f > 0.9) bill.scale.multiplyScalar(1 - 0.9 * seg(T, a.FOLD + 0.45, a.FOLD + 0.52));
      const B0 = [X + 0.95, ST.H + 0.1, Z + 1.2], B1 = [X - 1.55, ST.H + 0.25, Z + 1.9], KBH = [on(0, 0.85)[0], ST.H, on(0, 1)[2] + 0.45], g = seg(T, a.CATCH - 0.4, a.CATCH, E.lin), gv = seg(T, b.KB + 0.12, b.KB + 0.5), carry = [q.x + 0.72, q.y + r0 + 0.22, q.z + 0.35]; let p = arc(g, B0, B1, 1.5); if (T > a.CATCH) p = arc(gv, T < b.KB + 0.12 ? carry : [at2[0] + 0.72, at2[1] + 0.2, at2[2] + 0.35], KBH, 0.9); const rd = seg(T, c.READ - 0.05, c.READ + 0.4), BR = [on(2, 2.0)[0], ST.H * 3 + 0.1, on(2, 2)[2] + 0.1]; if (rd > 0) p = arc(rd, KBH, BR, 2.2);
      size(bat, 0.95 * pop(T, a.FOLD + 0.44) * (1 - seg(T, c.READ + 0.34, c.READ + 0.42))); bat.position.set(...p); bat.rotation.set(0, 0, (g < 1 ? -Math.PI * 2 * E.io2(g) : 0) + (rd > 0 ? -Math.PI * 2 * rd : 0) + 0.05 * Math.sin(T * 3)); bat.userData.wave(T);
      // ---- two: Keyboard finds the work and puts it on your shoulders
      kb.drop(T, b.KB, on(0, 2.1), 7); kb.o.position.y += jolt(T, b.DATE - 0.3, 0.6) + jolt(T, b.TYPE - 0.3, 0.6) + jolt(T, UP[2], 0.25) + jolt(T, UP[3], 0.25); kb.o.rotation.set(0, -0.2 + 0.08 * Math.sin(T * 1.7), 0.03 * Math.sin(T * 2.6)); kb.u.talk(T, 1);
      const plate = T > b.DATE - 0.35 && T < c.CHECK - 0.1, away = seg(T, c.READ + 0.35, c.CHECK - 0.1, E.in3), headY = q.y + r0 + 1.34 * (1 + sq) ; board.visible = plate; put(board, q.x + wob * 1.5 + 5 * away, headY - 3 * away, q.z, Math.max(0.01, pop(T, b.DATE - 0.35))); board.rotation.z = tip + wob * 0.35 - away * 2; const cs = Math.cos(board.rotation.z), sn = Math.sin(board.rotation.z), seat = (x) => [q.x + wob * 1.5 + x * cs - 0.16 * sn, headY + x * sn + 0.16 * cs, q.z];
      const load = (o, x, t, off, to, spin) => { const u = seg(T, t - 0.42, t), s = seat(x); o.visible = u > 0 && T < off + 0.46; let v = arc(u, [on(0, 2.1)[0], 2.6, on(0, 2)[2]], s, 1.9), k = 1; const e = seg(T, off, off + 0.46); if (e > 0) { v = arc(e, s, to, 1.5); k = 1 - seg(T, off + 0.34, off + 0.46, E.in2) * 0.97; } o.position.set(...v); o.scale.setScalar(k); o.rotation.set(0, 0, u < 1 ? (1 - u) * -1.2 : e > 0 ? spin * e : board.rotation.z); };
      load(date, 1.0, b.DATE, c.DATE, [on(2, -0.1)[0], ST.H * 3 + 0.3, on(2, 0)[2]], 1.2); load(type, -1.0, b.TYPE, c.READ, [on(2, 2.0)[0], ST.H * 3 + 1.6, on(2, 0)[2]], -1.4);
      // ---- three: Claude takes one after the other. The date rings by itself, a line of light reads the bill
      const cq = jumps(T, [[c.CLAUDE - 0.42, [X - 7, ST.H * 3, Z - 1]], [c.CLAUDE, on(2, -2.0), 2.4], [c.DATE + 0.1, on(2, -2.0), 0.6], [c.READ + 0.1, on(2, -2.0), 0.6], [c.CHECK - 0.15, on(2, -2.0), 0.6], [w.IN + 0.5, on(2, -2.3), 0.4], [UP[3] - 0.12, on(2, 2.5), 1.5]], 0.36); cl.show(T > c.CLAUDE - 0.42); cl.at(cq.x, cq.y, cq.z, cq.s).sway(T, 0.1); cl.s.position.y = ST.H * 3 + 0.015; cl.s.userData.lift(Math.max(0, cq.y - ST.H * 3)); cl.s.visible = T > c.CLAUDE - 0.1; cl.o.rotation.z += 0.14 * Math.sin((T - w.IN) * 3) * seg(T, w.IN, w.IN + 0.3); cl.u.talk(T, 1); cl.u.spark(T, { flares: [c.CLAUDE, c.DATE + 0.1, c.READ + 0.1] });
      const gone = seg(T, w.IN - 0.02, w.IN + 0.2, E.in2); size(cal, 1.12 * pop(T, c.DATE + 0.4) * (1 - gone)); cal.position.set(on(2, -0.1)[0], ST.H * 3 + 0.01, on(2, 0)[2]); cal.userData.ring(T, c.RING); cal.rotation.y = 0.1 * Math.sin(T * 1.5);
      scan.visible = T > c.READ + 0.34 && gone < 1; scan.scale.setScalar(0.56 * (1 - 0.98 * gone)); scan.position.set(on(2, 2.0)[0], ST.H * 3 + 0.02, on(2, 2)[2]); scan.rotation.y = -0.12 + 0.05 * Math.sin(T * 1.4); scan.userData.fold(1 - seg(T, c.READ + 0.34, c.READ + 0.72, E.back(1.1))); scan.userData.scan(seg(T, c.SCAN + 0.5, c.SCAN + 1.35, E.io2));
      // what's left for you: a small one, thrown over by Claude, later thrown onto the balance
      const cu = seg(T, c.CHECK - 0.4, c.CHECK), sit = [q.x + 0.02, you.o.position.y + 1.32 * (1 + sq), q.z], cv = seg(T, w.CHECK - 0.42, w.CHECK), pan = bal.position; chk.visible = cu > 0 && cv < 1; const land = [X + 0.45 + 1.55, ST.H * 3 + 1.75, on(2, 0)[2] + 0.1]; chk.position.set(...(cv > 0 ? arc(cv, sit, land, 0.9) : arc(cu, [on(2, -2)[0], ST.H * 3 + 1.5, on(2, 0)[2] + 0.5], sit, 1.3))); chk.scale.setScalar(mix(1, 0.76, cv)); chk.rotation.z = 0.05 * Math.sin(T * 4) + (cu < 1 ? -(1 - cu) * 2 : 0) + cv * Math.PI * 2; void pan;
      // ---- is it lighter, even with the checking? A balance answers
      const bi = pop(T, w.IN + 0.12, w.OUT); size(bal, bi); bal.position.set(X + 0.45, ST.H * 3, on(2, 0)[2] + 0.1); const down = seg(T, w.LOAD, w.LOAD + 0.12, E.out2), lf = (o, t, k) => { const v = seg(T, t - 0.26, t, E.in2); o.visible = v > 0; return v; }; const v1 = lf(sD, w.LOAD), v2 = lf(sT, w.LOAD + 0.14); sD.position.y = -1.35 + 2.2 * (1 - v1); sT.position.y = -1.35 + 0.92 + 1.6 * (1 - v2); sC.visible = cv >= 1;
      const back = T > w.CHECK ? -0.05 * (1 - Math.exp(-6 * (T - w.CHECK)) * Math.cos(12 * (T - w.CHECK))) : 0; bal.userData.set(0.34 * down * (1 - 0.35 * Math.exp(-5 * Math.max(0, T - w.LOAD)) * Math.cos(13 * Math.max(0, T - w.LOAD))) + back + 0.012 * Math.sin(T * 2.4) - 0.0);
      tags.forEach((t, i) => { const pp = bal.userData.pans[i].position; size(t, bi * pop(T, i ? w.CHECK + 0.05 : w.LOAD + 0.2)); t.position.set(bal.position.x + pp.x, bal.position.y + pp.y - 1.42 - 0.36, bal.position.z + 0.95); face(t, cam); });
      size(keep, stamp(T, w.KEEP, 2.2) * (1 - seg(T, w.OUT, w.OUT + 0.16, E.in2))); keep.position.set(X + 1.3, ST.H * 3 + 0.66, on(2, 0)[2] + 1.0); keep.rotation.set(0, 0, 0.07); hit.position.set(X + 1.3, ST.H * 3 + 0.66, on(2, 0)[2] + 1.0); hit.userData.run(T, w.KEEP, { from: 1, to: 3.6 });
      // ---- four: a phone, still blank, and the three pieces you put into it
      const ph = pop(T, UP[3] + 0.3); size(phone, 0.82 * ph); phone.position.set(on(3, 1.55)[0], ST.H * 4, on(3, 0)[2]); phone.rotation.set(0, -0.12 + 0.05 * Math.sin(T * 1.6), d.PUT.reduce((v, t) => v - (T > t ? 0.03 * Math.exp(-7 * (T - t)) * Math.cos(20 * (T - t)) : 0), 0));
      phone.userData.keys.forEach((k, i) => { const t = d.PUT[i], [y] = P.PIECES[i], u = seg(T, t - 0.36, t), e = E.in2(u), root0 = phone.position; k.visible = u > 0; const v = arc(u, [q.x + 0.1, q.y + 1.9, q.z + 0.6], [root0.x - 0.035, root0.y + (2.1 + y) * 0.82, root0.z + 0.27], 0.8); k.position.set(...v); k.scale.setScalar(0.84 * mix(1.25, 1, e) * (T > t ? 1 + 0.12 * Math.exp(-8 * (T - t)) * Math.cos(20 * (T - t)) : 1)); k.rotation.set(0, phone.rotation.y * e, (1 - u) * 0.7 + phone.rotation.z); k.userData.m.color.set("#F3EFF2").lerp(LAV, seg(T, t, t + 0.12)); });
    },
  };
}
const LAV = new THREE.Color("#A98CC7");
