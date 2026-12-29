// The next film's first picture. The ring slips out of the packet, rolls out of the door into the morning, turns golden on the way, bounces over two roofs
// and lands round the robot's belly: on its scooter, in the middle of a very long traffic jam. The road runs away to the back right, so that the jam has no end.
import { THREE, PAL, E, seg, mix, kf, blob, jolt, put, shock, burst, mesh, rbox, mat } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { Z0 } from "./f-sleep.js";
import { CUE } from "./script.js";

export const J0 = [54, 0, -120], TURN = 0.5;
const world = ([x, y, z]) => [J0[0] + x * Math.cos(TURN) + z * Math.sin(TURN), y, J0[2] - x * Math.sin(TURN) + z * Math.cos(TURN)];
export function ending(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { GOLD, CATCH, WIDE } = CUE.jam, { SLIP, OUT } = CUE.sleep, { GO } = CUE.button;
  const road = add(new THREE.Group()), at = (o) => (road.add(o), o); road.position.set(...J0); road.rotation.y = TURN;
  const jam = at(P.jam([[0, -8.6, 2, 0], [0, 4.0, 15, 0], [-2.7, -6.4, 18, 0], [-5.4, -4.6, 18, 0]])), sc = at(P.scooter()), bot = at(O.robot()), ssh = at(blob(4.2, 1.7, 0.42)), hit = at(shock(PAL.white)), bits = at(burst(20, 9, { size: 0.16, speed: 7, up: 4, colors: [PAL.white, PAL.lav, "#DDA63A"] }));
  const door = add(P.openDoor()), dsh = add(blob(4, 1.6, 0.35)), leaf = mesh(rbox(2.4, 3.5, 0.14, 0.06, 3), mat.lav(), { x: -1.2, y: 1.77 }), hinge = new THREE.Group(); hinge.position.set(1.2, 0, -0.15); hinge.add(leaf); door.add(hinge); door.position.set(43.6, 0, -115.4); door.rotation.y = 0.85; dsh.position.set(43.6, 0.012, -115.4);
  const ring = add(P.washer()), rsh = add(blob(2.2, 0.8, 0.4));
  // the way of the ring: [arrives at, where its middle is, how high it jumps to get there]
  const S = 0.8, OUT_R = (P.RING.R + P.RING.r) * S, B = P.DECK + 0.85 * 1.32, roofs = [-8.6, -4.65].map((x) => world([x - 0.16, P.CAR.top + OUT_R, 0])), belly = world([0, B, 0]);
  const WAY = [[SLIP, [Z0[0] - 0.2, 2.35, Z0[2] + 1.9], 0], [SLIP + 0.34, [Z0[0] + 2.6, 0.95, -116.6], 1.0], [GOLD - 0.1, [43.6, OUT_R, -115.4], 0], [CATCH - 1.04, world([-12.2, OUT_R, 0]), 0], [CATCH - 0.74, roofs[0], 0.7], [CATCH - 0.42, roofs[1], 0.9], [CATCH, belly, 1.25]];
  return { root, from: SLIP - 0.02, to: GO + 0.31, shakes: [[CATCH, 0.4]],
    views: [[OUT + 0.62, { look: [44.2, 2.4, -115.4], d: 30, yaw: 0.02, pitch: 0.1 }, E.io3], [GOLD + 0.12, { look: [45.2, 2.4, -115.6], d: 30, yaw: -0.02, pitch: 0.1 }, E.sine], [CATCH - 0.1, { look: [J0[0] + 0.1, 2.65, J0[2]], d: 30.5, yaw: 0.02, pitch: 0.1 }, E.io3], [WIDE, { look: [J0[0] + 0.1, 2.6, J0[2]], d: 29.5, yaw: 0.02, pitch: 0.1 }, E.sine], [WIDE + 0.75, { look: [J0[0] + 2.2, 3.4, J0[2] - 1], d: 43, yaw: -0.1, pitch: 0.17 }, E.io3], [GO - 0.02, { look: [J0[0] + 2.4, 3.4, J0[2] - 1], d: 44, yaw: -0.12, pitch: 0.17 }, E.sine]],
    update(T) {
      const sink = 20 * seg(T, GO - 0.02, GO + 0.3, E.in3), on = sink < 0.3; 
      const push = (c) => (c.z === 0 ? [[-8.6, CATCH - 0.74], [-4.65, CATCH - 0.42]].reduce((a, [x, t]) => a + (Math.abs(c.x - x) < 0.1 && T > t ? 0.26 * Math.exp(-7 * (T - t)) * Math.cos(16 * (T - t)) : 0), 0) : 0);
      jam.userData.run(T, { sink, hit: push });
      const got = T - CATCH, sq = got > 0 ? -0.16 * Math.exp(-7 * got) * Math.cos(20 * got) : 0, hop = got > 0.25 ? 0.12 * Math.abs(Math.sin((got - 0.25) * 9)) : 0, look = kf(T, [GOLD, -0.2], [CATCH - 0.8, -0.8, E.io2], [CATCH - 0.1, -0.2, E.io2], [CATCH + 0.4, 0.1, E.io2]);
      sc.position.set(0, -sink + 0.012 * Math.sin(T * 31), 0); sc.userData.front.rotation.y = 0.06 * Math.sin(T * 3); put(bot, 0, P.DECK - sink + hop, 0, 0.85, sq); bot.rotation.set(0, 0.32 - TURN, 0.03 * Math.sin(T * 4)); bot.userData.look(look, got > 0 ? 0.12 * Math.sin(T * 10) : 0); bot.userData.wind(T, got > 0 ? 2 : 0.4);
      const up = mix(2.0, 2.85, seg(T, CATCH - 0.7, CATCH - 0.4, E.back(1.6))), wave = got > 0 ? 0.22 * Math.sin(T * 15) : 0; bot.userData.arms(up + wave, up - wave); ssh.position.set(0, 0.014, 0.1); ssh.visible = on;
      door.position.y = -5 * (1 - seg(T, SLIP, SLIP + 0.4, E.out3)); hinge.rotation.y = mix(0.1, 1.75, seg(T, GOLD - 0.55, GOLD - 0.2, E.back(1.4))); dsh.visible = door.position.y > -0.2;
      // the ring rolls: as far as it has gone, so far has it turned
      let i = 0; while (i < WAY.length - 2 && T >= WAY[i + 1][0]) i += 1; const [ta, a] = WAY[i], [tb, b, h] = WAY[i + 1], e = seg(T, ta, tb), q = e, k = mix(0.42, S, seg(T, SLIP + 0.1, GOLD - 0.1, E.io2)), last = i === WAY.length - 2, lie = last ? seg(T, CATCH - 0.38, CATCH - 0.12, E.io2) : 0;
      const y = mix(a[1], b[1], q) + 4 * h * q * (1 - q); ring.position.set(mix(a[0], b[0], q), last && T >= CATCH ? belly[1] - sink + hop + 0.06 * Math.sin(T * 9) : y, mix(a[2], b[2], q)); ring.scale.setScalar(k * (1 + (last && got > 0 ? 0.12 * Math.exp(-7 * got) * Math.cos(20 * got) : 0)));
      ring.rotation.set(0, 0, 0); ring.rotation.order = "YXZ"; ring.rotation.y = mix(i ? 0.38 : 0, TURN, lie); ring.rotation.x = mix(Math.PI / 2, 0.17 + (got > 0 ? 0.09 * Math.sin(T * 9) : 0), lie); ring.userData.gold(seg(T, GOLD - 0.05, GOLD + 0.4)); ring.visible = T > SLIP;
      rsh.visible = i > 0 && i < 4 && T < CATCH - 0.9; rsh.position.set(ring.position.x, 0.013, ring.position.z + 0.1);
      hit.position.set(0, B, 0); hit.userData.run(T, CATCH, { from: 1.3, to: 4.5 }); bits.userData.run(T, CATCH, [0, B, 0.4]);
    } };
}
