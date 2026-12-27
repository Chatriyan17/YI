// The empty stand again. The host's phone comes down on it, and the light grows: that was impossible before. After the count Old Computer polishes the plate itself.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst, mat, rbox, mesh, group } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 180, Z = -82, H = 2.3;
export function stand(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PUT, GLOW, OUT } = CUE.stand, F = CUE.fine;
  const hall = add(P.hall({ n: 9, half: 8.4, z0: 0 })); hall.position.set(X, 0, Z);
  const st = add(P.stand(["IMPOSSIBLE", "BEFORE AI"], { w: 3.7, h: H, k: 0.42, ph: 1.25, ropes: true })), beam = add(P.spot(12, 3.6, { o: 0.75, floor: 0.7, r: 0.5 })), air = add(P.specks(70, 3, 8)), side = add(P.spot(12, 3.0, { o: 0.22, floor: 0.4 })); [st, beam, air].forEach((o) => { o.position.x = X; o.position.z = Z; });
  const ph = add(O.phone({ english: P.SCREENS.english }, { w: 2.3, h: 3.55 })), c = add(O.coin()), pc = actor(add, P.guard({ see: ["WELL."], one: ["1 THING."] }), { k: 0.8, sh: 3.8 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 }), rag = add(group(mesh(rbox(0.95, 0.62, 0.22, 0.1, 4), mat.lav()), mesh(rbox(0.7, 0.4, 0.3, 0.12, 4), mat.lav(), { x: 0.12, y: 0.12, z: 0.06 }))), ring = add(shock(PAL.white)), bits = add(burst(26, 9, { size: 0.13, speed: 6, up: 5, colors: [PAL.white, PAL.lav] })), shine = add(new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.5), mat.flat(PAL.white, { transparent: true, opacity: 0.5, depthWrite: false })));
  const TOP = st.userData.TOP;
  return { root, from: IN - 0.1, to: F.OUT + 0.4, shakes: [[PUT, 0.45]],
    views: [[IN + 0.42, { look: [X - 0.25, 3.3, Z], d: 36, yaw: 0.12, pitch: 0.04 }, E.io4], [PUT, { look: [X - 0.25, 3.3, Z], d: 35, yaw: 0.05, pitch: 0.05 }, E.sine], [OUT, { look: [X - 0.2, 3.25, Z], d: 33, yaw: -0.05, pitch: 0.05 }, E.sine]],
    update(T) {
      root.visible = T < OUT + 0.35 || T > F.IN - 0.1; if (!root.visible) return; const two = T > F.IN - 0.2; // the second visit
      const on = 0.35 + 0.35 * seg(T, PUT, PUT + 0.2) + 0.3 * seg(T, GLOW, GLOW + 0.4); beam.userData.on(on); air.userData.run(T); side.position.set(X - 2.9, 0, Z + 1.8); side.userData.on(two ? 1 : 0);
      const fall = T < PUT ? 6 * (1 - E.sine(seg(T, IN + 0.2, PUT))) : jolt(T, PUT, 0.18, 0.24); ph.position.set(X, TOP + fall, Z); ph.rotation.set(0, (T < PUT ? 1.2 * (1 - seg(T, IN + 0.2, PUT, E.out2)) : 0) + 0.09 * Math.sin(T * 1.5), 0); ph.userData.show("english");
      // the coin still talks in the reel
      ph.updateMatrixWorld(); const v = new THREE.Vector3(0, 2.55, 0.34).applyMatrix4(ph.matrixWorld); c.position.copy(v); c.quaternion.copy(ph.quaternion); c.rotateY(0.18 * Math.sin(T * 2.3)); c.scale.setScalar(0.33); c.userData.talk(T, 1);
      const x1 = two ? -3.75 : -3.55; pc.show(T > (two ? F.IN - 0.3 : IN + 0.1)); const nod = two ? seg(T, F.ONE, F.ONE + 0.3, E.io2) : 0; pc.at(X + x1, jolt(T, PUT, 0.3) + (two ? 0 : 0), Z + 2.1); pc.o.rotation.set(0.1 * nod, two ? 0.42 - 0.3 * nod : 0.55, 0.025 * Math.sin(T * 2.4) - 0.07 * nod); pc.u.talk(T, 1); pc.u.keys2(T, 0.12); pc.u.show(two && T > F.ONE ? "one" : "see");
      // the cloth goes over the plate, three times, slowly
      const w = T - F.WIPE, wp = seg(T, F.WIPE - 0.25, F.WIPE); rag.visible = two && T > F.WIPE - 0.3; const q = seg(T, F.WIPE, F.ONE + 0.1), end = seg(T, F.ONE + 0.1, F.ONE + 0.4, E.io2); rag.position.set(X + mix(mix(-1.9, -1.25 + 1.25 * (1 - Math.cos(w * 7.2)) * (q > 0 ? 1 : 0), wp), -1.85, end), mix(1.4 + 0.34 * Math.sin(w * 3.6), 0.5, end), Z + 1.18 + 0.3 * end); rag.rotation.z = 0.2 * Math.sin(w * 7.2);
      const s = seg(T, F.ONE + 0.15, F.ONE + 0.65, E.io2); shine.visible = s > 0 && s < 1; shine.position.set(X + mix(-1.45, 1.45, s), H - 0.93, Z + 0.9); shine.scale.set(0.8, 0.86, 1); shine.material.opacity = 0.55 * Math.sin(Math.PI * s);
      you.show(T < OUT + 0.1 || (two && T < F.OUT - 0.1)); const y = jolt(T, PUT, 0.5) + jolt(T, GLOW, 0.55) + jolt(T, GLOW + 0.36, 0.3) + jolt(T, F.ONE + 0.05, 0.4); you.at(X + 1.95, y, Z + 2.4); you.u.pose(0, 0.09 * Math.sin(T * 5)); face(you.o, cam);
      ring.position.set(X, TOP + 0.02, Z); ring.userData.run(T, PUT, { from: 1, to: 3.4 }); bits.userData.run(T, GLOW, [X, TOP + 2.2, Z - 0.4]);
    },
  };
}
/** the second visit's camera, in its own place in the running order */
export const fine = () => { const { IN, ONE, OUT } = CUE.fine; return { root: new THREE.Group(), from: IN, to: OUT, update() {}, views: [[IN + 0.42, { look: [X - 1.0, 3.1, Z], d: 36, yaw: 0.1, pitch: 0.05 }, E.io4], [ONE, { look: [X - 1.0, 3.05, Z], d: 34.5, yaw: 0.03, pitch: 0.05 }, E.sine], [OUT, { look: [X - 0.95, 3.0, Z], d: 33, yaw: -0.05, pitch: 0.05 }, E.sine]] }; };
