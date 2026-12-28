// The last line: the hotel of the next film. A front as tall as the stage, you at its door with your suitcase, and it sways a little.
import { THREE, seg, E, actor, face, jolt } from "./lib.js";
import * as O from "./objects.js";
import { hotel, suitcase } from "./hotel-front.js";
import { CUE } from "./script.js";

const X = 173, Z = -82, YOU = [-1.95, 0, 2.0];
export function hotelEnd(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(X, 0, Z); const add = (o) => (root.add(o), o), { IN, DOOR, SWAY } = CUE.hotel, GO = CUE.button.GO;
  const ho = add(hotel()), hs = add(O.blob(7.4, 2.6, 0.42)), you = actor(add, O.cursor(), { k: 0.68, sh: 1.2, deep: 0.55, dz: 0.05 }), bag = actor(add, suitcase(), { k: 0.62, sh: 1.6 }); hs.position.set(0, 0.012, 0.4);
  return { root, from: IN - 0.1, to: GO + 0.4,
    views: [[IN + 0.42, { look: [X, 2.72, Z], d: 37.5, yaw: 0.1, pitch: 0.07 }, E.io4], [SWAY, { look: [X, 2.72, Z], d: 36, yaw: -0.08, pitch: 0.08 }, E.sine], [GO - 0.02, { look: [X, 2.72, Z], d: 36, yaw: -0.24, pitch: 0.08 }, E.sine]],
    update(T) {
      const x = Math.max(0, T - SWAY), s = seg(T, SWAY - 0.05, SWAY + 0.25, E.io2); // it leans a little forwards and back again: it's only a board
      ho.userData.fall(0.012 * Math.sin(T * 2.1) + 0.05 * s * (0.35 + Math.sin(x * 6.5))); ho.rotation.z = 0.004 * Math.sin(T * 2.1) + 0.016 * s * Math.sin(x * 5.2 + 0.6);
      // you hop to the door, the suitcase next to you, and look up at it
      const t0 = IN + 0.25, p = seg(T, t0, t0 + 0.5); if (p < 1) you.hop(T, t0, t0 + 0.5, [-4.6, 0, 2.6], YOU, 1.1); else you.at(YOU[0], jolt(T, DOOR, 0.4) + jolt(T, SWAY + 0.18, 0.22), YOU[2]);
      you.u.pose(0, 0.07 * Math.sin(T * 5) - 0.14 * seg(T, SWAY + 0.1, SWAY + 0.3)); face(you.o, cam);
      if (p < 1) bag.hop(T, t0 + 0.06, t0 + 0.58, [-5.4, 0, 2.9], [YOU[0] + 1.05, 0, 2.3], 0.8); else { bag.hop(T, t0 + 0.06, t0 + 0.58, [-5.4, 0, 2.9], [YOU[0] + 1.05, 0, 2.3], 0.8); bag.o.position.y += jolt(T, SWAY + 0.22, 0.12); } bag.o.rotation.y = -0.2;
    },
  };
}
