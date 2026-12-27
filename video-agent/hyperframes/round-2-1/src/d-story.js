// EXAMPLE, to be replaced: planks, a key, a counter and the computer.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, drop, size, stamp } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const B = [80, 0, -82];
export function story(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, HITS, KEY, OUT } = CUE.story;
  const pc = actor(add, O.computer({ yes: ["YES."] }), { k: 0.62, sh: 2.8 }), planks = ["LAYOUT", "BOX", "TEXT"].map((t) => add(O.plank(t, { w: 2.6, h: 0.56 }))), n = add(O.tally([1, 2, 3], 1.5)), key = add(O.keycap("CTRL", { w: 1.9, h: 1.3 })), z = add(O.keycap("Z", { w: 1.3, h: 1.3, m: undefined }));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: HITS.map((t) => [t, 0.35]),
    views: [[IN + 0.42, { look: [B[0], 2.3, B[2]], d: 32, yaw: 0.14, pitch: 0.09 }, E.io4], [OUT, { look: [B[0], 2.3, B[2]], d: 30.5, yaw: -0.08, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3); // things drop away before the camera leaves
      pc.at(B[0] - 2.1, HITS.reduce((v, t) => v + jolt(T, t, 0.15), 0) - 7 * go, B[2]).sway(T, 0.12); pc.u.show(T > KEY ? "yes" : "idle"); pc.u.talk(T, 1);
      planks.forEach((p, i) => { const d = drop(T, HITS[i], 6, { fall: 0.24, bounce: 0.1 }); p.visible = T > HITS[i] - 0.24; p.position.set(B[0] + 1.0, i * 0.58 + d.y - 7 * go, B[2]); p.scale.y = 1 + d.s * 0.5; });
      n.position.set(B[0] + 1.0, 1.95 - 7 * go, B[2]); n.userData.run(T, HITS);
      [key, z].forEach((k, i) => { size(k, pop(T, KEY + 0.08 * i)); const dn = T > KEY + 0.4 ? 0.22 * Math.abs(Math.sin((T - KEY) * 9)) : 0; k.position.set(B[0] - 2.4 + i * 1.75, 3.6 - 7 * go, B[2] + 0.6 - dn); });
    },
  };
}
