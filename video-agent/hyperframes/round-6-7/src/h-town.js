// The rehook: the light goes down, and your phone lies on the floor, as big as a town square. In one of its little houses a light goes on.
// The town is post 27's own (src/town.js is a copy of its src/props.js): change nothing there.
import { THREE, PAL, E, seg, mix, actor, face, jolt, blob } from "./lib.js";
import * as O from "./objects.js";
import { phoneTown, TOWN } from "./town.js";
import { CUE } from "./script.js";

/** how far the light is down: it goes after the robot's last joke, and comes back up with the button */
export const evening = (scene, T) => { const { DARK } = CUE.town, G = CUE.button.GO; scene.userData.dusk(0.92 * seg(T, DARK, DARK + 0.55, E.io2) * (1 - seg(T, G - 0.12, G + 0.3, E.io2))); };
export function town(scene, { cam }) {
  const root = new THREE.Group(), B = [252, 0, -82], { IN, LIT } = CUE.town, OUT = CUE.button.GO; scene.add(root); const add = (o) => (root.add(o), o), tw = add(phoneTown()), sh = add(blob(TOWN.W * 1.5, TOWN.L * 1.25, 0.5)), you = actor(add, O.cursor(), { k: 0.8, sh: 1.4, deep: 0.55, dz: 0.05 }), u = tw.userData;
  const look = (x, y, z, d, yaw, pitch) => ({ look: [B[0] + x, y, B[2] + z], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [],
    views: [[IN + 0.55, look(0, 1.2, 0, 56, 0.16, 0.5), E.io4], [LIT - 0.1, look(-0.6, 1.4, 1.5, 51, 0.08, 0.45), E.sine], [OUT - 0.02, look(-2.2, 1.8, 5.2, 39, -0.04, 0.34), E.io2]],
    update(T) {
      evening(scene, T); const go = seg(T, OUT - 0.02, OUT + 0.3, E.in3), rise = seg(T, IN + 0.1, IN + 0.55, E.out3), y = -9 * (1 - rise) * 0 - 12 * go; tw.position.set(B[0], y, B[2]); sh.position.set(B[0], 0.005, B[2]); sh.visible = go < 0.1;
      const on = seg(T, LIT, LIT + 0.08) * (1 - 0.7 * (T > LIT + 0.12 && T < LIT + 0.2 ? 1 : 0)); u.lights(0); u.light("photos", on); u.day(0); u.open("photos", 0);
      const h = u.at("photos"), near = seg(T, LIT + 0.3, LIT + 0.9, E.io2); you.at(B[0] + mix(0.4, h[0] + 3.1, near), h[1] + y + jolt(T, LIT + 0.06, 0.8, 0.45) + 0.3 * Math.abs(Math.sin(near * Math.PI * 3)), B[2] + mix(9.0, h[2] + 2.6, near)); you.s.position.y = h[1] + 0.02 + y; you.u.pose(0, 0.12 * Math.sin(T * 3)); face(you.o, cam); you.show(T < OUT);
    },
  };
}
