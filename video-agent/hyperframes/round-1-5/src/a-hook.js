// The dare. NO AI for a day slams down, ten websites pile up on you like heavy books, and Old Computer opens the door it's sure you'll come back through.
import { THREE, PAL, E, seg, mix, kf, actor, face, jolt, shock, burst, drop, hop, clamp } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const Z = -82, YX = 7.2, K = 0.92; // where you carry the books
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { SIGN, CL, BOOKS, GPT, DOOR, OPEN, ME, STOP } = CUE.hook, END = CUE.intro.SLAM, GO = BOOKS[0] - 0.75;
  const pc = actor(add, O.computer({ dare: P.shout("I DARE|YOU"), read: P.shout("READ|ALL 10"), back: P.shout("COME|BACK") }), { k: 0.66, sh: 3 }), sign = actor(add, P.sign(), { k: 1, sh: 4.4, deep: 0.35 }), TOP = sign.u.TOP, g = actor(add, O.chatgpt(), { k: 0.33, sh: 1.4 }), c = actor(add, O.claude(), { k: 0.31, sh: 1.3 }), you = actor(add, O.cursor(), { k: 0.7, sh: 1.3, deep: 0.55, dz: 0.05 });
  const books = BOOKS.map((_, i) => add(P.book(i + 1))), way = actor(add, P.door(), { k: 1, sh: 4 }), s1 = add(shock(PAL.white)), s2 = add(shock(PAL.white)), b1 = add(burst(26, 3, { size: 0.17, speed: 8, up: 3, colors: [PAL.white, PAL.black] }));
  return { root, from: -1, to: END, shakes: [[SIGN, 0.8], [BOOKS[9], 0.5], [DOOR + 0.35, 0.35]], quick: [[SIGN - 0.12, SIGN + 0.05, 4]],
    views: [[0, { look: [-0.35, 2.85, Z], d: 34, yaw: -0.12, pitch: 0.07 }], [CL, { look: [-0.35, 2.8, Z], d: 33, yaw: 0.02, pitch: 0.08 }, E.sine], [GO, { look: [-0.2, 2.75, Z], d: 32, yaw: 0.08, pitch: 0.08 }, E.sine], [GO + 0.5, { look: [6.1, 2.3, Z], d: 32, yaw: 0.14, pitch: 0.13 }, E.io4], [GPT - 0.1, { look: [6.2, 2.6, Z], d: 36, yaw: -0.02, pitch: 0.11 }, E.sine], [DOOR, { look: [6.2, 2.7, Z], d: 36, yaw: -0.06, pitch: 0.1 }, E.sine], [DOOR + 0.5, { look: [4.9, 2.6, Z], d: 41, yaw: 0.02, pitch: 0.09 }, E.io4], [STOP, { look: [4.9, 2.6, Z], d: 39.5, yaw: 0.1, pitch: 0.09 }, E.sine], [STOP + 0.12, { look: [5.7, 2.75, Z], d: 34, yaw: 0.1, pitch: 0.09, roll: -0.04 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), first = T < GO + 0.3; // "Stop.": everybody freezes
      const slam = T < SIGN ? { y: 1.0 * (1 - seg(T, 0.12, SIGN, E.in2)) + 0.1 * Math.sin(T * 14) * (T < 0.12), s: 0.04 } : drop(T, SIGN, 1, { bounce: 0.1, amp: 0.12 }); sign.show(first); sign.at(0.75, slam.y, Z, slam.s); sign.o.rotation.z = 0.05 * (1 - seg(T, 0.12, SIGN));
      // the two on top of it are thrown up by the blow, and look down again
      const up = (k, d) => TOP + slam.y + 0.05 + 0.1 * (1 - seg(T, 0.12, SIGN)) * (k > 0) + jolt(T, SIGN, 1.1 + k, 0.55 + d); g.show(first || T > GPT - 0.3); c.show(first);
      if (first) { g.at(-0.1, up(0, 0.05), Z); g.o.rotation.set(0.12, 0, 0.35 * Math.sin(Math.PI * seg(T, SIGN, SIGN + 0.6)) + 0.04 * Math.sin(T * 4)); c.at(1.65, up(0.4, 0.12) + jolt(T, CL, 0.5), Z); c.o.rotation.set(0.1, 0, -0.3 * Math.sin(Math.PI * seg(T, SIGN, SIGN + 0.67)) + 0.04 * Math.sin(T * 4 + 1)); g.s.visible = c.s.visible = false; }
      g.u.turn(T, [GPT]); g.u.talk(T, 1); c.u.spark(T, { flares: [CL] }); c.u.talk(T, 1);
      // Old Computer: in front of its sign, next to the books, at its door
      pc.walk(T, [[0, [-2.35, 0, Z + 0.6]], [GO + 0.45, [4.45, 0, Z + 0.3], 0.45], [DOOR + 0.42, [4.75, 0, Z + 0.9], 1.0]]); pc.o.position.y += jolt(T, SIGN, 0.35) + 0.5 * jolt(T, ME, 0.6, 0.4); pc.sway(T, first ? 0.22 : T < DOOR ? 0.3 : -0.12); pc.u.show(first ? "dare" : T < DOOR + 0.2 ? "read" : "back"); pc.u.talk(T, 1);
      // you, and the tower on your head: it leans more with everything that lands on it
      const n = BOOKS.filter((t) => T > t).length, last = BOOKS[Math.max(0, n - 1)], hit = n ? 0.16 * Math.exp(-9 * (T - last)) * Math.cos(24 * (T - last)) : 0, load = 0.02 * n + hit; you.walk(T, [[0, [0.75, 0, Z + 1.7]], [GO + 0.05, [2.9, 0, Z + 1.5], 1.2], [GO + 0.45, [YX + 0.12, 0, Z + 0.2], 1.5]]); const move = seg(T, GO, GO + 0.4), k = mix(0.7, K, move); you.o.scale.set(k * (1 + load * 0.5), k * (1 - load) * (first ? 1 : 1), k); you.o.position.y += jolt(T, SIGN, 0.7, 0.4); you.u.pose(0, 0.08 * Math.sin(T * (n ? 13 : 5)) * (n ? 0.35 : 1)); face(you.o, cam);
      const base = 1.52 * K * (1 - load), tilt = 0.012 * Math.sin(T * 6) * n * 0.35 + 0.05 * seg(T, GPT, GPT + 0.3) * Math.sin((T - GPT) * 5) + 0.22 * seg(T, OPEN, STOP, E.in2), spot = (i) => { const u = i * P.BOOK; return [YX - 0.12 - 0.5 * tilt * u * u * 0.62 - tilt * u, base + u * (1 - 0.1 * Math.abs(tilt)), tilt * (0.5 + 0.62 * u)]; };
      books.forEach((b, i) => { const t = BOOKS[i], f = seg(T, t - 0.34, t, E.in2); b.visible = T > t - 0.34; if (!b.visible) return; const [x, y, r] = spot(i); b.position.set(x + 0.16 * Math.sin(i * 2.3) + 3.6 * (1 - f), y + 0.9 * (1 - f * f), Z + 0.1 + 0.05 * Math.sin(i * 5) + 0.6 * (1 - f)); b.rotation.set(1.25 * (1 - f), 0.16 * Math.sin(i * 3.1), r + 0.3 * (1 - f) * (i % 2 ? 1 : -1)); });
      if (!first && T > GPT - 0.3) { const [x, y, r] = spot(10), d = drop(T, GPT, 3.5, { bounce: 0.2 }); g.at(x, y + d.y, Z + 0.1, d.s); g.o.rotation.set(0.05, 0, r); g.s.visible = false; }
      way.show(T > DOOR + 0.05); way.drop(T, DOOR + 0.35, [2.6, 0, Z - 0.9], 7, { bounce: 0.12, amp: 0.1 }); way.u.open(seg(T, OPEN, OPEN + 0.6, E.back(1.2)) * (1 + 0.02 * Math.sin(T * 3)));
      s1.position.set(0.75, 0.02, Z); s1.userData.run(T, SIGN, { from: 1.2, to: 7 }); b1.userData.run(T, SIGN, [0.75, 0.2, Z + 0.4]); s2.position.set(YX, 0.02, Z); s2.userData.run(T, BOOKS[9], { from: 0.8, to: 5 });
    },
  };
}
