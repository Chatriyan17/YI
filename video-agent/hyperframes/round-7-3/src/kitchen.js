// One set for most of the film: a kitchen under water at three in the morning. The tap stands on the left, the wall runs along the back, and morning
// shines through the gap in it. hook() and powers() only say where the camera is; everything in the set follows from T in kitchen(). Places are
// measured from the middle of the gap: x to the right, z to the lens.
import { THREE, PAL, group, mesh, mat, E, print, seg, mix, kf, clamp, blob, jolt, put, pop, stamp, burst, face, size, show, arc } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { powerBox, powerCard } from "./powers.js";
import { CUE } from "./script.js";

const { hook: H, intro: I, titles: C, box: X, lang: A, intent: Q, memory: M, photo: F, yt: Y, gate: G, verdict: V } = CUE;
export const K0 = [0, 0, -82]; const TX = -7.6, KB = -2.75; // below the spout; where Keyboard floats while the wall opens
const L = (x, y, z = 0) => [K0[0] + x, K0[1] + y, K0[2] + z];

/** half the gap at any second: a coin, a hand, you, a door, a garage, the gate */
export const gapAt = (T) => { const e = E.back(1.3); return kf(T, [A.OPEN, 0.05], [A.OPEN + 0.42, 0.42, e], [Q.OPEN, 0.42], [Q.OPEN + 0.42, 0.84, e], [M.OPEN, 0.84], [M.OPEN + 0.42, 1.38, e], [F.OPEN, 1.38], [F.OPEN + 0.42, 2.3, e], [Y.ON, 2.3], [Y.ON + 0.4, 2.75, e], [G.OPEN, 2.75], [G.OPEN + 0.5, 5.6, E.io2]); };
/** the height of the water: it rises with the drops, and runs out for good when the gate opens */
export const levelAt = (T) => kf(T, [H.DROP, 0.34], [H.DROP + 0.5, 0.42, E.out2], [H.D2, 0.44], [H.D2 + 0.6, 0.62, E.out2], [X.IN, 0.56], [Y.FAN, 0.74], [G.OPEN + 0.1, 0.74], [G.OPEN + 1.5, 0.05, E.in2]);
/** every ring on the water: [second, x, z, strength] */
const HITS = [[H.DROP, TX, -0.6, 0.3], [H.RING + 0.85, -0.75, 0.3, 0.12], [H.WATER + 0.85, 0.95, -0.7, 0.12], [H.D2, TX, -0.6, 0.42], [X.BOX, 0.1, 0.2, 0.26], [X.CARDS + 0.25, 1.9, -1.8, 0.16], [X.GPT, 2.4, -0.2, 0.16], [Q.PILLOW, 0.1, 0.9, 0.24], [F.PIC, -0.6, 1.9, 0.18], [F.RING, 0, 1.2, 0.3], [F.FLOAT + 0.35, 0, 1.2, 0.14], [Y.IN, 1.1, 2.3, 0.3]];
const SAID = ["MY KITCHEN !", "IT DRIPS !", "I NEED THE ... THING !", "THE RING THING !", "FOR THE WATER THING !", "DOES ANYBODY", "UNDERSTAND ME ?!", "THE WATER THING", "IS CRYING !", "MY KITCHEN", "THE THING !"];

/** the first five lines: the tap, the wall, the whole kitchen */
export const hook = () => ({ root: new THREE.Group(), from: -1, to: I.SLAM, shakes: [[H.DROP, 0.5], [H.RING + 0.3, 0.25], [H.WATER + 0.3, 0.3], [H.D2, 0.5]], quick: [[H.DROP - 0.2, H.DROP + 0.1, 4], [H.D2 - 0.2, H.D2 + 0.1, 4]],
  views: [[0, { look: L(-6.85, 2.45), d: 27.5, yaw: -0.16, pitch: 0.09 }], [H.PAN, { look: L(-6.85, 2.4), d: 26, yaw: 0.02, pitch: 0.12 }, E.sine], [H.PAN + 0.44, { look: L(0.35, 2.4), d: 33, yaw: 0.16, pitch: 0.08 }, E.io4], [H.NO - 0.1, { look: L(0.2, 2.4), d: 31, yaw: 0.04, pitch: 0.09 }, E.sine], [H.NO + 0.3, { look: L(0.95, 2.45, -2), d: 24, yaw: -0.06, pitch: 0.06 }, E.io3], [H.BACK, { look: L(0.95, 2.45, -2), d: 23, yaw: -0.09, pitch: 0.06 }, E.sine], [H.BACK + 0.45, { look: L(-3.1, 2.75), d: 47, yaw: 0.06, pitch: 0.13 }, E.io4], [H.STOP, { look: L(-3.2, 2.75), d: 44.5, yaw: -0.04, pitch: 0.14 }, E.sine], [H.STOP + 0.12, { look: L(-3.4, 2.5), d: 36, yaw: -0.04, pitch: 0.12, roll: 0.03 }, E.out3]],
  update() {} });
