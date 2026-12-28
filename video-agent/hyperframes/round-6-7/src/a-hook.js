// The hook: your square wheel crashes down. The robot loves it, then it loves the opposite just as much.
import { THREE, PAL, E, seg, mix, clamp, actor, face, jolt, drop, jumps, shock, burst, blob } from "./lib.js";
import * as O from "./objects.js";
import { squareWheel } from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], S = 3.4;
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { LAND, KB, PUSH, LEAN, PLANT, SPIN, PC, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const w = add(squareWheel(S)), wsh = add(blob(5.2, 2.2, 0.45)), bot = actor(add, O.robot(), { k: 0.78, sh: 2 }), kb = actor(add, O.keyboard(), { k: 0.46, sh: 2.4 }), pc = actor(add, O.computer(), { k: 0.68, sh: 3.0 }), you = actor(add, O.cursor(), { k: 0.66, sh: 1.2, deep: 0.55, dz: 0.05 });
  const ring = add(shock(PAL.white)), bits = add(burst(24, 3, { size: 0.17, speed: 8, up: 2.5, colors: [PAL.white, "#E3C49C"] })), stamp = add(shock(PAL.white)), dust = add(burst(12, 9, { size: 0.12, speed: 3.5, up: 1.5, colors: [PAL.white] }));
  const look = (x, y, d, yaw, pitch, roll) => ({ look: [A[0] + x, y, A[2]], d, yaw, pitch, roll });
  return { root, from: -1, to: END, shakes: [[LAND, 0.7], [PLANT + 0.36, 0.3], [PC + 0.4, 0.35]], quick: [[LAND - 0.2, LAND + 0.05, 4]],
    views: [[0, look(0.5, 2.3, 32, -0.26, 0.09)], [KB, look(0.35, 2.3, 33, -0.16, 0.1), E.sine], [LEAN - 0.1, look(0.0, 2.3, 34, -0.2, 0.1), E.sine], [LEAN + 0.45, look(1.0, 2.25, 31, 0.16, 0.09), E.io3], [PLANT, look(1.05, 2.25, 30, 0.22, 0.09), E.sine], [SPIN + 0.4, look(1.05, 2.25, 31, 0.1, 0.1), E.sine], [PC - 0.1, look(1.0, 2.25, 30.5, 0.04, 0.1), E.sine], [PC + 0.45, look(0.4, 2.3, 33, 0.12, 0.1), E.io3], [STOP, look(0.4, 2.3, 31.5, 0.2, 0.1), E.sine], [STOP + 0.12, look(0.4, 2.35, 27, 0.2, 0.11, 0.03), E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), hit = jolt(T, LAND, 0.3) + jolt(T, PLANT + 0.36, 0.12) + jolt(T, PC + 0.4, 0.16); // "Stop.": everybody freezes
      // it comes down a little crooked, from below the headline, and never moves again
      const d = drop(T, LAND, 1.0, { fall: 0.3, bounce: 0.12, amp: 0.05 }), u = w.userData; w.position.set(A[0], Math.max(0, d.y), A[2]); w.scale.y = 1 + Math.min(0.06, d.s * 0.6); u.turn.rotation.z = T < LAND ? 0.12 * (1 - seg(T, LAND - 0.1, LAND)) : 0.02 * Math.exp(-9 * (T - LAND)) * Math.sin(30 * (T - LAND));
      wsh.position.set(A[0], 0.012, A[2] + 0.2); wsh.userData.lift(d.y); ring.position.set(A[0], 0.02, A[2]); ring.userData.run(T, LAND, { from: 1.6, to: 6 }); bits.userData.run(T, LAND, [A[0], 0.15, A[2] + 0.6]);
      // the robot: arms up; leans on the wheel; stands to attention for Keyboard; spins round and loves the opposite; nods and nods
      const lean = seg(T, LEAN - 0.1, LEAN + 0.25, E.back(1.6)) * (1 - seg(T, PLANT + 0.2, PLANT + 0.45, E.io2)), cheer = Math.max(seg(T, -1, 0) * (1 - seg(T, KB + 0.25, KB + 0.6)), seg(T, SPIN + 0.25, SPIN + 0.5, E.back(1.5)) * (1 - seg(T, PC, PC + 0.4))), nod = seg(T, PC + 0.35, PC + 0.6), hops = [LAND + 0.45, LAND + 0.95, LAND + 1.5, SPIN + 0.62, SPIN + 1.12, SPIN + 1.6].reduce((v, t) => v + jolt(T, t, 0.42, 0.4), 0), turn = seg(T, SPIN - 0.05, SPIN + 0.55, E.io2);
      bot.at(A[0] + mix(2.75, 2.98, lean), hit + hops + jolt(T, SPIN - 0.05, 0.5, 0.6), A[2] + mix(0.7, 0.15, lean)); bot.o.rotation.set(0, -0.2 + 0.08 * Math.sin(T * 1.7) - 0.35 * seg(T, PLANT, PLANT + 0.3) * (1 - turn) + Math.PI * 4 * turn - 0.1 * turn, 0.3 * lean);
      bot.u.walk(T, cheer * 0.7); bot.u.talk(T); const wave = 0.16 * Math.sin(T * 13) * cheer; bot.u.arms(mix(0.25, 2.55, Math.max(cheer, 0)) + wave + 0.5 * lean, mix(0.25, 2.55, Math.max(cheer, lean * 0.95)) - wave); bot.u.look(-0.5 * lean + 0.35 * seg(T, KB, KB + 0.2) * (1 - lean) * -1 * (1 - turn), 0.12 * Math.sin(T * 2.2)); bot.u.wind(T, 0.5); bot.u.head.rotation.x = nod * (0.2 + 0.26 * Math.sin((T - PC) * 13));
      // Keyboard runs up from the left and pushes with everything it has; then it plants itself in front of the robot
      const kin = T > KB - 0.35, shove = seg(T, PUSH - 0.05, PUSH + 0.1) * (1 - seg(T, LEAN + 0.1, LEAN + 0.4)), kp = jumps(T, [[0, [-7.5, 0, 0.4]], [KB, [-4.6, 0, 0.4], 0.7], [KB + 0.36, [-2.98, 0, 0.4], 0.6], [PLANT + 0.36, [0.75, 0, 1.75], 1.25]], 0.36);
      if (kb.show(kin)) { const j = shove * (0.09 * Math.sin((T - PUSH) * 15)); kb.at(A[0] + kp.x + 0.12 * shove + j, kp.y + hit * 0.8, A[2] + kp.z, kp.s - 0.05 * shove); const p = seg(T, PLANT, PLANT + 0.36); kb.o.rotation.set(0, mix(0.35, 0.5, p) + 0.06 * Math.sin(T * 2), -0.17 * shove + 0.03 * Math.sin(T * 3)); kb.u.talk(T); if (shove > 0.1) kb.u.press(T, 1, 16); }
      dust.userData.run(T, PUSH + 0.25, [A[0] - 3.4, 0.1, A[2] + 0.5]); stamp.position.set(A[0] + 0.75, 0.02, A[2] + 1.75); stamp.userData.run(T, PLANT + 0.36, { from: 0.5, to: 3 });
      // Old Computer comes from the side
      if (pc.show(T > PC - 0.05)) pc.hop(T, PC, PC + 0.4, [A[0] - 7, 0, A[2] + 2.0], [A[0] - 1.95, 0, A[2] + 1.75], 1.2).sway(T, 0.3); pc.u.talk(T);
      // you: proud next to it, then up on top of it, and you follow all of them
      const y = jumps(T, [[0, [-2.55, 0, 0.9]], [KB + 0.1, [-0.6, S, 0], 1.0]], 0.4), proud = 1 - seg(T, KB, KB + 0.2); you.at(A[0] + y.x, y.y + (T < KB - 0.3 ? hit + jolt(T, LAND + 0.7, 0.3) : jolt(T, PUSH + 0.3, 0.14, 0.2) + jolt(T, LEAN + 0.3, 0.25) + jolt(T, SPIN + 0.6, 0.3)), A[2] + y.z, y.s); you.s.visible = y.y < 0.5; you.u.pose(0.06 * proud, 0.1 * Math.sin(T * 4) + 0.35 * seg(T, PLANT, PLANT + 0.3) * (1 - seg(T, PC, PC + 0.3)) * -0.6); face(you.o, cam);
    },
  };
}
