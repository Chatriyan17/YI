// The camera pulls back from the clock, eleven more keys grow out of the floor: a piano, and every key a superpower. Then Keyboard finds its cousin.
import { THREE, PAL, E, seg, mix, clamp, hop, jolt, face, shock, pop } from "./lib.js";
import * as P from "./props.js";
import { theRoom, tap, HOME } from "./room.js";
import { CUE } from "./script.js";

const ORDER = [6, 8, 5, 9, 4, 10, 3, 11, 2, 1, 0]; // from the clock's key outwards
export function keys(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, BACK, WAVE, KB, HUG } = CUE.keys, END = CUE.clock.IN, X = HOME[0], Z = HOME[2], ring = add(shock(PAL.white)), paper = add(P.confetti(40, [X - 9, X + 9, Z + 1.2, Z + 6], 3));
  return { root, from: IN - 0.1, to: END, shakes: [[BACK + 0.75, 0.3]], quick: [],
    views: [[IN - 0.02, { look: [X + 2.3, 4.0, Z - 2], d: 33, yaw: -0.12, pitch: 0.12 }], [IN + 0.3, { look: [X + 2.3, 4.0, Z - 2], d: 33, yaw: -0.12, pitch: 0.12 }], [BACK, { look: [X + 2.0, 3.8, Z - 2], d: 38, yaw: -0.08, pitch: 0.2 }, E.in2], [WAVE - 0.1, { look: [X + 0.2, 1.7, Z - 3.6], d: 69, yaw: 0.16, pitch: 0.62 }, E.io2], [KB - 0.05, { look: [X + 0.1, 1.6, Z - 3.6], d: 66, yaw: -0.14, pitch: 0.58 }, E.sine], [HUG - 0.05, { look: [X - 1.6, 2.6, Z - 1], d: 45, yaw: -0.16, pitch: 0.24 }, E.io3], [END - 0.02, { look: [X - 1.4, 2.7, Z - 1], d: 43, yaw: -0.1, pitch: 0.22 }, E.sine]],
    update(T) {
      const R = theRoom(), { clock: c, kb, you, u } = R; R.clear();
      const open = seg(T, BACK - 0.15, BACK + 0.75, E.io2); u.unroll(E.back(1.1)(open)); R.shade.visible = open > 0.6; R.shade.material.opacity = 0.4 * seg(open, 0.6, 1);
      if (T > BACK + 0.75) R.sleep(T); ORDER.forEach((k, n) => u.grow(k, E.back(1.5)(seg(T, BACK + 0.05 + 0.06 * n, BACK + 0.4 + 0.06 * n)))); R.names(7, seg(T, BACK - 0.2, BACK + 0.1)); ORDER.forEach((k, n) => { if (k !== 7) R.names(k, seg(T, BACK + 0.07 + 0.06 * n, BACK + 0.32 + 0.06 * n)); }); // the icons come up softly with their keys
      // "twelve keys": they bow one after the other, without a sound; and with Keyboard they play along
      for (let i = 0; i < 12; i += 1) u.press(i, Math.max(0.55 * tap(T, WAVE + 0.05 * i, 0.1), T > HUG && i < 6 ? 0.6 * Math.max(0, Math.sin((T - HUG) * 11 - i * 1.2)) * (1 - seg(T, END - 0.25, END)) : 0));
      const s = R.on(7), wave = jolt(T, WAVE + 0.36, 0.35); c.show(true); c.at(s[0], s[1] + wave, s[2], 0); R.ground(c, s[1]); c.u.talk(T); c.o.rotation.set(0, -0.12 + 0.05 * Math.sin(T * 1.6), 0.035 * Math.sin(T * 2.4) - 0.1 * seg(T, KB, KB + 0.4)); c.u.sink(0.12); c.u.hammer(0.3 * Math.sin(T * 2));
      // you run along behind the camera's flight and stand on the first key
      const q = hop(T, WAVE - 0.2, WAVE + 0.2, [X - 5.5, 0, Z + 2.2], R.on(5, 0, -1.2), 2.4); you.show(T > BACK); you.at(q.x, q.y + (T > WAVE + 0.2 ? jolt(T, HUG, 0.5) : 0), q.z, q.s); if (T > WAVE) R.ground(you, P.PIANO.TOP); you.u.pose(0, 0.08 * Math.sin(T * 4)); face(you.o, cam);
      // Keyboard slides along the front, all the way to where it can lean on the keys
      const p = seg(T, KB, HUG, E.out3), hug = E.back(1.4)(seg(T, HUG, HUG + 0.25)); kb.k = 0.95; kb.show(T > KB - 0.02); kb.at(mix(X - 17, X - 3.7, p) , 0.05 + 0.18 * Math.abs(Math.sin((T - HUG) * 5.5)) * hug, Z + 0.95 - 0.12 * hug, 0); kb.o.rotation.set(-0.3 * hug, 0.1, 0.1 * (1 - p) + 0.055 * Math.sin((T - HUG) * 5.5) * hug); kb.u.talk(T, 1); kb.u.press(T, 1, 11);
      ring.position.set(X - 3.7, 0.03, Z + 1); ring.userData.run(T, HUG, { from: 1.2, to: 5 });
    },
  };
}