/** the five powers and the gate */
export const powers = () => ({ root: new THREE.Group(), from: X.IN, to: V.IN + 0.6, shakes: [[X.BOX, 0.4], [Q.PILLOW, 0.4], [F.IN, 0.35], [F.RING, 0.55], [Y.IN, 0.35], [G.OPEN, 0.7]], quick: [[A.FLY, A.IN + 0.1, 4], [F.RING - 0.25, F.RING + 0.05, 4]],
  views: [[X.IN + 0.44, { look: L(0.2, 2.6), d: 37, yaw: 0.14, pitch: 0.09 }, E.io4], [A.ON - 0.35, { look: L(0.2, 2.6), d: 36, yaw: 0.02, pitch: 0.1 }, E.sine],
    [A.OPEN + 0.3, { look: L(0.25, 2.6), d: 34.5, yaw: -0.14, pitch: 0.08 }, E.io2], [A.SAY - 0.3, { look: L(0.25, 2.6), d: 34, yaw: -0.1, pitch: 0.08 }, E.sine], [A.SAY + 0.1, { look: L(-1.05, 2.15), d: 25.5, yaw: -0.12, pitch: 0.08 }, E.io3], [A.IN - 0.1, { look: L(-0.8, 2.15), d: 24.5, yaw: -0.02, pitch: 0.08 }, E.sine], [A.OUT[0] - 0.02, { look: L(1.05, 2.15), d: 25.5, yaw: 0.08, pitch: 0.09 }, E.io3], [Q.ON - 0.35, { look: L(0.95, 2.1), d: 24.5, yaw: 0.14, pitch: 0.1 }, E.sine], [Q.ON + 0.05, { look: L(0.25, 2.6), d: 35, yaw: 0.05, pitch: 0.1 }, E.io3],
    [Q.PUSH, { look: L(0.15, 2.6), d: 35, yaw: -0.16, pitch: 0.12 }, E.io2], [Q.PILLOW - 0.35, { look: L(0.1, 2.6), d: 34, yaw: -0.05, pitch: 0.1 }, E.sine], [Q.REST, { look: L(0.05, 1.95, 0.8), d: 26, yaw: 0.07, pitch: 0.24 }, E.io2], [M.ON - 0.1, { look: L(0.05, 1.95, 0.8), d: 25, yaw: 0.02, pitch: 0.25 }, E.sine],
    [M.OPEN + 0.35, { look: L(0.2, 2.6), d: 35, yaw: -0.12, pitch: 0.09 }, E.io3], [M.END - 0.35, { look: L(0.2, 2.6), d: 32, yaw: -0.02, pitch: 0.08 }, E.sine], [M.LIT + 0.1, { look: L(0.05, 2.35, -1), d: 26.5, yaw: 0.08, pitch: 0.05 }, E.io3], [F.ON - 0.15, { look: L(0.05, 2.35, -1), d: 25.5, yaw: 0.04, pitch: 0.05 }, E.sine],
    [F.OPEN + 0.4, { look: L(0.1, 2.6), d: 38, yaw: 0.16, pitch: 0.1 }, E.io3], [F.IN, { look: L(0.1, 2.6), d: 36, yaw: 0.05, pitch: 0.09 }, E.sine], [F.LENS + 0.3, { look: L(0.35, 2.45, -2), d: 26, yaw: 0.0, pitch: 0.06 }, E.io3], [F.RING - 0.25, { look: L(0.35, 2.45, -2), d: 25.5, yaw: -0.02, pitch: 0.06 }, E.sine], [F.RING + 0.12, { look: L(0.1, 2.2), d: 32, yaw: -0.08, pitch: 0.17 }, E.io2], [Y.IN - 0.35, { look: L(0.1, 2.2), d: 30, yaw: 0.06, pitch: 0.18 }, E.sine],
    [Y.IN + 0.15, { look: L(0.2, 2.6), d: 36, yaw: 0.12, pitch: 0.1 }, E.io3], [Y.FAN, { look: L(0.2, 2.6), d: 36, yaw: 0, pitch: 0.1 }, E.sine], [G.OPEN - 0.1, { look: L(0.1, 2.6), d: 38, yaw: -0.08, pitch: 0.1 }, E.sine], [G.OPEN + 0.5, { look: L(0, 2.8), d: 46, yaw: 0, pitch: 0.1 }, E.io2], [G.GO + 0.2, { look: L(0, 2.7, -4), d: 43, yaw: 0, pitch: 0.1 }, E.in2]],
  update() {} });

