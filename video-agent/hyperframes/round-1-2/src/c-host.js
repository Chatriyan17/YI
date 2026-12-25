// The host settles in: his name, the series, the channel. Then he says the old team has a point: your parents already knew how to talk.
import { THREE, PAL, E, seg, mix, ring, label, blob, face, pop, drop, hop, jolt, put, size, shock, burst, floor } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const A = [60, 0, -82], B = [80, 0, -82], P = [98, 0, -82];
export function host(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const { IN, DESIGN, FORAI, UX, GO, TEAM, POINT, PAR, KNEW, TALK, OUT } = CUE.host;
  add(floor(78, -82, 96, 60));
  const coin = add(O.coin()), csh = add(blob(3, 1.3, 0.4)), one = add(O.standing("DESIGN", 1.05, { track: 0.04 })), two = add(O.standing("FOR AI", 1.05, { track: 0.04 })), ux = add(O.standing("UXplained", 0.88, { track: 0.03, depth: 0.6 })), lsh = add(blob(8, 2.4, 0.36)), s1 = add(shock(PAL.white)), b1 = add(burst(30, 12, { size: 0.17, speed: 9, up: 4, colors: [PAL.white, PAL.black, PAL.lav] }));
  const pc = add(O.computer()), kb = add(O.keyboard()), wa = add(O.whatsapp()), sh = [0, 1, 2].map(() => add(blob(3, 1.2, 0.38))), ok = add(O.badge("check", 0.8)), old = O.parents().map(add), osh = old.map(() => add(blob(2, 0.9, 0.4))), hi = ["hi!", "how are you?"].map((t, i) => add(O.bubble(t, { h: 1.05, fill: PAL.white, side: i ? 1 : -1, edge: 0.06 }))), you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4));
  const letters = (w, t, T, h = 7) => w.userData.letters.forEach((l, i) => { const a = t + i * 0.035, e = drop(T, a, h, { fall: 0.24, bounce: 0.12 }); l.visible = T > a - 0.24; l.position.y = e.y; l.scale.y = 1 + e.s * 0.8; });
  return { root, from: IN - 0.5, to: OUT + 0.35, jump: true, shakes: [[DESIGN, 0.3], [FORAI, 0.3], [UX + 0.1, 0.7]], quick: [[UX - 0.2, UX + 0.05, 4]],
    views: [
      [IN - 0.6, { look: [A[0], 2.3, A[2]], d: 27, yaw: 0.16, pitch: 0.08 }], [DESIGN - 0.25, { look: [A[0], 2.3, A[2]], d: 29, yaw: 0.05, pitch: 0.1 }, E.sine], [UX, { look: [A[0], 2.45, A[2]], d: 32, yaw: -0.08, pitch: 0.1 }, E.sine], [GO, { look: [A[0], 2.0, A[2]], d: 30, yaw: -0.14, pitch: 0.1 }, E.sine],
      [GO + 0.42, { look: [B[0], 2.1, B[2]], d: 32.5, yaw: 0.14, pitch: 0.1 }, E.io4], [PAR - 0.2, { look: [B[0], 2.1, B[2]], d: 31, yaw: 0, pitch: 0.11 }, E.sine],
      [PAR + 0.2, { look: [P[0], 2.1, P[2]], d: 27.5, yaw: 0.12, pitch: 0.1 }, E.io4], [OUT, { look: [P[0], 2.1, P[2]], d: 26.5, yaw: -0.08, pitch: 0.1 }, E.sine],
    ],
    update(T) {
      const show = (v, ...o) => { o.forEach((x) => { x.visible = v; }); return v; };
      if (show(T < GO + 0.2, coin, csh, one, two, ux, lsh)) {
        // the coin spins to a stop, jumps onto each new line, and drops away before the camera leaves
        const spin = Math.PI * 4 * (1 - seg(T, IN, IN + 0.7, E.out3)), top = T < UX - 0.24 ? Math.max(0, 1.05 * seg(T, DESIGN - 0.05, DESIGN + 0.1) + 1.36 * seg(T, FORAI - 0.05, FORAI + 0.1)) : 2.41 + (0.95 - 2.41) * seg(T, UX - 0.24, UX, E.in2), go = seg(T, GO - 0.32, GO - 0.02, E.in3), k = mix(0.8, 0.62, seg(T, DESIGN - 0.2, DESIGN));
        coin.scale.setScalar(k); coin.position.set(A[0], 1.98 * k + top + jolt(T, DESIGN, 0.7, 0.36) + jolt(T, FORAI, 0.7, 0.36) + jolt(T, UX, 0.8, 0.4) - 7 * go, A[2]); coin.rotation.set(0, spin + 0.14 * Math.sin(T * 1.9), 0.05 * Math.sin(T * 2.6)); coin.userData.talk(T, 1); csh.position.set(A[0], 0.012, A[2] + 0.1); csh.visible = T < DESIGN;
        const off = seg(T, UX - 0.22, UX - 0.02, E.in2); two.position.set(A[0], -1.6 * off, A[2]); one.position.set(A[0], (T < FORAI ? 1.32 * seg(T, FORAI - 0.16, FORAI - 0.02) : 1.32) - 3 * off, A[2]); letters(one, DESIGN, T); letters(two, FORAI, T, -1.4); two.visible = T > FORAI - 0.18 && off < 1; one.visible = off < 1;
        ux.position.set(A[0], -4 * go, A[2]); letters(ux, UX, T); ux.visible = T > UX - 0.25; lsh.position.set(A[0], 0.012, A[2] + 0.2); lsh.visible = T > DESIGN && go < 0.5;
      }
      s1.position.set(A[0], 0.03, A[2]); s1.userData.run(T, UX + 0.06, { from: 1.5, to: 7 }); b1.userData.run(T, UX + 0.06, [A[0], 0.8, A[2] - 0.8]);
      if (show(T > GO - 0.05 && T < PAR + 0.15, pc, kb, wa, ...sh)) {
        [[pc, 0, 0.78, 0.1], [wa, -2.45, 0.46, 0.4], [kb, 2.2, 0.48, 0.9]].forEach(([o, x, k, z], i) => { put(o, B[0] + x, jolt(T, TEAM, 0.4) + jolt(T, TEAM + 0.14 + 0.07 * i, 0.3) + 0.35 * Math.abs(Math.sin(T * 7 + i)) * seg(T, POINT, POINT + 0.15), B[2] + z, k); o.rotation.y = -0.05 * x; sh[i].position.set(B[0] + x, 0.012, B[2] + z + 0.1); }); kb.userData.press(T, T > POINT ? 1 : 0);
        you.visible = true; put(you, B[0] - 0.9, 0, B[2] + 2.4, 0.6);
      }
      size(ok, pop(T, POINT, PAR - 0.05)); ok.position.set(B[0], 3.7, B[2] + 1); face(ok, cam); ok.rotateZ(ring(T, POINT, 0.25, 2.2, 5));
      if (show(T > PAR - 0.1, ...old, ...osh)) {
        const joy = seg(T, KNEW, KNEW + 0.2); old.forEach((p, i) => { const h = hop(T, PAR + 0.02 + 0.08 * i, PAR + 0.35 + 0.08 * i, [P[0] + (i ? 5 : -5), 0, P[2]], [P[0] + (i ? 1.5 : -1.5), 0, P[2]], 1.2); put(p, h.x, h.y + 0.25 * joy * Math.abs(Math.sin(T * 6 + i * 1.4)), h.z, 1.2); p.userData.pose(h.s, (i ? 0.1 : -0.1) * joy + 0.05 * Math.sin(T * 4 + i)); face(p, cam); osh[i].position.set(h.x, 0.012, h.z + 0.05); osh[i].userData.lift(h.y); });
        put(you, P[0], jolt(T, TALK, 0.6), P[2] + 1.4, 0.7);
      }
      hi.forEach((b, i) => { const t = i ? TALK : KNEW; size(b, pop(T, t, OUT + 0.1)); b.position.set(P[0] + (i ? 0.7 : -1.7), i ? 3.7 : 2.65, P[2] + 0.4); face(b, cam); b.rotateZ(ring(T, t, 0.12, 2.2, 5)); });
      you.visible = ush.visible = T > GO; you.userData.pose(0, 0.08 * Math.sin(T * 5)); face(you, cam); ush.position.set(you.position.x, 0.013, you.position.z + 0.05); ush.userData.lift(you.position.y);
    },
  };
}
