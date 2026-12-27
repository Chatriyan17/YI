// The hook starts where the last film ended: the shopping list on the table, and you with an AI sticker. Three more get slapped on, until nobody
// can read the list. Keyboard peels a corner off: the milk is still there. Old Computer asks what was taken away.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, put, kf, size, mesh, group, rbox, mat, blob, burst, hop } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], TOP = 1.13;
const say = (n) => (x, w) => { O.print(x, "TAKEN AWAY", w / 2, 0.5, 0.22); O.print(x, n || "?", w / 2, 1.62, 0.8, { set: "head", color: n ? PAL.lav : PAL.grey }); };
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { BOR, ADD, BTN, CHAT, SPA, GAM, KB, PEEL, HUM, PC, ZERO, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const tb = add(group(mesh(rbox(7.2, 0.36, 4.6, 0.14, 4), mat.black(), { x: 0, y: 0.95, z: 0 }), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => mesh(rbox(0.36, 0.9, 0.36, 0.08, 2), mat.black(), { x: x * 3.1, y: 0.42, z: z * 1.8 }))))), tsh = add(blob(8.4, 4.6, 0.36)), ls = add(P.shopping()), cup = add(P.tea()), st = add(P.sticker(0.72)), you = add(O.cursor());
  const gpt = actor(add, O.chatgpt(), { k: 0.47, sh: 1.9 }), gam = actor(add, O.gamma(), { k: 0.42, sh: 1.8 }), kb = add(O.keyboard()), pc = actor(add, O.computer({ sum: say(""), zero: say("0") }), { k: 0.52, sh: 2.2 });
  // the stickers, each with its place on the paper, its tilt, and where it comes from
  const S = [["button", BTN, [0.03, 0.42], 0.05, [3, 1.4]], ["chat", CHAT, [0.0, -0.72], -0.07, [-3.4, 0.4]], ["sparkles", SPA, [0.02, -1.62], 0.06, [3, 1]]].map(([k, t, p, a, from], i) => { const o = P.peeler(k); ls.userData.pap.add(o); return { o, t, p, a, from, i }; }), bits = add(burst(26, 3, { size: 0.13, speed: 6, up: 3, colors: [PAL.white, PAL.lav] })), glit = add(P.glitter(34, 8));
  return { root, from: -1, to: END, shakes: [[BTN, 0.3], [CHAT, 0.35], [SPA, 0.45], [HUM, 0.3]], quick: S.map((s) => [s.t - 0.16, s.t + 0.04, 4]),
    views: [[0, { look: [A[0], 2.85, A[2]], d: 33, yaw: -0.08, pitch: 0.2 }], [ADD, { look: [A[0] - 0.1, 2.85, A[2]], d: 32, yaw: 0.02, pitch: 0.18 }, E.sine], [SPA + 0.2, { look: [A[0] - 0.2, 2.95, A[2]], d: 32, yaw: 0.13, pitch: 0.17 }, E.sine], [PEEL + 0.35, { look: [A[0] - 0.6, 3.0, A[2]], d: 28, yaw: 0.02, pitch: 0.12 }, E.io3], [HUM - 0.12, { look: [A[0] - 0.6, 3.0, A[2]], d: 27, yaw: -0.02, pitch: 0.12 }, E.sine], [HUM + 0.3, { look: [A[0] + 0.1, 2.8, A[2]], d: 28, yaw: -0.08, pitch: 0.15 }, E.io3], [PC + 0.4, { look: [A[0], 2.8, A[2]], d: 32, yaw: 0.03, pitch: 0.14 }, E.io3], [STOP, { look: [A[0], 2.8, A[2]], d: 31.5, yaw: 0.1, pitch: 0.13 }, E.sine], [STOP + 0.14, { look: [A[0], 2.8, A[2]], d: 27, yaw: 0.1, pitch: 0.13, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), slap = S.reduce((v, s) => v + (T > s.t ? Math.exp(-7 * (T - s.t)) * Math.cos(19 * (T - s.t)) : 0), 0), hush = seg(T, PC, PC + 0.4);
      tb.position.set(A[0] - 0.2, 0, A[2]); tsh.position.set(A[0] - 0.2, 0.012, A[2] + 0.2);
      ls.position.set(A[0] - 0.55, 3.2, A[2] - 0.35); ls.rotation.set(-0.3 - 0.13 * slap, 0.04 * Math.sin(T * 1.4), 0.02 * Math.sin(T * 1.9) + 0.012 * slap); [0, 1, 2, 3].forEach((i) => ls.userData.write(i, 1));
      cup.position.set(A[0] + 2.75, TOP, A[2] - 0.6); cup.scale.setScalar(1.15); cup.userData.steam(T);
      S.forEach((s) => { const p = seg(T, s.t - 0.24, s.t, E.in2), land = T > s.t ? 0.16 * Math.exp(-9 * (T - s.t)) * Math.cos(21 * (T - s.t)) : 0; size(s.o, T > s.t - 0.24 ? mix(0.55, 1, p) * (1 + land) : 0); s.o.position.set(s.p[0] + s.from[0] * (1 - p), s.p[1] + s.from[1] * (1 - p) + 0.8 * p * (1 - p), 0.12 + 0.05 * s.i + 3.6 * (1 - p)); s.o.rotation.set(0, 0, s.a + (1 - p) * 1.5 * (s.i % 2 ? 1 : -1)); });
      const lift = 0.8 * seg(T, PEEL, PEEL + 0.42, E.back(1.3)) + 0.02 * Math.sin(T * 5) * seg(T, PEEL + 0.4, PEEL + 0.6); S[0].o.userData.peel(lift, [-1, -0.12], 0.3); [1, 2].forEach((i) => S[i].o.userData.peel(T > S[i].t ? 0.05 + 0.012 * Math.sin(T * 3 + i) : 0, i === 1 ? [1, 0.6] : [1, -0.8]));
      // ChatGPT stands beside the list from the first picture on; Keyboard lands on its head to reach the corner
      const beat = [BOR, ADD, CHAT, HUM].reduce((v, t) => v + jolt(T, t - 0.05, 0.3), 0), squ = T > KB ? -0.2 * Math.exp(-7 * (T - KB)) * Math.cos(20 * (T - KB)) - 0.05 : 0;
      gpt.at(A[0] - 3.05, TOP + beat, A[2] + 1.35, squ); gpt.s.position.y = TOP + 0.015; gpt.sway(T, 0.12 + 0.5 * seg(T, HUM - 0.1, HUM + 0.1) - 0.2 * hush); gpt.u.turn(T, [BOR, ADD, CHAT, HUM]); gpt.u.talk(T, 1);
      const gin = seg(T, GAM, GAM + 0.45, E.back(1.3)), gy = 3.75 + 0.14 * Math.sin(T * 2.2) + jolt(T, SPA - 0.05, 0.4) - 0.25 * seg(T, HUM, HUM + 0.4, E.io2); gam.show(T > GAM - 0.02); gam.at(A[0] + mix(6.5, 2.35, gin), gy, A[2] + 0.3); gam.s.visible = false; gam.sway(T, -0.22 - 0.35 * seg(T, HUM - 0.1, HUM + 0.1), 1); gam.u.float(T); gam.u.talk(T, 1);
      const q = hop(T, KB - 0.42, KB, [A[0] - 6.2, TOP, A[2] + 2.4], [A[0] - 3.05, TOP + 1.93 * (1 + squ), A[2] + 1.45], 2.2); kb.visible = T > KB - 0.42; put(kb, q.x + 0.12 * seg(T, PEEL, PEEL + 0.3), q.y + (T > KB ? beat + 1.93 * 0 : 0), q.z, 0.4, q.s); kb.rotation.set(0, 0.2 + 0.25 * hush, 0.09 * Math.sin(T * 6) * seg(T, PEEL, PEEL + 0.2) * (1 - hush)); kb.userData.talk(T, 1);
      pc.show(T > PC - 0.05); const roll = seg(T, PC, PC + 0.55, E.out3); pc.at(A[0] + mix(7.5, 1.95, roll), TOP, A[2] + 1.45); pc.s.position.y = TOP + 0.015; pc.o.rotation.set(0, -0.16 + 0.08 * Math.sin(T * 1.3), 0.12 * (1 - roll) - 0.1 * (T > PC + 0.5 ? Math.exp(-7 * (T - PC - 0.5)) * Math.sin(16 * (T - PC - 0.5)) : 0)); pc.u.show(T > ZERO ? "zero" : T > PC + 0.9 ? "sum" : "idle"); pc.u.talk(T, 1);
      // you: hold the sticker, get blown aside by the others, and at the end everybody looks at you
      const knock = S.reduce((v, s) => v + jolt(T, s.t, 0.5, 0.36), 0), P0 = [[0, 1.5], [ADD + 0.1, 1.5], [ADD + 0.35, 0.9], [BTN - 0.1, 0.9], [BTN + 0.2, 1.7], [PEEL, 1.6], [PEEL + 0.4, 1.35], [HUM + 0.1, 1.35], [HUM + 0.4, 0.75], [PC + 0.1, 0.75], [PC + 0.45, -0.45]], x = kf(T, ...P0.map(([t, v]) => [t, v, E.io3])), low = T > HUM ? 0.24 * seg(T, HUM, HUM + 0.16) * (1 - 0.4 * seg(T, HUM + 0.5, HUM + 1)) : 0;
      put(you, A[0] + x, TOP + knock + jolt(T, HUM, 0.35), A[2] + 1.75, 0.78); you.userData.pose(-low, 0.08 * Math.sin(T * 4) - 0.25 * knock); face(you, cam);
      const hold = T < BTN; size(st, 0.95 * (1 - seg(T, HUM + 0.2, HUM + 0.45, E.in2))); st.position.set(A[0] + x - 0.5, TOP + knock + 1.86 + 0.1 * Math.sin(T * 4) + (hold ? 0.1 * jolt(T, ADD, 1) : 0), A[2] + 1.6); face(st, cam); st.rotateZ(0.14 * Math.sin(T * 3.1));
      bits.userData.run(T, SPA, [A[0] - 0.4, 2.4, A[2] + 1]); glit.userData.run(T, SPA, [A[0] + 1.6, 3.6, A[2] + 1.6], [A[0] - 0.4, 3.8, A[2] + 1.8], 5, 2.4);
    },
  };
}
