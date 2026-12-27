// The last joke: Gamma balances one last sparkle on its corner. Old Computer blows it out.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, size, shock, burst, drop, mat, hash } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [172, 0, -82];
export function puff(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, ONE, NO, OUT } = CUE.puff;
  const g = actor(add, O.gamma(), { k: 0.74, sh: 3.2 }), pc = actor(add, O.computer({ no: [" NO."] }), { k: 0.72, sh: 3 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.1, deep: 0.5, dz: 0 }), sp = add(P.spark(0.72)), ringm = add(shock(PAL.lav, { flat: false, w: 0.09 })), bits = add(burst(16, 8, { size: 0.13, speed: 4, up: 1.5, colors: [PAL.lav, PAL.white] })), air = add(new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), mat.flat(PAL.white, { transparent: true, opacity: 0.9 }), 26)), o3 = new THREE.Object3D(); air.frustumCulled = false;
  const X = B[0] - 0.35, OUTAT = NO + 0.3;
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[NO, 0.25]], quick: [[NO, NO + 0.4, 3]],
    views: [[IN + 0.42, { look: [X + 0.25, 2.45, B[2]], d: 31, yaw: 0.1, pitch: 0.07 }, E.io4], [NO - 0.1, { look: [X + 0.05, 2.55, B[2]], d: 28.5, yaw: 0.02, pitch: 0.06 }, E.sine], [OUT, { look: [X + 0.2, 2.35, B[2]], d: 28, yaw: -0.08, pitch: 0.08 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.28, OUT + 0.02, E.in3), blown = T > OUTAT ? T - OUTAT : -1, fall = blown > 0.45 ? drop(T, OUTAT + 0.78, 0.55, { fall: 0.33, bounce: 0.05, amp: 0.16 }) : { y: 0.55 + 0.09 * Math.sin(T * 2.4), s: 0 }, wob = 0.07 * Math.sin(T * 3.3) * (blown < 0 ? 1 : 0), inn = seg(T, IN + 0.1, IN + 0.5, E.back(1.2)), gx = X + mix(-7, -1.5, inn);
      g.at(gx, fall.y - go, B[2], fall.s); g.o.rotation.set(0, 0.2, wob - 0.1 * (blown > 0 ? Math.exp(-4 * blown) : 0) + (blown > 0.8 ? 0.05 : 0)); g.u.float(T); g.u.talk(T, 1); g.s.visible = go < 0.05;
      g.o.updateWorldMatrix(true, true); const top = 3.95, tip = g.o.localToWorld(new THREE.Vector3(1.45, top, 0)); sp.visible = T > IN + 0.15 && blown < 0.12; sp.position.copy(tip); sp.position.y += 0.66 + 0.06 * Math.sin(T * 5); const k = pop(T, IN + 0.3) * (1 + 0.28 * jolt(T, ONE, 1, 0.5)) * (1 - seg(T, OUTAT - 0.05, OUTAT + 0.12, E.in2)); sp.scale.setScalar(Math.max(0.01, k)); sp.rotation.set(0, 0.5 * Math.sin(T * 2.2), -wob * 2.2 + 0.35 * seg(T, NO + 0.05, OUTAT)); sp.position.x -= 0.3 * seg(T, NO + 0.05, OUTAT);
      const pw = seg(T, IN + 0.25, IN + 0.6, E.out3), hf = 0.09 * seg(T, NO - 0.32, NO - 0.06, E.io2) * (1 - seg(T, NO, NO + 0.08)); pc.at(X + mix(7, 1.72, pw), jolt(T, NO, 0.18) - go, B[2] + 0.5, hf); pc.o.rotation.set(0, -0.42, 0.13 * hf / 0.09 * 0.5 + 0.09 * (T > NO ? Math.exp(-5 * (T - NO)) : 0)); pc.u.show(T > NO - 0.02 ? "no" : "idle"); pc.u.talk(T, 1); pc.s.visible = go < 0.05;
      // one breath: soft white puffs from the screen to the sparkle
      const from = [X + 1.0, 2.0, B[2] + 1.6], to = [tip.x - 0.5, tip.y + 0.7, tip.z + 0.3]; air.visible = T > NO && T < NO + 0.85; if (air.visible) { for (let i = 0; i < 26; i += 1) { const u = (T - NO - 0.2 * hash(i)) / 0.42, p = Math.max(0, u), s = u > 0 && u < 1.5 ? 0.09 + 0.12 * p : 0; o3.position.set(mix(from[0], to[0], p) + 0.5 * p * (hash(i + 40) - 0.5), mix(from[1], to[1], p) + 0.9 * p * (hash(i + 80) - 0.5), mix(from[2], to[2], p)); o3.scale.setScalar(Math.max(1e-4, s * (1 - seg(p, 0.8, 1.5)))); o3.updateMatrix(); air.setMatrixAt(i, o3.matrix); } air.instanceMatrix.needsUpdate = true; }
      ringm.position.set(tip.x, tip.y + 0.7, tip.z); face(ringm, cam); ringm.userData.run(T, OUTAT + 0.03, { from: 0.2, to: 1.1, dur: 0.5 }); bits.userData.run(T, OUTAT + 0.02, [tip.x, tip.y + 0.7, tip.z]);
      you.at(X + 0.12, 0.9 * jolt(T, ONE, 0.5, 0.4) + jolt(T, NO, 0.3) - go, B[2] + 2.2, 0); you.s.visible = go < 0.05; you.u.pose(-0.1 * seg(T, OUTAT, OUTAT + 0.2), -0.16 * (blown < 0 ? 1 : 0) + 0.07 * Math.sin(T * 4.5) + 0.22 * seg(T, OUTAT + 0.2, OUTAT + 0.5)); face(you.o, cam); void size;
    },
  };
}
