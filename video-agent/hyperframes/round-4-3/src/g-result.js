// The result. In the dark the three parts click together, and the bulb warms up: the stage, the scoreboard and everybody stand in its light. 7 : 6.
import { THREE, PAL, E, seg, mix, actor, hop, jolt, face, shock, burst, put, size, pop } from "./lib.js";
import * as O from "./objects.js";
import { lamp, paddle, pool, LAMP } from "./props.js";
import { relit } from "./logos.js";
import { CUE, LIGHT } from "./script.js";

const B = [184, 0, -82], K = 0.8, LX = B[0] - 2.3, LZ = B[2] - 0.2;
export const RESULT = [LX + 0.35, LAMP.MID * K, LZ + 1.7];
export function result(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, CLICK, WIN, FLIP, TICK, OUT } = CUE.verdict;
  const l = add(lamp()), sc = O.scoreboard([7, 5], [7, 6], { legs: 1.75 }), board = actor(add, sc, { k: 0.7, sh: 5 }), gpt = actor(add, relit(O.chatgpt(), 1.45), { k: 0.36, sh: 1.7 }), cl = actor(add, relit(O.claude(), 1.45), { k: 0.36, sh: 1.6 }), sw = actor(add, relit(O.swiggy(), 1.45), { k: 0.38, sh: 1.4 }), pd = add(paddle(0.62)), you = add(O.cursor()), floor = add(pool(9, "#FFE3AC")), near = add(pool(3.6, "#FFF0CC")), ring = add(shock(PAL.white)), party = add(burst(34, 31, { size: 0.18, speed: 9, up: 5, life: 1.2, colors: [PAL.white, PAL.black, PAL.lav, PAL.brick] }));
  l.scale.setScalar(K); floor.scale.y = 0.6; near.scale.y = 0.6;
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[CLICK, 0.55], [FLIP, 0.35]], quick: [[FLIP - 0.3, FLIP + 0.05, 4]],
    views: [[IN + 0.42, { look: [B[0] - 1.35, 2.75, B[2]], d: 33, yaw: 0.14, pitch: 0.08 }, E.io4], [CLICK, { look: [B[0] - 1.4, 2.85, B[2]], d: 31, yaw: 0.08, pitch: 0.07 }, E.sine], [WIN + 0.1, { look: [B[0] - 1.3, 2.9, B[2]], d: 31, yaw: 0.05, pitch: 0.07 }, E.sine], [FLIP, { look: [B[0] - 0.05, 2.8, B[2]], d: 38, yaw: 0.0, pitch: 0.085 }, E.io2], [TICK, { look: [B[0], 2.75, B[2]], d: 36.5, yaw: -0.06, pitch: 0.09 }, E.sine], [OUT, { look: [B[0], 2.7, B[2]], d: 35, yaw: -0.1, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = 11 * seg(T, OUT - 0.14, OUT + 0.2, E.in3), g = LIGHT(T) * (1 - 0.8 * seg(T, OUT - 0.4, OUT + 0.1));
      // the bulb comes down turning, as you screw one in
      const dn = seg(T, IN + 0.25, CLICK, E.io2); l.position.set(LX, jolt(T, CLICK, 0.12, 0.22) - go, LZ); l.userData.part(2, 1.05 * (1 - dn), -5.2 * (1 - dn)); l.userData.glow(g); l.rotation.y = 0.04 * Math.sin(T * 1.2);
      floor.position.set(LX + 0.6, 0.007, LZ + 1); floor.userData.run(0.85 * g); near.position.set(LX, 0.009, LZ + 0.4); near.userData.run(0.6 * g);
      board.at(B[0] + 1.35, -go, B[2] - 1.5).sway(T, -0.1); sc.userData.flip(T, FLIP);
      const joy = seg(T, FLIP, FLIP + 0.1) * (1 - 0.6 * seg(T, FLIP + 0.7, FLIP + 1.4)), up = (i) => 0.4 * Math.abs(Math.sin((T - FLIP) * 7 + i)) * joy;
      const a = hop(T, WIN - 0.1, WIN + 0.3, [B[0] + 7, 0, B[2] + 1.6], [B[0] + 1.68, 0, B[2] + 1.6], 1.6); gpt.show(T > WIN - 0.1); gpt.at(a.x, a.y + up(0) + jolt(T, TICK + 0.2, 0.35) - go, a.z, a.s); gpt.o.rotation.set(0, -0.12, 0.05 * Math.sin(T * 4)); gpt.u.talk(T, 1); gpt.u.turn(T, [FLIP, TICK + 0.3]);
      const c = hop(T, WIN + 0.02, WIN + 0.42, [B[0] + 8, 0, B[2] + 0.5], [B[0] + 2.68, 0, B[2] + 0.5], 1.6); cl.show(T > WIN + 0.02); cl.at(c.x, c.y + up(1) - go, c.z, c.s); cl.o.rotation.set(0, -0.12, 0.04 * Math.sin(T * 3)); cl.u.spark(T, { flares: [FLIP] }); cl.u.talk(T, 1);
      // Swiggy turns its X round
      sw.at(B[0] + 0.5, jolt(T, FLIP, 0.25) + jolt(T, TICK + 0.1, 0.55) - go, B[2] + 1.9); sw.o.rotation.set(0, Math.atan2(cam.position.x - sw.o.position.x, cam.position.z - sw.o.position.z) + 0.05 * Math.sin(T * 1.9), 0.05 * Math.sin(T * 2.7)); sw.u.talk(T, 1);
      size(pd, 0.82); pd.position.set(B[0] - 0.42, 0.0 + jolt(T, TICK + 0.1, 0.5) - go, B[2] + 2.2); pd.rotation.z = 0.1 + 0.05 * Math.sin(T * 3); pd.userData.turn(seg(T, TICK - 0.16, TICK + 0.22, E.back(1.6)));
      // you screw it in, then you jump onto the winner's side of the board
      const top = sc.userData.TOP * 0.7, q = hop(T, FLIP - 0.42, FLIP + 0.02, [LX - 0.9, 0, LZ + 2.4], [B[0] + 2.25, top, B[2] - 1.6], 2.4), turn = T < CLICK ? 0.12 * Math.sin(T * 9) * dn : 0; put(you, q.x, q.y + jolt(T, CLICK, 0.4) + 0.4 * Math.abs(Math.sin((T - FLIP) * 6)) * joy - go, q.z, 0.66, q.s * 0.5); you.userData.pose(0, turn + 0.07 * Math.sin(T * 5)); face(you, cam); you.visible = T < OUT - 0.1 && T > IN + 0.35;
      ring.position.set(LX, LAMP.CAP * K, LZ); ring.userData.run(T, CLICK, { from: 0.7, to: 3 }); party.userData.run(T, FLIP + 0.02, [B[0] + 2.3, 3.6, B[2] - 0.6]); void pop; void mix;
    },
  };
}
