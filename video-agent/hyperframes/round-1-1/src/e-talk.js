// Why it is zero: you have been talking since you were one. Then the answer to the round's question: 2022 made it go both ways.
import { THREE, PAL, E, seg, mix, clamp, ring, label, blob, print, face, pop, hop, jolt, put, shock, burst, floor, mesh, group, mat } from "./lib.js";
import * as O from "./objects.js";
import { at } from "./script.js";
import { loud } from "./voice.js";
import { ZP, TAU, DIVE } from "./d-measure.js";

export const P = [ZP[0], 0, -104], R = [P[0] + 18, 0, -104];
export function talk(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const GO = DIVE(), ONE = at("me7", 1) - 0.05, FOUR = at("me7", 2) + 0.02, NOW = at("me7", 5) - 0.02, THATS = at("me8"), CHANGED = at("me8", 2), Y22 = at("me8", 4), COMM = at("me8", 5), OUT = at("win") - 0.1;
  add(floor(P[0] + 14, P[2], 100, 60));
  // ---- growing up
  const age = [[-2.5, 0.4, "mama", 0.7, "AGE 1", ONE], [-0.42, 0.62, "why?", 0.86, "AGE 4", FOUR], [2.08, 0.88, "hey!", 1.12, "NOW", NOW]].map(([x, k, w, h, l, t], i) => ({ x, k, h, t, c: i < 2 ? add(O.cursor()) : null, b: add(O.bubble(w, { h, fill: i === 2 ? PAL.brick : PAL.white, ink: i === 2 ? PAL.white : PAL.black, edge: i === 2 ? 0 : 0.055, side: -1 })), l: add(label(l, { h: 0.46 })), s: add(blob(1.9 * k, 0.9 * k, 0.4)) }));
  const line = add(mesh(new THREE.BoxGeometry(1, 0.05, 0.09), mat.flat(PAL.black)));
  // ---- the rally: words fly both ways over 2022
  const net = add(O.standing("2022", 1.0, { color: "lav", track: 0.04, depth: 0.6 })), nsh = add(blob(5.4, 1.8, 0.34)), g = add(O.chatgpt()), c = add(O.claude()), gsh = add(blob(4.4, 2, 0.38)), you = add(O.cursor()), ush = add(blob(1.5, 0.8, 0.4));
  const A = [R[0] - 2.95, 2.0, R[2] + 0.4], B = [R[0] + 1.9, 2.35, R[2] + 0.6], hits = [THATS + 0.12, THATS + 0.52, THATS + 0.94, THATS + 1.36, COMM + 0.02], words = ["hey", "hi!", "help?", "sure!"].map((w, i) => add(O.bubble(w, { h: 0.86, fill: i % 2 ? PAL.lav : PAL.brick, ink: i % 2 ? PAL.black : PAL.white, side: i % 2 ? 1 : -1, edge: 0.05 })));
  const both = add(O.bubble("", { h: 1.7, w: 2.9, fill: PAL.black, side: -1, draw: (x, L, Y, W, H) => { const m = L + W / 2; x.strokeStyle = x.fillStyle = "#fff"; x.lineWidth = 0.17; x.lineCap = x.lineJoin = "round"; [[-1, Y + H * 0.34, PAL.brick], [1, Y + H * 0.67, PAL.lav]].forEach(([d, y, k]) => { x.strokeStyle = k === PAL.brick ? "#D9776F" : k; x.beginPath(); x.moveTo(m + d * 0.85, y); x.lineTo(m - d * 0.85, y); x.moveTo(m - d * 0.55, y - 0.27); x.lineTo(m - d * 0.88, y); x.lineTo(m - d * 0.55, y + 0.27); x.stroke(); }); } }));
  const wave = add(O.liveLine(110, { r: 0.075 })), halo = add(shock(PAL.white, { flat: false, w: 0.045 })), bang = add(burst(30, 33, { size: 0.18, speed: 9, up: 3, colors: [PAL.white, PAL.lav, PAL.black, PAL.brick] })), dust = add(shock(PAL.white));

  return { root, from: GO, to: OUT + 0.4, shakes: [[Y22 + 0.02, 0.5], [COMM + 0.02, 0.5]], quick: [[Y22 - 0.12, Y22 + 0.2, 3], [COMM - 0.05, COMM + 0.2, 4]],
    views: [
      [GO + 0.27, { look: [ZP[0], ZP[1], ZP[2] - 25], d: 25, yaw: TAU, pitch: 0 }, E.in2], [GO + 0.62, { look: [P[0] + 0.1, 1.3, P[2]], d: 28, yaw: TAU, pitch: 0.09 }, E.out2], [THATS - 0.22, { look: [P[0] + 0.15, 1.3, P[2]], d: 27, yaw: TAU + 0.1, pitch: 0.1 }, E.sine],
      [THATS + 0.16, { look: [R[0] + 0.2, 2.25, R[2]], d: 31.5, yaw: TAU - 0.14, pitch: 0.09 }, E.io4], [COMM - 0.1, { look: [R[0] + 0.25, 2.3, R[2]], d: 31, yaw: TAU + 0.02, pitch: 0.1 }, E.sine], [OUT, { look: [R[0] + 0.3, 2.35, R[2]], d: 30.5, yaw: TAU + 0.08, pitch: 0.1 }, E.sine],
    ],
    update(T) {
      // one, four, now
      if (T < THATS + 0.3) {
        age.forEach((a, i) => { const s = pop(T, a.t - 0.06), y = 1.62 * a.k + 0.34 + a.h * 0.62 + 0.05 * Math.sin(T * 5 + i); if (a.c) { put(a.c, P[0] + a.x, jolt(T, a.t, 0.3, 0.3), P[2], Math.max(0.001, a.k * s)); a.c.userData.pose(0, 0.13 * Math.sin(T * 7 + i)); face(a.c, cam); } a.b.position.set(P[0] + a.x + 0.35 * a.k, y, P[2] + 0.3); a.b.scale.setScalar(Math.max(0.001, pop(T, a.t + 0.03))); face(a.b, cam); a.b.rotateZ(ring(T, a.t, 0.18, 2.4, 5)); a.l.position.set(P[0] + a.x, -0.42, P[2] + 0.6); a.l.scale.setScalar(Math.max(0.001, i === 2 ? pop(T, a.t - 0.02) : s)); face(a.l, cam); a.s.position.set(P[0] + a.x, 0.012, P[2] + 0.05); a.s.visible = i === 2 ? T > GO + 0.4 : s > 0; });
        const u = seg(T, ONE, NOW, E.sine); line.visible = u > 0; line.scale.x = Math.max(0.001, 5.9 * u); line.position.set(P[0] - 3.1 + 2.95 * u, 0.02, P[2]);
      }
      // you fly through the zero, land as the last of the three, then play
      let q, k = 0.88; if (T < THATS - 0.04) { q = hop(T, GO - 0.02, GO + 0.66, [ZP[0], ZP[1] - 0.45, ZP[2] - 3], [P[0] + 2.15, 0, P[2]], 0.9); if (T < GO + 0.66) k = mix(0.72, 0.88, seg(T, GO, GO + 0.66)); q.y += jolt(T, NOW, 0.4, 0.34); }
      else { q = T < hits[0] - 0.02 ? hop(T, THATS - 0.04, THATS + 0.1, [R[0] - 5.5, 0, R[2]], [R[0] - 3.25, 0, R[2]], 0.8) : { x: R[0] - 3.25, y: 0, z: R[2], s: 0 }; [hits[0], hits[2], hits[4]].forEach((t) => { q.y += jolt(T, t - 0.05, 0.55, 0.32); }); q.y += 0.45 * Math.abs(Math.sin((T - COMM) * 7)) * seg(T, COMM + 0.3, COMM + 0.45); }
      const lunge = [hits[0], hits[2], hits[4]].reduce((v, t) => v - 0.38 * Math.exp(-9 * Math.max(0, T - t)) * (T > t - 0.06 ? 1 : 0), 0) * (T > THATS ? 1 : 0); put(you, q.x, q.y, q.z, k); you.userData.pose(q.s, lunge + 0.08 * Math.sin(T * 6)); face(you, cam); ush.position.set(q.x, 0.014, q.z + 0.05); ush.userData.lift(q.y); ush.visible = T > GO + 0.3;
      // the rally
      const on = T > THATS - 0.3; [net, nsh, g, c, gsh, wave].forEach((o) => { o.visible = on; }); if (!on) { words.forEach((w) => { w.visible = false; }); both.visible = false; return; }
      net.userData.letters.forEach((l, i) => { const t = Y22 + 0.02 + i * 0.05, d = T < t ? 6.5 * (1 - clamp((T - t + 0.26) / 0.26) ** 2) : jolt(T, t, 0.22, 0.24) + jolt(T, COMM + 0.02 * i, 0.25, 0.3); l.position.y = d; l.visible = T > t - 0.26; l.userData.mesh.material.opacity = 1; }); net.position.set(R[0] - 0.35, 0, R[2] - 0.2); nsh.position.set(R[0] - 0.35, 0.012, R[2]); nsh.visible = T > Y22;
      dust.position.set(R[0], 0.03, R[2]); dust.userData.run(T, Y22 + 0.05, { from: 1, to: 6 });
      const rt = [hits[1], hits[3]], gy = rt.reduce((v, t) => v + jolt(T, t - 0.05, 0.5, 0.32), 0) + 0.4 * Math.abs(Math.sin((T - COMM) * 7 + 1)) * seg(T, COMM + 0.3, COMM + 0.45); put(g, R[0] + 2.95, gy, R[2] - 0.3, 0.8, 0); g.rotation.y = -0.34; g.rotation.z = rt.reduce((v, t) => v + 0.26 * Math.exp(-8 * Math.max(0, T - t)) * (T > t - 0.05 ? 1 : 0), 0) + 0.03 * Math.sin(T * 5); g.userData.dots.forEach((d, i) => { d.position.y = 0.02 + 0.2 * Math.max(0, Math.sin(T * 9 - i)); }); gsh.position.set(R[0] + 2.95, 0.012, R[2] - 0.1); gsh.userData.lift(gy);
      put(c, R[0] + 3.35, 0.35 * Math.abs(Math.sin((T - COMM) * 7 + 2)) * seg(T, COMM + 0.3, COMM + 0.45), R[2] - 3.6, 1.12, 0); c.rotation.y = -0.3; c.userData.write(T, CHANGED);
      words.forEach((w, i) => { const a = hits[i], b = hits[i + 1], p = seg(T, a, b); if (!(w.visible = T >= a && T < b)) return; const from = i % 2 ? B : A, to = i % 2 ? A : B; w.position.set(mix(from[0], to[0], p), mix(from[1], to[1], p) + 4 * 1.55 * p * (1 - p), R[2] + 0.9); const s = Math.min(1, 0.35 + p * 6, 0.35 + (1 - p) * 6); w.scale.set(s * (1 + 0.12 * Math.abs(1 - 2 * p)), s, 1); face(w, cam); w.rotateZ((i % 2 ? 1 : -1) * 0.5 * (0.5 - p)); });
      const s = pop(T, COMM, 1e9, 0.3); both.visible = s > 0; both.position.set(R[0] - 0.3, 3.55 + 0.06 * Math.sin(T * 5), R[2] + 1); both.scale.setScalar(Math.max(0.001, s)); face(both, cam); both.rotateZ(ring(T, COMM, 0.16, 2.2, 5));
      const amp = 0.1 + 0.55 * loud("me", T), grow = seg(T, COMM - 0.02, COMM + 0.28, E.out3); wave.visible = grow > 0; wave.userData.line((u) => { const v = u * grow, e = Math.sin(Math.PI * u) ** 0.6; return [mix(R[0] - 2.55, R[0] + 1.75, v), 1.75 + amp * e * Math.sin(v * 26 - T * 17), R[2] + 0.85]; });
      halo.position.set(R[0] - 0.3, 3.5, R[2] + 0.5); halo.userData.run(T, COMM + 0.04, { from: 1.2, to: 5.5 }); bang.userData.run(T, COMM + 0.04, [R[0] - 0.3, 3.3, R[2] + 0.8]);
    },
  };
}
