// The way into the next round: Old Computer stares at the finished timeline and hates it. A big UNDO key pushes up out of the floor.
import { THREE, PAL, E, seg, mix, kf, actor, face, jolt, shock, burst, size, hop, drop, ring, pop } from "./lib.js";
import * as O from "./objects.js";
import { planSlide, undoKey } from "./props.js";
import { CUE } from "./script.js";

const D = [232, 0, -82], say = (a, b) => (x, w, h) => { O.rr(x, 0, 0, w, h, 0.12); x.fillStyle = PAL.black; x.fill(); [a, b].forEach((t, i) => O.print(x, t, 0.26, 0.88 + i * 0.68, 0.42, { set: "head", align: "left" })); };
export function undo(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, HATE, CRACK, KEY, OUT } = CUE.undo, z = D[2];
  const pc = actor(add, O.computer({ look: ["C:\\>look", "C:\\>_"], hate: say("I HATE", "IT."), undo: say("UNDO", "?") }), { k: 0.62, sh: 2.8 }), plan = add(planSlide()), psh = add(O.blob(6, 1.6, 0.36)), key = add(undoKey(3.1, 1.65)), you = actor(add, O.cursor(), { k: 0.66, sh: 1.3, deep: 0.55, dz: 0.05 }), r = add(shock(PAL.white)), bits = add(burst(28, 21, { size: 0.24, speed: 8, up: 5, colors: [PAL.white, PAL.black, "#DCC6AA"] })), KX = D[0] + 0.2;
  return { root, from: IN + 0.05, to: OUT + 0.3, shakes: [[IN + 0.5, 0.35], [HATE, 0.25], [CRACK, 0.3], [CRACK + 0.55, 0.3], [KEY, 0.75]], quick: [[KEY - 0.1, KEY + 0.05, 4]],
    views: [[IN + 0.42, { look: [D[0], 2.4, z], d: 35, yaw: -0.22, pitch: 0.09 }, E.io4], [CRACK - 0.05, { look: [D[0] - 0.05, 2.4, z], d: 33, yaw: 0.02, pitch: 0.09 }, E.sine], [KEY - 0.2, { look: [D[0], 2.3, z], d: 33.5, yaw: 0.1, pitch: 0.08 }, E.sine], [KEY + 0.3, { look: [D[0], 2.35, z], d: 33.5, yaw: 0.05, pitch: 0.06 }, E.io3], [OUT - 0.02, { look: [D[0], 2.35, z], d: 32.5, yaw: -0.05, pitch: 0.06 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.24, OUT + 0.06, E.in3), up = kf(T, [CRACK, 0], [CRACK + 0.18, 0.1, E.out3], [CRACK + 0.55, 0.12], [CRACK + 0.72, 0.24, E.out3], [KEY - 0.1, 0.28], [KEY + 0.02, 1.08, E.in2], [KEY + 0.2, 1, E.io2]), rum = T > CRACK && T < KEY ? 0.02 * Math.sin(T * 34) : 0, push = seg(T, KEY - 0.08, KEY + 0.14, E.out3);
      plan.visible = go < 1; plan.scale.setScalar(0.92); plan.position.set(D[0] + 0.45, mix(2.75, 3.3, push) + 0.04 * Math.sin(T * 1.9) - 7 * go, z - 1.4); plan.rotation.set(0, -0.12, ring(T, HATE, 0.03, 3, 5) + ring(T, KEY, 0.05, 2.4, 4)); plan.userData.set(T, 0); psh.position.set(D[0] + 0.45, 0.012, z - 1.2); psh.visible = go < 0.4;
      pc.drop(T, IN + 0.5, [D[0] - 2.3 - 0.2 * push, 0, z + 1.1], 7); pc.o.position.y += jolt(T, HATE, 0.45) + jolt(T, CRACK, 0.15) + jolt(T, KEY, 0.5) - 7 * go; pc.o.rotation.set(0, T < HATE - 0.1 ? 0.75 : mix(0.75, 0.2, seg(T, HATE - 0.1, HATE + 0.12, E.io2)), 0.03 * Math.sin(T * 2.6) + 0.1 * push); pc.u.show(T < HATE ? "look" : T < KEY ? "hate" : "undo"); pc.u.talk(T, 1);
      key.visible = T > CRACK && go < 1; key.position.set(KX + rum, mix(-1.45, 1.05, up) - 7 * go, z + 2.1); key.rotation.z = rum * 0.6 + 0.012 * Math.sin(T * 3); const top = Math.max(0, key.position.y + 1.02);
      const q = hop(T, IN + 0.4, IN + 0.8, [D[0] + 6, 0, z + 2.1], [KX + 0.25, 0, z + 2.1], 1.2), fly = jolt(T, KEY, 1.3, 0.55); you.at(q.x, Math.max(q.y, T > CRACK ? top + 7 * go * 0 : 0) + fly + jolt(T, HATE, 0.3), z + 2.1, q.s); you.s.visible = T < CRACK; you.u.pose(0, (T > CRACK && T < KEY ? 0.18 * Math.sin(T * 17) : 0.1 * Math.sin(T * 4)) - 6.283 * seg(T, KEY, KEY + 0.5)); face(you.o, cam); if (go >= 1) you.show(false);
      r.position.set(KX, 0.03, z + 2.1); r.userData.run(T, KEY, { from: 1.4, to: 7 }); bits.userData.run(T, KEY - 0.06, [KX, 0.1, z + 0.6]);
    },
  };
}
