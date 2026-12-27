// From high above: one country, one flag. Then everybody falls, to the cities and further.
import { THREE, PAL, E, seg, mix, kf, jolt, drop, hop, shock, burst, pop, size } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";
import * as M from "./map.js";

const X = 0;
export function hook(scene) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { ASK, ONE, PIN, DIVE, FINE, CITY, THREE: ALL, MORE, DEEP, HOW, STOP } = CUE.hook, END = CUE.intro.SLAM, LAND = DIVE + 0.78;
  const p = M.path(X, [[0, { g: [0, 0.15], d: 37.5, yaw: -0.07, pitch: 0.95 }], [DIVE - 0.05, { g: [0, 0.05], d: 34.8, yaw: 0.05, pitch: 0.9 }, E.sine], [LAND, { g: [0.12, 0.0], d: 15, yaw: 0.02, pitch: 0.66 }, M.fall, { dip: 0.34 }], [DEEP - 0.08, { g: [0.12, -0.04], d: 14, yaw: -0.08, pitch: 0.64 }, E.sine], [STOP, { g: [0.02, 1.16], d: 4.9, yaw: 0.05, pitch: 1.16 }, (q) => 0.35 * E.io3(Math.min(1, q * 2.2)) + 0.65 * q], [END + 0.2, { g: [0.02, 1.16], d: 4.8, yaw: 0.05, pitch: 1.16 }]]);
  const land = add(M.country({ pit: true })), towns = add(M.cities()), sky = add(M.clouds(X, p, [[DIVE + 0.3, -0.26, 0.23, 0.135], [DIVE + 0.36, 0.26, -0.21, 0.149], [DIVE + 0.45, -0.26, -0.25, 0.113], [DIVE + 0.52, 0.26, 0.26, 0.108]])), deep = add(M.clouds(X, p, [[DEEP + 0.55, -0.31, 0.15, 0.104], [DEEP + 0.85, 0.31, -0.13, 0.115], [DEEP + 1.2, -0.31, -0.32, 0.115], [DEEP + 1.6, 0.31, 0.25, 0.104], [DEEP + 2.0, -0.31, 0.08, 0.115], [DEEP + 2.4, 0.31, -0.21, 0.127], [DEEP + 2.8, -0.29, -0.34, 0.138], [DEEP + 3.1, 0.30, 0.34, 0.138]]));
  [land, towns].forEach((o) => o.position.set(X, 0, -82));
  const cl = M.rider(X, add, O.claude(), { k: 0.5, sh: 2 }), gp = M.rider(X, add, O.chatgpt(), { k: 0.56 }), pin = M.rider(X, add, O.pin(), { k: 0.52, sh: 1.6 }), you = M.rider(X, add, O.cursor(), { k: 0.66, sh: 1.1 }), gam = O.gamma(), post = O.plank("", { w: 0.2, h: 0.2 });
  // the country's sign, at its far coast
  const board = add(new THREE.Group()); board.add(gam); gam.scale.setScalar(0.5); board.position.set(X - 1.95, M.TOP, -82 - 2.3);
  const F = ["1", "2", "3"].map((t) => add(M.flag(t, { m: "lav" }))), r1 = add(shock(PAL.lav)), r2 = add(shock(PAL.line)), b1 = add(burst(18, 4, { size: 0.14, speed: 6, up: 3, colors: [PAL.white, PAL.lav] }));
  return { root, from: -1, to: END, shakes: [[ONE, 0.5], [PIN, 0.7], [LAND - 0.12, 0.7], [CITY[0], 0.35], [CITY[1], 0.35]], quick: [[ONE - 0.16, ONE + 0.05, 3], [PIN - 0.16, PIN + 0.05, 4]], views: p.views,
    update(now) {
      const T = Math.min(now, STOP + 0.03), c = p.at(T), air = seg(T, DIVE - 0.02, DIVE + 0.14, E.out2) * (1 - seg(T, LAND - 0.24, LAND - 0.02, E.in2)), down = seg(T, DEEP - 0.1, DEEP + 0.35, E.sine), w = Math.sin(T * 9), lv = seg(T, DIVE + 0.1, LAND), sink = seg(T, DIVE - 0.1, DIVE + 0.16);
      const hole = seg(T, DEEP + 0.02, STOP - 0.2); land.userData.open(hole); scene.userData.grid.visible = hole <= 0; land.userData.dusk(0); land.userData.calm(Math.max(M.calm(T, DIVE, LAND), M.calm(T, DEEP, 99))); land.userData.sink(sink, 0.85 * c.pitch); sky.userData.run(T, LAND + 0.4); deep.visible = T > DEEP; if (deep.visible) deep.userData.run(T);
      towns.userData.grow(T, CITY, c.pitch); const gone = seg(T, DEEP - 0.12, DEEP + 0.16, E.in2); towns.position.y = -1.6 * gone; towns.visible = gone < 1; // the big things go into the ground, the small ones will come out of it
      // Gamma stands on its country, and waves the first sentence along
      board.visible = sink < 1; board.scale.setScalar(Math.max(0.001, 1 - E.in2(sink))); board.rotation.set(-0.55, 0.06 * Math.sin(T * 1.6), 0.03 * Math.sin(T * 2.2)); board.position.y = M.TOP + 0.05 + jolt(T, 0.62, 0.35) + jolt(T, ONE, 0.2) + jolt(T, PIN, 0.3); gam.userData.float(T);
      // flags: one for the country, two for the cities
      const spots = [M.FIRST, [M.CITY[0][0] - 0.62, M.CITY[0][1] - 0.35], [M.CITY[1][0] + 0.28, M.CITY[1][1] - 0.42]];
      F.forEach((f, i) => { const t = [ONE, CITY[0] + 0.02, CITY[1] + 0.02][i], k = c.k * (i ? 0.72 : mix(1.02, 0.62, lv)), y = f.userData.plant(T, t, k, 0.5 * c.pitch, jolt(T, ALL, 0.5, 0.4) + (i ? 0 : jolt(T, PIN, 0.3))); f.position.set(X + spots[i][0], M.TOP + y + (i ? [0, 2.0, 1.2][i] * M.CK : 0) - 2.4 * gone, -82 + spots[i][1]); if (gone >= 1) f.visible = false; });
      r1.position.set(X + spots[0][0], M.TOP + 0.03, -82 + spots[0][1]); r1.userData.run(T, ONE, { to: 2.4 }); b1.userData.run(T, ONE, [X + spots[0][0], M.TOP + 0.2, -82 + spots[0][1]]);
      // Claude asks, politely; it falls straight and calm
      const off = down; cl.put(c, [-2.45, jolt(T, 0.25, 0.5, 0.42) + jolt(T, ASK, 0.75, 0.42) + jolt(T, PIN, 0.3) + 2.1 * air + 0.1 * w * air + 9 * off, mix(2.0, 2.2, lv)], { lean: 0.04 * Math.sin(T * 2.4), yaw: 0.12 * Math.sin(T * 1.5), k: mix(0.5, 0.36, lv) }); cl.show(off < 1); cl.u.talk(T, 1); cl.u.spark(T, { flares: [ASK, ALL] });
      // ChatGPT: sure on the ground, not so sure in the air
      const tum = 0.32 * Math.sin((T - DIVE) * 7) * air + (0.24 * Math.sin((T - DEEP) * 5.2) - 0.12) * down, gx = mix(mix(1.25, 0.9, seg(T, DIVE, LAND)), 0.15, down), gz = mix(mix(2.05, 2.2, lv), 1.2, down);
      const gy = jolt(T, ONE - 0.3, 1.5, 0.34) + jolt(T, PIN, 0.55) + 2.5 * air + jolt(T, FINE, 0.5) + jolt(T, CITY[0], 0.45) + jolt(T, CITY[1], 0.45) + (1.7 + 0.35 * Math.sin((T - DEEP) * 4.1)) * down;
      gp.put(c, [gx, gy, gz], { k: mix(mix(0.56, 0.42, lv), 0.66, down), lean: tum + 0.04 * Math.sin(T * 2), yaw: 0.16 * Math.sin(T * 1.3) + 0.3 * Math.sin((T - DEEP) * 3.4) * down, s: 0.12 * air + 0.06 * down, tilt: mix(0.72, 0.95, down), shade: 1 - down }); gp.u.talk(T, 1); gp.u.turn(T, [ONE, ALL]);
      // the pin: slams down, then falls on its point, ahead of everybody
      const d = drop(T, PIN, 9, { fall: 0.24, bounce: 0.12 }), lead = seg(T, MORE - 0.1, MORE + 0.15), px = mix(mix(-0.55, -0.75, seg(T, DIVE, LAND)), -2.55, down), py = d.y + 1.5 * air + jolt(T, MORE, 0.6, 0.36) + (-0.3 + 0.12 * Math.sin(T * 6)) * down, pz = mix(2.15, 1.6, down);
      pin.show(T > PIN - 0.24); pin.put(c, [px, py, pz], { s: d.s + 0.1 * air, lean: 0.1 * Math.sin(T * 2.1) + 0.16 * lead * (1 - down) - 0.12 * down, shade: 1 - down, yaw: 0.1 * Math.sin(T * 1.8), k: mix(0.52, mix(0.42, 0.55, down), lv) }); pin.u.talk(T, 1);
      r2.position.set(X + c.x - 0.55 * c.k, M.TOP + 0.03, -82 + c.z + 2.5 * c.k); r2.userData.run(T, PIN, { from: 0.4 * c.k, to: 4 * c.k });
      // you: on the first letter, then in free fall, then hanging on to ChatGPT
      const hang = down, y0 = 1.05 / 1.03, yy = mix(y0 + jolt(T, ASK, 0.5) + jolt(T, ONE, 0.6) + jolt(T, PIN, 0.6), 0, seg(T, DIVE + 0.1, LAND - 0.1)) + 3.1 * air, yx = mix(3.0, 2.35, seg(T, DIVE + 0.1, LAND - 0.15, E.io2)), yz = mix(-0.95, 0.5, seg(T, DIVE, LAND));
      you.put(c, [mix(yx, gx + 1.18, hang), mix(yy * 0.92 + 0.35 * (1 - lv) + jolt(T, ALL, 0.6), gy - 0.55 + 0.12 * Math.sin(T * 8), hang), mix(yz, gz + 0.5, hang)], { tilt: 0.8, shade: 1 - down }); you.u.pose(0.1 * air + 0.14 * hang, 0.1 * Math.sin(T * 5) + 0.5 * Math.sin(T * 8) * air + (0.5 + 0.25 * Math.sin(T * 7)) * hang);
    },
  };
}
