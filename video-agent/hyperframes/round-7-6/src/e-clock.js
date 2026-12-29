// What the alarm clock can do: one key of twelve. The other eleven are silent, and that's the good news.
import { THREE, PAL, E, seg, mix, clamp, drop, hop, jumps, jolt, face, shock, burst } from "./lib.js";
import * as P from "./props.js";
import { theRoom, tap, HOME } from "./room.js";
import { CUE } from "./script.js";

const LIFTED = 5; // PREDICTION: the first idea comes from there
export function one(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LAND, RING, RUN, SIGN, SINK, OUT, LIFT, IDEA } = CUE.clock, END = CUE.ideas.MAPS - 0.45, X = HOME[0], Z = HOME[2];
  const ring = add(shock(PAL.white)), bits = add(burst(26, 5, { size: 0.17, speed: 8, up: 4, colors: [PAL.white, PAL.lav] })), rays = [-1, 1].map((s) => add(P.rays(s))), RUNS = [4, 2, 0, 1, 3, 5, 9, 11].map((k, i) => [RUN + 0.2 + 0.24 * i, k]), puffs = RUNS.map((_, i) => add(P.dust(7, i * 5, 1.1)));
  const stars = Array.from({ length: 7 }, (_, i) => add(P.glint(0.34 + 0.1 * (i % 3))));
  return { root, from: IN, to: END, shakes: [[LAND, 0.7], [SIGN, 0.25]], quick: [[LAND - 0.2, LAND + 0.04, 4]],
    views: [[IN + 0.85, { look: [X + 1.1, 3.3, Z - 2], d: 41, yaw: 0.02, pitch: 0.2 }, E.io3], [RING + 0.3, { look: [X + 1.3, 3.3, Z - 2], d: 39, yaw: 0.08, pitch: 0.2 }, E.sine], [RUN + 0.5, { look: [X + 0.1, 1.9, Z - 3.4], d: 64, yaw: 0.12, pitch: 0.6 }, E.io3], [SIGN - 0.6, { look: [X + 0.1, 1.9, Z - 3.4], d: 62, yaw: -0.08, pitch: 0.55 }, E.sine], [SIGN - 0.05, { look: [X + 1.4, 3.3, Z - 1.5], d: 36, yaw: -0.12, pitch: 0.17 }, E.io3], [OUT, { look: [X + 1.4, 3.3, Z - 1.5], d: 34.5, yaw: 0.0, pitch: 0.16 }, E.sine], [LIFT + 0.15, { look: [X + 0.75, 2.75, Z - 1], d: 35, yaw: 0.06, pitch: 0.22 }, E.io3], [END, { look: [X + 0.7, 2.75, Z - 1], d: 33, yaw: 0.14, pitch: 0.22 }, E.sine]],
    update(T) {
      const R = theRoom(), { clock: c, kb, you, u } = R; R.clear(); R.sleep(T, undefined, (i) => { const j = jolt(T, LAND + 0.05 * i, 0.7, 0.4); return j ? [0, j, 0, 0] : null; });
      // AUTOMATION goes down and lights up, and rings once more on "ring!"
      const lit = seg(T, LAND, LAND + 0.12) * (1 - 0.0 * seg(T, OUT, OUT + 1)), again = tap(T, RING, 0.3); u.press(7, T < LAND ? 0 : Math.max(0.75 + 0.25 * Math.exp(-6 * (T - LAND)), again)); u.light(7, lit);
      const lift = E.back(1.2)(seg(T, LIFT, LIFT + 0.5)); u.lift(LIFTED, lift * (1 + 0.03 * Math.sin(T * 6)));
      const s = R.on(7), a = [s[0], P.PIANO.TOP, s[2]], up = seg(T, IN, LAND - 0.26, E.out2), d = drop(T, LAND, 0.55, { fall: 0.24, bounce: 0.1 }), hopR = T > RING - 0.4 && T < RING ? 4 * 0.55 * ((T - RING + 0.4) / 0.4) * (1 - (T - RING + 0.4) / 0.4) : 0, sq = T > RING && T < RING + 0.5 ? -0.12 * Math.exp(-9 * (T - RING)) * Math.cos(21 * (T - RING)) : 0;
      const y = T < LAND - 0.24 ? a[1] + 0.55 * up : s[1] + d.y; c.show(true); c.at(s[0], y + hopR, s[2], T < LAND - 0.24 ? 0.05 * up : d.s + sq); R.ground(c, s[1]); c.s.visible = y + hopR - s[1] < 0.4;
      const on = (T > LAND && T < LAND + 0.3) || (T > RING && T < RING + 0.55) ? 1 : 0; c.u.ring(T, on); c.u.talk(T, 1); const sad = E.back(1.5)(seg(T, SINK, SINK + 0.4)) * (1 - 0.85 * seg(T, IDEA, IDEA + 0.4)); if (!on) c.u.hammer(0.55 * sad); c.u.sink(0.95 * sad); if (T > RUN) c.u.puff(-0.5 * sad);
      c.u.sign(T > SIGN - 0.12 ? E.back(1.6)(seg(T, SIGN - 0.12, SIGN + 0.1)) : 0, 0.3 * Math.exp(-3 * Math.max(0, T - SIGN)) * Math.sin(12 * (T - SIGN))); c.o.rotation.set(0.1 * sad, 0.06 * Math.sin(T * 1.7) - 0.12 * seg(T, LIFT, LIFT + 0.3), 0.03 * Math.sin(T * 2.3) + 0.05 * sad);
      rays.forEach((r, i) => { const q = Math.max(...[LAND, RING].map((t) => (T >= t && T < t + 0.5 ? E.out3(clamp((T - t) / 0.12)) * (1 - seg(T, t + 0.32, t + 0.5)) : 0))); r.userData.on(q); r.position.set(s[0] + (i ? 1.3 : -1.3), y + 3.85, s[2] + 0.3); });
      stars.forEach((q, i) => { const w = ((T - LIFT) * 0.55 + i / 7) % 1, k = lift * Math.sin(Math.PI * w); q.visible = T > LIFT + 0.2 && k > 0.02; q.scale.setScalar(Math.max(0.01, k)); q.position.set(X - 0.95 + 1.9 * ((i * 0.37) % 1), 0.7 + 2.0 * w, Z + 0.25); });
      ring.position.set(s[0], P.PIANO.TOP + 0.04, s[2]); ring.userData.run(T, LAND, { from: 1, to: 4.6 }); bits.userData.run(T, LAND, [s[0], P.PIANO.TOP + 0.2, s[2] + 0.3]);
      // Keyboard: still leaning on its cousin, later it hangs up the sign
      const hang = [X - 0.35, P.PIANO.TOP, Z - 1.3]; kb.k = mix(0.95, 0.6, seg(T, SIGN - 0.5, SIGN - 0.1)); if (T < SIGN - 0.55) { kb.show(true); kb.at(X - 3.7, 0.05 + jolt(T, LAND, 0.6), Z + 0.83, 0); kb.o.rotation.set(-0.25, 0.1, 0.04 * Math.sin(T * 3)); } else { const q = hop(T, SIGN - 0.5, SIGN - 0.12, [X - 3.7, 0.05, Z + 0.83], hang, 2.0), off = hop(T, OUT, OUT + 0.4, hang, [X - 4.4, P.PIANO.TOP, Z - 1.2], 1.4), w = T < OUT ? q : off; kb.show(true); kb.at(w.x, w.y, w.z, w.s); if (T > SIGN - 0.12) R.ground(kb, P.PIANO.TOP); kb.o.rotation.set(0, 0.35 * seg(T, SIGN - 0.3, SIGN), 0.04 * Math.sin(T * 3)); } kb.u.talk(T, 1);
      // you run over the others: they go down, but nothing sounds, only dust
      RUNS.forEach(([t, k], i) => { const q = tap(T, t, 0.16); if (T > t - 0.1 && T < t + 0.5) u.press(k, q); const w = R.on(k, 0, P.PIANO.KEYS[k][0] ? -4.4 : -1.7); puffs[i].position.set(w[0], w[1], w[2]); puffs[i].userData.run(T, t, 0.9); });
      const st = RUNS.map(([t, k]) => { const [bl, at] = P.PIANO.KEYS[k]; return [t, [X + at * P.PIANO.W, bl ? P.PIANO.BTOP : P.PIANO.TOP, Z + (bl ? -4.4 : -1.7)], 0.9]; }), first = [X, P.PIANO.TOP, Z - 1.2], front = [X - 0.25, 0.5, Z - 0.25], w = jumps(T, [[0, first, 0], ...st, [SIGN - 0.25, [X - 1.9, P.PIANO.TOP, Z - 1.0], 1.2], [LIFT - 0.1, front, 1.3]], T > SIGN - 1 ? 0.34 : 0.22);
      you.show(true); you.at(w.x, w.y + jolt(T, LAND, 0.7), w.z, w.s); if (w.y > 1) { you.s.position.y = (w.y > 2.3 ? P.PIANO.BTOP : P.PIANO.TOP) + 0.02; } you.o.position.y += 0.95 * lift; you.u.pose(0.12 * lift * (0.5 + 0.5 * Math.sin(T * 9)), 0.07 * Math.sin(T * 4) - 0.1 * lift); face(you.o, cam);
    },
  };
}
