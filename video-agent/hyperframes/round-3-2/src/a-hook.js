// The hook: Keyboard is proud of eight empty boxes. ChatGPT looks into one. All eight end up on your head. Then the switch lands.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, shock, burst, size, hop, drop, label } from "./lib.js";
import * as O from "./objects.js";
import { emptyBox, wallSwitch, BOX } from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], GX = 1.58, GY = 1.34, YX = -1.15; // where you stand under the tower
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { ECHO, PEEK, FILL, WORK, SW, LEAN, STOP } = CUE.hook, END = CUE.intro.SLAM, Sx = A[0] + 4.3;
  const kb = actor(add, O.keyboard(), { k: 0.6, sh: 2.8 }), gpt = actor(add, O.chatgpt(), { k: 0.52, sh: 2 }), g = actor(add, O.gamma(), { k: 0.5, sh: 2 }), you = actor(add, O.cursor(), { k: 0.66, sh: 1.3, deep: 0.55, dz: 0.05 }), sw = actor(add, wallSwitch(), { k: 1, sh: 4.6 });
  const boxes = Array.from({ length: 8 }, () => actor(add, emptyBox(), { k: 1, sh: 1.7, deep: 0.5 })), echo = [0.72, 0.56, 0.42].map((h) => add(label("EMPTY", { h }))), ring = add(shock(PAL.white)), bits = add(burst(26, 3, { size: 0.19, speed: 9, up: 4, colors: [PAL.white, PAL.black] }));
  const spot = (i) => [A[0] + ((i % 4) - 1.5) * GX, 0.64 + (i < 4 ? 0 : 1) * GY, A[2] - 0.3], order = [7, 3, 6, 2, 5, 1, 4, 0]; // the right ones go first, the ones under Keyboard last
  return { root, from: -1, to: END, shakes: [[WORK, 0.35], [SW, 0.75]], quick: [[SW - 0.12, SW + 0.06, 4]],
    views: [[0, { look: [A[0], 2.15, A[2]], d: 32.5, yaw: -0.16, pitch: 0.1 }], [PEEK - 0.1, { look: [A[0], 2.15, A[2]], d: 31.5, yaw: -0.06, pitch: 0.1 }, E.sine], [PEEK + 0.35, { look: [A[0] + 0.75, 1.85, A[2]], d: 27.5, yaw: 0.12, pitch: 0.08 }, E.io3], [FILL[0] - 0.1, { look: [A[0] + 0.75, 1.85, A[2]], d: 27, yaw: 0.16, pitch: 0.08 }, E.sine],
      [FILL[0] + 0.4, { look: [A[0] - 0.1, 2.75, A[2]], d: 36.5, yaw: -0.05, pitch: 0.07 }, E.io3], [SW - 0.3, { look: [A[0] - 0.1, 2.75, A[2]], d: 36, yaw: 0.05, pitch: 0.08 }, E.sine], [SW, { look: [A[0] + 2.2, 2.6, A[2]], d: 37, yaw: -0.2, pitch: 0.07 }, E.io3], [LEAN, { look: [A[0] + 2.2, 2.6, A[2]], d: 36, yaw: -0.24, pitch: 0.07 }, E.sine], [STOP, { look: [A[0] + 2.4, 2.5, A[2]], d: 31, yaw: -0.3, pitch: 0.07 }, E.sine], [STOP + 0.12, { look: [A[0] + 3.4, 2.5, A[2]], d: 26.5, yaw: -0.24, pitch: 0.08, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), n = FILL.filter((t) => T >= t).length, sag = FILL.reduce((v, t) => v + (T > t ? 0.14 * Math.exp(-9 * (T - t)) : 0), 0);
      // you, under the tower
      const yy = 1.02 * (1 - sag * 0.6), sway = 0.02 * Math.sin(T * 2.4) * n * 0.7 + (T > SW ? 0.16 * Math.exp(-1.1 * (T - SW)) * Math.sin((T - SW) * 5.2) : 0);
      const wx = T < PEEK ? A[0] - 1.2 + 0.25 * Math.sin(T * 1.8) : mix(A[0] - 1.2, A[0] + YX, seg(T, FILL[0] - 0.3, FILL[0]));
      you.at(wx, T < PEEK ? jolt(T, 0.14, 0.5) : jolt(T, PEEK + 0.05, 0.3), A[2] + 2.1, -sag); you.u.pose(0, T < FILL[0] ? 0.1 * Math.sin(T * 4) : -sway * 0.5); face(you.o, cam);
      boxes.forEach((b, i) => {
        const s = spot(i), k = order.indexOf(i), t = FILL[k], a = 0.62 + 0.38 * Math.sin(T * 6 - i * 0.9), H = 0.565;
        if (T < t - 0.3) { const j = jolt(T, 0.3 + 0.09 * i, 0.22, 0.3); b.at(s[0], s[1] + j, s[2]); b.o.rotation.set(0, 0, 0.04 * Math.sin(T * 7 + i) * (j > 0 ? 1 : 0)); b.u.gape(a); }
        else { const p = seg(T, t - 0.3, t), y = yy + H * (k + 0.5) - sag * 0.5, lx = sway * (k + 0.6) * (k + 0.6) * 0.16 + (k % 2 ? 0.07 : -0.06), q = [wx + lx - 0.02, y, A[2] + 1.95], h = 1.2; b.at(mix(s[0], q[0], E.sine(p)), mix(s[1], q[1], p) + 4 * h * p * (1 - p), mix(s[2], q[2], E.out2(p)), 0, mix(1, 0.485, p)); b.o.rotation.set(0, (k % 2 ? 0.16 : -0.12) * p, -sway * (k + 1) * 0.28 + 0.6 * Math.sin(Math.PI * p)); b.u.gape(p < 1 ? 1 : 0.55 + 0.3 * Math.sin(T * 5 + k)); if (p > 0.6) b.s.visible = false; }
      });
      // Keyboard stands on them, and hops down when they leave
      const top = 0.64 + GY + BOX.h / 2 + 0.04; if (T < FILL[2]) kb.at(A[0] - 0.3, top + jolt(T, 0.12, 0.35) + jolt(T, PEEK + 0.05, 0.12), A[2] - 0.3); else kb.hop(T, FILL[2], FILL[2] + 0.42, [A[0] - 0.3, top, A[2] - 0.3], [A[0] + 1.45, 0, A[2] + 0.4], 1.1); kb.o.position.y += jolt(T, WORK, 0.45) + jolt(T, SW, 0.5); kb.sway(T, T < FILL[2] ? 0 : -0.25); kb.u.talk(T, 1); if (T > FILL[2]) kb.s.visible = true; else kb.s.visible = false;
      if (T > SW) { const p = seg(T, SW, SW + 0.35, E.out3); kb.o.position.x -= 0.55 * p; kb.o.position.z -= 1.6 * p; }
      // ChatGPT bends down to the box and calls into it
      const back = seg(T, FILL[0] - 0.05, FILL[0] + 0.4, E.io2), bend = seg(T, PEEK + 0.12, PEEK + 0.4, E.back(1.6)) * (1 - back); gpt.show(T > PEEK - 0.28 && T < SW - 0.05); if (T < FILL[0] - 0.05) gpt.drop(T, PEEK, [A[0] + 2.45, 0, A[2] + 1.0], 7); else gpt.hop(T, FILL[0] - 0.05, FILL[0] + 0.4, [A[0] + 2.45, 0, A[2] + 1.0], [A[0] - 3.05, 0, A[2] + 0.6], 2.2); gpt.sway(T, -0.5 * bend + 0.35 * back); gpt.o.rotation.z += 0.3 * bend; gpt.u.talk(T, 1); gpt.u.turn(T, [PEEK + 0.45, FILL[3], FILL[6]]);
      echo.forEach((e, i) => { const t = ECHO + 0.24 * i, p = seg(T, t, t + 0.95); size(e, T > t && p < 1 ? pop(T, t, t + 0.8) : 0); e.position.set(A[0] + 1.0 - 0.5 * p - 0.62 * i, 0.8 + 2.0 * E.out2(p) - 0.15 * i, A[2] + 1.5 + 0.5 * i); face(e, cam); });
      // the switch
      sw.drop(T, SW, [Sx, 0, A[2] - 0.2], 9, { fall: 0.3, bounce: 0.08, amp: 0.1 }); sw.u.set(T > LEAN ? 0.06 * Math.exp(-5 * (T - LEAN)) * Math.sin(26 * (T - LEAN)) : 0); ring.position.set(Sx, 0.02, A[2] + 0.3); ring.userData.run(T, SW, { from: 1.4, to: 8 }); bits.userData.run(T, SW, [Sx, 0.2, A[2] - 1.0]);
      const lean = seg(T, LEAN - 0.18, LEAN, E.in2); g.hop(T, SW + 0.02, SW + 0.36, [Sx + 6, 0, A[2] + 2], [Sx - 2.3, 0, A[2] + 1.3], 2.6); g.show(T > SW); g.sway(T, 0.25, 1); g.o.rotation.z = -0.17 * lean + 0.015 * Math.sin(T * 3); g.u.talk(T, 1); g.u.float(T);
    },
  };
}
