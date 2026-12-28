// Two answers. The robot slams SYDNEY into the gap, the pin lands on the map and CANBERRA comes up out of the ground. Then the camera walks round both.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, burst, spring } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [122, 0, -82], c = CUE.capital, H = 1.0, STEP = 1.05;
export function capital(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), look = (x, y, z) => [B[0] + x, B[1] + y, B[2] + z];
  const rows = ["THE CAPITAL", "OF AUSTRALIA", "IS"].map((t) => add(P.block(t, H, { d: 1.0, k: 0.47 }))), W = rows.map((r) => r.userData.w), left = -3.0, syd = add(P.sham("SYDNEY", 1.12, { k: 0.61, shine: true, back: 1.0 })), SW = syd.userData.w, gx = left + W[2] + 0.12 + SW / 2, gap = add(P.gap(SW, H)), gl = P.glint(SW, 1.12); gl.position.set(0, 0.56, 0.06); syd.add(gl);
  const can = add(P.stone("CANBERRA", 1.45, { k: 0.66, d: 1.9 })), bot = actor(add, P.sureRobot(), { k: 0.58, sh: 1.5 }), you = actor(add, O.cursor(), { k: 0.52, sh: 1.0, deep: 0.5 }), pin = actor(add, O.pin(), { k: 0.5, sh: 1.5 }), map = add(P.carpet(5.6, 3.3)), sh = add(O.blob(6.6, 2.4, 0.4)), shs = add(O.blob(3.8, 1.9, 0.34)), shc = add(O.blob(6.0, 3.6, 0.4));
  const ring = add(shock(PAL.white)), r2 = add(shock(PAL.white)), bits = add(burst(26, 41, { size: 0.15, speed: 5, up: 4, life: 0.9, colors: ["#B4A8A7", PAL.white, "#8E8580"] })), pow = add(burst(18, 44, { size: 0.13, speed: 6, up: 2.5, life: 0.7, colors: [PAL.lav, PAL.white] }));
  const S1 = [-0.55, 0, -2.1], C1 = [1.0, 0, 1.55], M = [1.0, 0, 1.75]; map.position.set(...M); shc.position.set(C1[0], 0.03, C1[2] + 0.2);
  return { root, from: c.IN - 0.1, to: c.OUT + 0.35, shakes: [...c.ROWS.map((t) => [t, 0.4]), [c.SYD, 0.6], [c.PIN, 0.4], [c.STONE + 0.45, 0.55], [c.KNOCK, 0.3]], quick: [[c.SYD - 0.18, c.SYD + 0.02, 4]],
    views: [[c.IN + 0.42, { look: look(0, 2.2, 0), d: 31.5, yaw: -0.14, pitch: 0.1 }, E.io4], [c.GAP + 0.2, { look: look(0, 2.2, 0), d: 31, yaw: 0.0, pitch: 0.1 }, E.sine], [c.SPLIT, { look: look(0, 2.15, 0), d: 30, yaw: 0.05, pitch: 0.1 }, E.sine], [c.SPLIT + 0.5, { look: look(-0.15, 1.75, 0), d: 34.5, yaw: 0.08, pitch: 0.27 }, E.io3], [c.ROUND, { look: look(-0.15, 1.7, 0), d: 33.5, yaw: -0.04, pitch: 0.27 }, E.sine], [c.SIDE + 0.45, { look: look(0, 1.6, -0.1), d: 29, yaw: -1.78, pitch: 0.17 }, E.io2], [c.OUT, { look: look(0, 1.6, 0), d: 27, yaw: -2.02, pitch: 0.17 }, E.sine]],
    update(T) {
      const go = 9 * seg(T, c.OUT - 0.2, c.OUT + 0.06, E.in3), split = seg(T, c.SPLIT, c.SPLIT + 0.42, E.in3); root.position.y = B[1] - go;
      rows.forEach((r, i) => { const t = c.ROWS[i], p = seg(T, t - 0.26, t, E.in2), side = -1, x0 = left + W[i] / 2; let y = 0; for (let j = i + 1; j < 3; j += 1) y += STEP * seg(T, c.ROWS[j] - 0.2, c.ROWS[j], E.io2); r.visible = p > 0 && split < 1; const b = c.ROWS.reduce((v, q) => v + jolt(T, q, 0.12, 0.24), 0) + jolt(T, c.SYD, 0.2, 0.26); r.position.set(x0 + side * 6.5 * (1 - p) - 9 * split, y + b, 0); r.rotation.z = side * 0.12 * (1 - p); const s = T > t ? -0.12 * Math.exp(-9 * (T - t)) * Math.cos(21 * (T - t)) : 0; r.scale.set(1 - s * 0.4, 1 + s, 1); });
      sh.visible = T > c.ROWS[0] && split < 0.5; sh.position.set(-0.2, 0.012, 0.2); gap.position.set(gx, 0, 0.3); gap.userData.on(T, pop(T, c.IN + 0.02, c.SYD - 0.06));
      // SYDNEY comes from the right in the robot's arms, slams in, and then stands on its own two props
      const p = seg(T, c.SYD - 0.2, c.SYD, E.in3), q = seg(T, c.SPLIT + 0.02, c.SPLIT + 0.5, E.io3), x = T - c.SYD, wob = x > 0 ? 0.05 * Math.exp(-4 * x) * Math.sin(20 * x) : 0; syd.visible = T > c.SYD - 0.2; syd.position.set(mix(mix(gx + 5.5, gx, p), S1[0], q), 0.55 * Math.sin(Math.PI * q) + 0.35 * (1 - p), mix(0.55, S1[2], q)); syd.scale.setScalar(mix(1, 1.15, q) * (1 + (x > 0 ? 0.1 * Math.exp(-8 * x) * Math.cos(20 * x) : 0))); syd.rotation.set(0.02 * Math.sin(T * 3.1) * q, 0, wob + 0.12 * (1 - p)); syd.userData.props.visible = q > 0;
      shs.visible = q > 0.5; shs.position.set(S1[0], 0.012, S1[2] - 0.3); gl.userData.run(T, c.SYD + 0.08); pow.userData.run(T, c.SYD, [gx, 0.6, 0.8]);
      // the robot: proud of it, whatever it was
      bot.walk(T, [[c.IN, [2.75, 0, 1.4]], [c.GAP + 0.4, [2.75, 0, 1.4], 0.7], [c.SPLIT + 0.45, [-3.35, 0, -1.7], 1.0], [c.SIDE + 0.2, [-1.6, 0, -0.55], 0.6]], 0.4); bot.o.position.x -= 0.45 * jolt(T, c.SYD - 0.24, 1, 0.4);
      bot.o.position.y += jolt(T, c.SYD + 0.12, 0.4) + jolt(T, c.STONE + 0.45, 0.25); bot.o.rotation.set(0, T < c.SPLIT ? -0.45 : 0.4 - 2.2 * seg(T, c.ROUND, c.SIDE + 0.45, E.io2), 0.03 * Math.sin(T * 3)); bot.u.talk(T, 1); const cheer = T > c.SYD && T < c.PIN; bot.u.arms(cheer ? 2.6 : 0.5 + 0.5 * seg(T, c.STONE, c.STONE + 0.2), cheer ? 2.6 : T < c.SYD ? 1.2 : 0.5); bot.u.reach(T < c.SYD ? 0.9 : 0); bot.u.look(T > c.PIN ? 0.7 : -0.3, 0); bot.u.wind(T, 1.1); bot.u.sure(T, T > c.SYD ? 1 : 0.4);
      // the pin lands on the map, the block pushes itself up under it
      map.userData.grow(seg(T, c.PIN, c.PIN + 0.3, E.back(1.3))); const rise = seg(T, c.STONE, c.STONE + 0.45, E.io2), over = T > c.STONE + 0.45 ? 0.1 * Math.exp(-7 * (T - c.STONE - 0.45)) * Math.sin(22 * (T - c.STONE - 0.45)) : 0; can.visible = rise > 0; can.position.set(C1[0], -1.62 * (1 - rise) + over, C1[2]); shc.visible = rise > 0.05; shc.material.opacity = 0.4 * rise;
      pin.show(T > c.PIN - 0.28); P.land(pin, T, c.PIN, [C1[0] + 1.0, 0, C1[2]]); pin.o.position.y += 1.46 * rise + over + jolt(T, c.KNOCK, 0.3, 0.3); pin.sway(T, 0); pin.u.talk(T, 1); pin.s.visible = rise < 0.3 && T > c.PIN - 0.28;
      pin.o.rotation.y = -1.78 * seg(T, c.ROUND, c.SIDE + 0.45, E.io2); ring.position.set(C1[0] + 1.0, 0.04, C1[2]); ring.userData.run(T, c.PIN, { to: 4.5 }); r2.position.set(C1[0], 0.05, C1[2]); r2.userData.run(T, c.STONE + 0.45, { from: 2.2, to: 6 }); bits.userData.run(T, c.STONE + 0.1, [C1[0], 0.3, C1[2] + 1.0]);
      // you ride up on the rows, wait in the gap, and the answer throws you onto the roof. Then you test both: one wobbles, one is a rock
      const R = c.ROWS, up = STEP * R.reduce((v, t) => v + seg(T, t - 0.2, t, E.io2), 0), HOP = R[2] - 0.32, G = [gx - 0.2, 0, 1.0], ROOF = [-0.9, 3.1, 0.1]; if (T < HOP) you.at(0.9, up + R.reduce((v, t) => v + jolt(T, t - 0.05, 0.3, 0.3), 0) + jolt(T, c.IN + 0.8, 0.3), 0.4); else you.walk(T, [[HOP, [0.9, 2 * STEP - 0.05, 0.4]], [HOP + 0.34, G, 0.3], [c.SYD + 0.36, ROOF, 1.0], [c.SPLIT + 0.4, [-2.6, 0, 2.4], 0.6], [c.SIDE - 0.05, [-2.9, 0, -2.2], 0.7], [c.KNOCK, [-1.5, 1.46, 1.55], 1.1], [c.KNOCK + 0.4, [-1.5, 1.46, 1.55], 0.45]], 0.36);
      const spin = seg(T, c.SYD, c.SYD + 0.36), poke = seg(T, c.SIDE - 0.05, c.SIDE + 0.05) * Math.exp(-3.5 * Math.max(0, T - c.SIDE)) * Math.sin(16 * Math.max(0, T - c.SIDE)); syd.rotation.x += 0.1 * poke; you.s.visible = T > c.SPLIT + 0.3 || (T > HOP && T < c.SYD);
      you.u.pose(0, (T > HOP + 0.4 && T < c.SYD ? 0.2 * Math.sin(T * 4.6) : 0.08 * Math.sin(T * 5)) + (spin > 0 && spin < 1 ? Math.PI * 2 * spin : 0)); face(you.o, cam);
    },
  };
}
