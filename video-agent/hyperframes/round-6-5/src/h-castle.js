// The payoff: the robot has something even better. The pin shakes its head once.
import { THREE, PAL, E, seg, mix, kf, actor, face, jolt, shock } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [230, 0, -82], c = CUE.castle, BACK = -1.4;
export function castle(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), look = (x, y, z) => [B[0] + x, B[1] + y, B[2] + z];
  const ca = add(P.castle()), cl = add(P.sheetOver()), hs = add(O.blob(7.6, 2.6, 0.42)), flat = add(O.blob(8.2, 7.6, 0.5)), bot = actor(add, P.sureRobot(), { k: 0.68, sh: 1.7 }), pin = actor(add, O.pin(), { k: 0.5, sh: 1.5 }), you = actor(add, O.cursor(), { k: 0.58, sh: 1.1, deep: 0.55, dz: 0.05 }), bag = actor(add, P.suitcase(), { k: 0.36, sh: 0.9 });
  const ring = add(shock(PAL.white)), dust = add(P.dustRing(5.7, 5.0, 32, 8, 1.3)), puff = add(P.dustRing(1.1, 1.3, 9, 19, 0.8)); ca.position.z = cl.position.z = BACK; hs.position.set(0, 0.012, BACK + 0.4); flat.position.set(0, 0.011, BACK + 2.4); dust.position.z = BACK + 2.4; puff.position.set(0, 0.1, BACK + 0.9); ring.position.set(0, 0.03, BACK + 2.4);
  return { root, from: c.IN - 0.1, to: c.OUT + 0.3, shakes: [[c.PULL + 0.5, 0.2], [c.LAND, 1.0]], quick: [[c.LAND - 0.25, c.LAND + 0.05, 5]],
    views: [[c.IN + 0.42, { look: look(-0.05, 2.7, 0), d: 34, yaw: 0.16, pitch: 0.09 }, E.io4], [c.PULL, { look: look(-0.05, 2.7, 0), d: 33.5, yaw: 0.05, pitch: 0.1 }, E.sine], [c.FALL, { look: look(0, 2.65, 0), d: 34, yaw: -0.08, pitch: 0.13 }, E.sine], [c.LAND, { look: look(0, 2.2, 0.2), d: 35, yaw: -0.04, pitch: 0.3 }, E.io2], [c.OUT, { look: look(0, 1.4, 0.4), d: 33, yaw: 0, pitch: 0.55 }, E.io2]],
    update(T) {
      const go = 9 * seg(T, c.OUT - 0.16, c.OUT + 0.1, E.in3); root.position.y = B[1] - go;
      const pu = seg(T, c.PULL, c.PULL + 0.75), x = T - c.LAND, q = T < c.FALL ? 0.03 * seg(T, c.NO, c.FALL) * (1 + Math.sin((T - c.NO) * 14)) : (Math.PI / 2) * mix(0.02, 1, seg(T, c.FALL, c.LAND, (p) => p ** 2.4)); cl.userData.pull(pu, T); ca.visible = T > c.PULL - 0.05; ca.userData.fall(q - (x > 0 ? 0.045 * Math.exp(-7 * x) * Math.abs(Math.sin(15 * x)) : 0));
      const down = seg(T, c.FALL + 0.3, c.LAND); hs.material.opacity = 0.42 * (1 - down); flat.visible = down > 0; flat.material.opacity = 0.5 * down; dust.userData.run(T, c.LAND, 1.3); puff.userData.run(T, c.LAND, 0.8); ring.userData.run(T, c.LAND, { from: 3.3, to: 9.5, dur: 0.7 });
      // the robot has the corner of the sheet in its hands
      bot.at(mix(-2.7, -3.35, seg(T, c.PULL, c.PULL + 0.2, E.out2)), jolt(T, c.IN + 0.8, 0.3) + jolt(T, c.PULL + 0.4, 0.45) + jolt(T, c.LAND, 0.3), 1.3); bot.o.rotation.set(0, 0.35, 0.03 * Math.sin(T * 3) + 0.2 * jolt(T, c.PULL - 0.05, 1, 0.3)); bot.u.talk(T, 1); const up = T < c.PULL ? 1.0 + 0.2 * Math.sin(T * 8) : T < c.LAND ? 2.7 : mix(2.7, 0.35, seg(T, c.LAND + 0.2, c.LAND + 0.45)); bot.u.arms(up, up); bot.u.wind(T, 0.8); bot.u.sure(T, 1); bot.u.look(T > c.NO ? 0.55 : 0.2, 0);
      // the pin: one slow shake of the head, and a step to the side
      const side = c.FALL + 0.08; if (T < side) pin.at(2.35, jolt(T, c.PULL + 0.3, 0.25), 1.7); else pin.hop(T, side, side + 0.42, [2.35, 0, 1.7], [2.75, 0, 1.3], 1.2); pin.o.position.y += jolt(T, c.LAND, 0.35); pin.u.talk(T, 1); pin.o.rotation.set(0, kf(T, [c.NO - 0.04, 0], [c.NO + 0.12, -0.75, E.io2], [c.NO + 0.32, 0.75, E.io2], [c.NO + 0.5, 0, E.io2]), 0.03 * Math.sin(T * 2.6));
      // you: suitcase again, right in the gate
      const Z = BACK + 0.85; you.walk(T, [[c.IN, [0.7, 0, 1.6]], [c.PULL + 0.55, [0.08, 0, Z], 0.9]], 0.4); you.o.position.y += jolt(T, c.LAND, 0.14, 0.25); you.u.pose(0, T < c.LAND ? 0.08 * Math.sin(T * 5) : 0.18 * Math.sin((T - c.LAND) * 7) * Math.exp(-(T - c.LAND))); face(you.o, cam);
      bag.at(you.o.position.x + 0.3, jolt(T, c.PULL + 0.55, 0.12), you.o.position.z + 0.42).sway(T, -0.25, 1); bag.o.rotation.z = 0;
    },
  };
}
