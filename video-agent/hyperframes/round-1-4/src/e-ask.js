// The opposite of the canyon: an empty room, one box, one sentence. You press once and eight slides open like a fan over Gamma.
import { THREE, PAL, E, seg, mix, kf, actor, face, pop, jolt, shock, burst, size } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const Q = [108, 0, -82];
export function ask(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, TYPE, SENT, SEND, FAN, OUT } = CUE.ask;
  const gam = actor(add, O.gamma(), { k: 0.62, sh: 3 }), bx = add(O.promptBox(["8 cards on AI in design,", "for young designers"], { w: 5.9, size: 0.34 })), deck = O.DECK.map((d) => add(O.slide(d, { w: 1.95, theme: "bubblegum", thin: 0.8 }))), you = add(O.cursor()), ring = add(shock(PAL.white, { flat: false })), bits = add(burst(26, 9, { size: 0.16, speed: 8, up: 4, colors: [PAL.white, PAL.lav] })), K = 0.68, bw = bx.userData.w, bh = bx.userData.h;
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[SEND, 0.35]], quick: [[FAN - 0.02, FAN + 0.6, 3]],
    views: [[IN + 0.42, { look: [Q[0] - 0.2, 2.3, Q[2]], d: 32, yaw: -0.14, pitch: 0.06 }, E.io4], [SENT, { look: [Q[0] - 0.2, 2.3, Q[2]], d: 30, yaw: -0.02, pitch: 0.07 }, E.sine], [FAN + 0.45, { look: [Q[0] - 0.2, 3.1, Q[2]], d: 40, yaw: 0.06, pitch: 0.06 }, E.io3], [OUT, { look: [Q[0] - 0.2, 3.1, Q[2]], d: 38, yaw: 0.14, pitch: 0.07 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT, E.in2), pr = 0.12 * jolt(T, SEND, 1, 0.3), by = 1.25 - pr + 0.03 * Math.sin(T * 2);
      size(bx, pop(T, IN + 0.12) * (1 - go)); bx.position.set(Q[0] - 0.35, by, Q[2] + 2); face(bx, cam); bx.userData.type(T, TYPE, SENT); bx.userData.press(T, SEND);
      // Gamma hovers over the box and reads along, from left to right, twice
      const u = seg(T, TYPE, SENT), row = u < 0.55 ? u / 0.55 : (u - 0.55) / 0.45, read = T > TYPE && T < SENT ? mix(-0.5, 0.5, row) : 0, rise = seg(T, SEND, SEND + 0.5, E.io3);
      gam.at(Q[0] - 0.2 + read * 0.9, 2.72 + 0.12 * Math.sin(T * 2.2) + 0.2 * rise + jolt(T, SEND + 0.05, 0.4, 0.45) - 3 * go, Q[2] - 0.2, 0, 0.62 * (1 - go) + 0.001); gam.o.rotation.set(0.12 * (1 - rise), read * 0.5 + 0.06 * Math.sin(T * 1.5), -0.1 * read + 0.03 * Math.sin(T * 1.8)); gam.u.talk(T, 1); gam.u.float(T);
      deck.forEach((s, i) => { const t = FAN + 0.08 * i - 0.04, p = seg(T, t, t + 0.36, E.back(1.4)), [x, y, a] = P.fan(i, 2.95, 1.42), z = Q[2] - 1.3 - 0.14 * (i % 2); size(s, pop(T, t, 1e9, 0.3) * (1 - go)); s.position.set(Q[0] - 0.2 + mix(2.2, x, p), 3.0 + mix(-1.6, y, p) + 0.05 * Math.sin(T * 2 + i), z); face(s, cam); s.rotateZ(a * p + 0.03 * Math.sin(T * 2.3 + i) + 0.09 * jolt(T, FAN + 0.75 + 0.03 * i, 1, 0.4)); });
      // you: your tip runs along with the letters, then on the button
      const ends = [bw * 0.86, bw * 0.72], line = u < 0.55 ? 0 : 1, tx = -0.35 - bw / 2 + 0.5 + ends[line] * row, ty = by + bh / 2 - 0.62 - 0.6 * line, sx = -0.35 + bw / 2 - 0.62, sy = by - bh / 2 + 0.6, m = seg(T, SENT + 0.02, SEND - 0.08, E.io2), dn = kf(T, [SEND - 0.1, 0], [SEND, 1, E.in2], [SEND + 0.18, 0, E.out2]);
      const joy = seg(T, FAN, FAN + 0.15) * (1 - go), X = mix(tx, sx - 0.05, m), Y = mix(ty, sy, m); you.visible = go < 0.98; you.scale.setScalar(Math.max(0.001, K * (1 - go))); you.position.set(Q[0] + X + 0.72 * K, Y - 1.6 * K + 0.3 * (1 - m) * 0 + 0.35 * joy * Math.abs(Math.sin((T - FAN) * 6)), Q[2] + 3.1 - 0.5 * dn); you.userData.pose(0.1 * dn, 0.05 * Math.sin(T * 6)); face(you, cam);
      ring.position.set(Q[0] - 0.35 + bw / 2 - 0.62, by - bh / 2 + 0.6, Q[2] + 2.4); ring.quaternion.copy(cam.quaternion); ring.userData.run(T, SEND, { from: 0.4, to: 3.2 }); bits.userData.run(T, FAN + 0.05, [Q[0] - 0.2, 4.2, Q[2] - 0.6]);
    },
  };
}
