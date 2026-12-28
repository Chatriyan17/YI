// The hotel: a front as tall as the stage. The pin says there's nothing here, the front falls over, and you stand exactly in its open window.
import { THREE, PAL, E, seg, mix, kf, actor, face, pop, jolt, shock, hash, burst } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [0, 0, -82], BACK = -1.6, YOU = [0.1, 0, BACK + 2.3];
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), { PIN, HERE, CREAK, FALL, LAND, KB, LEAN, SURE, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const ho = add(P.hotel()), hs = add(O.blob(7.4, 2.6, 0.42)), flat = add(O.blob(8.2, 8.6, 0.5)), you = actor(add, O.cursor(), { k: 0.62, sh: 1.1, deep: 0.55, dz: 0.05 }), bag = actor(add, P.suitcase(), { k: 0.36, sh: 0.9 }), bot = actor(add, P.sureRobot(), { k: 0.74, sh: 1.9 }), pin = actor(add, O.pin(), { k: 0.5, sh: 1.5 }), kb = actor(add, O.keyboard(), { k: 0.4, sh: 0.01 });
  const map = add(P.carpet(5.9, 3.9, [-0.06, -0.1, 2.5, 1.75])), ring = add(shock(PAL.white)), ring2 = add(shock(PAL.white)), dust = add(P.dustRing(5.7, 5.6, 34, 4, 1.3)), puff = add(P.dustRing(0.9, 1.3, 9, 9, 0.8)); ho.position.z = BACK; hs.position.set(0, 0.012, BACK + 0.4); flat.position.set(0, 0.011, BACK + 2.7); dust.position.z = BACK + 2.7; puff.position.set(0, 0.1, BACK + 2.45); map.position.set(0.05, 0, 0.95);
  const look = (x, y, z) => [B[0] + x, B[1] + y, B[2] + z];
  return { root, from: -1, to: END, shakes: [[PIN, 0.45], [LAND, 1.1], [KB, 0.25], [SURE, 0.2]], quick: [[LAND - 0.3, LAND + 0.05, 5]],
    views: [[0, { look: look(-0.05, 2.85, 0), d: 34.5, yaw: -0.1, pitch: 0.09 }], [PIN - 0.1, { look: look(0, 2.85, 0), d: 33.5, yaw: 0.02, pitch: 0.1 }, E.sine], [PIN + 0.5, { look: look(0, 2.65, 0.1), d: 36, yaw: 0.06, pitch: 0.24 }, E.io2], [CREAK, { look: look(0, 2.65, 0.1), d: 36, yaw: -0.02, pitch: 0.23 }, E.sine], [FALL, { look: look(0, 2.6, 0.1), d: 37, yaw: -0.1, pitch: 0.18 }, E.sine], [LAND - 0.05, { look: look(0, 2.5, 0.2), d: 36, yaw: -0.04, pitch: 0.26 }, E.io2], [LAND + 0.6, { look: look(-0.1, 1.05, 0.2), d: 33, yaw: 0, pitch: 0.62 }, E.io2], [LEAN - 0.1, { look: look(-0.1, 1.1, 0.1), d: 32, yaw: 0.12, pitch: 0.6 }, E.sine], [LEAN + 0.4, { look: look(-0.1, 1.5, -2.6), d: 19.5, yaw: 0.14, pitch: 0.34 }, E.io3], [STOP, { look: look(-0.1, 1.42, -2.6), d: 17.5, yaw: 0.02, pitch: 0.32 }, E.sine], [STOP + 0.12, { look: look(-0.45, 1.45, -2.6), d: 14.8, yaw: 0.02, pitch: 0.28, roll: 0.03 }, E.out3]],
    update(now) {
      const PEEK = LAND + 0.75, T = Math.min(now, STOP + 0.03); // "Stop.": everybody freezes
      // the front: a creak, a sway, and one clean fall. 2.4 = slow to start, heavy at the end
      const sw = seg(T, CREAK - 0.1, FALL, E.in2), q = T < FALL ? 0.02 * jolt(T, PIN, 1, 0.5) + 0.045 * sw * (0.6 + Math.sin((T - CREAK) * 7.5)) : (Math.PI / 2) * mix(0.018, 1, seg(T, FALL, LAND, (p) => p ** 2.4)), x = T - LAND;
      ho.userData.fall(q - (x > 0 ? 0.045 * Math.exp(-7 * x) * Math.abs(Math.sin(15 * x)) : 0)); ho.rotation.z = T < FALL ? 0.006 * Math.sin(T * 2.1) + 0.012 * sw * Math.sin((T - CREAK) * 6) : 0;
      const down = seg(T, FALL + 0.4, LAND); hs.material.opacity = 0.42 * (1 - down); flat.visible = down > 0; flat.material.opacity = 0.5 * down; flat.scale.setScalar(mix(1.25, 1, down));
      map.userData.grow(seg(T, PIN, PIN + 0.32, E.back(1.3))); ring.position.set(1.95, 0.03, 1.75); ring.userData.run(T, PIN, { to: 5 });
      dust.userData.run(T, LAND, 1.35); puff.userData.run(T, LAND, 0.8); ring2.position.set(0, 0.03, BACK + 2.7); ring2.userData.run(T, LAND, { from: 3.5, to: 10, dur: 0.7 });
      // you: you wave at the hotel, look at the pin, and don't notice a thing. After the dust you look left and right
      const glad = 1 - seg(T, PIN - 0.1, PIN + 0.1); you.at(YOU[0], jolt(T, 0.55, 0.3) * glad + jolt(T, 1.35, 0.35) * glad + jolt(T, PIN, 0.25) + jolt(T, LAND, 0.16, 0.25), YOU[2]); if (T > LEAN) you.hop(T, LEAN + 0.12, LEAN + 0.5, YOU, [0.02, 0.2, -1.75], 0.9); you.u.pose(0, T < LAND ? 0.07 * Math.sin(T * 5) + 0.18 * seg(T, HERE, HERE + 0.2) * (1 - seg(T, CREAK, CREAK + 0.3)) : 0.22 * kf(T, [LAND + 0.45, 0], [LAND + 0.6, 1, E.io2], [LAND + 1.0, 1], [LAND + 1.15, -1, E.io2], [LAND + 1.5, -1], [LAND + 1.7, 0, E.io2]) + 0.04 * Math.sin(T * 5)); face(you.o, cam);
      bag.at(YOU[0] + 0.24, jolt(T, PIN, 0.14), YOU[2] + 0.52).sway(T, -0.25, 1); bag.o.rotation.z = 0;
      // the robot presents it, then jumps out of the way
      const away = FALL + 0.12; if (T < away) bot.at(-1.95, jolt(T, 0.3, 0.35) + jolt(T, PIN, 0.3), 1.35); else bot.hop(T, away, away + 0.42, [-1.95, 0, 1.35], [-3.65, 0, 1.35], 1.3); if (T > PEEK - 0.05) bot.hop(T, PEEK, PEEK + 0.4, [-3.65, 0, 1.35], [-0.95, 0, -2.75], 0.35); bot.o.position.y += jolt(T, LAND, 0.3); bot.o.rotation.set(0, T < away ? 0.28 : mix(0.28, 0.12, seg(T, away, LAND)), 0.03 * Math.sin(T * 3)); bot.u.talk(T, 1);
      const up = T < PIN ? 2.55 + 0.16 * Math.sin(T * 11) : T < CREAK - 0.2 ? mix(2.55, 0.7, seg(T, PIN, PIN + 0.2)) : T < away ? 1.5 + 0.2 * Math.sin(T * 9) : T < LAND ? 2.7 : mix(2.7, 0.35, seg(T, LAND + 0.5, LAND + 0.8)); bot.u.arms(up, up * (T > LEAN ? 1.6 : 1)); bot.u.wind(T, 0.6); bot.u.look(T > LEAN - 0.1 ? 0.5 * seg(T, LEAN, LEAN + 0.2) : T > CREAK && T < away ? 0.5 : 0, 0);
      if (T > LEAN) bot.u.sure(T, 1); if (T > SURE) bot.u.sure(T, 1.8 * Math.exp(-4 * (T - SURE)) + 0.6);
      // the pin: it lands, points at the empty plot, gets out of the way, and comes back to ask
      const flee = FALL + 0.28; if (T < flee) P.land(pin, T, PIN, [1.95, 0, 1.75], 2.6); else if (T < PEEK + 0.05) pin.hop(T, flee, flee + 0.45, [1.95, 0, 1.75], [3.55, 0, 1.3], 1.5); else pin.hop(T, PEEK + 0.12, PEEK + 0.52, [3.55, 0, 1.3], [1.08, 0, -2.75], 0.35);
      pin.o.visible = T > PIN - 0.28; pin.u.talk(T, 1); const no = T > HERE && T < CREAK ? 0.16 * Math.sin((T - HERE) * 9) * Math.exp(-1.2 * (T - HERE)) : 0, lean = seg(T, LEAN + 0.4, LEAN + 0.7, E.back(1.6)); pin.o.rotation.set(0, 0.05 * Math.sin(T * 1.7), no + 0.34 * lean + 0.03 * Math.sin(T * 2.6)); pin.o.position.y += jolt(T, LAND, 0.35);
      kb.show(T > KB - 0.4); kb.hop(T, KB - 0.38, KB, [-5.4, 0, 0.8], [-1.9, 0.2, 2.0], 2.0); kb.o.position.y += jolt(T, KB + 0.42, 0.25); kb.o.rotation.set(-0.12, 0.12, 0.04 * Math.sin(T * 6)); kb.u.talk(T, 1);
    },
  };
}
