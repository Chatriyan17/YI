// Lines a1 to a5. The classroom of the last film: the bell, a cap in the air, Keyboard and its dog, and the corner of a note under ChatGPT's desk.
import { THREE, PAL, E, seg, mix, actor, face, jolt, put, show, jumps, kf, shock, burst } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

const Z = -82, DK = [-2.75, 0, 2.75];
/** the classroom, the same as at the end of round 6.3 */
export function classroom() {
  const g = new THREE.Group(), wall = new THREE.Group(), words = O.decal(5.6, 3.0, (x) => { O.print(x, "LAST DAY", 0.05, 1.1, 0.62, { set: "head", align: "left", color: PAL.black }); O.print(x, "OF SCHOOL", 0.05, 2.1, 0.62, { set: "head", align: "left", color: PAL.black }); }, { ppu: 200 }), bell = R.bell(0.42);
  DK.forEach((x) => { const d = R.desk(), s = O.blob(3.2, 3, 0.32); d.position.set(x, 0, 1.3); s.position.set(x, 0.012, 0.9); g.add(d, s); }); const c = R.drape(1.9, 0.66, 7); c.position.set(0, 0.02, 1.3 + 0.44); g.add(c);
  words.position.set(-0.55, 3.6, 0.14); words.renderOrder = 3; bell.position.set(R.BD.side + 0.65, 4.75, 0.3); wall.add(R.board(), words, bell); wall.position.set(0.1, 0, -2.2); g.add(wall); g.userData = { bell, words }; return g;
}
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), H = CUE.hook, { BELL, CAP, KB, DOG, SIT, JOY, PC, PEEK, GONE, STOP } = H, END = CUE.intro.SLAM;
  const room = add(classroom()), g = actor(add, O.chatgpt(), { k: 0.5, sh: 2.4 }), kb = actor(add, O.keyboard(), { k: 0.4, sh: 2.2 }), dog = actor(add, R.dog(), { k: 0.92, sh: 2.3, deep: 0.5 }), pc = actor(add, O.computer({ see: ["LOOK", "THERE"] }), { k: 0.52, sh: 2.6 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 }), hat = add(R.gradCap()), paper = add(R.note(R.NOTES[0])), ring = add(shock(PAL.white)), bits = add(burst(14, 4, { size: 0.12, speed: 5, up: 2, life: 0.8, colors: [PAL.white, PAL.lav] }));
  room.position.set(0, 0, Z);
  return { root, from: -1, to: END, shakes: [[KB, 0.25], [PC, 0.45]], quick: [],
    views: [[0, { look: [-0.25, 2.62, Z], d: 38, yaw: -0.07, pitch: 0.09 }], [KB - 0.35, { look: [-0.2, 2.6, Z], d: 36, yaw: 0.02, pitch: 0.09 }, E.sine], [DOG + 0.1, { look: [0.35, 2.15, Z + 0.8], d: 32, yaw: 0.07, pitch: 0.1 }, E.io2], [SIT - 0.3, { look: [0.45, 1.85, Z + 1], d: 28, yaw: 0.05, pitch: 0.08 }, E.io2], [JOY[0], { look: [0.45, 1.85, Z + 1], d: 27, yaw: 0.02, pitch: 0.08 }, E.sine], [JOY[1], { look: [0.3, 2.1, Z + 0.8], d: 31, yaw: -0.04, pitch: 0.08 }, E.io2],
      [PC - 0.1, { look: [0.2, 2.1, Z + 0.8], d: 31.5, yaw: -0.06, pitch: 0.08 }, E.sine], [PEEK - 0.1, { look: [-0.25, 1.35, Z + 1.6], d: 24, yaw: 0.05, pitch: 0.05 }, E.io3], [STOP, { look: [-0.25, 1.35, Z + 1.6], d: 23, yaw: 0.07, pitch: 0.05 }, E.sine], [STOP + 0.12, { look: [-0.25, 1.4, Z + 1.6], d: 21, yaw: 0.07, pitch: 0.05, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03); room.userData.bell.userData.ring(T, BELL, 1.4); room.userData.words.material.opacity = 1 - seg(T, DOG - 0.45, DOG - 0.1); // the veil behind the headline would cut the words in half
      // the cap: thrown up next to ChatGPT, it lands on the free chair
      const q = seg(T, -0.35, CAP), x = Math.max(0, T - CAP), y = mix(1.7, 0.72, q) + 4 * 1.75 * q * (1 - q) + jolt(T, CAP, 0.16, 0.26) + jolt(T, KB, 0.3), sp = 1 - q; hat.position.set(mix(2.3, 2.75, q), y, Z + mix(0.2, -0.05, q)); hat.rotation.set(0.5 * Math.sin(q * 9) * sp + 0.12, 6.5 * q - 6.2, -1.1 * sp * Math.sin(q * 7)); hat.scale.setScalar(0.78); hat.userData.swing(0.9 * Math.sin(T * 9) * (T < CAP ? 0.7 : Math.exp(-3 * x)));
      // ChatGPT in the front row, very sure of itself; then a little too innocent
      const a1 = at("a1", 0), shy = seg(T, JOY[1], JOY[1] + 0.4, E.io2) * (1 - seg(T, PC - 0.1, PC + 0.2)), spy = seg(T, PEEK, PEEK + 0.12);
      g.at(0, 1.0 + jolt(T, a1, 0.3) + jolt(T, at("a1", 4), 0.45) + jolt(T, KB, 0.22) + jolt(T, PC, 0.2), Z - 0.05).sway(T, 0.12 - 0.45 * shy); g.s.visible = false; g.o.rotation.z += 0.1 * shy + 0.05 * spy * Math.sin(T * 30) * Math.exp(-6 * Math.max(0, T - PEEK)); g.u.talk(T, 1); g.u.turn(T, [0.15, at("a1", 4), at("a3", 0), at("a5", 0), PEEK + 0.1]);
      if (kb.show(T > KB - 0.5)) { const w = jumps(T, [[KB - 0.45, [7.5, 0.5, Z + 1.4]], [KB, [2.72, 1.12, Z + 1.4], 1.3], [JOY[0] + 0.34, [2.72, 1.12, Z + 1.4], 0.8], [JOY[1] + 0.34, [2.72, 1.12, Z + 1.4], 1.1], [JOY[2] + 0.34, [2.72, 1.12, Z + 1.4], 0.9]], 0.34); kb.at(w.x, w.y + jolt(T, PC, 0.25), w.z, w.s); kb.o.rotation.set(0, -0.14, 0.05 * Math.sin(T * 5) + (T > JOY[0] && T < JOY[2] + 0.4 ? 0.1 * Math.sin(T * 9) : 0)); kb.u.talk(T, 1); kb.s.visible = false; }
      // the dog trots in, sits down, wags its tail
      if (dog.show(T > DOG - 1.0)) { const p = seg(T, DOG - 0.95, DOG + 0.12, E.out2), s = seg(T, SIT - 0.12, SIT + 0.1, E.back(1.5)), dx = mix(6.8, 2.25, p); dog.at(dx, jolt(T, JOY[1] + 0.34, 0.25) + jolt(T, PC, 0.2), Z + 3.5); dog.o.rotation.set(0, -2.36 + 0.25 * (1 - p), 0); dog.u.walk(T, 1 - seg(T, DOG - 0.05, DOG + 0.12)); dog.u.sit(s); dog.u.wag(T, 0.35 + 0.65 * s); dog.u.tilt(0.22 * Math.sin(T * 2.2) * s + (T > PEEK ? 0.3 : 0) * seg(T, PEEK, PEEK + 0.2)); }
      if (pc.show(T > PC - 0.34)) { const w = jumps(T, [[0, [-7.6, 0, Z + 3.2]], [PC, [-3.05, 0, Z + 2.9], 1.2]], 0.34), lean = seg(T, at("a5", 2), at("a5", 4), E.io2); pc.at(w.x, w.y, w.z, w.s); pc.o.rotation.set(0.1 * lean, 0.35, -0.2 * lean); pc.u.show(lean > 0.5 ? "see" : "idle"); pc.u.talk(T, 1); }
      ring.position.set(-3.0, 0.02, Z + 3); ring.userData.run(T, PC, { from: 1, to: 4 }); bits.userData.run(T, KB, [2.72, 1.2, Z + 1.9]);
      // the corner of a note, next to the curtain. Something pulls it back
      const out = seg(T, PEEK - 0.06, PEEK + 0.16, E.back(1.6)) * (1 - seg(T, GONE - 0.03, GONE + 0.12, E.in2)), w8 = 0.04 * Math.sin(T * 26) * seg(T, PEEK + 0.2, PEEK + 0.3); paper.visible = T > PEEK - 0.1; paper.scale.setScalar(0.78); paper.position.set(mix(-0.2, -1.55, out), 0.42 + 0.06 * out + w8, Z + 1.62 + 2.7 * seg(out, 0.35, 1)); paper.rotation.z = -0.14 * out + w8;
      const y2 = jumps(T, [[0, [DK[0], 1.12, Z + 1.35]], [PC + 0.3, [0.5, 0, Z + 4.0], 1.5]], 0.4); you.at(y2.x, y2.y + jolt(T, -0.12, 0.55, 0.5) + jolt(T, at("a1", 4), 0.4) + jolt(T, KB, 0.3) + jolt(T, PEEK, 0.4), y2.z, y2.s); you.s.visible = y2.y < 0.6; you.u.pose(0, 0.09 * Math.sin(T * 5) - 0.25 * spy); face(you.o, cam);
    },
  };
}
