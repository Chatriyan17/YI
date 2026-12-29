// What comes next: Keyboard, full of soup, under a tap as tall as a house. bigTap is the next film's star; the code is that film's own (round 7.3, src/props.js).
import { THREE, E, seg, actor, face, jolt } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { bigTap } from "./tap.js";
import { CUE } from "./script.js";

export const AT = [14.5, 0, -82];
export function tap(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, DROP } = CUE.tap, OUT = CUE.button.GO;
  const t = add(bigTap()), kb = actor(add, O.keyboard(), { k: 0.46, sh: 2.2 }), you = actor(add, O.cursor(), { k: 0.6, sh: 1.1, deep: 0.55 }), skin = P.soupy(), pool = add(P.puddle(3, skin)), drops = [0, 1].map(() => add(P.stream(skin, 14, 10)));
  const coat = new THREE.Mesh(kb.u.body.children[0].geometry, skin); coat.scale.set(1.035, 1.05, 0.85); coat.position.z = 0.12; kb.u.body.add(coat);
  return { root, from: IN - 0.1, to: OUT + 0.5, shakes: [[DROP, 0.4]],
    views: [[IN + 0.48, { look: [AT[0] + 0.55, 2.35, AT[2]], d: 34, yaw: -0.12, pitch: 0.07 }, E.io4], [OUT - 0.02, { look: [AT[0] + 0.4, 2.2, AT[2]], d: 28, yaw: 0.06, pitch: 0.08 }, E.io2]],
    update(T) {
      const go = 7 * seg(T, OUT + 0.02, OUT + 0.32, E.in3), top = 1.02; t.position.set(AT[0], -go, AT[2]); t.userData.drip(T, DROP, { floor: top, swell: 2.6, fall: 0.3 }); t.userData.turn(0.1 * Math.sin(T * 2));
      const wait = seg(T, IN + 0.5, IN + 0.9); kb.at(AT[0], jolt(T, DROP + 0.02, 0.2, 0.25) - go, AT[2], T > DROP ? -0.3 * Math.exp(-7 * (T - DROP)) * Math.cos(20 * (T - DROP)) : 0); kb.o.rotation.set(-0.12 * wait - 0.05, 0.1 * Math.sin(T * 1.4), 0.03 * Math.sin(T * 3)); kb.u.talk(T, 1); kb.u.keys.forEach((k) => { k.position.z += 0.17; });
      pool.userData.put(0, AT[0], AT[2] + 0.1, go > 1 ? 0 : 1.45 + 0.1 * Math.sin(T)); pool.userData.put(1, AT[0] - 1.1, AT[2] + 0.3, go > 1 ? 0 : 0.7); pool.userData.put(2, AT[0] + 0.95, AT[2] + 0.5, go > 1 ? 0 : 0.6);
      drops.forEach((d, i) => { d.visible = go < 0.5; const l = 0.32 + 0.12 * Math.sin(T * 1.6 + i * 2); d.userData.run((u) => [AT[0] + (i ? 0.55 : -0.7), 0.52 + kb.o.position.y - l * u, AT[2] + 0.17], (u) => 0.06 + 0.05 * u); });
      you.hop(T, IN + 0.12, IN + 0.55, [AT[0] - 6, 0, AT[2] + 1.4], [AT[0] - 1.75, 0, AT[2] + 1.2], 1.4); you.o.position.y += jolt(T, DROP + 0.03, 0.3) - go; you.u.pose(0.06 * wait, -0.22 * wait + 0.05 * Math.sin(T * 5)); face(you.o, cam);
    },
  };
}