/** everything that is there. It has no camera of its own */
export function kitchen(scene, { cam }) {
  const all = new THREE.Group(); scene.add(all); all.position.set(...K0); const add = (o) => (all.add(o), o), root = new THREE.Group(); scene.add(root);
  const big = (...t) => (x, a, b) => t.forEach((q, i) => print(x, q, 0.2, b / 2 + (i ? 0.62 : -0.12), 0.36, { align: "left" }));
  const sea = add(P.water(-26, 26, -2.75, 22)), tap = add(P.bigTap()), wall = add(P.wall()), W = wall.userData, clock = P.wallClock(0.85), sign = P.plate("PART NUMBER"), desk = P.counter(), pc = O.computer({ ask: big("PART", "NUMBER ?"), no: big("PART", "NUMBER.") });
  W.left.add(clock); clock.position.set(-9.55, 3.55, 0.52); W.right.add(sign, desk); pc.scale.setScalar(0.52); desk.position.set(2.15, 0, 0.4); desk.add(pc); pc.position.set(0, P.COUNTER, 0.8);
  const shade = (w, d, o = 0.42) => add(blob(w, d, o)), lid = add(P.potLid()), kb = add(O.keyboard()), you = add(O.cursor()), gpt = add(O.chatgpt()), raft = add(P.potLid()), yt = add(O.youtube()), under = shade(4.2, 2.2), under2 = shade(3.6, 1.9), under3 = shade(3.8, 2);
  const thrown = ["RING THING", "WATER THING"].map((t) => add(O.plank(t, { w: 2.5, h: 0.68, d: 0.7 }))), bx = add(powerBox(0)), cards = [0, 1, 2, 3, 4].map((i) => add(powerCard(i, { tone: i === 4 ? PAL.black : PAL.lav }))), term = add(O.term("Terms 22-26/70", "Understanding", "the human"));
  const said = add(P.crooked("WATER THING IS CRYING")), says = ["YOUR", "TAP", "DRIPS"].map((t) => add(O.plank(t, { w: 2.3, h: 0.74, d: 0.7, m: new THREE.MeshStandardMaterial({ color: "#A083C2", roughness: 0.62 }), ink: PAL.black }))), ask = add(O.standing("?", 1.9, { color: "brick", depth: 0.6, bevel: 0.08 })), pil = add(P.pillow()), paper = add(P.longPaper(SAID)), roll = add(group(mesh(new THREE.CylinderGeometry(0.34, 0.34, 2.75, 40).rotateZ(Math.PI / 2), mat.white()), mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.15, 30).rotateZ(Math.PI / 2), mat.lav()))), pic = add(P.photo()), ring = add(P.washer());
  const vids = Array.from({ length: 10 }, (_, i) => add(P.tapVideo(i, 1.42))), bits = add(burst(26, 4, { size: 0.2, speed: 7, up: 5, life: 1, colors: ["#EFEBFA", P.WATER] })), foam = add(burst(40, 9, { size: 0.26, speed: 8, up: 4, life: 1.1, colors: ["#FFFFFF", "#EFEBFA", P.WATER] })); [bits, foam].forEach((b) => { b.geometry = new THREE.SphereGeometry(0.13, 12, 10); });
  const tongue = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2).translate(0, 0, -0.5), new THREE.MeshStandardMaterial({ color: P.WATER, roughness: 0.5, transparent: true, emissive: new THREE.Color("#DAD4EE"), emissiveIntensity: 0.12 }))); tongue.renderOrder = -1;
  const asleep = (k, T, p) => k.userData.keys.forEach((q, i) => { q.position.z = mix(q.position.z, 0.2 + 0.07 * Math.sin(T * 2.3 + i * 0.06), p); });

  return { root, from: -1, to: 999, views: [],
    update(now) {
      const T = now < I.SLAM ? Math.min(now, H.STOP + 0.03) : now, on = now < I.SLAM || (now > X.IN - 0.02 && now < V.IN + 0.6); all.visible = on; if (!on) return;
      const lv = levelAt(T), g = gapAt(T), hits = HITS, w = (x, z) => P.waterAt(lv, T, x, z, hits), late = now > I.SLAM, off = seg(T, G.OPEN + 0.75, G.OPEN + 1.45), away = Math.max(0, T - G.GO) , flow = 13 * away * away + 4 * away; // flow = how far the water has carried them through the gate
      sea.userData.run(T, lv, hits, 1 - off); W.set(g); W.drop(seg(T, G.OPEN, G.OPEN + 0.3, E.in2)); W.day(1 - seg(T, G.OPEN + 0.5, G.OPEN + 0.95)); W.light(g, w, late ? (1 - seg(T, G.OPEN, G.OPEN + 0.8)) : 0.75 + 0.25 * Math.cos(T * 5) * seg(T, H.NO + 0.2, H.NO + 0.4) * (1 - seg(T, H.BACK - 0.1, H.BACK)));
      const run = seg(T, G.OPEN + 0.12, G.OPEN + 1.1, E.out2); tongue.visible = run > 0 && off < 1; tongue.position.set(0, 0.06 + 0.5 * (1 - run), P.WALL.z + 0.3); tongue.scale.set(2 * g * (0.55 + 0.45 * run), 1, 0.1 + 30 * run); tongue.material.opacity = 1 - off;
      // the tap: one drop on Keyboard's head, one into the water
      tap.position.set(TX, 0, -0.6); tap.userData.turn(0.15 * Math.sin(T * 0.7)); tap.userData.drip(T, late ? [X.IN - 9] : [H.DROP, H.D2], { floor: T < H.PAN ? 1.55 : lv, swell: T < H.PAN ? 2.6 : 1.5 });
      // the counter and the sign: both fall away when the cards come
      sign.position.set(2.05, 3.98 + (late ? -5.6 * seg(T, X.CARDS - 0.15, X.CARDS + 0.25, E.in2) : 0), 0.56); sign.rotation.z = late ? -0.12 * seg(T, X.BOX, X.BOX + 0.1) - 0.4 * seg(T, X.CARDS - 0.15, X.CARDS + 0.25) : 0.02 * Math.sin(T * 1.4) + (T > H.WATER + 0.3 ? 0.08 * Math.exp(-5 * (T - H.WATER - 0.3)) * Math.sin(22 * (T - H.WATER - 0.3)) : 0); show(!late || T < X.CARDS + 0.25, sign); desk.visible = !late;
      pc.userData.show(T > H.NO ? "no" : T > H.PC ? "ask" : "idle"); pc.userData.talk(T, 1); pc.rotation.set(0, -0.24 + 0.06 * Math.sin(T * 1.1), 0); pc.position.y = P.COUNTER + jolt(T, H.PC, 0.3);

      // Keyboard: under the drop, then at the wall, on a pillow, in the ring, and out
      let kx = kf(T, [H.PAN, TX], [H.RING - 0.05, -2.55, E.io2], [H.BACK - 0.1, -2.55], [H.BACK + 0.3, -3.5, E.io2]), kz = kf(T, [H.PAN, -0.6], [H.RING - 0.05, 0.5, E.io2]), ky = 0.14, yaw = 0.12 * Math.sin(T * 1.3), lean = 0, tilt = 0, nap = 0, lidOn = 1;
      const sink = 0.42 * Math.exp(-5 * Math.max(0, T - H.DROP)) * (T > H.DROP ? 1 : 0), REST = Q.REST;
      if (late) {
        kx = KB; kz = 0.6; const hop1 = seg(T, REST - 0.42, REST), wake = seg(T, F.OPEN, F.OPEN + 0.25), hop2 = seg(T, F.FLOAT, F.FLOAT + 0.38), back = seg(T, M.ON, M.ON + 0.6, E.io2);
        nap = seg(T, REST, REST + 0.35) * (1 - wake); tilt = -1.12 * seg(T, REST - 0.2, REST + 0.05, E.in2) * (1 - seg(T, F.OPEN, F.OPEN + 0.35, E.back(1.6))); lidOn = 1 - seg(T, REST - 0.42, REST - 0.1);
        const bed = [mix(0.1, KB, back), 0.74, mix(1.35, 0.75, back)]; if (hop1 > 0) { const a = arc(hop1, [KB, 0.14, 0.6], [bed[0], bed[1], bed[2] + 0.35 * (1 - wake)], 1.5); [kx, ky, kz] = a; }
        if (hop2 > 0) [kx, ky, kz] = arc(E.lin(hop2), [KB, 0.74, 0.75], [0, -0.12, 1.2], 1.9);
      } else yaw += Math.PI * 2 * seg(T, H.D2 + 0.18, H.D2 + 1.5, E.io2);
      const rx = -1.75 * seg(T, Y.IN - 0.5, Y.IN + 0.1, E.io2); if (late && T > F.FLOAT + 0.38) kx += rx; const kwy = w(kx, kz), fl = -flow; lean = 0.05 * Math.sin(T * 1.7 + 1) + (T > H.DROP && !late ? 0.2 * Math.exp(-3 * (T - H.DROP)) * Math.sin(11 * (T - H.DROP)) : 0);
      kb.scale.setScalar(0.5); kb.rotation.set(tilt, yaw * (1 - nap), lean * (1 - 0.7 * nap) + 0.5 * Math.sin(away * 3)); kb.position.set(kx, kwy + ky - sink + 0.5 * away, kz + fl); kb.userData.talk(T, 1); asleep(kb, T, nap);
      lid.visible = lidOn > 0.02; lid.position.set(late ? KB : kx, w(late ? KB : kx, late ? 0.6 : kz) - sink - 1.2 * (1 - lidOn), late ? 0.6 : kz); lid.rotation.set(0.03 * Math.sin(T * 1.4), yaw, lean); lid.scale.setScalar(1);
      under.position.set(kx, kwy + 0.05, kz + 0.1 + fl); under.visible = off < 0.5;

      // you: on the lid, then wherever the work is
      let yx = kx + 0.95, yy = kwy + 0.16 - sink + jolt(T, H.DROP, 0.8, 0.5), yz = kz + 0.75, yk = 0.52, yl = 0.08 * Math.sin(T * 5), ys = 0;
      if (T > H.D2 && !late) { const a = Math.PI * 2 * seg(T, H.D2 + 0.18, H.D2 + 1.5, E.io2); yx = kx + 0.95 * Math.cos(a) - 0.1 * Math.sin(a); yz = kz + 0.75 * Math.cos(a) + 0.95 * Math.sin(a) * 0.6 + 0.2; yl = 0.3 * Math.sin(T * 9); }
      const qz = mix(2.7, -4.4, seg(T, Q.PUSH, Q.IN, E.in2)), qx = mix(-1.0, 0, seg(T, Q.PUSH - 0.1, Q.PUSH + 0.35, E.io2)), qy = kf(qz, [-1.9, 1.02], [-0.6, 1.02], [0.6, 0]), pz = kf(T, [F.PUSH, 1.9], [F.IN, -2.35, E.in2]), pd = E.in2(seg(T, F.PIC - 0.26, F.PIC));
      if (late) { const cardX = (i) => (i - 2) * 1.2 + 0.2; // you hop along the cards while they line up, jump down to the box, and then you push
        const stops = [[X.IN - 1, [-1.1, w(-1.1, 1.6) + 0.02, 1.9]], [X.CARDS + 0.5, [cardX(1), w(-1, 2) + 0.02, 2.2], 0.9], [Q.Q, [-1.5, w(-1.5, 3) + 0.02, 3.3], 0.8], [Q.IN + 0.35, [-1.25, w(-1.2, 1.8) + 0.02, 2.2], 1.0], [F.PIC + 0.2, [-1.7, w(-1.7, 3) + 0.02, 3.0], 1.0], [F.IN + 0.5, [1.9, w(1.9, 1.8) + 0.02, 2.0], 1.2], [Y.IN + 0.05, [-0.15, w(-0.15, 2.9) + 0.02, 3.0], 1.4]]; let i = stops.length - 1; while (i > 0 && T < stops[i][0] - 0.36) i -= 1; const b = stops[i]; [yx, yy, yz] = b[1]; if (i) { const p = seg(T, b[0] - 0.36, b[0]); [yx, yy, yz] = arc(p, stops[i - 1][1], b[1], b[2]); ys = 0.12 * Math.sin(Math.PI * p); } yk = 0.6;
        if (T > Q.PUSH - 0.1 && T < Q.IN) { yx = qx - 0.55; yz = Math.max(-0.7, qz + 0.9); yy = Math.max(w(yx, yz) + 0.02, 0.2); yl = -0.32; } if (T >= Q.IN && T < Q.IN + 0.02) yl = 0;
        if (T > F.PUSH - 0.1 && T < F.IN + 0.14) { yx = -1.35; yz = pz + 1.0; yy = w(yx, yz) + 0.02; yl = -0.32 + 0.1 * Math.sin(T * 26); }
        yz -= flow; yy += 0.6 * away; yl += 1.2 * away; }
      put(you, yx, yy, yz, yk, ys); you.userData.pose(0, yl); face(you, cam);

      // the words that are too thick
      thrown.forEach((o, i) => { const t = [H.RING, H.WATER][i]; o.visible = !late && T > t; if (!o.visible) return; const a = seg(T, t, t + 0.3, E.in2), b = seg(T, t + 0.3, t + 0.85), end = [[-0.35, 0.3], [1.15, -0.7]][i]; let p = arc(a, [-2.4, 1.9, 0.9], [0, 2.3 - 0.2 * i, -2.05], 0.5); if (b > 0) p = arc(b, [0, 2.3 - 0.2 * i, -2.05], [end[0], w(...end) - 0.18, end[1]], 0.7); o.position.set(...p); o.scale.setScalar(0.4 + 0.6 * seg(T, t, t + 0.16) - (b > 0 ? 0.25 * Math.exp(-9 * (T - t - 0.3)) * Math.cos(20 * (T - t - 0.3)) : 0)); o.rotation.set(0.9 * b * (1 - b), 0.2 - 0.5 * i + 0.05 * Math.sin(T), (i ? -0.12 : 0.14) * seg(b, 0.3, 1) + 0.05 * Math.sin(T * 1.6 + i) + (a > 0 && a < 1 ? 0.3 * (1 - a) : 0)); });

      if (late) {
        // the box, its five cards, the term
        const go = seg(T, A.ON - 0.5, A.ON - 0.1, E.in2), fall = seg(T, X.BOX - 0.26, X.BOX, E.in2), open = seg(T, X.LID, X.LID + 0.3, E.out3); show(T > X.BOX - 0.26 && go < 1, bx); bx.scale.setScalar(0.62 * mix(0.5, 1, fall)); bx.position.set(0.1, mix(3.4, w(0.1, 0.2) - 0.35, fall) + (T > X.BOX ? -0.25 * Math.exp(-5 * (T - X.BOX)) * Math.cos(9 * (T - X.BOX)) : 0) - 3 * go, 0.2); bx.rotation.set(0, 0.2, 0.04 * Math.sin(T * 1.5)); bx.userData.lid(open * 0.55 + 0.02 * Math.sin(T * 3)); bx.userData.word(1);
        size(term, pop(T, X.TERM, A.ON - 0.35) * 0.62); term.position.set(0.15, 1.9 + 0.04 * Math.sin(T * 2), 2.6); term.rotation.set(0, 0.1 * Math.sin(T * 1.3), -0.03);
        const T4 = [A.ON, Q.ON, M.ON, F.ON, Y.ON], hide = Math.max(seg(T, A.SAY - 0.3, A.SAY - 0.05) * (1 - seg(T, Q.ON - 0.2, Q.ON)), seg(T, Q.PILLOW - 0.3, Q.PILLOW - 0.05) * (1 - seg(T, M.ON + 0.05, M.ON + 0.3)), seg(T, M.RUN - 0.1, M.RUN + 0.15) * (1 - seg(T, F.ON, F.ON + 0.3)), seg(T, F.IN + 0.1, F.IN + 0.3) * (1 - seg(T, Y.IN - 0.1, Y.IN + 0.2)), seg(T, Y.FAN - 0.1, Y.FAN + 0.12));
        cards.forEach((c, i) => { const t = X.CARDS + 0.09 * i, p = seg(T, t, t + 0.42, E.out3), lit = seg(T, T4[i], T4[i] + 0.12), kick = T > T4[i] ? 0.42 * Math.exp(-4.5 * (T - T4[i])) * Math.cos(9 * (T - T4[i])) : 0; c.visible = p > 0.01 && hide < 0.99; const a = arc(p, [0.1, 1.6, 0.4], [(i - 2) * 1.21 + 0.2, 4.33 + 0.04 * Math.sin(T * 2 + i), -0.9], 0.5); c.position.set(a[0], a[1], a[2] + 1.0 * Math.max(0, kick)); c.scale.setScalar(Math.max(0.01, (mix(0.3, 1.0, p) + kick * 0.6) * (1 - hide))); c.rotation.set(0, Math.PI * 2 * (1 - p), 0.03 * Math.sin(T * 1.7 + i)); c.userData.light(lit); });
        // ChatGPT on its own lid
        const gt = X.GPT, gx = mix(6.5, 2.4, seg(T, gt - 0.5, gt + 0.1, E.out3)) + 0.3 * seg(T, Q.IN - 0.3, Q.IN + 0.1, E.io2) * (1 - seg(T, M.RUN, M.RUN + 0.4, E.io2)) + 0.55 * seg(T, F.OPEN, F.OPEN + 0.5, E.io2) + 0.8 * seg(T, Y.IN - 0.2, Y.IN + 0.2), gz = -0.35 - 0.5 * seg(T, F.OPEN, F.OPEN + 0.4), gw = w(gx, gz), hopG = jolt(T, A.IN + 0.05, 0.5) + jolt(T, Q.IN, 0.5) + jolt(T, M.LIT, 0.5) + jolt(T, F.RING, 0.4) + jolt(T, G.OPEN, 0.8, 0.5); show(T > gt - 0.5, gpt, raft, under2);
        raft.position.set(gx, gw, gz - flow); raft.scale.setScalar(0.72); raft.rotation.set(0, 0.4, 0.04 * Math.sin(T * 1.6)); put(gpt, gx, gw + 0.1 + hopG + 0.4 * away, gz - flow, 0.47); gpt.rotation.set(0, -0.16 + 0.05 * Math.sin(T * 1.2), 0.04 * Math.sin(T * 1.6) + 0.4 * Math.sin(away * 2.4)); gpt.userData.talk(T, 1); gpt.userData.turn(T, [A.IN + 0.05, Q.IN, M.LIT, F.LENS, F.RING]); under2.position.set(gx, gw + 0.105, gz - flow); under2.rotation.y = -raft.rotation.z; under2.visible = under2.visible && off < 0.5;

        // one: a crooked sentence goes in, three plain words come out
        const s0 = pop(T, A.SAY, 1e9, 0.3), fly = seg(T, A.FLY, A.FLY + 0.28, E.io2), thru = seg(T, A.IN - 0.2, A.IN + 0.12, E.in2); show(s0 > 0 && thru < 1, said); if (said.visible) { said.scale.setScalar(Math.max(0.01, s0 * 0.86)); said.position.set(mix(-0.75, 0, fly), mix(2.75, 2.35, fly) + 0.05 * Math.sin(T * 4), mix(1.6, 1.3, fly) - 9.5 * thru); said.rotation.set(0, (Math.PI / 2) * fly, 0.05 * Math.sin(T * 5) * (1 - fly)); said.userData.wobble(T); }
        says.forEach((o, i) => { const t = A.OUT[i], gone = seg(T, Q.ON - 0.3, Q.ON + 0.05, E.in2), up = A.OUT.reduce((v, q, j) => v + (j > i ? seg(T, q - 0.1, q, E.out2) : 0), 0), p = seg(T, t - 0.3, t); o.visible = p > 0 && gone < 1; const a = arc(p, [0, 1.7, -3.2], [0.15, w(0.15, 0.9) + 0.02 + up * 0.76, 0.9], 0.9); o.position.set(a[0], a[1] - 3.4 * gone, a[2]); o.rotation.set(0, mix(Math.PI / 2, 0.02 * Math.sin(T + i), E.out2(p)), 0.012 * Math.sin(T * 1.6)); });

        // two: a question as big as you, and what you really want
        const qs = pop(T, Q.Q); show(qs > 0 && T < Q.IN, ask); ask.scale.setScalar(Math.max(0.01, qs)); ask.position.set(qx, w(qx, Math.max(qz, -2)) * (qz > -1.9 ? 1 : 0.5) + qy * (qz < 0.6 ? 0.6 : 0), qz); ask.rotation.set(0, 0.1 * Math.sin(T * 2), 0.06 * Math.sin(T * 9) * (T > Q.PUSH ? 1 : 0.3));
        const pp = seg(T, Q.PILLOW - 0.34, Q.PILLOW), px = mix(0.1, KB, seg(T, M.ON, M.ON + 0.6, E.io2)), pzz = mix(1.35, 0.75, seg(T, M.ON, M.ON + 0.6, E.io2)), pout = 0; show(pp > 0, pil); if (pp > 0) { const a = arc(pp, [0, 1.6, -3.4], [px - 5 * seg(T, F.FLOAT + 0.2, F.FLOAT + 1.6, E.io2), w(px, pzz) - 0.08, pzz], 1.1), sq = mix(0.42, 1, E.out2(pp)); pil.position.set(a[0], a[1] - pout, a[2] - flow); pil.scale.set(sq, mix(1.7, 1, pp) * (1 + (T > Q.PILLOW ? -0.35 * Math.exp(-7 * (T - Q.PILLOW)) * Math.cos(16 * (T - Q.PILLOW)) : 0)), 1); pil.rotation.set(0, 0.06, 0.03 * Math.sin(T * 1.7 + 1)); pil.userData.sag(seg(T, REST - 0.05, REST + 0.12, E.back(2)) * (1 - seg(T, F.FLOAT, F.FLOAT + 0.2))); } under3.visible = pp >= 1 && T < F.FLOAT + 0.3; under3.position.set(px, w(px, pzz) + 0.05, pzz + 0.1 - flow);

        // three: everything you've said tonight, back to the first line
        const pr = seg(T, M.RUN + 0.45, M.END, E.io2), pe = seg(T, F.ON - 0.1, F.ON + 0.2, E.in2); show(T > M.RUN - 0.3 && pe < 1, paper); if (!paper.visible) show(false, roll); if (paper.visible) { const len = paper.userData.L, up = seg(T, M.RUN - 0.3, M.RUN + 0.45, E.out2); paper.position.set(0, mix(len - 0.4, 3.62, pr) - 4.5 * pe, -2.38); paper.rotation.z = 0.012 * Math.sin(T * 2.2) * pr; { const k = pop(T, M.RUN - 0.42, M.END + 0.05); roll.visible = k > 0; roll.scale.setScalar(Math.max(0.01, k)); roll.position.set(0, paper.userData.ROLL + 0.12, -2.42); } paper.userData.hang(up); paper.userData.ink(seg(pr, 0.86, 1)); paper.userData.lit(seg(T, M.LIT, M.LIT + 0.1)); }

        // four: the photo, the circle, the washer
        show(T > F.PIC - 0.26 && T < Y.IN - 0.1, pic); if (pic.visible) { const gone = seg(T, Y.IN - 0.5, Y.IN - 0.1, E.in2); pic.scale.setScalar(mix(0.35, 1, pd)); pic.position.set(mix(-0.5, 0, seg(T, F.PUSH, F.IN)), mix(2.6, Math.max(w(0, pz) - 0.05, mix(0, 1.0, seg(pz, 0.6, -0.9))), pd), pz - 3 * gone); pic.position.y -= 4.2 * gone; pic.rotation.set(-0.05, mix(0.2, 0, seg(T, F.PUSH, F.IN - 0.1)), 0.02 * Math.sin(T * 1.6) * (T < F.IN ? 1 : 0)); pic.userData.ring(T > F.LENS ? Math.max(0.001, seg(T, F.LENS, F.LENS + 0.45, E.io2)) : 0); }
        const rp = seg(T, F.RING - 0.3, F.RING, E.in2); show(rp > 0, ring); if (rp > 0) { const rw = w(rx, 1.2); ring.scale.setScalar(mix(0.2, 1, rp)); ring.position.set(rx, mix(3.5, rw + 0.06, rp) - (T > F.RING ? 0.3 * Math.exp(-4.5 * (T - F.RING)) * Math.cos(8 * (T - F.RING)) : 0) + 0.3 * away, 1.2 - flow); ring.rotation.set(mix(1.2, 0.05 * Math.sin(T * 1.5), rp), 0, 0.05 * Math.sin(T * 1.3 + 1) + 0.3 * Math.sin(3 * away)); }
        bits.userData.run(T, F.RING, [0, lv + 0.1, 1.2]);

        // five: YouTube and its videos
        const yp = seg(T, Y.IN - 0.45, Y.IN + 0.05, E.out2), yxx = mix(8, 1.18, yp), yw = w(yxx, 2.5) + 0.7 * Math.sin(Math.PI * yp) * (yp < 1 ? 1 : 0); show(yp > 0, yt); put(yt, yxx, yw - 0.06 + jolt(T, Y.ONE, 0.4) + jolt(T, Y.FAN, 0.5) + 0.4 * away, 2.5 - flow, 0.5); yt.rotation.set(0, -0.12, -0.3 * Math.sin(Math.PI * yp) * (1 - yp) + 0.04 * Math.sin(T * 1.9) - 0.4 * Math.sin(away * 2)); yt.userData.talk(T, 1); yt.userData.press(T, Y.ONE); yt.userData.press(T, Y.FAN);
        vids.forEach((v, i) => { const one = i === 0 ? pop(T, Y.ONE) : 0, t = Y.FAN + 0.055 * i, p = seg(T, t, t + 0.3, E.out3), gone = seg(T, G.OPEN - 0.1 + 0.02 * i, G.OPEN + 0.3 + 0.02 * i, E.in2), a = (i / 9 - 0.5) * 2.2 - 0.14, s = Math.max(one * 1.2 * (1 - p) + p * 1.14, 0) * (1 - 0.5 * gone); v.visible = s > 0.01 && gone < 1; if (!v.visible) return; const from = [1.35, 1.9, 2.0], home = i === 0 ? [0.1, 2.75, 2.0] : from; v.position.set(mix(home[0], -0.15 + 2.75 * Math.sin(a), p), mix(home[1], 1.5 + 2.65 * Math.cos(a) + 0.05 * Math.sin(T * 2 + i), p), 1.5 - 0.16 * Math.abs(i - 4.5) + 0.04 * i - 22 * gone); v.scale.setScalar(s); v.rotation.set(0, 0, -a * 0.42 * p); });
        foam.userData.run(T, G.OPEN + 0.12, [0, 0.8, -2.2]);
      } else show(false, bx, term, ...cards, gpt, raft, under2, under3, said, ...says, ask, pil, paper, roll, pic, ring, yt, ...vids, bits, foam);
    } };
}
