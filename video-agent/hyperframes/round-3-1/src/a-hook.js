// The magic show. Gamma pulls eight slides out of one sentence, Keyboard is sold, and Old Computer follows the cable to a very big plug.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, burst, size, hop } from "./lib.js";
import * as O from "./objects.js";
import { theatre, plug, socket, cable, TOP, TAIL, MID } from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], S = [A[0], 0, A[2] - 2.4], W = [A[0] + 10.6, 0, A[2] - 0.4], YAW = 0.62, DX = Math.cos(YAW), DZ = -Math.sin(YAW);
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { TYPE, SEND, FAN, KB, PC, PLUG, GPT, NO, BORN, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const th = add(theatre()), g = actor(add, O.gamma(), { k: 0.56, sh: 0.1 }), kb = actor(add, O.keyboard(), { k: 0.5, sh: 2.4 }), pc = actor(add, O.computer({ no: ["NO", "MAGIC."], pull: ["UNPLUG", "IT."], born: ["SLIDES:", "OLDER", "THAN YOU"] }), { k: 0.6, sh: 2.8 }), gpt = actor(add, O.chatgpt(), { k: 0.5, sh: 2.2 }), you = actor(add, O.cursor(), { k: 0.72, sh: 1.2, deep: 0.55, dz: 0.05 });
  const box = add(O.promptBox(["8 slides about AI"], { w: 4.4, size: 0.36 })), deck = O.DECK.map((d) => add(O.slide(d, { w: 1.62, thin: 0.8 }))), so = add(socket()), pl = add(plug()), cb = add(cable()), ring = add(shock(PAL.white)), bits = add(burst(16, 3, { size: 0.15, speed: 6, up: 3, colors: [PAL.white, PAL.lav] }));
  th.position.set(...S); th.userData.curtain(1); th.userData.light(1); th.userData.glow(0); so.position.set(W[0], 0, W[2]); so.rotation.y = YAW; pl.rotation.y = YAW;
  const pan = PLUG - 0.16;
  return { root, from: -1, to: END, shakes: [[KB, 0.25], [PLUG, 0.55], [GPT, 0.35]], quick: [[FAN, FAN + 0.5, 2]],
    views: [[0, { look: [A[0], 2.75, S[2]], d: 33, yaw: -0.12, pitch: 0.07 }], [KB - 0.1, { look: [A[0], 2.75, S[2]], d: 31.5, yaw: 0.06, pitch: 0.08 }, E.sine], [PC - 0.1, { look: [A[0], 2.6, S[2]], d: 34, yaw: 0.08, pitch: 0.09 }, E.io2], [PLUG - 0.36, { look: [A[0] + 0.5, 2.5, S[2]], d: 34, yaw: 0.1, pitch: 0.09 }, E.sine], [PLUG + 0.12, { look: [W[0] - 2.35, 2.35, A[2]], d: 31, yaw: 0.02, pitch: 0.08 }, E.io3], [GPT - 0.1, { look: [W[0] - 2.35, 2.35, A[2]], d: 29.5, yaw: 0.0, pitch: 0.08 }, E.sine], [GPT + 0.4, { look: [W[0] - 2.7, 2.4, A[2]], d: 34, yaw: -0.06, pitch: 0.09 }, E.io2], [STOP, { look: [W[0] - 2.7, 2.35, A[2]], d: 32, yaw: 0.06, pitch: 0.1 }, E.sine], [STOP + 0.12, { look: [W[0] - 2.4, 2.4, A[2]], d: 28, yaw: 0.06, pitch: 0.1, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), lift = 0.12 + 0.07 * Math.sin(T * 2.4), cast = seg(T, SEND, FAN, E.io2) * (1 - seg(T, FAN, FAN + 0.3, E.out2));
      g.at(A[0], TOP + lift + 0.18 * cast, S[2] + 0.1, 0.1 * cast - 0.13 * Math.exp(-9 * Math.max(0, T - FAN)) * (T > FAN)); g.o.rotation.set(0, 0.12 * Math.sin(T * 1.5) - 0.55 * cast, 0.04 * Math.sin(T * 2.2)); g.u.talk(T, 1); g.u.float(T); g.s.visible = false;
      // the sentence flies into Gamma, eight slides come out like a hand of cards
      const fly = seg(T, SEND + 0.12, FAN - 0.08, E.in2); size(box, 1 - 0.97 * fly); box.visible = fly < 1; box.position.set(A[0], mix(4.25, 2.0, fly), S[2] + mix(1.2, 0.9, fly)); face(box, cam); box.rotateZ(0.03 * Math.sin(T * 2)); box.userData.type(T, TYPE, SEND - 0.25); box.userData.press(T, SEND);
      deck.forEach((d, i) => { const t = FAN + 0.055 * i, p = seg(T, t, t + 0.34, E.back(1.5)), a = mix(Math.PI / 2, Math.PI * (0.985 - 0.138 * i), p), r = mix(0.2, 2.42, p) + 0.05 * Math.sin(T * 3 + i); size(d, seg(T, t, t + 0.14)); d.position.set(A[0] + r * 1.05 * Math.cos(a), 1.95 + r * 0.95 * Math.sin(a), S[2] - 0.62 + 0.1 * i); d.rotation.set(0, 0, (a - Math.PI / 2) * 0.62); });
      const kh = hop(T, KB - 0.34, KB, [A[0] - 6.5, 0, A[2] + 1], [A[0] - 2.0, 0, A[2] + 1], 1.8), clap = T > KB + 0.1 && T < KB + 1.1 ? Math.abs(Math.sin((T - KB) * 11)) : 0; kb.show(T > KB - 0.34); kb.at(kh.x, kh.y + 0.42 * clap, kh.z, kh.s); kb.o.rotation.set(-0.06, 0.2 + 0.05 * Math.sin(T * 3), 0.07 * Math.sin(T * 11)); kb.u.talk(T, 1); if (clap) kb.u.press(T, 1, 16);
      // Old Computer rolls in, then rolls along the cable
      const go = seg(T, PLUG - 0.42, PLUG + 0.12, E.io3), pcx = mix(mix(A[0] + 7, A[0] + 2.1, seg(T, PC - 0.4, PC, E.out3)), W[0] - 4.95, go); pc.show(T > PC - 0.4); pc.at(pcx, jolt(T, GPT, 0.2) + jolt(T, BORN + 0.75, 0.4), A[2] + mix(1.4, 0.9, go)); pc.o.rotation.set(0, mix(-0.22, 0.25, go) + 0.04 * Math.sin(T * 1.6), -0.12 * Math.sin(Math.PI * go)); pc.u.show(T < PC + 0.1 ? "idle" : T < PLUG - 0.1 ? "no" : T < BORN ? "pull" : "born"); pc.u.talk(T, 1);
      const hum = 0.02 * Math.sin(T * 21) * (T > PLUG && T < PLUG + 0.35 ? 3 : 0.4), px = W[0] - 0.12 * DX, pz = W[2] - 0.12 * DZ; pl.position.set(px, MID + hum, pz); const tail = [px + TAIL[0] * DX, MID + hum, pz + TAIL[0] * DZ];
      cb.userData.put([tail, [tail[0] - 0.6, MID - 0.15, tail[2] + 0.4], [tail[0] - 1.35, 0.16, tail[2] + 0.35], [W[0] - 5.4, 0.16, A[2] - 0.7], [W[0] - 6.6, 0.16, A[2] + 0.5], [A[0] + 4.6, 0.16, A[2] - 0.4], [A[0] + 3.2, 0.3, S[2] + 0.6]], null, -T, 1);
      gpt.drop(T, GPT, [W[0] - 2.75, 0, A[2] + 2.3], 7); gpt.o.rotation.set(0, 0.12 + 0.08 * Math.sin(T * 1.9), 0.04 * Math.sin(T * 2.7) - 0.13 * seg(T, NO, NO + 0.2)); gpt.u.talk(T, 1); gpt.u.turn(T, [GPT + 0.3, NO]);
      // you: first row, then up on the plug
      const q = hop(T, PLUG - 0.1, PLUG + 0.3, [A[0] + 2.3, 0, A[2] + 1.6], [px - 1.35 * DX, MID + 0.94, pz - 1.35 * DZ], 1.6), wow = T > FAN ? jolt(T, FAN + 0.12, 0.7, 0.4) + jolt(T, KB + 0.3, 0.4) : 0; const side = T < PLUG - 0.12 ? seg(T, PC - 0.35, PC - 0.05, E.io2) * 1.9 : 0; you.at(q.x - side, q.y + wow, q.z + 0.3 * (side > 0), q.s); you.s.visible = T < PLUG - 0.1; you.u.pose(q.s * 0.5, 0.09 * Math.sin(T * 5)); face(you.o, cam); you.o.rotateZ(0.0);
      ring.position.set(W[0] - 2, 0.03, A[2] + 0.8); ring.userData.run(T, PLUG, { from: 1, to: 6 }); bits.userData.run(T, FAN, [A[0], 2.2, S[2] + 0.9]);
    },
  };
}
