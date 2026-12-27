// The measure on a seesaw: 56 against 1. Then the lesson as two jobs: WHAT is yours, HOW is the computer's. Then the term.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, drop, shock, burst, size, rain, mat, ring as wob, blob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const S = [134, 0, -82], X2 = 15, X3 = 25;
export function how(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, ONE, YOU, WHAT, GO, HOW, TERM, OUT } = CUE.how;
  const see = add(P.seesaw()), beam = see.userData.beam, ssh = add(blob(8.5, 3, 0.4)), on = (o, x, y) => { beam.add(o); o.position.set(x, y, 0); return o; }, many = on(O.standing("56", 1.75, { depth: 0.8 }), -2.15, 0.65), p1 = on(O.plank("COMMANDS", { w: 2.7, h: 0.52 }), -2.15, 0.13), few = on(O.standing("1", 1.75, { color: "lav", depth: 0.8 }), 2.0, 0.65), p2 = on(O.plank("SENTENCE", { w: 2.5, h: 0.52, m: mat.lav(), ink: PAL.black }), 2.0, 0.13);
  const you = actor(add, O.cursor(), { k: 0.72, sh: 1.3 }), what = add(O.standing("WHAT", 0.72, { color: "lav", depth: 0.6 })), hw = add(O.standing("HOW", 0.86, { depth: 0.6 })), s1 = add(blob(4, 1.6, 0.36)), s2 = add(blob(4, 1.6, 0.36)), gears = [[0.85, 2.35, 1.12, 12, "black"], [2.55, 3.05, 0.82, 9, "lav"], [2.52, 1.42, 0.62, 7, "white"]].map(([x, y, R, n, m]) => { const g = add(O.gear(R, n, mat[m](), 0.5)); g.userData = { x, y, R, n }; return g; }), wish = add(O.bubble("8 CARDS", { h: 0.85, side: -1, fill: PAL.white, edge: 0.06 }));
  const gam = actor(add, O.gamma(), { k: 0.52, sh: 2.4 }), card = add(O.term("Term 04/70", "Intent based", "interaction")), csh = add(blob(7, 2.2, 0.4)), ring = add(shock(PAL.white)), bits = add(burst(24, 21, { size: 0.17, speed: 8, up: 4, colors: [PAL.white, PAL.black, PAL.lav] }));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[ONE, 0.25], [WHAT, 0.35], [HOW, 0.4], [TERM, 0.65]],
    views: [[IN + 0.42, { look: [S[0] - 0.1, 2.0, S[2]], d: 36, yaw: 0.16, pitch: 0.08 }, E.io4], [YOU - 0.12, { look: [S[0] - 0.1, 2.0, S[2]], d: 34, yaw: 0.0, pitch: 0.09 }, E.sine], [YOU + 0.4, { look: [S[0] + X2 - 0.1, 2.35, S[2]], d: 35, yaw: 0.1, pitch: 0.08 }, E.io4], [TERM - 0.45, { look: [S[0] + X2 - 0.1, 2.35, S[2]], d: 33, yaw: -0.05, pitch: 0.09 }, E.sine], [TERM, { look: [S[0] + X3 - 0.1, 2.5, S[2]], d: 34, yaw: -0.1, pitch: 0.07 }, E.io4], [OUT, { look: [S[0] + X3 - 0.1, 2.5, S[2]], d: 31.5, yaw: 0.05, pitch: 0.08 }, E.sine]],
    update(T) {
      // one sentence lands, and the seesaw hardly notices
      const e = drop(T, ONE, 5, { fall: 0.26, bounce: 0.12 }), lean = 0.185 + wob(T, ONE, 0.03, 2.4, 4) + 0.006 * Math.sin(T * 2), flat = seg(T, YOU + 0.35, YOU + 0.4); see.visible = ssh.visible = flat < 1; see.position.set(S[0], 0, S[2]); ssh.position.set(S[0], 0.011, S[2] + 0.4); see.userData.tip(lean); [few, p2].forEach((o, i) => { o.visible = T > ONE - 0.26; o.position.y = (i ? 0.13 : 0.65) + e.y; });
      size(what, pop(T, WHAT - 0.02)); rain(what, T, WHAT, 4); what.position.set(S[0] + X2 - 2.2, 0, S[2] + 1.4); s1.position.set(S[0] + X2 - 2.2, 0.011, S[2] + 1.5); s1.visible = T > WHAT; s2.position.set(S[0] + X2 + 1.55, 0.011, S[2] + 1.9); s2.visible = T > HOW - 0.1;
      const run = Math.max(0, T - GO - 0.3), v = run * 2.6 + 0.02 * Math.sin(T * 3), grow = pop(T, YOU + 0.1), w = [1, -12 / 9, -12 / 7]; gears.forEach((g, i) => { const q = g.userData; size(g, grow * (1 + 0.05 * jolt(T, GO + 0.32, 1))); g.position.set(S[0] + X2 + q.x, q.y + 0.35, S[2] - 0.2 - 0.12 * i); g.rotation.set(0, 0, v * w[i] + i * 0.2); });
      const f = seg(T, GO - 0.1, GO + 0.32, E.io2); size(wish, 1.05 * pop(T, WHAT + 0.15, GO + 0.28) * (1 - 0.6 * f)); wish.position.set(S[0] + X2 + mix(-1.5, 0.85, f), mix(3.75, 2.75, f) + 1.2 * Math.sin(Math.PI * f), S[2] + 1.6); face(wish, cam);
      hw.position.set(S[0] + X2 + 1.55, 0, S[2] + 1.7); rain(hw, T, HOW, 5); hw.visible = T > HOW - 0.25;
      // Gamma carries on by itself, over its wheels, then glides to the card
      const m = seg(T, TERM - 0.4, TERM + 0.05, E.io3); gam.show(T > YOU - 0.1); gam.at(S[0] + mix(X2 + 0.8, X3 + 2.35, m), mix(4.1, 0.55, m) + 0.1 * Math.sin(T * 2.2) + jolt(T, HOW, 0.3), S[2] + mix(-0.6, 2.5, m), 0, mix(0.44, 0.5, m)); gam.o.rotation.set(0, mix(-0.1, -0.3, m), 0.05 * Math.sin(T * 1.9) - 0.25 * Math.sin(Math.PI * m)); gam.u.talk(T, 0.6); gam.u.float(T);
      const c = drop(T, TERM, 7, { fall: 0.3, bounce: 0.1 }); card.visible = csh.visible = T > TERM - 0.3; card.scale.set(1.22, 1.22 * (1 + c.s * 0.3), 1.22); card.position.set(S[0] + X3 - 0.35, 2.35 + c.y, S[2]); face(card, cam); card.rotateZ(wob(T, TERM, 0.05, 3, 6)); csh.position.set(S[0] + X3 - 0.35, 0.011, S[2] + 0.1);
      ring.position.set(S[0] + X3 - 0.35, 0.02, S[2] + 0.4); ring.userData.run(T, TERM, { from: 1.5, to: 7 }); bits.userData.run(T, TERM + 0.02, [S[0] + X3 - 0.35, 1.4, S[2] + 0.6]);
      // you: up in the air on the light side, then on top of your word, then beside the card
      const n = beam.localToWorld(new THREE.Vector3(3.3, 0.13, 0.3)); if (T < YOU + 0.05) you.at(n.x, n.y + e.y * 0.9 + jolt(T, ONE + 0.3, 0.3), n.z + 0.4).show(T > ONE - 0.26); else if (T < TERM - 0.22) { const h = drop(T, WHAT + 0.2, 4, { fall: 0.3 }); you.at(S[0] + X2 - 2.75, 0.74 + h.y * (T > WHAT - 0.1 ? 1 : 1) + 0.25 * Math.abs(Math.sin(T * 5)) * seg(T, GO, GO + 0.2) + jolt(T, HOW, 0.4), S[2] + 1.5, h.s * 0.5).show(T > WHAT - 0.1); } else you.at(S[0] + X3 - 2.75, jolt(T, TERM, 0.8, 0.45), S[2] + 2.6).show(true); if (T < TERM - 0.22) you.s.visible = false; you.u.pose(0, 0.09 * Math.sin(T * 5)); face(you.o, cam);
    },
  };
}
