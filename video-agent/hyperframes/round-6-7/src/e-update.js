// ChatGPT's own true story: in April 2025 an update made it far too agreeable, and it went back. The parcel comes along the belt, and goes home.
import { THREE, PAL, E, mesh, rbox, mat, seg, mix, kf, actor, face, pop, jolt, burst, hash, size } from "./lib.js";
import * as O from "./objects.js";
import { belt as makeBelt, BELT, parcel as makeParcel, heart } from "./props.js";
import { CUE } from "./script.js";

export function update(scene, { cam }) {
  const root = new THREE.Group(), B = [108, 0, -82], { IN, NICE, STOP, BACK, OUT } = CUE.update; scene.add(root); const add = (o) => (root.add(o), o);
  const gpt = actor(add, O.chatgpt(), { k: 0.62, sh: 3 }), belt = add(makeBelt(16)), box = add(makeParcel("UPDATE", "APRIL 2025")), you = actor(add, O.cursor(), { k: 0.68, sh: 1.2, deep: 0.55, dz: 0.05 }), plinth = add(mesh(rbox(2.7, 1.5, 1.9, 0.14, 4), mat.white())), hearts = Array.from({ length: 9 }, () => add(heart(0.33)));
  const look = (x, y, d, yaw, pitch) => ({ look: [B[0] + x, y, B[2]], d, yaw, pitch }), travel = (T) => 0.42 * (seg(T, IN - 0.2, STOP) * (STOP - IN + 0.2)) - 0 + (T > STOP ? 0.12 * Math.sin(Math.min(1, (T - STOP) / (BACK - STOP)) * Math.PI) : 0) - 9 * seg(T, BACK, OUT - 0.2, E.in2);
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[STOP, 0.4]],
    views: [[IN + 0.42, look(0.1, 2.35, 34, 0.2, 0.12), E.io4], [STOP, look(0.15, 2.4, 33, 0.08, 0.12), E.sine], [BACK + 0.35, look(0.1, 2.4, 33, 0.04, 0.12), E.sine], [OUT, look(-0.7, 2.5, 30, -0.1, 0.11), E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.1, OUT + 0.26, E.in3), dn = -LOW * go, d = travel(T), end = travel(STOP), px = B[0] + 0.95 + (d - end), z = B[2] + 1.0, tilt = T > STOP ? -0.09 * Math.exp(-6 * (T - STOP)) * Math.cos(16 * (T - STOP)) : 0; belt.position.set(B[0], dn, z); belt.userData.go(d);
      const purr = T < STOP ? 0.5 + 0.5 * Math.sin(T * 14) : 0; box.position.set(px, BELT + dn + jolt(T, STOP, 0.16, 0.24), z); box.rotation.z = tilt; box.userData.lift(purr * seg(T, NICE - 0.9, NICE));
      // hearts come out of it: that's how nice it was. When the belt stops they stop too
      hearts.forEach((h, i) => { const t = IN + 0.35 + i * 0.27, u = (T - t) / 1.15, on = t < STOP - 0.1 && u > 0 && u < 1 && T < STOP + 0.5; size(h, on ? Math.min(1, u * 5) * Math.min(1, (1 - u) * 4) : 0); h.position.set(px + (i % 2 ? 1 : -1) * (0.5 + 0.5 * u + 1.1 * hash(i)) + 0.2 * Math.sin(T * 3 + i), BELT + 1.9 + 1.4 * u + dn, z + 0.2 + 0.5 * hash(i + 20)); box.scale.setScalar(0.88); h.rotation.set(0, 0.4 * Math.sin(T * 2 + i), 0.2 * Math.sin(T * 3 + i * 2)); });
      // ChatGPT: proud at first, then a little embarrassed. It shrinks a bit and turns to the side
      const shy = seg(T, STOP + 0.05, STOP + 0.5, E.io2); plinth.position.set(B[0] - 2.6, 0.75 + dn, B[2] - 1.6); gpt.at(B[0] - 2.6, 1.5 + dn + jolt(T, NICE, 0.4) + jolt(T, STOP, 0.2), B[2] - 1.5, 0, mix(0.64, 0.55, shy)); gpt.o.rotation.set(0.0, 0.18 + 0.4 * shy + 0.08 * Math.sin(T * 1.7), 0.1 * shy + 0.03 * Math.sin(T * 2.4)); gpt.u.talk(T); gpt.u.turn(T, [IN + 0.6, NICE]); gpt.s.position.y = 1.512 + dn; gpt.s.visible = go < 0.1;
      // you wait at the end of the belt; when it turns round you run on the spot after your parcel
      const chase = seg(T, BACK + 0.1, BACK + 0.35), yx = mix(3.05, 2.5, chase) - 0.5 * seg(T, BACK + 0.4, OUT); you.at(B[0] + yx, BELT + dn + (chase > 0 ? 0.4 * Math.abs(Math.sin((T - BACK) * 12)) * chase : jolt(T, IN + 0.8, 0.3) + jolt(T, NICE + 0.1, 0.35)), z + 0.35); you.s.position.y = BELT + 0.012 + dn; you.s.visible = go < 0.1; you.u.pose(0, 0.28 * chase + 0.1 * Math.sin(T * 5)); face(you.o, cam); you.o.visible = T < OUT - 0.1;
    },
  };
}
const LOW = 7;
