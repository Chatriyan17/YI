// The next round: a wall switch, taller than you, and it says OFF. You jump, you hang on it, and it doesn't move yet.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst, drop, hop } from "./lib.js";
import * as O from "./objects.js";
import { wallSwitch } from "./props.js";
import { CUE } from "./script.js";

const B = [222, 0, -82];
export function wall(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LAND, OFF, ON } = CUE.sw, GO = CUE.button.GO;
  const sw = add(wallSwitch()), sh = add(O.blob(6.6, 2.6, 0.45)), you = actor(add, O.cursor(), { k: 0.8, sh: 1.4, deep: 0.55, dz: 0.05 }), ring = add(shock(PAL.white)), dust = add(burst(26, 51, { size: 0.17, speed: 8, up: 3, colors: [PAL.white, PAL.black] }));
  return { root, from: IN - 0.1, to: GO + 0.3, shakes: [[LAND, 0.75], [OFF, 0.3]], quick: [[LAND - 0.24, LAND + 0.03, 4]],
    views: [[IN + 0.42, { look: [B[0], 2.5, B[2]], d: 34, yaw: 0.2, pitch: 0.06 }, E.io4], [LAND, { look: [B[0], 2.5, B[2]], d: 33, yaw: 0.16, pitch: 0.06 }, E.sine], [GO - 0.02, { look: [B[0], 2.5, B[2]], d: 30, yaw: -0.08, pitch: 0.05 }, E.sine]],
    update(T) {
      const d = drop(T, LAND, 9, { fall: 0.3, bounce: 0.12, amp: 0.06 }), hang = seg(T, ON - 0.02, ON + 0.2), go = seg(T, GO - 0.16, GO + 0.1, E.in3); root.position.y = -9 * go; sw.visible = T > LAND - 0.3; sw.position.set(B[0] - 0.2, d.y, B[2]); sw.scale.y = 1 + d.s; sh.position.set(B[0] - 0.2, 0.012, B[2] + 0.2); sh.userData.lift(d.y); sh.visible = sw.visible;
      sw.userData.tilt(0.32 * Math.sin(Math.PI * seg(T, OFF - 0.1, OFF + 0.12)) + 0.1 * hang * Math.abs(Math.sin((T - ON) * 9)));
      const at = [B[0] + 1.35, 0, B[2] + 2.2], up = [B[0] + 1.5, 2.75, B[2] + 1.0]; let q = T < ON - 0.4 ? hop(T, IN + 0.15, IN + 0.55, [B[0] + 6, 0, B[2] + 2.2], at, 1.3) : hop(T, ON - 0.38, ON, at, up, 1.0); q.y += jolt(T, LAND, 0.8, 0.42) + jolt(T, OFF, 0.25); you.at(q.x, q.y, q.z, q.s * 0.6 + 0.12 * hang); you.u.pose(0, 0.07 * Math.sin(T * 5) + 0.3 * hang * Math.sin((T - ON) * 9)); face(you.o, cam);
      ring.position.set(B[0], 0.03, B[2] + 0.8); ring.userData.run(T, LAND, { from: 1.5, to: 7 }); dust.userData.run(T, LAND, [B[0], 0.2, B[2] + 1]);
    },
  };
}
