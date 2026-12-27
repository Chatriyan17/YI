// Ten seconds: an electricity bill as big as a house, and every shout throws one more idea at it. Then all of it comes down.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, hop, shock, burst, size, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], BIG = 1.06;
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { START, CHAT, KB, BOT, BOTH, DROP, PC, CLAUDE, PICK, STOP } = CUE.hook, END = CUE.intro.SLAM, HITS = [CHAT, BOT, BOTH], LAND = DROP + 0.34;
  const bill = actor(add, P.bill(), { k: 1, sh: 5.4, deep: 0.3 }), watch = add(P.stopwatch()), chat = add(P.chat()), bot = add(P.robot()), two = add(P.both()), shade = add(O.blob(6.5, 2.6, 0.36)), screw = add(P.screw());
  const gpt = actor(add, O.chatgpt(), { k: 0.4, sh: 2 }), gam = actor(add, O.gamma(), { k: 0.38, sh: 1.9 }), kb = actor(add, O.keyboard(), { k: 0.44, sh: 2.4 }), pc = actor(add, O.computer({ no: ["RANDOM."], all: ["ALL OF IT."] }), { k: 0.6, sh: 2.8 }), cl = actor(add, O.claude(), { k: 0.42, sh: 2 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  const ring = add(shock(PAL.white)), dust = add(burst(12, 4, { size: 0.2, speed: 5, up: 1.6, colors: [PAL.white, "#D9C8B4"] })), sparks = [BOTH + 0.4, BOTH + 0.62, BOTH + 0.84].map((t, i) => ({ t, o: add(burst(5, 40 + i, { size: 0.1, speed: 5, up: 3, life: 0.5, colors: [PAL.lav] })) }));
  /** thrown from off to one side, sticks in the bill, comes down with it and falls over slowly */
  const thrown = (o, T, t, from, hit, end, k) => { o.visible = T > t - 0.26; const p = seg(T, t - 0.26, t), d = seg(T, DROP, LAND, E.in2), slow = seg(T, LAND + 0.02, LAND + end.dur, E.back(0.9)), sw = 0.05 * Math.sin(T * 7) * seg(T, t, t + 0.2) * (1 - d); const x = mix(mix(from[0], hit[0], p), end.x, d * 0.5 + slow * 0.5), y = mix(mix(from[1], hit[1], p) + 1.4 * p * (1 - p) * 4 * 0.4, end.y0, d), z = mix(mix(from[2], hit[2], p), end.z, d); o.position.set(A[0] + x, mix(y, end.y, slow), A[2] + z); o.rotation.set(0, mix(hit[4] || 0, end.ry || 0, slow), mix(mix(from[3], hit[3], p) + sw + wobble(T, t, 0.12, 3, 5), end.r, slow)); const q = T > t ? 0.14 * Math.exp(-9 * (T - t)) * Math.cos(20 * (T - t)) : 0; o.scale.set(k * (1 + q), k * (1 - q), k * (1 + q)); };
  return { root, from: -1, to: END, shakes: [[CHAT, 0.35], [BOT, 0.45], [BOTH, 0.6], [LAND, 0.75], [PC, 0.35]], quick: [...HITS.map((t) => [t - 0.26, t + 0.03, 4]), [DROP, LAND + 0.04, 5]],
    views: [[0, { look: [A[0], 2.5, A[2]], d: 36, yaw: -0.13, pitch: 0.03 }], [CHAT - 0.3, { look: [A[0], 2.5, A[2]], d: 34.5, yaw: 0.02, pitch: 0.04 }, E.sine], [BOTH, { look: [A[0], 2.45, A[2]], d: 33.5, yaw: 0.13, pitch: 0.05 }, E.sine], [DROP, { look: [A[0], 2.45, A[2]], d: 34, yaw: 0.05, pitch: 0.06 }, E.sine], [PC + 0.1, { look: [A[0] - 0.1, 2.0, A[2]], d: 30, yaw: -0.06, pitch: 0.12 }, E.io3], [CLAUDE, { look: [A[0], 2.0, A[2]], d: 29, yaw: -0.1, pitch: 0.12 }, E.sine], [STOP, { look: [A[0] + 0.3, 2.05, A[2]], d: 26.5, yaw: 0.04, pitch: 0.11 }, E.io2], [STOP + 0.12, { look: [A[0] + 0.3, 2.1, A[2]], d: 24, yaw: 0.04, pitch: 0.11, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), sway = HITS.reduce((v, t, i) => v + wobble(T, t, [0.05, -0.06, 0.09][i], 1.6, 2.6), 0) + 0.012 * Math.sin(T * 1.6) + (T > BOTH ? 0.018 * Math.sin(T * 13) * seg(T, BOTH + 0.3, DROP) : 0), d = seg(T, DROP, LAND, E.in2);
      bill.at(A[0] - 0.3, mix(0.28 + 0.06 * Math.sin(T * 1.8), 0.02, d), A[2] - 1.1, 0, BIG); bill.o.rotation.z = sway * (1 - d); bill.u.fold(0.97 * seg(T, DROP + 0.06, LAND + 0.03, E.in2));
      thrown(chat, T, CHAT, [5, 4.5, 3, -1.2], [-1.35, 2.9, -0.55, 0.2], { x: -1.05, y0: 0.4, y: 0.32, z: 0.5, r: 0.95, dur: 0.75 }, 0.92);
      thrown(bot, T, BOT, [-5, 3.5, 3, 1.4], [0.95, 1.75, -0.4, -0.22, -0.2], { x: 1.7, y0: 0.0, y: 0.5, z: -0.9, r: -1.5, ry: -0.3, dur: 0.95 }, 0.74);
      thrown(two, T, BOTH, [-5, 6, 3, 1.2], [-0.25, 0.75, 0.15, 0.06], { x: 0.35, y0: 0.0, y: 0.42, z: 0.35, r: 1.12, ry: 0.25, dur: 1.1 }, 0.72);
      const w = seg(T, DROP + 0.05, LAND + 0.1, E.in2), wb = T > LAND + 0.1 ? 0.16 * Math.exp(-6 * (T - LAND - 0.1)) * Math.abs(Math.sin(12 * (T - LAND - 0.1))) : 0; watch.scale.setScalar(0.78); watch.position.set(A[0] + mix(2.35, 2.05, w), mix(3.95 + 0.05 * Math.sin(T * 2.4), 0.76, w) + wb, A[2] + mix(0.4, 0.5, w)); watch.rotation.set(-0.1 * w, -0.12, -0.35 * w + 0.03 * Math.sin(T * 6.28) * (1 - w)); watch.userData.left(10 - Math.max(0, Math.min(T, LAND) - START));
      shade.position.set(A[0] + 0.6, 0.012, A[2] + 0.2); shade.visible = T > LAND - 0.05;
      ring.position.set(A[0], 0.03, A[2]); ring.userData.run(T, LAND, { from: 1.5, to: 6 }); dust.userData.run(T, LAND, [A[0], 0.3, A[2] + 0.6]); sparks.forEach((s, i) => s.o.userData.run(T, s.t, [A[0] + [-0.9, 1.0, 0.1][i], [3.2, 2.2, 3.4][i], A[2] - 0.2]));
      const jump = (k) => HITS.reduce((v, t) => v + jolt(T, t, k), 0) + jolt(T, LAND, k * 1.5);
      // ChatGPT gives the orders, then stands behind the heap and says nothing
      const back = hop(T, LAND + 0.15, LAND + 0.55, [A[0] - 2.75, 0, A[2] + 1.6], [A[0] - 0.9, 0, A[2] - 2.6], 1.2); gpt.at(back.x, back.y + jump(0.2) + jolt(T, 0.62, 0.5), back.z, back.s).sway(T, 0.2); gpt.u.talk(T, 1); gpt.u.turn(T, [0.6, 2.1, BOTH]);
      gam.show(T > CHAT - 0.75); const g = hop(T, CHAT - 0.72, CHAT - 0.38, [A[0] + 6, 0, A[2] + 2], [A[0] + 1.75, 0, A[2] + 2], 1.4), g2 = hop(T, LAND + 0.05, LAND + 0.4, [A[0] + 1.75, 0, A[2] + 2], [A[0] + 1.3, 0, A[2] - 2.8], 0.9), gg = T < LAND ? g : g2; gam.at(gg.x, gg.y + jump(0.15) * (T > CHAT), gg.z, gg.s).sway(T, -0.2, 1); gam.u.talk(T, 1); gam.u.float(T);
      kb.show(T > KB - 0.35 && T < PC); kb.hop(T, KB - 0.32, KB + 0.02, [A[0] - 6.5, 0, A[2] + 3], [A[0] - 1.0, 0, A[2] + 3], 1.2).sway(T, 0.15, 2); kb.o.position.y += jump(0.15) * (T > KB) - 5 * seg(T, LAND + 0.05, PC - 0.02, E.in2); kb.o.position.x -= 6 * seg(T, LAND, PC - 0.05, E.in2); kb.u.talk(T, 1);
      pc.drop(T, PC, [A[0] - 2.05, 0, A[2] + 1.9]).sway(T, 0.22); pc.u.show(T > PC + 0.75 ? "all" : "no"); pc.u.talk(T, 1);
      cl.show(T > CLAUDE - 0.4); cl.hop(T, CLAUDE - 0.36, CLAUDE, [A[0] - 0.4, 0, A[2] + 7], [A[0] + 0.15, 0, A[2] + 3.1], 1.8).sway(T, -0.1, 1); cl.o.rotation.z += 0.12 * seg(T, PICK, PICK + 0.4, E.out3); cl.u.talk(T, 1); cl.u.spark(T, { flares: [CLAUDE] });
      // it takes one screw out of the heap and looks at it
      const s = seg(T, PICK - 0.35, PICK + 0.1, E.out3); size(screw, 0.95 * pop(T, PICK - 0.38)); screw.position.set(A[0] + mix(0.9, 1.35, s), mix(0.6, 2.35, s) + 0.05 * Math.sin(T * 3), A[2] + mix(0.6, 3.0, s)); screw.rotation.set(0.25, T * 1.6, -0.35);
      // you stand under it all, duck at every hit, and get out just in time
      const run = hop(T, DROP - 0.12, LAND, [A[0] + 0.35, 0, A[2] + 1.9], [A[0] + 1.55, 0, A[2] + 3.6], 0.9), duck = HITS.reduce((v, t) => v - 0.42 * Math.exp(-5 * Math.max(0, T - t)) * (T > t), 0); you.at(run.x, run.y, run.z, run.s + duck * 0.7); face(you.o, cam); you.u.pose(0, (T < DROP ? 0.12 : 0.06) * Math.sin(T * 6));
    },
  };
}
