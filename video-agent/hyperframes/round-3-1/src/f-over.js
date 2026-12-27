// The joke: Gamma alone on its empty stage, in front of the fallen curtain. Silence, "magic.", silence. Then the last star drops.
import { THREE, PAL, E, seg, mix, actor, face, jolt } from "./lib.js";
import * as O from "./objects.js";
import { theatre, star, TOP } from "./props.js";
import { mat } from "./lib.js";
import { CUE } from "./script.js";

const B = [170, 0, -82];
export function over(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, SAY, MAGIC, STAR, OUT } = CUE.over;
  const th = add(theatre({ sign: false })), g = actor(add, O.gamma(), { k: 0.56, sh: 0.1 }), last = add(star(0.36, mat.solid("#CBB7DF", { roughness: 0.8 }), 0.2)), thread = add(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 6), mat.flat("#8E8580"))), you = actor(add, O.cursor(), { k: 0.8, sh: 1.4, deep: 0.55, dz: 0.05 }), pc = actor(add, O.computer({ sad: ["SORRY."] }), { k: 0.5, sh: 2.4 });
  th.position.set(...B); th.userData.light(0); th.userData.curtain(0);
  return { root, from: IN - 0.1, to: OUT + 0.3,
    views: [[IN + 0.42, { look: [B[0], 2.75, B[2]], d: 34, yaw: 0.06, pitch: 0.07 }, E.io4], [SAY, { look: [B[0], 2.7, B[2]], d: 32.5, yaw: 0.03, pitch: 0.07 }, E.sine], [OUT, { look: [B[0] + 0.1, 2.6, B[2]], d: 28.5, yaw: -0.03, pitch: 0.07 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), sigh = seg(T, MAGIC + 0.3, MAGIC + 0.75, E.io2); root.position.y = -9 * go;
      g.at(B[0] - 0.4, TOP + 0.06, B[2] + 0.2, -0.07 * sigh); g.o.rotation.set(0, 0.14 * seg(T, STAR + 0.2, STAR + 0.34, E.io2), -0.05 * sigh + 0.012 * Math.sin(T * 1.5)); g.u.talk(T, 0.6); g.u.float(0); g.s.visible = false;
      // one star is still hanging on its thread
      const x = B[0] + 1.75, y0 = 3.15, y1 = TOP + 0.36, f = seg(T, STAR, STAR + 0.24, E.in2), b = T > STAR + 0.24 ? jolt(T, STAR + 0.24, 0.32, 0.26) : 0, a = 0.09 * Math.sin(T * 1.9) * (1 - f); last.position.set(x + 1.6 * a, mix(y0, y1, f) + b, B[2] + 0.25); last.rotation.set(0, 0, a + 0.5 * seg(T, STAR + 0.24, STAR + 0.5, E.out2)); thread.scale.y = 1.35; thread.position.set(x + 0.8 * a, y0 + 0.98, B[2] + 0.2); thread.rotation.z = a; thread.visible = f < 0.02;
      pc.at(B[0] - 2.6, 0, B[2] + 2.6); pc.o.rotation.set(0, 0.5, 0.02 * Math.sin(T * 1.7)); pc.u.show(T > MAGIC + 0.45 ? "sad" : "idle"); you.at(B[0] + 1.9, jolt(T, STAR + 0.26, 0.22), B[2] + 2.7); you.u.pose(0, 0.05 * Math.sin(T * 2.2) + 0.12 * sigh); face(you.o, cam);
    },
  };
}
