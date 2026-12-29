// The robot is still proud: a thousand times SLOWER. Then it gets quiet: a wall comes past, and on it hangs something as big as a bus. A light under a small flap, and nobody sees it.
import { THREE, PAL, E, seg, mix, kf, mat, mesh, actor, jolt, blob } from "./lib.js";
import * as O from "./objects.js";
import { trail } from "./props.js";
import { snailBox, airCon, windowWith } from "./things.js";
import { CUE } from "./script.js";

const S = [186, 0, -82];
export function slow(scene) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, SLOWER, UP, GLOW, HUSH } = CUE.slow, GO = CUE.button.GO;
  const box = add(snailBox()), bs = add(blob(5.4, 3.2, 0.4)), slime = add(mesh(new THREE.PlaneGeometry(1, 0.9).rotateX(-Math.PI / 2).translate(-0.5, 0, 0), mat.flat("#FFFDFC", { transparent: true, opacity: 0.6, depthWrite: false }))), rob = actor(add, O.robot(), { k: 0.86, sh: 2.0 }), smoke = add(trail(9, { r: 0.4, life: 5, o: 0.7 }));
  const wall = add(new THREE.Group()), ac = airCon(), win = windowWith(1.75, 2.0), W = 34; const paper = mat.flat("#EEDAC3"), day = new THREE.Color("#EEDAC3"), out = new THREE.Color(PAL.bg), eve = new THREE.Color("#C9ACB4"); wall.add(mesh(new THREE.PlaneGeometry(W, 20).translate(0, 10, 0), paper), mesh(new THREE.BoxGeometry(W, 0.32, 0.12).translate(0, 0.16, 0.06), mat.white()), ac, win); ac.position.set(-0.25, 4.62, 0.02); win.position.set(-2.95, 0.75, 0.02); const ash = blob(9, 2.2, 0.3); ash.rotation.x = 0; ash.position.set(0, 3.45, 0.03); wall.add(ash);
  const X = (T) => -0.75 + 0.24 * (T - SLOWER);
  return { root, from: IN - 0.2, to: GO + 0.42, shakes: [[SLOWER, 0.3]],
    views: [[IN + 0.45, { look: [S[0] - 0.1, 1.85, S[2]], d: 29, yaw: 0.16, pitch: 0.08 }, E.io4], [UP - 0.05, { look: [S[0] + 0.1, 1.85, S[2]], d: 27, yaw: 0.02, pitch: 0.08 }, E.sine], [UP + 0.75, { look: [S[0], 2.65, S[2] - 3], d: 39.5, yaw: -0.03, pitch: 0.03 }, E.io3], [GO - 0.02, { look: [S[0] + 0.0, 2.7, S[2] - 3], d: 37, yaw: 0.03, pitch: 0.03 }, E.sine]],
    update(T) {
      const go = seg(T, GO + 0.06, GO + 0.38, E.in3), dn = -10 * go, shy = go < 0.25, x = X(T), step = 0.05 * Math.sin(T * 5), calm = seg(T, UP, UP + 0.5, E.io2), k = mix(0.62, 0.46, calm);
      box.scale.set(k * (1 + 0.6 * step), k * (1 - 0.6 * step), k); box.position.set(S[0] + x + 0.2 * step, dn, S[2] - 1.5 * calm); box.rotation.y = -0.12; box.userData.roll(x); box.userData.feel(T); bs.scale.setScalar(k); bs.position.set(S[0] + x, 0.013, S[2] + 0.1 - 1.5 * calm); bs.visible = shy; slime.visible = shy; slime.position.set(S[0] + x - 1, 0.008, S[2] + 0.4 - 1.5 * calm); slime.scale.x = mix(3.2, 5, calm) + x; slime.scale.z = k * 1.5;
      smoke.userData.run(T, (i) => { const t = IN + 0.1 + i * 0.42 - 0.8; return [S[0] + X(t) - 1.7 - 0.12 * i, 1.0 + 0.1 * (T - t), S[2] - 0.6, T > UP + 0.3 ? -99 : t]; });
      const cheer = seg(T, SLOWER - 0.1, SLOWER + 0.1, E.back(1.5)) * (1 - 0.6 * calm); rob.k = mix(0.86, 0.62, calm); rob.show(T > IN - 0.1); rob.at(S[0] + 2.35 + 0.35 * calm, dn + 0.35 * jolt(T, SLOWER, 1) + 0.3 * jolt(T, SLOWER + 0.4, 1), S[2] + 1.0 - 2.4 * calm); rob.o.rotation.y = -0.25; rob.u.arms(0.3 + 2.1 * cheer, 0.3 + 2.1 * cheer); rob.u.talk(T); rob.u.look(-0.2 - 0.2 * calm, 0); rob.u.wind(T, 0.5); rob.s.visible = shy;
      paper.color.copy(day).lerp(eve, seg(T, UP + 0.2, UP + 1.2)).lerp(out, seg(T, GO - 0.12, GO + 0.3)); const side = seg(T, UP - 0.05, UP + 0.75, E.io3); wall.visible = T > UP - 0.1; wall.position.set(S[0] + 26 * (1 - side), 0 + dn * 1.2, S[2] - 4); win.userData.run(T, 1 - 0.5 * seg(T, HUSH, HUSH + 0.6)); const g = seg(T, GLOW, GLOW + 0.5, E.io2) * (0.85 + 0.15 * Math.sin((T - GLOW) * 3)); ac.userData.glow(g); ac.userData.lift(0.05 * g); ac.userData.louvre(0.25 + 0.1 * Math.sin(T));
    },
  };
}
