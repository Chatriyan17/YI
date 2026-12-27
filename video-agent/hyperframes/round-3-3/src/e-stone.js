// The rule is older than the chatbots: a stone with ten lines, the third one lights up, dust falls off it.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst, put, jumps } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [135, 0, -82];
export function stone(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LAND, LIT, DUST, OUT } = CUE.stone;
  const st = actor(add, P.stone(), { k: 0.88, sh: 6.6, deep: 0.36 }), low = [[O.chatgpt, -2.45, 3.0, 0.25], [O.claude, -1.1, 3.3, 0.24], [O.gamma, 0.2, 3.3, 0.24]].map(([f, x, z, k]) => ({ a: actor(add, f(), { k, sh: 1.4 }), x, z })), coin = actor(add, O.coin(), { k: 0.32, sh: 1.4 }), you = add(O.cursor());
  const ring = add(shock(PAL.white)), bits = add(burst(24, 8, { size: 0.16, speed: 7, up: 2, colors: ["#8E8580", PAL.white] })), d1 = add(P.dust(60, 9)), d2 = add(P.dust(40, 21));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[LAND, 0.6], [DUST, 0.35]], quick: [[LAND - 0.12, LAND + 0.04, 3]],
    views: [[IN + 0.42, { look: [B[0] + 0.2, 2.1, B[2]], d: 36, yaw: 0.16, pitch: 0.05 }, E.io4], [LIT - 0.25, { look: [B[0] + 0.2, 2.1, B[2]], d: 34.5, yaw: 0.05, pitch: 0.05 }, E.sine], [LIT + 0.45, { look: [B[0] + 0.1, 2.35, B[2]], d: 30, yaw: -0.05, pitch: 0.03 }, E.io3], [DUST + 0.1, { look: [B[0] + 0.1, 2.2, B[2]], d: 31.5, yaw: -0.08, pitch: 0.04 }, E.sine], [OUT, { look: [B[0] + 0.1, 2.05, B[2]], d: 34, yaw: -0.14, pitch: 0.06 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.32, OUT - 0.02, E.in3);
      st.drop(T, LAND, [B[0], 0, B[2] - 0.3], 9, { fall: 0.3, bounce: 0.06, amp: 0.06 }); st.o.position.y -= go; st.o.rotation.set(-0.03, 0.02 * Math.sin(T), 0.012 * Math.sin((T - LAND) * 9) * Math.exp(-3 * Math.max(0, T - LAND))); st.u.light(seg(T, LIT, LIT + 0.35, E.out2));
      // the chatbots are already there and have to look up; at "older" they take a step back
      low.forEach(({ a, x, z }, i) => { const b = seg(T, DUST + 0.05 * i, DUST + 0.05 * i + 0.35, E.out3); a.at(B[0] + x - 0.12 * b, jolt(T, LAND, 0.6) + jolt(T, DUST + 0.05 * i, 0.4) - go + (i === 2 ? 0.1 : 0), B[2] + z + 0.3 * b).sway(T, 0.12, i); a.o.rotation.x = -0.22 * seg(T, LIT, LIT + 0.3); if (a.u.turn) a.u.turn(T, [LIT + 0.1, DUST + 0.1]); if (a.u.spark) a.u.spark(T, { flares: [LIT + 0.15] }); if (a.u.float) a.u.float(T); });
      coin.at(B[0] + 1.75, 0.63 + jolt(T, LAND, 0.35) - go, B[2] + 2.8); coin.o.rotation.set(0, -0.3 + 0.1 * Math.sin(T * 1.7), 0.05 * Math.sin(T * 2.2)); coin.u.talk(T, 1);
      // you ride down on top of it and slide to the line that's yours
      const top = [B[0] + 0.7, 4.5 + st.o.position.y + go, B[2] - 0.3], q = jumps(T, [[0, top], [LAND + 0.45, top, 0.8], [LIT + 0.3, [B[0] + 2.35, 2.3, B[2] + 0.55], 0.6], [DUST + 0.2, [B[0] + 2.35, 2.3, B[2] + 0.55], 0.4]], 0.4); put(you, q.x, q.y - go, q.z, 0.6, q.s); you.visible = T > LAND - 0.3; you.userData.pose(0, 0.08 * Math.sin(T * 5)); face(you, cam);
      ring.position.set(B[0], 0.03, B[2] + 0.4); ring.userData.run(T, LAND, { from: 2, to: 6.5 }); bits.userData.run(T, LAND, [B[0], 0.3, B[2] + 0.9]); d1.userData.run(T, DUST, [B[0], 4.3, B[2] + 0.3], 3.6); d2.userData.run(T, LAND + 0.05, [B[0], 4.2, B[2] + 0.3], 3.4); if (go > 0) d1.visible = d2.visible = false;
    },
  };
}
