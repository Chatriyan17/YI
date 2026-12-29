// Sunday, seven o'clock. The clock jumps on one and the same spot, Keyboard sits in bed, and nobody can explain to it what Sunday is.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, shock, size, put, kf } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { theRoom, tap, HOME } from "./room.js";
import { CUE } from "./script.js";

const BUN = [[2.75, 1.42, 2.45, 3.5, 0.95], [-4.15, 1.95, 2.3, 2.5, 0.8], [-3.9, 0, 5.0, 3.7, 1.15], [3.9, 0, 5.1, 2.6, 1.2]]; // on the bed and in front of it
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { RINGS, WAKE, PAGE, RAISE, HANG, TILT, HIDE, SOFT, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const X = HOME[0], Z = HOME[2], BX = X - 0.55, BZ = Z + 2.6, bed = add(P.bed()), leaf = add(P.leaf()), rays = [-1, 1].map((s) => add(P.rays(s))), ring = add(shock(PAL.white)), paper = add(P.confetti(46, [X - 7, X + 8, Z + 4.4, Z + 9], 3)), bsh = add(O.blob(12, 5.4, 0.42)); bed.position.set(BX, 0, BZ); bsh.position.set(BX, 0.008, BZ + 0.3);
  const more = add(P.confetti(9, [BX - 0.2, BX + 4.2, BZ - 1.0, BZ + 1.0], 9, P.BED.M + 0.24));
  return { root, from: -1, to: END + 0.06, shakes: RINGS.map((t) => [t, 0.32]), quick: [],
    views: [[0, { look: [X + 0.45, 4.35, Z], d: 38, yaw: -0.12, pitch: 0.09 }], [RINGS[2], { look: [X + 0.45, 4.3, Z], d: 36.5, yaw: -0.02, pitch: 0.1 }, E.sine], [PAGE + 0.25, { look: [X - 0.75, 3.35, Z + 1], d: 36, yaw: -0.1, pitch: 0.1 }, E.io3], [HANG - 0.1, { look: [X - 0.75, 3.4, Z + 1], d: 35, yaw: -0.05, pitch: 0.1 }, E.sine], [HANG + 0.4, { look: [X + 0.75, 4.3, Z], d: 38, yaw: 0.1, pitch: 0.09 }, E.io3], [HIDE - 0.4, { look: [X + 0.6, 4.2, Z], d: 38.5, yaw: 0.14, pitch: 0.09 }, E.sine], [HIDE + 0.2, { look: [X - 0.2, 3.7, Z + 1], d: 38, yaw: 0.04, pitch: 0.11 }, E.io3], [SOFT - 0.25, { look: [X + 0.1, 3.8, Z + 1], d: 37, yaw: 0, pitch: 0.11 }, E.sine], [STOP, { look: [X + 0.5, 4.0, Z + 1], d: 35, yaw: 0.06, pitch: 0.1 }, E.sine], [STOP + 0.12, { look: [X + 0.5, 4.0, Z + 1], d: 31, yaw: 0.06, pitch: 0.1, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), R = theRoom(), { clock: c, kb, you, u } = R; R.clear(); R.alone(); R.sleep(T, BUN, (i) => { const j = RINGS.reduce((v, t) => v + jolt(T, t + 0.03 * i, 0.4, 0.34), 0); return j ? [0, j, 0, 0.1 * j] : null; });
      // the clock: three rings, one half ring that hangs in the air, one very small one
      const next = [...RINGS, RAISE + 0.1], last = RINGS.filter((t) => T >= t).at(-1) ?? -9, press = Math.max(...RINGS.map((t) => tap(T, t, 0.16)), 0.5 * tap(T, SOFT, 0.12)); u.press(7, press);
      let y = 0; for (let i = -1; i < 2; i += 1) { const a = i < 0 ? RINGS[0] - 0.62 : RINGS[i] + 0.16, b = RINGS[i + 1]; if (T > a && T < b) { const p = clamp((T - a) / (b - a)); y = 4 * 1.15 * p * (1 - p); } }
      const lift = E.out3(seg(T, RAISE, HANG)) - E.in2(seg(T, HANG + 0.35, HANG + 0.75)), sq = T - last < 0.5 ? -0.13 * Math.exp(-9 * (T - last)) * Math.cos(21 * (T - last)) : 0; y += 0.42 * lift + jolt(T, SOFT - 0.16, 0.22, 0.17);
      const on = clamp(1 - (T - last - 0.42) / 0.12) * (T > RINGS[0] ? 1 : T < RINGS[0] - 0.05 ? 0 : 1); const s = R.on(7, 0, -1.7); c.show(true); c.at(s[0], s[1] + y, s[2], sq); R.ground(c, s[1]); c.s.visible = false;
      c.u.ring(T, on); if (on <= 0) c.u.hammer(T < HANG - 0.2 ? 0 : kf(T, [HANG - 0.2, 0], [HANG, 0.42, E.out2], [TILT + 0.6, 0.36], [SOFT - 0.5, 0.3], [SOFT - 0.12, -0.25, E.io2], [SOFT, 0.35, E.in2], [SOFT + 0.3, 0.1, E.out2])); c.u.talk(T, 0.7); c.u.sink(0.16 * seg(T, HIDE, HIDE + 0.5) + 0.12 * seg(T, SOFT + 0.4, SOFT + 0.8));
      c.o.rotation.set(0, -0.1 + 0.05 * Math.sin(T * 1.6), 0.03 * Math.sin(T * 2.4) - 0.27 * (E.back(1.6)(seg(T, TILT - 0.1, TILT + 0.28)) - seg(T, HIDE - 0.1, HIDE + 0.4, E.io2)) + 0.13 * seg(T, SOFT - 0.6, SOFT - 0.2, E.io2));
      rays.forEach((r, i) => { const x = T - last, p = x >= 0 && x < 0.42 ? E.out3(clamp(x / 0.12)) * (1 - seg(x, 0.26, 0.42)) : 0; r.userData.on(p); r.position.set(s[0] + (i ? 1.3 : -1.3), s[1] + y + 3.85, s[2] + 0.3); });
      ring.position.set(s[0], P.PIANO.TOP + 0.05, s[2]); ring.userData.run(T, last, { from: 1, to: 3.4, dur: 0.4 });
      // Keyboard: under the blanket, then straight up, then gone again
      const kx = BX - 1.35, up = E.back(1.6)(seg(T, WAKE, WAKE + 0.24)), hide = seg(T, HIDE, HIDE + 0.34, E.io3), bounce = RINGS.slice(1).reduce((v, t) => v + jolt(T, t, 0.42), 0); kb.k = 0.68; kb.show(true); kb.at(kx, P.BED.M + 0.12 - 0.34 * (1 - up) + bounce - 0.62 * hide, BZ - 0.05, 0.1 * Math.sin(Math.PI * clamp((T - WAKE) / 0.3))); kb.s.visible = false; kb.o.rotation.set(0, 0.06 + 0.05 * Math.sin(T * 2), 0.05 * Math.sin(T * 3.1) * (1 - hide) + 0.05 * Math.sin(T * 27) * (T > WAKE && T < RINGS[2] + 0.5 ? 1 : 0)); kb.u.talk(T, 1);
      const peep = seg(T, SOFT + 0.35, SOFT + 0.65, E.io2); bed.userData.cover(T, mix(mix(0.62, 0.4, up), 1.62 - 0.45 * peep, hide) + bounce * 0.4, kx - BX, 1);
      // the calendar page
      const pg = pop(T, PAGE - 0.08, HIDE - 0.15); size(leaf, 0.92 * pg); leaf.position.set(kx + 0.1, P.BED.M + 2.75 + bounce + 0.08 * Math.sin(T * 5), BZ + 0.5); leaf.rotation.set(0, 0, 0.05 * Math.sin(T * 6) + (T > PAGE ? 0.25 * Math.exp(-6 * (T - PAGE)) * Math.sin(22 * (T - PAGE)) : 0));
      // you sit at the foot of the bed and hold your ears
      const q = RINGS.reduce((v, t) => v + jolt(T, t, 0.8, 0.4), 0) + jolt(T, HANG + 0.1, 0.3); you.k = 0.78; you.show(true); you.at(BX + 1.05, P.BED.M + 0.2 + q, BZ + 0.7, 0); you.s.visible = false; you.u.pose(0.06 * Math.sin(T * 9), 0.1 * Math.sin(T * 5) + 0.35 * seg(T, SOFT + 0.05, SOFT + 0.2, E.out2)); face(you.o, cam);
    },
  };
}
