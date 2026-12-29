// The wedding party, in the evening. White rabbits pour out of a hat as big as a house, and the robot, proud of its trick, claps. Every clap is one more.
import { THREE, PAL, E, seg, mix, clamp, hash, actor, face, pop, jolt, mat, mesh, group, size, show, blob, jumps } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { herd, slots, clapping, clapWord, toss, land } from "./herd.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], at = (x, y, z) => [A[0] + x, y, A[2] + z], GLOW = 0.3, S = 1.08;
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { BUNCH, BOW, CLAP, LAG, JOY, UP, LEAN, EYES, BURST, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const hat = add(X.topHat()); hat.position.set(...A); add(blob(10.5, 7, 0.55)).position.set(A[0], 0.012, A[2] + 0.4);
  const kb = actor(add, O.keyboard(), { k: 0.72, sh: 3.4 }), bot = actor(add, O.robot(), { k: 0.86, sh: 2 }), pc = actor(add, O.computer({ hello: ["HELLO?"] }), { k: 0.62, sh: 0.1 }), you = actor(add, O.cursor(), { k: 0.78, sh: 1.4, deep: 0.55 }), word = add(clapWord(1.15)), lamps = add(X.garland([[-10, 11.2], [-3.4, 10.2], [3.4, 10.2], [10.5, 11.2]], 26)); lamps.position.set(A[0], 0, A[2] - 14);
  // the heap: high at both sides of the hat, low in front, with room for Keyboard and for the robot
  const hill = (x, z) => { const r = Math.hypot(x, z); if (r < 3.0 || z < -1.4) return -1; if (Math.hypot(x + 3.5, z - 4.6) < 1.25) return -1; if (Math.abs(x - 1.35) < 1.75 && z > 3.6 && z < 4.7) return -1; return Math.abs(x) > 2.7 && z < 3.6 ? 2.1 - 0.28 * Math.max(0, Math.abs(x) - 3.4) : z > 4.6 ? 0.2 : 1.0; };
  const P0 = slots(hill, [-5.6, 5.4, -1.2, 5.9], { s: S, seed: 4, wide: 1.12 }), n = P0.length, late = 15, places = P0.map((q) => ({ ...q, x: A[0] + q.x, z: A[2] + q.z }));
  // who comes when: most sit there already; two bunches in the first line
  const heap = add(herd(places, (i) => { const k = i - (n - late); return k < 0 ? -99 : k < 7 ? BUNCH[0] - 0.62 + 0.085 * k : BUNCH[1] - 0.1 + 0.1 * (k - 7); }, { from: at(0, 3.0, 0), peak: 6.6, glow: GLOW }));
  // the three that answer a clap, and the last bunch that freezes in the air
  const three = CLAP.map((t, i) => ({ r: actor(add, X.rabbit(), { k: 0.95, sh: 1.4 }), t: t + LAG, to: [at(1.35, 2.18, 4.15), at(0.5, 2.18, 4.15), at(2.25, 2.18, 4.2)][i] })), burst = add(X.rabbits(9)), last = Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 6.28 + 0.4; return { to: at(5.6 * Math.cos(a), 1, 5.6 * Math.sin(a) + 1.4), t: BURST + 0.03 * ((i * 4) % 9), peak: 8.2 + 1.9 * hash(i + 2) }; });
  three.forEach((q) => { q.r.u.skin.emissiveIntensity = GLOW; }); burst.userData.skin.emissiveIntensity = GLOW;
  // the four you carry
  const four = Array.from({ length: 4 }, () => { const r = add(X.rabbit()); r.userData.skin.emissiveIntensity = GLOW; return r; });
  // two eyes in the dark
  const eye = (s) => { const g = group(mesh(new THREE.CircleGeometry(0.2, 32).scale(0.86, 1.12, 1), mat.flat("#FFFFFF")), mesh(new THREE.CircleGeometry(0.1, 24), mat.flat("#120E12"), { x: 0, y: -0.02, z: 0.01 })); g.position.x = s * 0.3; return g; }, eyes = add(group(eye(-1), eye(1)));
  const near = actor(add, X.rabbit(), { k: 1.5, sh: 2 }); near.u.skin.emissiveIntensity = GLOW;
  return { root, from: -1, to: END, shakes: [...CLAP.map((t) => [t + LAG, 0.12]), [BURST + 0.05, 0.35]], quick: [],
    views: [[0, { look: at(-0.25, 2.8, 1), d: 45, yaw: -0.13, pitch: 0.1 }], [BOW - 0.1, { look: at(-0.25, 2.8, 1), d: 43.5, yaw: -0.05, pitch: 0.12 }, E.sine], [BOW + 0.35, { look: at(-0.7, 2.8, 2), d: 40, yaw: 0.06, pitch: 0.12 }, E.io3], [UP - 0.05, { look: at(-0.5, 2.8, 2), d: 41, yaw: 0.14, pitch: 0.12 }, E.sine], [UP + 0.6, { look: at(0.35, 6.0, -0.6), d: 31, yaw: 0.1, pitch: 0.78 }, E.io3], [STOP, { look: at(0.3, 6.0, -0.6), d: 29.5, yaw: -0.04, pitch: 0.8 }, E.sine], [STOP + 0.12, { look: at(0.3, 6.1, -0.6), d: 28, yaw: -0.04, pitch: 0.78, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), far = seg(T, UP - 0.1, UP + 0.2);
      hat.userData.rumble(T, 0.5 * (Math.max(...[...BUNCH, ...CLAP].map((t) => (T > t - 0.2 ? Math.exp(-3 * Math.abs(T - t - 0.05)) : 0))) + 1.6 * seg(T, BURST - 0.25, BURST) * (1 - seg(T, BURST, BURST + 0.3)))); lamps.userData.run(T);
      heap.userData.run(T);
      const hits = three.map((q) => q.t + 0.95); kb.at(...at(1.35, 0.62 - hits.reduce((v, t) => v + 0.12 * (T > t ? Math.exp(-7 * (T - t)) * Math.cos(20 * (T - t)) : 0), 0), 4.15)); kb.sway(T, -0.06, 1); kb.u.talk(T, 1);
      three.forEach(({ r, t, to }, i) => { if (!r.show(T > t)) return; const f = toss(T, t, at(0.6 * (i - 1) * 0.6, 3.0, 0.4), to, 6.3, 0.95), l = land(T, t + 0.95); r.at(f.x, f.y - (T > t + 0.95 ? 0.1 * Math.exp(-7 * (T - t - 0.95)) : 0), f.z, l + 0.012 * Math.abs(f.v)); r.s.visible = false; r.o.rotation.set(clamp(-f.v * 0.04, -0.4, 0.4), (i - 1) * 0.35 + 0.15 * Math.sin(T * 1.7 + i), 0); r.u.ears(X.earLag(f.v) + 1.1 * Math.max(0, -l) + 0.07 * Math.sin(T * 3 + i)); });
      // the robot: arms up for "Magic", then it bows, then it claps
      const c = clapping(bot.o, T, CLAP), bow = Math.sin(Math.PI * seg(T, BOW + 0.32, BOW + 0.76)) , up = seg(T, BOW - 0.05, BOW + 0.12, E.out3) * (1 - seg(T, BOW + 0.3, BOW + 0.5)), joy = seg(T, JOY, JOY + 0.15) * (1 - seg(T, JOY + 0.7, JOY + 0.95)); bot.at(...at(-3.5, jolt(T, BOW, 0.35) + jolt(T, JOY + 0.05, 0.4) + jolt(T, JOY + 0.42, 0.3), 4.6)); bot.sway(T, 0.22); bot.o.rotation.x = 0.5 * bow; bot.u.talk(T, 1); bot.u.wind(T, 0.8); bot.u.look(0.35 * Math.sin(T * 1.4), 0.12 * Math.sin(T * 2.3)); const h = Math.max(up, joy); if (c.on < 0.05) bot.u.arms(mix(0.25, 2.6, h), mix(0.25, 2.6, h));
      word.userData.run(T, CLAP, at(-3.3, 4.15, 5.6), cam);
      // you, with four of them on your arm and no idea where to put them
      const away = seg(T, UP + 0.25, UP + 0.3), run = 1.05 * Math.sin(T * 1.9 + 0.6); you.at(...at(-0.9 + 0.55 * run, 0.12 * Math.abs(Math.sin(T * 6)), 6.6)); you.u.pose(0, 0.12 * Math.cos(T * 1.9 + 0.6)); face(you.o, cam); you.show(true);
      four.forEach((r, i) => { const w = 0.05 * (i + 1) * Math.sin(T * 5 - i * 0.7); r.position.set(you.o.position.x - 0.62 + w, you.o.position.y + 1.32 + i * 0.62, you.o.position.z + 0.12); r.scale.setScalar(0.62); r.rotation.set(0, 0.5 * (i % 2 ? 1 : -1) + 0.2 * Math.sin(T * 2 + i), -w * 1.2); r.userData.ears(0.2 * Math.sin(T * 6 + i)); });
      // Old Computer climbs onto the brim and leans over
      pc.show(T > UP - 0.02); pc.hop(T, UP - 0.02, UP + 0.42, at(6.5, 3.2, -1), at(2.62, 5.12, -0.75), 2.2); pc.s.visible = false; const lean = E.io2(seg(T, LEAN - 0.1, LEAN + 0.35)); pc.o.rotation.set(0.34 * lean, -0.72, 0.3 * lean + 0.03 * Math.sin(T * 3)); pc.u.show(T > EYES - 0.5 ? "hello" : "idle"); pc.u.talk(T, 1);
      const blink = Math.min(1, ...[EYES + 0.34, EYES + 0.52].map((t) => 1 - Math.sin(Math.PI * seg(T, t, t + 0.12)))), ey = pop(T, EYES, BURST - 0.03, 0.2); eyes.visible = ey > 0; eyes.position.set(...at(-0.35 + 0.18 * Math.sin((T - EYES) * 3), 3.75, -0.55)); eyes.quaternion.copy(cam.quaternion); eyes.scale.set(1.15 * Math.max(0.01, ey), 1.15 * Math.max(0.02, ey * blink), 1);
      last.forEach((q, i) => { if (T < q.t) return burst.userData.off(i); const f = toss(T, q.t, at(0.5 * (hash(i) - 0.5), 2.2, 0.4 * (hash(i + 5) - 0.5)), q.to, q.peak, 1.15); return burst.userData.put(i, f.x, f.y, f.z, { s: 1.0, yaw: i * 1.4, lean: -0.3, ear: X.earLag(f.v), stretch: 0.01 * Math.abs(f.v), floor: null }); }); burst.userData.done();
      // one of them jumps right past the lens in the first second
      const f = toss(T, -0.42, at(-5.6, 0.2, 15), at(1.8, -2.4, 17), 4.1, 1.35); if (near.show(T < 0.95)) { near.at(f.x, f.y, f.z, 0.02 * Math.abs(f.v)); near.s.visible = false; near.o.rotation.set(-0.25, 0.75, 0); near.u.ears(X.earLag(f.v)); } show(!away || T > 0, you.o);
    },
  };
}
