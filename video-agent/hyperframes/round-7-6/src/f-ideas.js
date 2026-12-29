// Three silent keys, three ideas: Google Maps on PREDICTION, Claude on PATTERNS, Keyboard on SYSTEM. Together with the clock it's a tune.
import { THREE, PAL, E, seg, mix, clamp, drop, hop, jumps, jolt, face, shock, burst, pop, size, actor } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { theRoom, tap, HOME } from "./room.js";
import { CUE, TUNE } from "./script.js";

/** the four on their keys, the same for this scene and the next one: [key, dx, z] */
export const SEAT = { maps: [5, 0, -1.25], claude: [2, 0, -1.35], kb: [4, 0.05, -1.35], clock: [7, 0, -1.7] };
/** the little notes that jump out of the keys when the tune plays */
export function band(add) { const all = [0, 1, 2, 3].map((i) => add(P.tone(i === 3))); return (T, t0, R) => TUNE(t0).forEach(([k, t], i) => { const x = T - t, n = all[i], p = clamp(x / 1.05), w = R.on(k, i === 3 ? -0.4 : 0, -0.5); n.visible = x > 0 && p < 1; if (n.visible) { n.scale.setScalar(0.85 * E.back(2)(clamp(x / 0.18)) * (1 - seg(p, 0.7, 1, E.in2))); n.position.set(w[0] + 0.5 * Math.sin(x * 5 + i) + (i - 1.5) * 0.2, w[1] + 1.6 + 2.0 * E.out2(p), w[2] + 0.9); n.rotation.z = 0.25 * Math.sin(x * 6); } }); }
export function ideas(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { MAPS, JAM, BACK, CLAUDE, SNOOZE, KB, PAGE, TUNE: SONG } = CUE.ideas, IN = MAPS - 0.45, END = CUE.crash.RUN, X = HOME[0], Z = HOME[2];
  const maps = actor(add, O.pin(), { k: 0.46, sh: 1.6 }), cl = actor(add, O.claude(), { k: 0.44, sh: 1.8 }), win = add(P.jam()), days = add(P.days()), leaf = add(P.leaf()), rings = [0, 1, 2].map(() => add(shock(PAL.white))), bits = add(burst(20, 15, { size: 0.16, speed: 7, up: 4, colors: [PAL.white, PAL.lav] })), sing = band(add), thumps = SNOOZE.flatMap((t) => [0, 1, 2].map((i) => t + 0.17 * i)), rays = [-1, 1].map((s) => add(P.rays(s)));
  return { root, from: IN, to: END, shakes: [[MAPS, 0.6], [CLAUDE, 0.35], [KB, 0.35]], quick: [[MAPS - 0.2, MAPS + 0.04, 4]],
    views: [[IN + 0.45, { look: [X + 0.6, 3.4, Z - 2], d: 41, yaw: 0.12, pitch: 0.2 }, E.io3], [JAM + 0.3, { look: [X + 0.35, 3.75, Z - 2], d: 44, yaw: 0.0, pitch: 0.14 }, E.io2], [CLAUDE - 0.35, { look: [X + 0.35, 3.75, Z - 2], d: 42.5, yaw: -0.08, pitch: 0.14 }, E.sine], [CLAUDE + 0.2, { look: [X - 0.95, 3.75, Z - 2], d: 47, yaw: -0.1, pitch: 0.16 }, E.io3], [KB - 0.3, { look: [X - 0.95, 3.75, Z - 2], d: 45, yaw: 0.02, pitch: 0.16 }, E.sine], [KB + 0.25, { look: [X - 1.0, 3.3, Z - 2], d: 41.5, yaw: 0.08, pitch: 0.18 }, E.io3], [SONG, { look: [X - 0.8, 3.3, Z - 2], d: 44, yaw: 0.02, pitch: 0.19 }, E.sine], [END - 0.02, { look: [X - 0.8, 3.2, Z - 2], d: 46, yaw: -0.06, pitch: 0.2 }, E.sine]],
    update(T) {
      const R = theRoom(), { clock: c, kb, you, u } = R; R.clear(); const song = TUNE(SONG), beat = (k) => { const t = song.find(([q]) => q === k)[1]; return tap(T, t, 0.16); }, joy = (k) => jolt(T, song.find(([q]) => q === k)[1] + 0.02, 0.8, 0.36);
      u.lift(5, 1 - seg(T, IN, MAPS, E.in3)); const held = (k, t) => { u.press(k, T < t ? 0 : 0.6 + 0.4 * Math.max(beat(k), Math.exp(-7 * (T - t)))); u.light(k, seg(T, t, t + 0.12)); }; held(5, MAPS); held(2, CLAUDE); held(4, KB); held(7, IN - 5);
      const seat = (n) => R.on(...SEAT[n]);
      // Google Maps slams down on its point
      const m = seat("maps"); maps.drop(T, MAPS, m, 4.2, { fall: 0.3, bounce: 0.12 }); maps.o.position.y += joy(5) + jolt(T, KB, 0.3); maps.o.scale.multiplyScalar(T < MAPS ? mix(0.3, 1, seg(T, MAPS - 0.3, MAPS - 0.05)) : 1); R.ground(maps, m[1]); maps.o.rotation.set(0, 0.1 * Math.sin(T * 1.8), 0.04 * Math.sin(T * 2.6)); maps.u.talk(T, 1);
      // out of the window: the jam
      const w = E.back(1.2)(seg(T, JAM - 0.15, JAM + 0.3)) * (1 - seg(T, CLAUDE - 0.3, CLAUDE + 0.05, E.in2)); win.visible = w > 0.01; win.position.set(X - 2.7, -7.2 * (1 - w), Z - 10.2); win.scale.setScalar(0.95); win.rotation.y = 0.12; win.userData.run(T);
      // the clock turns its hands back a little, gets thumped on the head, and learns what Sunday is
      const s = seat("clock"); c.show(true); const th = thumps.reduce((v, t) => Math.max(v, tap(T, t, 0.05)), 0); c.at(s[0], s[1] + joy(7) + jolt(T, MAPS, 0.55), s[2], -0.05 * th); R.ground(c, s[1]); c.u.snooze(th); c.u.talk(T); c.u.sign(1 - seg(T, MAPS + 0.05, MAPS + 0.3, E.in2), 0);
      c.u.time(mix(7, 6 + 40 / 60, E.io2(seg(T, BACK, BACK + 0.75)))); c.u.sink(0.14 * (1 - seg(T, MAPS, MAPS + 0.3)) + 0.12 * th); c.u.hammer(0.18 * Math.sin(T * 3)); if (beat(7) > 0.2) c.u.ring(T, 1); c.o.rotation.set(0, -0.12 + 0.05 * Math.sin(T * 1.7), 0.03 * Math.sin(T * 2.3) - 0.14 * seg(T, JAM, JAM + 0.2) * (1 - seg(T, BACK, BACK + 0.3)) - 0.16 * seg(T, PAGE, PAGE + 0.2) * (1 - seg(T, SONG - 0.2, SONG)));
      // Claude, one neat hop; it only counts
      const cp = seat("claude"), ch = hop(T, CLAUDE - 0.42, CLAUDE, [X - 11, 0, Z - 1], cp, 2.6); cl.show(T > CLAUDE - 0.42); cl.at(ch.x, ch.y + joy(2) + jolt(T, KB, 0.3), ch.z, ch.s).sway(T, 0.1); if (T > CLAUDE) R.ground(cl, cp[1]); cl.u.talk(T, 1); cl.u.spark(T, { flares: [CLAUDE, ...SNOOZE] });
      const dp = pop(T, CLAUDE + 0.35, KB - 0.2); size(days, 0.86 * dp); days.position.set(X - 3.85, 5.55 + 0.05 * Math.sin(T * 2), Z - 1.6); days.rotation.set(0, 0.08, 0.02 * Math.sin(T * 2.2)); days.userData.mark((i) => E.back(2)(seg(T, thumps[i], thumps[i] + 0.12)));
      // Keyboard, with its calendar page
      const kp = seat("kb"), k0 = [X - 4.4, P.PIANO.TOP, Z - 1.2], away = [X - 11.5, 0, Z + 1], q = T < CLAUDE ? jumps(T, [[0, k0, 0], [CLAUDE - 0.55, away, 1.2]], 0.4) : hop(T, KB - 0.42, KB, away, kp, 2.8); kb.k = 0.5; kb.show(T < CLAUDE - 0.55 || T > KB - 0.42); kb.at(q.x, q.y + joy(4) + (T < CLAUDE ? jolt(T, MAPS, 0.5) : 0), q.z, q.s); if (T > KB) R.ground(kb, kp[1]); else if (T < CLAUDE - 1) R.ground(kb, P.PIANO.TOP); kb.o.rotation.set(0, 0.04, 0.04 * Math.sin(T * 3)); kb.u.talk(T, 1); if (T > SONG) kb.u.press(T, 1);
      const lp = pop(T, PAGE - 0.08, SONG + 1.2); size(leaf, 0.8 * lp); leaf.position.set(kp[0], kp[1] + 2.4 + joy(4), kp[2] + 0.35); leaf.rotation.set(0, 0, 0.05 * Math.sin(T * 4) + (T > PAGE ? 0.22 * Math.exp(-6 * (T - PAGE)) * Math.sin(22 * (T - PAGE)) : 0));
      // you: thrown off the key by Google Maps, then on the clock's head for the snooze button
      const top = [s[0] + 0.1, s[1] + c.u.TOP - 0.62, s[2] + 0.45], y = jumps(T, [[0, [X - 0.25, 1.45, Z - 0.25], 0], [MAPS + 0.36, [X - 1.9, P.PIANO.TOP, Z - 0.8], 1.8], [SNOOZE[0] - 0.25, top, 1.6], [KB + 0.1, [X + 0.95, P.PIANO.TOP, Z - 0.5], 1.4], [SONG - 0.1, [X + 0.95, P.PIANO.TOP, Z - 0.5], 0.4]], 0.4), on = T > SNOOZE[0] - 0.25 && T < KB - 0.3; you.k = 0.72; you.show(true); you.at(y.x, y.y + (on ? 0.26 * (1 - th) * (T > thumps[0] - 0.1 && T < thumps[8] + 0.1 ? 1 : 0) - 0.1 * th : 0) + jolt(T, song[1][1], 0.5) + jolt(T, song[3][1], 0.6), y.z, y.s - 0.15 * th); you.s.visible = !on && y.y < 1.8; R.ground(you, P.PIANO.TOP); you.u.pose(0, 0.08 * Math.sin(T * 4.4)); face(you.o, cam);
      [[MAPS, m], [CLAUDE, cp], [KB, kp]].forEach(([t, p], i) => { rings[i].position.set(p[0], P.PIANO.TOP + 0.04, p[2]); rings[i].userData.run(T, t, { from: 0.7, to: 3.6 }); }); bits.userData.run(T, MAPS, [m[0], P.PIANO.TOP + 0.2, m[2] + 0.4]);
      sing(T, SONG, R); rays.forEach((r, i) => { const t = song[3][1], x = T - t; r.userData.on(x > 0 && x < 0.5 ? E.out3(clamp(x / 0.12)) * (1 - seg(x, 0.32, 0.5)) : 0); r.position.set(s[0] + (i ? 1.3 : -1.3), s[1] + 3.85, s[2] + 0.3); });
    },
  };
}
