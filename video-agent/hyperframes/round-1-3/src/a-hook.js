// The hook: every swipe is a command. The blocks fly out of your phone and lift Old Computer up. Then PowerPoint's buttons turn round.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, drop, hop, arc, ring, shock, burst, size, clamp, mesh, group, rbox, mat, blob } from "./lib.js";
import * as O from "./objects.js";
import { block, button2, feedPhone } from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], B = [20, 0, -82], PX = -1.85, BH = 0.42, FLY_T = 0.36;
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { SWIPES, YT, SAY, FLY, PP, KEYS, PC, TURN, TIE, G, BOW, STOP } = CUE.hook, END = CUE.intro.SLAM;
  // ---- the feed, the throne
  const pc = actor(add, O.computer({ yes: ["YES."] }), { k: 0.52, sh: 2.7 }), ph = actor(add, feedPhone(), { k: 0.84, sh: 2.4 }), yt = actor(add, O.youtube(), { k: 0.36, sh: 1.6 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  const pile = [-9, ...SWIPES].map(() => add(block("COMMAND", { h: 0.42, big: 0.56 }))), giant = add(block("COMMAND", { w: 4.6, h: 1.05, d: 1.5, big: 0.56 })), gsh = add(blob(5.6, 1.8, 0.42)), r0 = add(shock(PAL.white)), dust = add(burst(18, 4, { size: 0.15, speed: 6, up: 3, colors: [PAL.white, PAL.black] }));
  // ---- the shelf with the buttons
  const shelf = add(mesh(rbox(6.0, 1.25, 1.7, 0.2, 5), mat.white())), ssh = add(blob(7.6, 3.4, 0.4)), ppt = actor(add, O.powerpoint(), { k: 0.55, sh: 0.01 }), g = actor(add, O.chatgpt(), { k: 0.55, sh: 0.01 }), keys = ["BOLD", "COPY", "SAVE"].map((t) => actor(add, button2(t), { k: 1, sh: 1.9 })), r1 = add(shock(PAL.white)), b1 = add(burst(20, 9, { size: 0.16, speed: 7, up: 3, colors: [PAL.white, PAL.black] })), b2 = add(burst(18, 6, { size: 0.16, speed: 7, up: 3, colors: [PAL.white, PAL.lav] }));
  return { root, from: -1, to: END, shakes: [[SAY, 0.55], [PP, 0.6], [G, 0.55]], quick: [[SAY - 0.1, SAY + 0.04, 4], [G - 0.12, G + 0.04, 4]],
    views: [
      [0, { look: [A[0], 1.75, A[2]], d: 25, yaw: -0.14, pitch: 0.09 }], [YT - 0.35, { look: [A[0], 1.9, A[2]], d: 27, yaw: -0.06, pitch: 0.1 }, E.sine], [YT + 0.1, { look: [A[0], 2.35, A[2]], d: 33, yaw: 0, pitch: 0.1 }, E.io2], [SAY - 0.2, { look: [A[0], 2.68, A[2]], d: 36.5, yaw: 0.08, pitch: 0.1 }, E.sine], [FLY, { look: [A[0], 2.68, A[2]], d: 35.5, yaw: 0.1, pitch: 0.1 }, E.sine],
      [FLY + 0.42, { look: [B[0], 1.85, B[2]], d: 32, yaw: -0.14, pitch: 0.1 }, E.io4], [G - 0.3, { look: [B[0], 1.85, B[2]], d: 30, yaw: 0.06, pitch: 0.11 }, E.sine], [STOP, { look: [B[0], 1.85, B[2]], d: 30.5, yaw: 0.12, pitch: 0.12 }, E.sine], [STOP + 0.12, { look: [B[0] - 0.35, 1.95, B[2]], d: 27, yaw: 0.12, pitch: 0.12, roll: 0.03 }, E.out3],
    ],
    update(now) {
      const T = Math.min(now, STOP + 0.03), one = T < FLY + 0.1, go = seg(T, FLY - 0.14, FLY + 0.08, E.in3) * 8; // "Stop.": everybody freezes
      // the pile: block i lands at SWIPES[i - 1] + FLY_T, under a computer that jumps out of its way
      let high = BH, n = 1; SWIPES.forEach((t) => { high += BH * seg(T, t + FLY_T - 0.14, t + FLY_T, E.out2); n += T >= t + FLY_T ? 1 : 0; });
      pile.forEach((b, i) => {
        const t = i ? SWIPES[i - 1] : -9, p = seg(T, t, t + FLY_T), q = arc(p, [1.0, 1.9, 0.7], [PX, BH * i, 0], 0.7), on = one && T > t; b.visible = on; if (!on) return;
        const s = mix(0.35, 1, E.out2(p)), x = T - t - FLY_T, sq = x > 0 ? -0.16 * Math.exp(-9 * x) * Math.cos(21 * x) : 0; b.position.set(A[0] + q[0] + (i ? 0.05 * Math.sin(i * 2.4) : 0), q[1] - go + jolt(T, SAY, 0.12 + 0.03 * i), A[2] + q[2]); b.scale.set(s, s * (1 + sq), s); b.rotation.set(0, 0.06 * Math.sin(i * 3.1), -Math.PI * 2 * (1 - p) * (i ? 1 : 0));
      });
      const up = SWIPES.reduce((v, t) => v + jolt(T, t + 0.1, 0.55, 0.42), 0) + jolt(T, SAY, 0.5, 0.42);
      if (pc.show(one || T > PC - 0.4)) {
        if (one) { pc.at(A[0] + PX, high + up - go, A[2], up > 0.01 ? 0.05 : 0); pc.s.position.y = 0.012; pc.s.userData.lift(0); pc.s.visible = go < 1; pc.o.rotation.set(0, 0.16 + 0.05 * Math.sin(T * 1.6), 0.03 * Math.sin(T * 2.7)); }
        else { pc.hop(T, PC - 0.34, PC + 0.04, [B[0] + 6, 1.25, B[2] - 0.6], [B[0] + 1.62, 1.25 + jolt(T, G, 0.3), B[2] - 0.6], 1.3); pc.s.visible = false; pc.o.rotation.set(0, -0.14, 0.03 * Math.sin(T * 2.7)); }
        pc.u.show(T > SAY && one ? "yes" : "idle"); pc.u.talk(T, 1);
      }
      if (ph.show(one)) { ph.at(A[0] + 1.18, -go + jolt(T, YT, 0.12) + jolt(T, SAY, 0.25), A[2] - 0.1); ph.o.rotation.set(0, -0.16, 0.012 * Math.sin(T * 2)); ph.u.scroll(SWIPES.reduce((v, t) => v + seg(T, t - 0.02, t + 0.3, E.out3), 0)); }
      yt.drop(T, YT, [A[0] + 1.18, 4.2 * 0.84, A[2] - 0.1], 4); if (!one) yt.show(false); yt.o.position.y -= go; yt.s.visible = false; yt.o.rotation.set(0, -0.14, 0.05 * Math.sin(T * 2.2)); yt.u.talk(T, 1);
      const gd = drop(T, SAY, 7, { fall: 0.26, bounce: 0.1, amp: 0.2 }); giant.visible = one && T > SAY - 0.26; giant.position.set(A[0] - 0.55, gd.y - go, A[2] + 2.2); giant.scale.set(1 - gd.s * 0.3, 1 + gd.s, 1); giant.rotation.y = 0.03; gsh.visible = giant.visible && go < 1; gsh.position.set(A[0] - 0.55, 0.014, A[2] + 2.3); gsh.userData.lift(gd.y);
      r0.position.set(A[0] - 0.55, 0.03, A[2] + 2.2); r0.userData.run(T, SAY, { from: 1.5, to: 6 }); dust.userData.run(T, SAY, [A[0] - 0.55, 0.2, A[2] + 0.6]); if (!one) { r0.visible = false; dust.visible = false; }
      // the shelf, three buttons, and what they really are
      const two = T > FLY - 0.05; shelf.visible = ssh.visible = two; shelf.position.set(B[0] - 0.4, 0.625 - 0.1 * Math.exp(-7 * Math.max(0, T - PP)) * (T > PP), B[2] - 0.7); ssh.position.set(B[0] - 0.4, 0.012, B[2] - 0.5);
      ppt.drop(T, PP, [B[0] - 2.55, 1.25, B[2] - 0.6], 6); ppt.s.visible = false; const shy = seg(T, TURN[0], TURN[0] + 0.25, E.back(2)); ppt.o.position.y += jolt(T, TURN[0], 0.5) + jolt(T, G, 0.3) + KEYS.reduce((v, t) => v + jolt(T, t, 0.1, 0.2), 0); ppt.o.rotation.set(0, 0.16 + 0.06 * Math.sin(T * 1.8), 0.1 * shy + 0.03 * Math.sin(T * 2.6)); ppt.u.talk(T, 1);
      g.drop(T, G, [B[0] - 0.42, 1.25, B[2] - 0.6], 7); g.s.visible = false; g.o.rotation.set(0.1 * seg(T, G + 0.3, G + 0.5), 0.1 * Math.sin(T * 1.7), 0.05 * Math.sin(T * 3)); g.u.talk(T, 1); g.u.turn(T, [G + 0.25, BOW]);
      keys.forEach((k, i) => {
        const x = B[0] - 2.5 + 1.72 * i, t = KEYS[i], s = pop(T, t - 0.1, 1e9, 0.3); k.show(s > 0); if (!s) return;
        k.at(x, jolt(T, TURN[i], 0.55, 0.42) + jolt(T, G, 0.22) + 0.03 * Math.abs(Math.sin(T * 4 + i)), B[2] + 1.35, 0, s); k.u.turn(seg(T, TURN[i], TURN[i] + 0.36, E.back(1.3))); k.u.tie(pop(T, TIE[i], 1e9, 0.3));
        k.o.rotation.set(0.72 * seg(T, BOW + 0.05 * i, BOW + 0.05 * i + 0.24, E.out3), 0, ring(T, TIE[i], 0.05, 3, 6));
      });
      r1.position.set(B[0] - 0.4, 0.03, B[2]); r1.userData.run(T, PP, { from: 2, to: 6 }); b1.userData.run(T, PP, [B[0] - 2.35, 1.4, B[2] + 0.2]); b2.userData.run(T, G, [B[0] - 0.42, 1.4, B[2] + 0.2]);
      // you: the thumb on the feed, then in front of the buttons
      if (one) { let y = 0.75, lean = -0.08; SWIPES.forEach((t) => { const p = T < t ? 0 : seg(T, t, t + 0.2, E.out3) * (1 - seg(T, t + 0.26, t + 0.52, E.io2)); y += 1.35 * p; lean += 0.2 * p; }); you.at(A[0] + 1.75, y - go, A[2] + 0.9); you.s.visible = false; you.u.pose(0, lean); }
      else { you.hop(T, KEYS[2] + 0.1, KEYS[2] + 0.5, [B[0] + 5, 0, B[2] + 2.4], [B[0] + 2.2, 0, B[2] + 1.6], 1.0); you.o.position.y += jolt(T, G, 0.4) + TURN.reduce((v, t) => v + jolt(T, t, 0.25), 0) * 0.5; you.u.pose(0, 0.09 * Math.sin(T * 5)); you.show(T > KEYS[2] + 0.1); }
      face(you.o, cam);
    },
  };
}
