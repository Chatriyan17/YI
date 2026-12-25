// The hook: somebody had to teach your parents the phone, nobody taught them voice notes. Then the old team says: that was us, with one button.
import { THREE, PAL, E, seg, mix, clamp, ring, label, blob, decal, print, rr, face, pop, drop, hop, jolt, put, size, shock, burst, floor, mesh, group, rbox, mat } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";
import { loud } from "./voice.js";

const LESSONS = ["HOW TO UNLOCK", "HOW TO TAP", "HOW TO FORWARD"], W = [0, 0, -30], K = [0, 0, -56], G = [0, 0, -82];
/** a lesson: a black slab with its name */
export function lesson(t, w = 3.5, h = 0.62) { const g = group(mesh(rbox(w, h, 1.3, 0.12, 4), mat.black(), { x: 0, y: h / 2, z: 0 })), f = decal(w - 0.1, h - 0.06, (x, a, b) => print(x, t, a / 2, b / 2 + 0.115, 0.23, { set: "head" }), { ppu: 200 }); f.position.set(0, h / 2, 0.662); g.add(f); return g; }
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const { LAND, LESSON, PHONE, CL, BLOW, NOTE, NONE, FLY, WA, WNOTE, Y13, KB, PRESS, NOAI, TURN, SPECIAL, YOU, STOP } = CUE.hook, END = CUE.intro.SLAM;
  add(floor(0, -40, 96, 160));
  // ---- the lessons, then the voice note
  const old = O.parents().map(add), osh = old.map(() => add(blob(1.6, 0.8, 0.4))), stack = LESSONS.map((t) => add(lesson(t))), huh = [0, 1].map(() => add(label("?", { h: 0.72, fill: PAL.brick })));
  const ph = add(O.phone({ lock: (x, w, h) => { print(x, "9:41", w / 2, 1.05, 0.4, { set: "head", color: PAL.black }); x.fillStyle = "#EFE1D2"; [1.5, 2.15].forEach((y) => { rr(x, 0.2, y, w - 0.4, 0.5, 0.14); x.fill(); }); x.strokeStyle = PAL.black; x.lineWidth = 0.09; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(w / 2 - 0.25, h - 0.72); x.lineTo(w / 2, h - 0.97); x.lineTo(w / 2 + 0.25, h - 0.72); x.stroke(); print(x, "SWIPE UP", w / 2, h - 0.3, 0.17, { color: PAL.black }); } })), psh = add(blob(2.6, 1.1, 0.36)); ph.userData.show("lock");
  const g = add(O.chatgpt()), c = add(O.claude()), gsh = add(blob(2.8, 1.2, 0.4)), csh = add(blob(2.8, 1.2, 0.4)), note = add(O.voiceNote({ w: 5.4 })), none = add(label("0 LESSONS", { h: 0.66, fill: PAL.brick })), s1 = add(shock(PAL.white)), b1 = add(burst(20, 3, { size: 0.16, speed: 7, up: 3, colors: [PAL.white, PAL.lav] })), s2 = add(shock(PAL.white));
  // ---- WhatsApp, 2013
  const wa = add(O.whatsapp()), wsh = add(blob(3, 1.2, 0.4)), wn = add(O.voiceNote({ w: 5.4, side: -1 })), y13 = add(O.standing("2013", 1.2, { track: 0.03, depth: 0.55 })), ysh = add(blob(4.6, 1.6, 0.34)), s3 = add(shock(PAL.white));
  // ---- the keyboard and the one button
  const kb = add(O.keyboard()), ksh = add(blob(4.4, 1.7, 0.38)), key = add(group(mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.4, 56), mat.white()), decalUp(1.5, (x) => { x.translate(0.75, 0.75); x.fillStyle = x.strokeStyle = PAL.black; rr(x, -0.17, -0.5, 0.34, 0.62, 0.17); x.fill(); x.lineWidth = 0.09; x.lineCap = "round"; x.beginPath(); x.arc(0, -0.05, 0.33, 0, Math.PI); x.moveTo(0, 0.28); x.lineTo(0, 0.5); x.moveTo(-0.2, 0.5); x.lineTo(0.2, 0.5); x.stroke(); }))), dish = add(mesh(new THREE.CylinderGeometry(1.32, 1.4, 0.42, 56), mat.black())), noai = add(label("NO AI", { h: 0.74 })), s4 = add(shock(PAL.white, { flat: false, w: 0.05 }));
  // ---- so what's so special?
  const q = add(O.standing("?", 1.7, { depth: 0.6 })), you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4));

  return { root, from: -1, to: END, shakes: [[LAND, 0.6], [LESSON[2], 0.4], [WA, 0.8], [PRESS, 0.5]], quick: [[LAND - 0.12, LAND + 0.06, 4], [CL - 0.2, CL + 0.05, 4], [WA - 0.18, WA + 0.05, 5]],
    views: [
      [0, { look: [0, 2.05, 0], d: 29, yaw: -0.14, pitch: 0.09 }], [CL - 0.2, { look: [0, 2.2, 0], d: 28, yaw: 0.05, pitch: 0.11 }, E.sine], [FLY, { look: [0, 2.2, 0], d: 28.5, yaw: 0.14, pitch: 0.11 }, E.sine],
      [FLY + 0.5, { look: [0, 2.3, W[2]], d: 30.5, yaw: -0.16, pitch: 0.1 }, E.io3], [KB - 0.3, { look: [0, 2.3, W[2]], d: 29.5, yaw: 0.04, pitch: 0.11 }, E.sine],
      [KB + 0.08, { look: [0.4, 1.5, K[2]], d: 28.5, yaw: 0.16, pitch: 0.16 }, E.io4], [TURN, { look: [0.4, 1.5, K[2]], d: 27.5, yaw: 0.02, pitch: 0.17 }, E.sine],
      [TURN + 0.4, { look: [0.12, 2.0, G[2]], d: 35, yaw: -0.14, pitch: 0.09 }, E.io4], [STOP, { look: [0.12, 2.0, G[2]], d: 34, yaw: 0.04, pitch: 0.11 }, E.sine], [STOP + 0.12, { look: [0.2, 2.2, G[2]], d: 28.5, yaw: 0.04, pitch: 0.11, roll: 0.03 }, E.out3],
    ],
    update(now) {
      const T = Math.min(now, STOP + 0.03), show = (v, ...o) => { o.forEach((x) => { x.visible = v; }); return v; }; // "Stop.": everybody freezes
      let u = { x: 0, y: 0, z: 0, s: 0 }, uk = 0.62;
      if (show(T < FLY + 0.45, ...old, ...osh, g, gsh, ...stack)) {
        // each lesson lands on them and presses them down; then all of them blow away
        const TALL = [1, 0.84, 0.7, 0.58]; let tall = 1; LESSON.forEach((t, i) => { if (T > t) tall = TALL[i + 1] - 0.12 * Math.exp(-9 * (T - t)) * Math.cos(22 * (T - t)); }); if (T > BLOW) tall = mix(tall, 1, E.back(2.4)(seg(T, BLOW, BLOW + 0.3)));
        const joy = seg(T, NOTE, NOTE + 0.2), H = 1.62 * 0.95;
        old.forEach((p, i) => { put(p, -2.45 + i * 1.25, 0.34 * joy * Math.abs(Math.sin(T * 7.5 + i)) + jolt(T, LAND, 0.2), 0, 0.95); p.scale.y *= tall; p.userData.pose(0, 0.05 * Math.sin(T * 3 + i * 2)); face(p, cam); osh[i].position.set(p.position.x, 0.012, 0.05); size(huh[i], pop(T, PHONE + 0.15 + 0.12 * i, CL - 0.05)); huh[i].position.set(-2.5 + i * 1.35, H * tall + 2.35, 0.8); face(huh[i], cam); });
        stack.forEach((s, i) => { const t = LESSON[i], d = drop(T, t, 6, { fall: 0.24, bounce: 0.1 }), b = clamp((T - BLOW - 0.05 * (2 - i)) / 0.75); s.visible = T > t - 0.24 && b < 1; put(s, -1.8 - 7 * b * b - 1.5 * b, H * tall + i * 0.64 + d.y + 3.4 * b, 1.2 * b, 1, d.s * 0.5); s.rotation.z = [0.03, -0.04, 0.03][i] + (1.8 + i * 0.5) * b; });
        const a = drop(T, LAND, 5, { fall: 0.24, amp: 0.3 }), away = seg(T, CL - 0.5, CL - 0.15, E.in3); show(away < 1, ph, psh); put(ph, 0.62, -3.4 * away, -0.5, 0.68); ph.rotation.y = -0.12; psh.position.set(0.62, 0.012, -0.4);
        put(g, 2.3, a.y + jolt(T, CL, 0.4), 0, 0.5, a.s); g.rotation.set(0, 0.14 * Math.sin(T * 1.6), 0.05 * Math.sin(T * 3)); g.userData.talk(T, 1); g.userData.turn(T, [LESSON[0], LESSON[2], NOTE]); gsh.position.set(2.3, 0.012, 0.1); gsh.userData.lift(a.y);
        const h = hop(T, CL - 0.42, CL, [4.6, 1, 2.6], [0.35, 0, 0], 1.6); show(T > CL - 0.42, c, csh); put(c, h.x, h.y, h.z, 0.5, h.s); c.rotation.y = -0.1; c.userData.spark(T, { in: CL - 0.2, flares: [NOTE] }); c.userData.talk(T, 1); csh.position.set(h.x, 0.012, h.z + 0.1); csh.userData.lift(h.y);
        u = T < CL ? hop(T, LAND, LAND + 0.45, [1.25, 0, 1.7], [1.25, 0, 1.7], 0.7) : hop(T, CL, CL + 0.4, [1.25, 0, 1.7], [1.2, 0, 1.9], 0.9); u.y += LESSON.reduce((v, t) => v + jolt(T, t, 0.28), 0);
      } else show(false, ph, psh, c, csh, ...huh);
      size(note, 0.95 * pop(T, NOTE, FLY + 0.12)); note.position.set(-0.2, 3.35 + 0.05 * Math.sin(T * 4), 0.6); face(note, cam); note.rotateZ(ring(T, NOTE, 0.1, 2.2, 5)); note.userData.run(T, 0.75, seg(T, NOTE + 0.1, FLY + 0.3)); size(none, pop(T, NONE, FLY + 0.12)); none.position.set(1.7, 4.35, 0.8); face(none, cam); none.rotateZ(-0.07);
      s1.position.set(2.3, 0.02, 0); s1.userData.run(T, LAND, { to: 5 }); b1.userData.run(T, LAND, [2.3, 0.2, 0.3]); s2.position.set(0.35, 0.02, 0); s2.userData.run(T, CL, { to: 4 });
      // WhatsApp
      if (show(T > FLY && T < KB + 0.05, wa, wsh, y13, ysh)) {
        const d = drop(T, WA, 7, { fall: 0.3, amp: 0.3 }); put(wa, -1.95, d.y + jolt(T, Y13, 0.4), W[2], 0.6, d.s); wa.rotation.set(0, 0.12 * Math.sin(T * 1.8), ring(T, WA, 0.1, 1.8, 4)); wa.userData.talk(T, 1); wsh.position.set(-1.95, 0.012, W[2] + 0.1); wsh.userData.lift(d.y);
        y13.position.set(1.35, 0, W[2] - 0.3); y13.userData.letters.forEach((l, i) => { const e = drop(T, Y13 + i * 0.045, 7, { fall: 0.26 }); l.visible = T > Y13 + i * 0.045 - 0.26; l.position.y = e.y; l.scale.y = 1 + e.s; }); ysh.position.set(1.35, 0.012, W[2]); ysh.visible = T > Y13 - 0.1;
        u = T < Y13 - 0.1 ? hop(T, WA, WA + 0.5, [0.3, 0, W[2] + 1.2], [0.9, 0, W[2] + 1.2], 1.1) : hop(T, Y13 - 0.1, Y13 + 0.3, [0.9, 0, W[2] + 1.2], [2.45, 1.2, W[2] - 0.2], 1.3);
      } else if (T >= TURN) { show(true, wa, wsh); }
      size(wn, 0.95 * pop(T, WNOTE, KB - 0.2)); wn.position.set(0.3, 3.75 + 0.05 * Math.sin(T * 4), W[2] + 0.6); face(wn, cam); wn.rotateZ(ring(T, WNOTE, 0.1, 2.2, 5)); wn.userData.run(T, 0.3 + 0.7 * loud("wa", T), seg(T, WNOTE, KB)); s3.position.set(-1.95, 0.02, W[2]); s3.userData.run(T, WA, { to: 6 });
      // the keyboard, one button
      const last = T >= TURN + 0.02;
      if (show(T > KB - 0.35 && !last, key, dish)) { const p = T > PRESS - 0.06 ? seg(T, PRESS - 0.06, PRESS) * (1 - 0.7 * seg(T, PRESS + 0.1, PRESS + 0.3, E.back(2))) : 0; dish.position.set(1.95, 0.3, K[2] + 0.9); dish.rotation.x = 0.5; key.position.set(1.95, 0.6 - 0.24 * p, K[2] + 1.0 - 0.1 * p); key.rotation.x = 0.5; u = hop(T, PRESS - 0.36, PRESS, [4.0, -0.6, K[2] + 2.4], [2.62, -0.28, K[2] + 2.3], 1.2); u.y -= 0.2 * p; }
      if (show(T > KB - 0.35, kb, ksh)) {
        if (!last) { const h = hop(T, KB - 0.3, KB + 0.1, [-6, 0, K[2] + 1], [-1.35, 0, K[2]], 1.6); put(kb, h.x, h.y, h.z, 0.72, h.s); kb.rotation.set(-0.1, 0.18, 0); ksh.position.set(h.x, 0.012, h.z + 0.2); ksh.userData.lift(h.y); }
        else { const h = hop(T, TURN + 0.06, TURN + 0.42, [-4.5, 0, G[2] + 2], [-1.25, 0, G[2] + 0.5], 1.4), lean = seg(T, SPECIAL - 0.1, SPECIAL + 0.1); put(kb, h.x + 0.25 * lean, h.y, h.z, 0.46, h.s); kb.rotation.set(-0.08, 0.35, -0.06 * lean); ksh.position.set(h.x, 0.012, h.z + 0.1); ksh.scale.setScalar(0.62); }
        kb.userData.talk(T, 1);
      }
      size(noai, pop(T, NOAI, TURN - 0.05)); noai.position.set(1.8, 2.75, K[2] + 0.6); face(noai, cam); noai.rotateZ(-0.07); s4.position.set(1.95, 1.0, K[2] + 1.4); s4.userData.run(T, PRESS, { from: 0.9, to: 3.2 });
      if (last) {
        const h = hop(T, TURN + 0.18, TURN + 0.54, [-6, 0, G[2]], [-2.85, 0, G[2] - 0.2], 1.4), back = 0.25 * seg(T, YOU, YOU + 0.12, E.out3); put(wa, h.x, h.y, h.z, 0.42, h.s); wa.rotation.set(0, 0.2, 0.04 * Math.sin(T * 5)); wa.userData.talk(T, 1); wsh.position.set(h.x, 0.012, h.z + 0.1); show(true, g, c, gsh, csh);
        put(g, 1.15 + back, jolt(T, YOU, 0.35), G[2], 0.52); g.rotation.set(0, -0.2, -0.1 * seg(T, YOU, YOU + 0.12)); g.userData.talk(T, 1); g.userData.turn(T, [YOU]); put(c, 2.85 + back * 0.6, jolt(T, YOU + 0.05, 0.35), G[2] - 0.3, 0.48); c.rotation.set(0, -0.2, 0); c.userData.spark(T, { flares: [YOU] }); c.userData.talk(T, 1); gsh.position.set(1.15, 0.012, G[2] + 0.1); csh.position.set(2.85, 0.012, G[2] - 0.2); gsh.userData.lift(0); csh.userData.lift(0);
        u = hop(T, TURN + 0.2, TURN + 0.6, [0.2, 0, G[2] + 3], [0.1, 0, G[2] + 1.9], 1.2);
      }
      size(q, pop(T, SPECIAL)); q.position.set(1.9, 2.55 + 0.08 * Math.sin(T * 5), G[2] - 0.2); q.rotation.y = 0.3 * Math.sin(T * 4);
      put(you, u.x, u.y, u.z, uk); you.userData.pose(u.s, 0.09 * Math.sin(T * 5)); face(you, cam); ush.position.set(u.x, 0.013, u.z + 0.05); ush.userData.lift(u.y);
    },
  };
}
/** a picture lying on top of the button */
function decalUp(s, draw) { const d = decal(s, s, draw, { ppu: 200 }); d.rotation.x = -Math.PI / 2; d.position.y = 0.206; return d; }
