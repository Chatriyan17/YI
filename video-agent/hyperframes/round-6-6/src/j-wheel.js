// The next film's star: a square wheel, taller than you. It rolls in as well as it can and lands with a thump. The robot loves it.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst, hop, put } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { CUE } from "./script.js";

const B = [209, 0, -82], Z = -82;
export function wheel(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LAND, ROBOT, OUT } = CUE.wheel;
  const w = add(X.squareWheel(4.3)), wsh = add(O.blob(6, 2.8, 0.45)), rb = actor(add, O.robot(), { k: 0.78, sh: 2.2 }), you = add(O.cursor()), ring = add(shock(PAL.white)), bits = add(burst(16, 9, { size: 0.16, speed: 6, up: 2, colors: [PAL.white, "#E6D9CC"] })), view = (x, y, d, yaw = 0, pitch = 0.09) => ({ look: [B[0] + x, y, Z], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: [[LAND - 0.98, 0.35], [LAND, 0.7]], views: [[IN + 0.42, view(1.7, 2.5, 38, 0.14), E.io4], [LAND, view(-0.1, 2.5, 35.5, 0.04), E.sine], [OUT - 0.02, view(-0.1, 2.4, 33.5, -0.1), E.sine]],
    update(T) {
      const go = seg(T, OUT, OUT + 0.3, E.in3), dn = -8 * go, q = X.tumble(T, [[LAND - 1.6, LAND - 0.98, -1], [LAND - 0.86, LAND, -1]], 2), r = X.rollTo(w, q, B[0] + 0.95, dn); w.position.z = Z; wsh.position.set(w.position.x, 0.012, Z + 0.3); wsh.visible = go < 0.3;
      const cheer = E.back(2)(seg(T, ROBOT - 0.12, ROBOT + 0.12)), hop2 = T > ROBOT ? 0.35 * Math.abs(Math.sin((T - ROBOT) * 8)) : 0; rb.at(B[0] - 3.0, jolt(T, LAND, 0.6) + hop2 + dn, Z + 1.0); rb.o.rotation.set(0, 0.35, 0); rb.u.walk(T, T > ROBOT ? 1 : 0.35); rb.u.arms(mix(0.3, 2.75, cheer) + 0.12 * Math.sin(T * 16) * cheer, mix(0.3, 2.75, cheer) - 0.12 * Math.sin(T * 16) * cheer); rb.u.look(mix(0.35, 0.1, cheer), 0.05 * Math.sin(T * 3)); rb.u.wind(T, T > ROBOT ? 1.2 : 0.3); rb.u.bulb.scale.setScalar(1 + 0.6 * cheer);
      const y = hop(T, LAND - 0.04, LAND + 0.4, [B[0] - 0.4, 0, Z + 3.2], [B[0] - 1.15, 0, Z + 3.2], 1.0); put(you, y.x, y.y + dn, y.z, 0.78, y.s * 0.5); you.userData.pose(0, 0.08 * Math.sin(T * 4) - 0.2 * seg(T, LAND, LAND + 0.2)); face(you, cam);
      ring.position.set(w.position.x, 0.03, Z + 0.6); ring.userData.run(T, LAND, { from: 1.5, to: 6 }); bits.userData.run(T, LAND, [B[0] + 0.95, 0.15, Z + 1.2]);
    },
  };
}
