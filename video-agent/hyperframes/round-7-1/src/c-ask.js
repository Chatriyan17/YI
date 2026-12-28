// The question you take along from app to app, then Google Photos' two finds: Grandma's face, and a stranger who isn't there any more.
import { THREE, E, seg, mix, kf, actor, face, pop, jolt, size, show, drop, shock, PAL, burst } from "./lib.js";
import * as O from "./objects.js";
import * as Q from "./things.js";
import { cone } from "./props.js";
import { CUE } from "./script.js";
import { S } from "./town.js";

export function ask(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PAD, Q: ASK } = CUE.ask, { IN: F, FACE, WALK, LASSO, PUFF, TWO, KB } = CUE.photos, G = CUE.gemini.IN;
  const pad = add(Q.notepad()), coin = actor(add, O.coin(), { k: 0.52, sh: 2 }), you = actor(add, O.cursor(), { k: 0.75, sh: 1.4, deep: 0.55 }), tor = add(Q.torch()), sea = add(Q.beach()), ph = actor(add, O.photos(), { k: 0.4, sh: 1.7 }), kb = actor(add, O.keyboard(), { k: 0.46, sh: 2.3 }), light = add(cone(14, 3.6)), ring = add(shock(PAL.white));
  return { root, from: IN - 0.15, to: G + 0.4, shakes: [[PAD, 0.4], [KB, 0.25]],
    views: [[IN + 0.42, { look: S(-0.3, 2.85, 9.6), d: 31, yaw: 0.1, pitch: 0.1 }, E.io4], [F - 0.02, { look: S(-0.3, 2.85, 9.6), d: 29, yaw: -0.06, pitch: 0.12 }, E.sine], [F + 0.5, { look: S(-3.45, 3.05, 10.4), d: 32, yaw: 0.0, pitch: 0.1 }, E.io3], [TWO, { look: S(-3.45, 3.05, 10.4), d: 31, yaw: 0.05, pitch: 0.1 }, E.sine], [TWO + 0.45, { look: S(-1.6, 2.85, 10.4), d: 30, yaw: 0.05, pitch: 0.1 }, E.io3], [G, { look: S(-1.6, 2.85, 10.4), d: 28.5, yaw: -0.05, pitch: 0.11 }, E.sine]],
    update(T) {
      const back = seg(T, TWO - 0.05, TWO + 0.4, E.io3), aside = seg(T, F, F + 0.4, E.io2), d = drop(T, PAD, 5, { fall: 0.3, bounce: 0.12, amp: 0.08 }), out = seg(T, G, G + 0.35, E.in3);
      // the pad lands in the street; it waits beside while the photo is up, and comes back for the count
      pad.visible = T > PAD - 0.3; const X = aside < 1 ? mix(0.55, 3.6, aside) : mix(3.6, -1.15, back); pad.position.set(...S(X, d.y * seg(T, PAD - 0.3, PAD) * (T < PAD ? 0 : 1) - (T < PAD ? 3.2 * (1 - seg(T, PAD - 0.3, PAD, E.out2)) : 0), aside < 1 ? 9.4 : 10.2)); pad.scale.set(0.84, 0.84 * (1 + d.s), 0.84); pad.rotation.set(-0.06, 0.05 * Math.sin(T * 1.4) + 0.5 * Math.sin(Math.PI * back) * (back < 1 ? 1 : 0), 0.012 * Math.sin(T * 2)); pad.userData.until(T); if (T > G) pad.position.y -= 0;
      ring.position.set(...S(0.55, 0.05, 9.8)); ring.userData.run(T, PAD, { to: 4.5 }); light.position.set(...S(kf(T, [F, 0.3], [F + 0.4, -3.5], [TWO, -3.5], [TWO + 0.4, -1.3]), 0.05, 10)); light.userData.set(0.8);
      coin.show(T < F + 0.45); coin.at(...S(-2.75, 1.02 + jolt(T, PAD, 0.35) + jolt(T, ASK, 0.3), 10.0 - 0), 0, 0.52 * (1 - seg(T, F + 0.15, F + 0.42))); coin.sway(T, 0.2); coin.u.talk(T, 1);
      // you: torch on the question, later you stand and count
      const from = S(-1.55, 0, 11.6), to = S(-5.9, 0, 12.7), last = S(-3.95, 0, 12.2); you.k = mix(0.75, 0.62, aside); if (T < TWO) you.hop(T, F + 0.05, F + 0.45, from, to, 1); else you.hop(T, TWO, TWO + 0.4, to, last, 0.8); you.o.position.y += jolt(T, PAD, 0.5) + jolt(T, PUFF, 0.7) + jolt(T, KB, 0.3); you.u.pose(0, 0.08 * Math.sin(T * 4) - 0.12); face(you.o, cam); if (T > TWO + 0.3) { const q = seg(T, TWO + 0.3, TWO + 0.5, E.io2), o = you.o.position.toArray(); Q.writeOn(you, pad, T, 0.6); you.o.position.set(...o.map((v, i) => mix(v, you.o.position.toArray()[i], q))); face(you.o, cam); }
      tor.position.set(you.o.position.x + 0.8, you.o.position.y + 0.85, you.o.position.z + 0.1); tor.lookAt(...S(mix(-0.7, 1.7, seg(T, PAD + 0.3, ASK + 0.3, E.io2)), 4.05, 9.6)); size(tor, 0.85 * pop(T, IN - 1, F + 0.02)); tor.userData.on(seg(T, PAD, PAD + 0.2), 3.9, 0.95);
      // the photo comes out of the house and stands there like a wall
      const g = seg(T, F + 0.02, F + 0.42, E.back(1.2)), k = Math.max(0.01, 0.9 * g * (1 - seg(T, TWO + 0.02, TWO + 0.34, E.in3))); sea.visible = k > 0.02; sea.scale.setScalar(k); sea.position.set(...S(mix(-4.3, -3.5, g), mix(2.4, 1.25, g) + 1.2 * Math.sin(Math.PI * Math.min(1, g)) * 0.4, mix(7.4, 10.2, g))); const u = sea.userData; u.waves(T); u.face(T > FACE - 0.1 ? mix(1.6, 1, seg(T, FACE - 0.1, FACE + 0.06, E.in2)) * (1 - seg(T, WALK + 0.1, WALK + 0.35)) : 0); u.stranger(1 - seg(T, WALK, LASSO + 0.25, E.lin), T, T > WALK && T < PUFF + 0.08 && sea.visible); u.loop(T > PUFF + 0.05 ? 0 : seg(T, LASSO, LASSO + 0.35, E.back(2)), T); u.puff(T, PUFF);
      // Google Photos next to it: turns once for each find
      ph.show(T > F); const p0 = S(-4.3, 2.0, 7.4), p1 = S(-0.95, 0.32, 12.2), p2 = S(-4.05, 2.35, 9.4); if (T < TWO) ph.hop(T, F + 0.05, F + 0.5, p0, p1, 1.6); else { ph.hop(T, TWO, TWO + 0.4, p1, p2, 0.8); ph.s.visible = false; } ph.o.position.y += jolt(T, FACE, 0.35) + jolt(T, PUFF, 0.35) + (T > TWO + 0.4 ? 0.08 * Math.sin(T * 3) : 0) + jolt(T, KB, 0.4); ph.sway(T, -0.05); ph.u.talk(T, 1); ph.u.spin(T, [FACE, PUFF, KB]);
      kb.show(T > TWO + 0.1); kb.hop(T, TWO + 0.15, TWO + 0.6, S(-8.2, 0, 11), S(-4.15, 0, 10.8), 1.4); kb.o.position.y += T > KB ? 0.4 * Math.abs(Math.sin((T - KB) * 8)) * (1 - seg(T, KB + 0.7, KB + 1)) : 0; kb.sway(T, 0.2); kb.u.talk(T, 1); void out; void show; void burst;
    },
  };
}
