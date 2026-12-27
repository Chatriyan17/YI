// The old computer was never going anywhere without you. Then tomorrow's page lands: one day, no AI. Could you?
import { THREE, PAL, E, seg, actor, face, jolt, shock, burst, size, drop, stamp, ring as wob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const Y = [186, 0, -82], X2 = 13;
export function wait(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, CAL, DAY, GONE, YOU } = CUE.wait, END = CUE.button.GO;
  const pc = actor(add, O.computer({ on: ["C:\\>_"], off: ["C:\\>"], hi: ["READY."] }), { k: 1.12, sh: 5.4 }), you = actor(add, O.cursor(), { k: 0.86, sh: 1.5, deep: 0.55 }), cal = actor(add, P.calendar(), { k: 1, sh: 6.4 }), team = [[O.chatgpt, -1.62, 0.44], [O.claude, 0, 0.42], [O.gamma, 1.62, 0.44]].map(([m, x, k]) => ({ a: actor(add, m(), { k, sh: 1.8 }), x })), ring = add(shock(PAL.white)), bits = add(burst(24, 61, { size: 0.17, speed: 8, up: 4, colors: [PAL.white, PAL.black, PAL.brick] }));
  return { root, from: IN - 0.1, to: END + 0.34, shakes: [[CAL, 0.7], [DAY, 0.3]],
    views: [[IN + 0.42, { look: [Y[0], 2.2, Y[2]], d: 32, yaw: 0.18, pitch: 0.07 }, E.io4], [CAL - 0.45, { look: [Y[0], 2.2, Y[2]], d: 28.5, yaw: 0.04, pitch: 0.07 }, E.sine], [CAL + 0.02, { look: [Y[0] + X2 - 0.2, 2.75, Y[2]], d: 37, yaw: -0.12, pitch: 0.07 }, E.io4], [YOU - 0.1, { look: [Y[0] + X2 - 0.2, 2.75, Y[2]], d: 35.5, yaw: 0.02, pitch: 0.08 }, E.sine], [YOU + 0.35, { look: [Y[0] + X2 - 0.2, 2.35, Y[2]], d: 31, yaw: 0.06, pitch: 0.08 }, E.io3], [END - 0.02, { look: [Y[0] + X2 - 0.2, 2.35, Y[2]], d: 29.5, yaw: 0.1, pitch: 0.08 }, E.sine]],
    update(T) {
      const go = seg(T, END - 0.06, END + 0.2, E.in3), blink = Math.floor((T - IN) * 1.25) % 2 === 0;
      pc.at(Y[0] - 0.55, 0.0001 + jolt(T, CAL - 0.75, 0.3), Y[2]).sway(T, 0.14); pc.u.show(T > CAL - 0.75 ? "hi" : blink ? "on" : "off"); pc.u.talk(T, 1); pc.show(T < CAL + 0.02);
      cal.drop(T, CAL, [Y[0] + X2 - 0.65, -8 * go, Y[2]], 8, { fall: 0.32, bounce: 0.1 }); cal.o.rotation.set(0, 0.05 * Math.sin(T * 1.4), wob(T, CAL, 0.03, 3, 6)); size(cal.u.no, stamp(T, DAY + 0.12));
      // the new team stands on it, until the day begins
      team.forEach(({ a, x }, i) => { const t = CAL + 0.16 + 0.09 * i, d = drop(T, t, 6, { fall: 0.26 }), o = seg(T, GONE + 0.1 * i, GONE + 0.1 * i + 0.4), z = Y[2] - 0.1 - 2.4 * o; a.show(T > t - 0.26 && o < 1); a.s.visible = false; a.at(Y[0] + X2 - 0.65 + x, 3.72 + d.y + 1.1 * Math.sin(Math.PI * Math.min(1, o * 1.4)) + 7 * o * o - 8 * go, z, d.s); a.s.visible = false; a.o.rotation.set(0, 0.06 * Math.sin(T * 2 + i), 0.05 * Math.sin(T * 3 + i)); const u = a.u; if (u.turn) u.turn(T, [t + 0.2]); if (u.spark) u.spark(T, { flares: [t + 0.2] }); if (u.float) u.float(T); });
      // you: next to the one who waited, then alone in front of the page
      if (T < CAL - 0.2) you.hop(T, IN + 0.35, IN + 0.8, [Y[0] + 7, 0, Y[2] + 2], [Y[0] + 1.75, 0, Y[2] + 1.9], 1.4); else you.at(Y[0] + X2 + 1.95, jolt(T, CAL, 0.8, 0.45) + jolt(T, DAY + 0.12, 0.4) - 8 * go, Y[2] + 2.6); const alone = seg(T, YOU, YOU + 0.25); you.u.pose(-0.14 * alone, 0.08 * Math.sin(T * 5) * (1 - alone) + 0.05 * alone * Math.sin(T * 14)); face(you.o, cam);
      ring.position.set(Y[0] + X2 - 0.65, 0.02, Y[2] + 0.5); ring.userData.run(T, CAL, { from: 1.5, to: 7 }); bits.userData.run(T, CAL + 0.02, [Y[0] + X2 - 0.65, 0.5, Y[2] + 1]);
    },
  };
}
