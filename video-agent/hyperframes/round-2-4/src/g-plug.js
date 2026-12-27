// The next round: a plug as big as you are, in the wall. Its cable feeds one small lamp-lit house, and your hand is on it.
import { THREE, PAL, E, seg, mix, actor, jolt, mat, mesh, group, rbox, decal, print, rr, blob, shock, drop, face, burst } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";
import { house } from "./map.js";

const A = [176, 0, -82];
export function plug(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PULL, OUT } = CUE.plug, set = add(new THREE.Group()), at = (x, y, z) => ({ x, y, z });
  // the wall plate stands across, so the plug goes in from the right
  const plate = group(mesh(rbox(0.5, 5.0, 4.2, 0.24, 5), mat.white()), mesh(rbox(0.3, 5.3, 4.5, 0.15, 4), mat.black(), at(-0.24, 0, 0)), mesh(new THREE.CylinderGeometry(1.62, 1.62, 0.2, 56).rotateZ(Math.PI / 2), mat.solid("#D9D0DE"), at(0.22, 0, 0)), mesh(new THREE.CylinderGeometry(1.42, 1.42, 0.24, 56).rotateZ(Math.PI / 2), mat.solid("#2A252B"), at(0.21, 0, 0))); plate.position.set(-2.95, 2.65, 0); set.add(plate);
  const prongs = [-0.55, 0.55].map((z) => mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.4, 20).rotateZ(Math.PI / 2), mat.solid("#CFC6D6", { metalness: 0.3, roughness: 0.35 }), at(-1.35, 0, z))), head = group(...prongs, mesh(new THREE.CylinderGeometry(1.32, 1.32, 0.5, 56).rotateZ(Math.PI / 2), mat.lav(), at(-0.6, 0, 0)), mesh(rbox(1.9, 2.0, 2.0, 0.45, 6), mat.black(), at(0.5, 0, 0)), mesh(rbox(0.8, 1.15, 1.15, 0.3, 5), mat.black(), at(1.7, 0, 0))), ai = decal(1.5, 1.3, (x, w, h) => print(x, "AI", w / 2, h / 2 + 0.4, 0.8, { set: "head" }), { ppu: 200 }); ai.position.set(0.5, 0, 1.012); head.add(ai); set.add(head);
  for (let i = 0; i < 3; i += 1) head.add(mesh(new THREE.TorusGeometry(0.42, 0.1, 12, 32).rotateY(Math.PI / 2), mat.black(), at(2.15 + 0.22 * i, 0, 0)));
  const wire = O.liveLine(90, { r: 0.21, sides: 10 }); set.add(wire); const h = house(); h.scale.setScalar(0.62); set.add(h); const sh = add(blob(5.4, 3, 0.4)), sh2 = add(blob(3, 4, 0.36)), you = actor(add, O.cursor(), { k: 0.9, sh: 1.5 }), ring = add(shock(PAL.white));
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: [[IN + 0.45, 0.6], [PULL + 0.1, 0.3], [PULL + 0.55, 0.3]],
    views: [[IN + 0.42, { look: [A[0], 2.45, A[2]], d: 37, yaw: 0.22, pitch: 0.12 }, E.io4], [PULL, { look: [A[0], 2.2, A[2]], d: 35, yaw: 0.1, pitch: 0.13 }, E.sine], [OUT - 0.02, { look: [A[0] - 0.1, 2.15, A[2]], d: 32.5, yaw: 0.02, pitch: 0.12 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.24, OUT + 0.06, E.in3), y = -8 * go, d = drop(T, IN + 0.45, 6, { fall: 0.28, bounce: 0.1, amp: 0.06 }), tug = [0.05, 0.42, 0.78].reduce((v, t) => { const x = T - PULL - t; return v + (x > 0 ? Math.exp(-7 * x) * Math.sin(Math.min(1, x * 9) * Math.PI) : 0); }, 0), px = -0.95 + 0.22 * tug, py = 2.65;
      set.position.set(A[0], d.y + y, A[2]); head.position.set(px, py, 0); head.rotation.z = 0.035 * tug * Math.sin(T * 40); plate.rotation.z = -0.02 * tug;
      const s = [px + 2.6, py, 0], e = [1.35, 0.35, 1.5]; wire.userData.line((u) => { const a = 1 - u, c1 = [s[0] + 1.7, py + 0.1, 0], c2 = [3.4, 0.1, 1.6]; return [0, 1, 2].map((k) => a ** 3 * s[k] + 3 * a * a * u * c1[k] + 3 * a * u * u * c2[k] + u ** 3 * e[k]); });
      h.position.set(0.35, 0, 1.75); h.rotation.y = 0.12; const dim = Math.max(0.25, 1 - 0.75 * Math.min(1, tug)); h.userData.lamp(dim, 0.75); h.userData.door(0);
      sh.position.set(A[0] - 0.2, 0.012, A[2] + 0.2); sh2.position.set(A[0] - 2.95, 0.013, A[2]); sh.visible = sh2.visible = go < 0.4 && T > IN + 0.2;
      // your hand is on it, and you lean back with all your weight
      const grip = seg(T, PULL - 0.55, PULL - 0.1, E.io3); you.show(T > IN + 0.15); you.at(A[0] + mix(-2.6, px + 2.35, grip), mix(0, py - 1.15, grip) + 1.4 * Math.sin(Math.PI * grip) + jolt(T, IN + 0.45, 0.6) + y, A[2] + mix(2.6, 1.7, grip)); face(you.o, cam); you.u.pose(0.06 * tug, -0.08 * Math.sin(T * 5) * (1 - grip) - grip * (0.05 + 0.25 * tug));
      ring.position.set(A[0], 0.03, A[2]); ring.userData.run(T, IN + 0.45, { to: 6 });
    },
  };
}
