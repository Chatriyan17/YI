// The last picture, and the next film's first: evening, warm lamps, and on the floor a top hat as big as a house, upside down. Two white ears come up out of it.
import { THREE, E, seg, kf, rng, actor, face, jolt, hop, blob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { topHat, rabbit, garland } from "./hat.js";
import { HAT } from "./places.js";
import { CUE } from "./script.js";

const { hat: Z, button: N } = CUE, [X0, , Z0] = HAT;
export function ending(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const hat = add(topHat()), hsh = add(blob(10.5, 7, 0.55)), hare = add(rabbit()), lamps = add(garland([[-10, 12.4], [-3.4, 11.6], [3.4, 11.6], [10.5, 12.4]], 26)), arch = add(P.arch()), ash = add(blob(7, 2, 0.35)), you = actor(add, O.cursor(), { k: 0.78, sh: 1.4, deep: 0.55 }), TOP = hat.userData.TOP || 5.2;
  const kb = actor(add, P.weddingKeyboard(), { k: 0.55, sh: 2.6 });
  // what's left of the party: paper on the floor
  const r = rng(9), n = 70, im = add(new THREE.InstancedMesh(new THREE.PlaneGeometry(0.26, 0.18), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), n)), o = new THREE.Object3D(), c = new THREE.Color(), bits = Array.from({ length: n }, (_, i) => { im.setColorAt(i, c.set(["#FFFFFF", "#C9B4E0", "#EADFF3", "#B4655E", "#E2B65A"][Math.floor(r() * 5)])); return [X0 - 7 + 14 * r(), Z0 - 1 + 9 * r(), 6 * r()]; }); im.frustumCulled = false;
  hare.userData.skin.emissiveIntensity = 0.3;
  return { root, from: Z.IN - 0.05, to: N.GO + 0.5, views: [],
    update(T) {
      const come = seg(T, Z.IN, Z.IN + 0.5, E.out3), go = seg(T, N.GO + 0.02, N.GO + 0.42, E.in3), Y = -11 * (1 - come) - 13 * go; root.position.y = Y; const on = come > 0.9 && go < 0.1;
      const up = seg(T, Z.EARS, Z.EARS + 0.3, E.back(1.5)) * 0.42 + seg(T, Z.UP + 0.32, Z.UP + 0.7, E.back(1.3)) * 0.58, stir = Math.max(0, 1 - Math.abs(T - Z.EARS) / 0.35);
      hat.position.set(X0, 0, Z0); hat.userData.rumble(T, 0.7 * stir); hsh.position.set(X0, 0.012, Z0 + 0.4); hsh.visible = on; lamps.position.set(X0, 0, Z0 - 14); lamps.userData.run(T);
      // first the tips of the ears, then the whole ears and a bit of white head. They turn to one side and to the other, as if they were listening
      const listen = kf(T, [Z.LOOK - 0.3, 0], [Z.LOOK, 0.5, E.io2], [Z.LOOK + 0.55, 0.5], [Z.LOOK + 0.85, -0.45, E.io2]); hare.visible = up > 0.01; hare.scale.setScalar(1.5); hare.position.set(X0 + 0.1, TOP - 3.35 + 1.85 * up + 0.04 * Math.sin(T * 5), Z0 + 0.55); hare.rotation.set(0, listen, 0.05 * Math.sin(T * 3)); hare.userData.ears(0.08 * Math.sin(T * 6) + 0.35 * Math.max(0, 1 - Math.abs(T - Z.LOOK) / 0.18));
      arch.position.set(X0 - 5.4, 0, Z0 - 6); arch.rotation.y = 0.35; ash.position.set(X0 - 5.4, 0.012, Z0 - 5.9); ash.visible = on;
      const q = hop(T, Z.EARS + 0.12, Z.EARS + 0.45, [X0 - 2.0, 0, Z0 + 5.6], [X0 - 2.7, 0, Z0 + 5.8], 0.9); you.at(q.x, q.y + jolt(T, Z.UP + 0.4, 0.4), q.z, q.s); face(you.o, cam); you.u.pose(0, 0.08 * Math.sin(T * 5)); you.s.visible = on;
      kb.at(X0 + 1.9, jolt(T, Z.EARS + 0.1, 0.5) + jolt(T, Z.UP + 0.45, 0.4), Z0 + 3.9).sway(T, -0.2, 1); kb.u.tremble(T, 0.6); kb.s.visible = on;
      bits.forEach(([x, z, a], i) => { o.position.set(x, 0.03, z); o.rotation.set(-Math.PI / 2, 0, a); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true;
    } };
}
