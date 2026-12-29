// The robot wants all twelve at once. You pull it off by one leg, and only what helps stays lit.
import { THREE, PAL, E, seg, mix, clamp, hop, jumps, jolt, face, shock, burst, actor, arc, blob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { theRoom, tap, HOME } from "./room.js";
import { SEAT, band } from "./f-ideas.js";
import { CUE, TUNE } from "./script.js";

export function crash(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { RUN, JUMP, HIT, LEG, PULL, DARK, TUNE: SONG } = CUE.crash, END = CUE.things.IN + 0.62, X = HOME[0], Z = HOME[2], KEEP = [5, 2, 4, 7];
  const maps = actor(add, O.pin(), { k: 0.46, sh: 1.6 }), cl = actor(add, O.claude(), { k: 0.44, sh: 1.8 }), bot = add(O.robot()), bsh = add(blob(3.4, 1.6, 0.4)), rings = [0, 1].map(() => add(shock(PAL.white))), bits = add(burst(54, 21, { size: 0.24, speed: 13, up: 7, life: 1.4, colors: [PAL.white, PAL.black, PAL.lav, PAL.brick] })), puffs = [-5, 0, 5].map((x, i) => { const d = add(P.dust(12, i * 9, 3)); d.position.set(X + x, 0.2, Z + 0.4); return d; }), sing = band(add);
  return { root, from: RUN, to: END, shakes: [[HIT, 1.0], [PULL + 0.75, 0.3]], quick: [[JUMP, HIT + 0.06, 4]],
    views: [[RUN + 0.5, { look: [X - 1.4, 3.4, Z - 2], d: 50, yaw: -0.16, pitch: 0.24 }, E.io3], [JUMP, { look: [X - 1.0, 3.4, Z - 2], d: 50, yaw: -0.06, pitch: 0.26 }, E.sine], [HIT + 0.05, { look: [X + 0.1, 2.6, Z - 3], d: 60, yaw: 0.05, pitch: 0.42 }, E.io2], [LEG - 0.3, { look: [X + 0.1, 2.5, Z - 3], d: 57, yaw: 0.12, pitch: 0.4 }, E.sine], [LEG + 0.25, { look: [X - 1.2, 2.9, Z - 2], d: 46, yaw: 0.1, pitch: 0.3 }, E.io3], [DARK - 0.2, { look: [X - 1.1, 2.8, Z - 2], d: 48, yaw: 0.0, pitch: 0.3 }, E.sine], [DARK + 0.4, { look: [X - 0.7, 3.2, Z - 2], d: 47, yaw: -0.05, pitch: 0.24 }, E.io2], [CUE.things.IN - 0.02, { look: [X - 0.7, 3.2, Z - 2], d: 45, yaw: -0.12, pitch: 0.22 }, E.sine]],
    update(T) {
      const R = theRoom(), { clock: c, kb, you, u } = R; R.clear(); const song = TUNE(SONG), at = (k) => song.find(([q]) => q === k)[1], beat = (k) => tap(T, at(k), 0.16), go = seg(T, END - 0.62, END - 0.2, E.in3);
      R.piano.position.y = 0;
      for (let i = 0; i < 12; i += 1) { const keep = KEEP.includes(i), off = seg(T, DARK, DARK + 0.35, E.io2), hit = T > HIT - 0.02; if (keep) { u.light(i, 1); u.press(i, T < HIT ? 0.6 : T < DARK ? 1 : 0.6 + 0.4 * beat(i)); } else { u.light(i, hit ? seg(T, HIT, HIT + 0.14) * (1 - off) : 0); u.press(i, hit ? 1 - off : 0); } }
      // everybody is thrown onto the rail behind the keys, and comes back when it's over
      const rail = P.PIANO.H, fly = (a, name, i, k, extra = 0) => { const k0 = SEAT[name], from = R.on(...k0), spot = i === 3 ? [X + 6.2, 0, Z + 1.9] : [X + [-5.4, -1.4, 2.3][i], rail, Z - 8.7], back = DARK + 0.12 + 0.08 * i, q = jumps(T, [[0, from, 0], [HIT + 0.62, spot, 3.0], [back + 0.36, from, 1.8]], T < DARK - 0.2 ? 0.6 : 0.36), air = clamp((T - HIT) / 0.6), idle = jolt(T, RUN + 0.1 + 0.05 * i, 0.3); a.show(true); a.at(q.x, q.y + idle + jolt(T, at(k0[0]) + 0.02, 0.8, 0.36) + extra, q.z, q.s); R.ground(a, T > HIT + 0.3 && T < back + 0.2 ? spot[1] : P.PIANO.TOP); a.s.visible = q.y < 3.4; a.o.rotation.set(0, 0.1 * Math.sin(T * 1.8 + i), 0.04 * Math.sin(T * 2.5 + i) + (air < 1 && air > 0 ? (i % 2 ? 1 : -1) * 0.5 * Math.sin(Math.PI * air) : 0)); return q; };
      fly(maps, "maps", 1); fly(cl, "claude", 0); kb.k = 0.5; fly(kb, "kb", 2); fly(c, "clock", 3); cl.u.spark(T, { flares: [HIT, at(2)] }); if (T > HIT && T < HIT + 0.6) kb.u.press(T, 1); c.u.time(6 + 40 / 60); c.u.ring(T, (T > HIT && T < HIT + 0.5) || beat(7) > 0.2 ? 1 : 0);
      // the robot: marches in, takes off, and lands flat on its front across the keys
      const K = 1.65, lie = [X - 2.6, P.PIANO.TOP + 0.3, Z - 2.2], gone = seg(T, PULL, PULL + 0.75, E.in2), b = bot.userData; bot.scale.setScalar(K); bot.visible = T < PULL + 0.9; bsh.visible = T < HIT;
      if (T < JUMP) { const p = seg(T, RUN, JUMP); bot.position.set(mix(X - 13, X - 6.6, p), 0, Z + 2.4); bot.rotation.set(0, 0.75, 0); b.walk(T, 1, 15); b.arms(1.6 + 0.8 * Math.sin(T * 9), 1.6 - 0.8 * Math.sin(T * 9)); b.reach(0); b.wind(T, 2.4); bsh.position.set(bot.position.x, 0.02, bot.position.z); }
      else { const p = clamp((T - JUMP) / (HIT - JUMP)), a = arc(p, [X - 6.6, 0, Z + 2.4], lie, 2.0), bump = jolt(T, HIT + 0.02, 0.6, 0.4) + jolt(T, HIT + 0.42, 0.25, 0.26); bot.position.set(a[0] - 12.5 * gone, a[1] + bump - 3.4 * seg(T, PULL + 0.45, PULL + 0.75, E.in2), a[2] + 0.6 * gone); const turn = E.io2(p); bot.rotation.set(-0.35 * turn + 0.5 * gone, 0.75 * (1 - turn) , -Math.PI / 2 * turn - 0.1 * gone); b.walk(T, T > HIT && T < LEG ? 0.7 : 0, 16); b.arms(2.7, 2.7); b.reach(0); b.wind(T, T > HIT ? 0.25 : 2.4); bsh.position.set(bot.position.x, 0.02, bot.position.z); }
      b.talk(T, 1); bsh.scale.setScalar(1);
      // you take it by one leg
      const foot = [lie[0] - 0.5, P.PIANO.TOP, Z - 0.7], cs = R.on(...SEAT.clock), start = [cs[0] + 0.1, cs[1] + c.u.TOP - 0.62, cs[2] + 0.45], y = jumps(T, [[0, start, 0], [HIT + 0.55, [X + 2.4, 0, Z + 2.4], 2.2], [LEG + 0.1, [foot[0], foot[1], foot[2]], 2.0], [PULL + 0.7, [X - 2.4, P.PIANO.TOP, Z - 0.6], 0.6], [DARK + 0.95, start, 2.6]], T < LEG - 0.5 ? 0.5 : 0.45); you.k = 0.8; you.show(true); const tug = T > LEG + 0.1 && T < PULL ? 0.22 * Math.sin((T - LEG) * 16) : 0; you.at(y.x + tug - 2.4 * Math.sin(Math.PI * seg(T, PULL, PULL + 0.7)), y.y + (T > DARK + 0.95 ? jolt(T, at(7) + 0.02, 0.8, 0.36) : 0) + jolt(T, at(5), 0.35), y.z, y.s); you.s.visible = T > HIT + 0.5 && y.y < 2.5; if (T > LEG) R.ground(you, P.PIANO.TOP); you.u.pose(0, 0.08 * Math.sin(T * 4) + (T > LEG && T < PULL + 0.5 ? 0.4 : 0)); face(you.o, cam);
      rings.forEach((r, i) => { r.position.set(X, 0.05 + i * 0.02, Z - 3.5); r.userData.run(T, HIT + 0.07 * i, { from: 5, to: 15 + 3 * i, dur: 0.7 }); }); bits.userData.run(T, HIT, [X - 0.4, P.PIANO.TOP + 0.3, Z - 1.6]); puffs.forEach((d, i) => d.userData.run(T, HIT + 0.03 * i, 1.4)); sing(T, SONG, R);
    },
  };
}
