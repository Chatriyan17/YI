// The joke: Keyboard flat on its back after twelve words, keys up, steaming. You fan it with one of the two feathers. Nothing else.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, blob, clamp } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [150, 0, -82];
export function hurt(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, HURT, OUT } = CUE.hurt, LAND = IN + 0.38;
  const bed = add(new THREE.Group()), kb = O.keyboard(), sh = add(blob(5.6, 3.4, 0.42)), fumes = add(P.steam(4, { h: 2.3, r: 0.17, w: 2.7, speed: 0.6 })), you = actor(add, O.cursor(), { k: 0.85, sh: 1.6 }), fan = add(P.feather(1.9)), ring = add(shock(PAL.white)); bed.add(kb); kb.scale.setScalar(1.02);
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[LAND, 0.45]],
    views: [[IN + 0.42, { look: [A[0], 1.5, A[2]], d: 31, yaw: 0.16, pitch: 0.42 }, E.io4], [OUT, { look: [A[0], 1.45, A[2]], d: 28.5, yaw: 0.02, pitch: 0.4 }, E.sine]],
    update(T) {
      const go = 7 * seg(T, OUT - 0.3, OUT - 0.02, E.in3), x = T - LAND, fall = seg(T, LAND - 0.3, LAND, E.in2), rock = x > 0 ? 0.13 * Math.exp(-2.6 * x) * Math.sin(11 * x) : 0;
      // it lands on its back and rocks like a beetle
      bed.position.set(A[0] + 0.45, mix(4.5, 0.27, fall) - go, A[2] + 0.9); bed.rotation.set(-1.32 + 0.25 * (1 - fall), 0, rock * 0.7); sh.position.set(A[0] + 0.45, 0.012, A[2] + 0.1); sh.visible = fall > 0.6 && go === 0;
      kb.userData.talk(T, 1); kb.userData.keys.forEach((k, i) => { const up = seg(T, LAND + 0.05 + 0.012 * i, LAND + 0.25 + 0.012 * i, E.back(2)); k.position.z = 0.3 + (0.12 + 0.05 * Math.sin(i * 2.3 + T * 2)) * up; k.rotation.z = 0.12 * Math.sin(i * 1.9) * up; });
      const one = kb.userData.keys[13], j = T - HURT - 0.12; if (j > 0) { const h = Math.max(0, 5.2 * j - 9 * j * j); one.position.z += h; one.rotation.x = j < 0.58 ? 10.8 * j : 0; } // one key can't take it any more
      fumes.position.set(A[0] + 0.4, 0.75 - go, A[2] - 0.2); fumes.userData.run(T, seg(T, LAND + 0.1, LAND + 0.5) * (1 - seg(T, OUT - 0.32, OUT - 0.12)));
      const w = Math.sin(T * 9), come = seg(T, LAND + 0.05, LAND + 0.45, E.out3); you.at(A[0] + mix(-7, -1.95, come), 0.15 + 0.08 * Math.abs(w) - go, A[2] + 2.5); face(you.o, cam); you.u.pose(0, -0.12 + 0.07 * w); you.s.visible = go === 0;
      fan.position.set(you.o.position.x + 0.45, 1.75 - go + 0.1 * w, A[2] + 2.7); face(fan, cam); fan.rotateZ(0.95 + 0.42 * w); fan.visible = come > 0.05;
      ring.position.set(A[0] + 0.45, 0.02, A[2]); ring.userData.run(T, LAND, { from: 1.4, to: 5 });
    },
  };
}
