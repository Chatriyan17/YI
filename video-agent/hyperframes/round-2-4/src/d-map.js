// The same country again, and this time all the way down: the duel, five streets, eight flags, one tiny house, and a lamp in each.
import { THREE, PAL, E, seg, mix, clamp, jolt, drop, jumps, shock, burst, pop, size, tint, hop } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";
import * as M from "./map.js";

const X = 84;
export function streets(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), C = CUE.map, { IN, WHO, FLAGS, FINAL, NOW, DIVE, GO, PINS, UP, EIGHT, DOWN, TINY, CLOSE, DOOR, WANT, DONE, DUSK, LAMPS, OUT } = C, LAND = DIVE + 0.85, ST = (i) => [(M.LANE[i].x - 0.25) * M.SK, M.SZ + (M.LANE[i].z + 0.55) * M.SK], near = 31.5 * M.SK, HM = [(M.HX(3) - 0.15) * M.SK, M.SZ + M.LANE[3].z * M.SK], HOME = 3;
  const lane = (i, t, dt, o = {}) => [t, { g: ST(i), d: near, yaw: 0.05 * M.LANE[i].s, pitch: 0.5, ...o }, dt];
  const p = M.path(X, [
    [IN + 0.42, { g: [0, 0.2], d: 33.5, yaw: 0.12, pitch: 0.78 }], [DIVE - 0.05, { g: [0, 0.1], d: 31.5, yaw: -0.06, pitch: 0.74 }, E.sine],
    [...lane(0, LAND, M.fall), { dip: 0.45 }], lane(0, GO[1], E.sine, { yaw: -0.02 }), lane(1, GO[1] + 0.5, E.io3), lane(1, GO[2], E.sine, { yaw: 0.0 }), lane(2, GO[2] + 0.5, E.io3), lane(2, GO[3], E.sine), lane(3, GO[3] + 0.5, E.io3), lane(3, GO[4], E.sine), lane(4, GO[4] + 0.5, E.io3), lane(4, UP, E.sine, { yaw: 0.02 }),
    [EIGHT + 0.02, { g: [0, 0.85], d: 32, yaw: 0.04, pitch: 0.98 }, M.fall], [DOWN, { g: [0, 0.85], d: 31.4, yaw: -0.02, pitch: 0.96 }, E.sine],
    [DOWN + 0.62, { g: [HM[0] - 0.05, HM[1] + 0.05], d: 6.6, yaw: -0.05, pitch: 0.55 }, M.fall], [CLOSE, { g: [HM[0] - 0.05, HM[1] + 0.06], d: 6.1, yaw: 0.05, pitch: 0.52 }, E.sine],
    [CLOSE + 0.6, { g: [HM[0] - 0.075, HM[1] + 0.13], d: 24 * M.SK, yaw: 0.02, pitch: 0.3 }, M.fall], [DUSK, { g: [HM[0] - 0.09, HM[1] + 0.13], d: 22.5 * M.SK, yaw: -0.1, pitch: 0.3 }, E.sine],
    [DUSK + 0.95, { g: [0.0, 2.68], d: 11, yaw: 0.05, pitch: 0.66 }, E.io3], [OUT, { g: [0.0, 2.68], d: 10.6, yaw: -0.06, pitch: 0.64 }, E.sine]]);
  const land = add(M.country()), towns = add(M.cities()), low = add(M.streets()), L3 = low.userData, sky = add(M.clouds(X, p, [[DIVE + 0.26, -0.26, 0.21, 0.135], [DIVE + 0.34, 0.26, -0.21, 0.135], [DIVE + 0.44, -0.26, -0.23, 0.122], [DIVE + 0.5, 0.26, 0.23, 0.113], [DIVE + 0.58, -0.26, 0.04, 0.108]]));
  land.position.set(X, 0, -82); towns.position.copy(land.position); low.position.x = X; low.position.z = -82 + M.SZ;
  const three = ["1", "2", "3"].map((t) => add(M.flag(t, { m: "lav" }))), five = [4, 5, 6, 7, 8].map((t) => add(M.flag(String(t), { m: "black" })));
  const gp = M.rider(X, add, O.chatgpt(), { k: 0.56 }), pin = M.rider(X, add, O.pin(), { k: 0.55, sh: 1.6 }), you = M.rider(X, add, O.cursor(), { k: 0.62, sh: 1.1 });
  const who = new THREE.Group(); low.add(who); const some = O.cursor("#F3EFF2"), ok = O.badge("check", 0.42); who.add(some, ok); ok.position.set(0.85, 1.55, 0.2);
  const rings = PINS.map(() => { const r = shock(PAL.lav); low.add(r); return r; }), big = add(shock(PAL.lav)), joy = burst(26, 9, { size: 0.12, speed: 4.5, up: 3, colors: [PAL.lav, PAL.white, PAL.brick] }); low.add(joy);
  const local = (i, z = 0) => [M.HX(i), M.LANE[i].z + z];
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [...FLAGS.map((t) => [t, 0.3]), [LAND - 0.12, 0.7], ...PINS.map((t) => [t, 0.4]), [EIGHT, 0.6], [DOWN + 0.5, 0.35]], quick: [[FLAGS[0] - 0.15, FLAGS[2] + 0.04, 3]], views: p.views,
    update(T) {
      const c = p.at(T), go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), eve = seg(T, DUSK, DUSK + 1.0, E.sine) * (1 - seg(T, OUT - 0.25, OUT + 0.1)); scene.userData.dusk(eve); root.position.y = -8 * go;
      land.userData.sink(1, 0); land.userData.dusk(eve); land.userData.calm(Math.max(M.calm(T, DIVE, LAND), M.calm(T, UP, EIGHT + 0.05), M.calm(T, DOWN, DOWN + 0.55))); L3.dusk(eve); const tuck = seg(T, CLOSE, CLOSE + 0.35) * (1 - seg(T, DUSK + 0.2, DUSK + 0.8)); sky.userData.run(T, LAND + 0.2); towns.userData.grow(T, [IN - 1, IN - 1], T < LAND ? c.pitch : 0.6); const gone = T > DOWN - 0.1 ? seg(T, DOWN - 0.1, DOWN + 0.14, E.in2) : T > UP ? 1 - seg(T, EIGHT - 0.2, EIGHT + 0.06, E.out2) : seg(T, DIVE - 0.1, DIVE + 0.16, E.in2); towns.position.y = -1.6 * gone; towns.visible = gone < 1;
      L3.grow(T, [LAND, ...GO.slice(1).map((t) => t + 0.5)].map((t, i) => Math.min(t, PINS[i] - 0.1)), c.pitch);
      // flags: they keep their size on screen, but never outgrow their street
      const spots = [M.FIRST, [M.CITY[0][0] - 0.62, M.CITY[0][1] - 0.35], [M.CITY[1][0] + 0.28, M.CITY[1][1] - 0.42]], wave = (n) => jolt(T, EIGHT + 0.12 + 0.07 * n, 0.8, 0.36), sm = Math.min(c.k, 1);
      three.forEach((f, i) => { const y = f.userData.plant(T, FLAGS[i], Math.max(0.16, sm * (T < DIVE + 0.2 && c.d > 25.5 ? 0.82 : mix(0.6, 0.52, seg(T, UP, EIGHT)))), 0.5 * c.pitch, wave(i) + jolt(T, FINAL, 0.3)); f.position.set(X + spots[i][0], M.TOP + y + [0, 2.0, 1.2][i] * M.CK - 2.4 * gone, -82 + spots[i][1]); });
      five.forEach((f, i) => { const k = Math.max(M.SK * 0.92, c.k * mix(0.6, 0.5, seg(T, UP, EIGHT))) * Math.max(0.001, i === 2 ? 1 - seg(T, DOWN + 0.1, DOWN + 0.4) : 1 - seg(T, CLOSE, CLOSE + 0.3)), h = L3.H[i].h.userData.peak, y = f.userData.plant(T, PINS[i], k, 0.45 * c.pitch, wave(i + 3)), [a, , b] = M.street(...local(i)); f.position.set(X + a, M.TOP + (h - 0.12) * M.SK + y, -82 + b); rings[i].position.set(...((q) => [q[0], h, q[1]])(local(i))); rings[i].userData.run(T, PINS[i], { from: 0.5, to: 3.4 }); });
      // ChatGPT: plants three flags, leans back, misses the dive, and comes back to look at the tiny things
      const smug = seg(T, FINAL, FINAL + 0.25, E.back(1.6)) * (1 - seg(T, NOW, NOW + 0.3)), A = T < LAND, back = T > EIGHT - 0.3, leave = seg(T, CLOSE - 0.05, CLOSE + 0.22, E.in2);
      gp.show(A || (back && leave < 1)); if (A) { const f = seg(T, DIVE + 0.05, DIVE + 0.5, E.in2); gp.put(c, [-2.35 - 3.6 * f, FLAGS.reduce((v, t) => v + jolt(T, t, 0.35, 0.17), 0) + jolt(T, WHO, 0.5) + 2.5 * f, 1.9], { lean: 0.03 * Math.sin(T * 2) + 0.13 * smug + 0.8 * f, yaw: 0.2 - 0.35 * smug }); }
      else if (back) { const q = seg(T, DOWN + 0.1, DOWN + 0.62, E.io2), d = drop(T, EIGHT, 6), nod = seg(T, TINY - 0.35, TINY, E.back(1.4)); gp.put(c, [mix(-2.7, -2.4, q), d.y + 1.3 * Math.sin(Math.PI * q) + 7 * leave, mix(1.6, 0.6, q)], { s: d.s, lean: -0.05 - 0.3 * nod + 0.05 * Math.sin(T * 7) * nod, yaw: 0.45 * nod, k: mix(0.44, 0.72, q) }); }
      gp.u.talk(T, 1); gp.u.turn(T, [...FLAGS, FINAL + 0.2, TINY]);
      // the pin: waits, dives, hops from street to street, and shows what it found
      const E8 = T > UP, sL = (i) => { const [a, , b] = M.street(M.LANE[i].x + (M.LANE[i].s < 0 ? -0.55 : -0.65), M.LANE[i].z + 2.0); return [(a - c.x) / c.k, 0, (b - c.z) / c.k]; }, air = seg(T, DIVE, DIVE + 0.14) * (1 - seg(T, LAND - 0.2, LAND));
      if (T < LAND) { const q = seg(T, DIVE, LAND), a = sL(0); pin.put(c, [mix(1.35, a[0], q), jolt(T, WHO + 0.25, 0.5) + jolt(T, NOW, 0.8, 0.4) + 1.6 * air, mix(1.9, a[2], q)], { lean: 0.05 * Math.sin(T * 2.2) - 0.3 * seg(T, NOW, NOW + 0.15) * (1 - q), s: 0.1 * air, k: mix(0.55, 0.42, q) }); }
      else if (!E8) { const stops = M.LANE.map((_, i) => [i ? GO[i] + 0.46 : LAND, sL(i), 1.6]), j = jumps(T, stops, 0.42); pin.put(c, [j.x, j.y + PINS.reduce((v, t) => v + jolt(T, t, 0.35), 0), j.z], { s: j.s, k: 0.42, lean: 0.05 * Math.sin(T * 2.2) }); }
      else { const q = seg(T, UP, EIGHT, E.io2), h = seg(T, CLOSE - 0.1, CLOSE + 0.2, E.in2); const d2 = seg(T, DOWN + 0.05, DOWN + 0.6, E.io2); pin.show(h < 1 && T < CLOSE + 0.2); if (T < CLOSE + 0.2) pin.put(c, [mix(mix(-0.6, 1.95, q), 2.0, d2), 2.4 * Math.sin(Math.PI * q) + jolt(T, EIGHT + 0.1, 0.9, 0.4) + jolt(T, EIGHT + 0.5, 0.6, 0.36) + 8 * h, mix(2.0, mix(1.7, 1.7, d2), q)], { k: mix(0.42, mix(0.44, 0.5, d2), q), lean: 0.08 * Math.sin(T * 3), s: jolt(T, EIGHT, 0.2, 0.2) }); }
      if (T < UP) pin.show(true); pin.u.talk(T, 1);
      big.position.set(X, M.TOP + 0.04, -82 + 0.6); big.userData.run(T, EIGHT + 0.1, { from: 1, to: 3.4, o: 0.6 });
      if (tuck > 0) { const k = 1 - 0.999 * tuck; L3.H[4].si.scale.multiplyScalar(k); L3.H[2].si.scale.multiplyScalar(k); L3.own[2].forEach((b) => b.scale.multiplyScalar(k)); }
      // somebody lives here: the door opens, out they run, and the roof is just the colour they wanted
      const hh = L3.H[HOME], open = seg(T, DOOR, DOOR + 0.3, E.back(1.3)), run = seg(T, WANT - 0.1, WANT + 0.5, E.io2), hx = M.HX(HOME), hz = M.LANE[HOME].z, cheer = T > DONE ? Math.abs(Math.sin((T - DONE) * 8)) * Math.exp(-0.35 * (T - DONE)) : 0;
      M.LANE.forEach((_, i) => L3.H[i].h.userData.door(i === HOME ? open : 0)); who.visible = T > DOOR; who.position.set(hx + mix(-0.5, -0.05, run), 0.02 + 0.55 * Math.abs(Math.sin(run * Math.PI * 2)) + 0.75 * cheer, hz + mix(0.45, 2.25, run)); some.scale.setScalar(mix(0.42, 0.62, run)); some.userData.pose(0, 0.12 * Math.sin(T * 6)); some.rotation.x = -0.5 * c.pitch; size(ok, pop(T, DONE)); ok.rotation.x = -0.5 * c.pitch; ok.position.y = 1.5 + 0.1 * Math.sin(T * 5);
      const paint = seg(T, PINS[HOME] + 0.02, PINS[HOME] + 0.3, E.sine), u = hh.h.userData; tint(u.roof.color, "#1D191E", "#A083C2", paint); tint(u.wall.color, "#F3EFF2", "#EADFF2", paint);
      joy.userData.run(T, DONE, [hx + 0.2, 1.3, hz + 2.2]);
      // evening: you hop from roof to roof and put the lamps on, one after the other
      M.LANE.forEach((_, i) => { const v = seg(T, LAMPS[i], LAMPS[i] + 0.22, E.out2); L3.H[i].h.userData.lamp(v, eve); const s = 1 + 0.1 * Math.exp(-7 * Math.max(0, T - LAMPS[i])) * (T > LAMPS[i] ? Math.cos(20 * (T - LAMPS[i])) : 0); L3.H[i].lot.scale.setScalar(T > LAMPS[i] ? s : 1); });
      if (T < UP) { const q = T < LAND ? seg(T, DIVE, LAND) : 1, i = GO.findLastIndex((t) => T >= t + 0.1), s = M.LANE[Math.max(0, i)].s, s0 = M.LANE[Math.max(0, i - 1)].s, m = i > 0 ? seg(T, GO[i] + 0.1, GO[i] + 0.5, E.io2) : 1, sx = mix(s0 < 0 ? 1.5 : -2.6, s < 0 ? 1.5 : -2.6, m); you.put(c, [mix(-0.45, sx, q), mix(0, 3.25, q) + 1.1 * Math.sin(Math.PI * q) * (q < 1) + (m < 1 ? 1.2 * Math.sin(Math.PI * m) : 0) + PINS.reduce((v, t) => v + jolt(T, t, 0.4), 0) + jolt(T, FLAGS[2], 0.4), mix(1.75, -0.2, q)], { k: mix(0.62, 0.5, q), shade: 1 - 0.99 * q }); }
      else if (T < DUSK) { const q = seg(T, CLOSE, CLOSE + 0.6, E.io2), e = seg(T, UP, EIGHT, E.io2); you.put(c, [mix(mix(1.5, -1.5, e), mix(0.35, -2.35, q), seg(T, DOWN, DOWN + 0.6)), mix(3.2, 0, e) + jolt(T, EIGHT + 0.2, 0.8) + jolt(T, DONE, 0.8) + jolt(T, DONE + 0.36, 0.5), mix(mix(-0.2, 0.9, e), 1.7, seg(T, DOWN, DOWN + 0.6))], { k: 0.6 }); }
      else { const roofs = LAMPS.map((t, i) => { const [a, y, b] = M.street(M.HX(i) + 0.5, M.LANE[i].z + 0.5, 3.0); return [t, [(a - c.x) / c.k, (y - M.TOP) / c.k, (b - c.z) / c.k], 1.5]; }), j = jumps(T, [[DUSK, [roofs[0][1][0], roofs[0][1][1] + 0.4, roofs[0][1][2]]], ...roofs], 0.34); you.put(c, [j.x, j.y, j.z], { k: 0.42, s: j.s, shade: 0.01 }); }
      you.u.pose(0, 0.09 * Math.sin(T * 5));
    },
  };
}
