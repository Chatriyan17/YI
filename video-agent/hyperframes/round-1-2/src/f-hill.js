// The lesson: the learning curve as a real hill. Typed commands are a cliff you fall off, AI is almost flat. No numbers on it: it's a picture.
import { THREE, PAL, E, seg, mix, clamp, rng, label, blob, card, print, face, pop, drop, hop, jolt, put, size, shock, burst, floor, mesh, extrude, mat } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const Z = [250, 0, -82], LEN = 15.5, TOP = 4.5;
/** height of the ground x units from the foot of the cliff */
const ground = (x) => (x < 0 ? 0 : x < 2.1 ? TOP : 0.34 + (TOP - 0.34) * (1 - E.sine(clamp((x - 2.1) / 6.4))) + 0.16 * Math.sin(clamp((x - 9) / 5.5) * Math.PI));
/** paper falling over the winners */
function confetti(n, seed, w = 8) {
  const r = rng(seed), im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.2, 0.13), new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide }), n), o = new THREE.Object3D(), c = new THREE.Color(), P = Array.from({ length: n }, (_, i) => { im.setColorAt(i, c.set([PAL.lav, PAL.white][i % 2])); return { x: (r() - 0.5) * w, z: (r() - 0.5) * 3 + 1.4, d: 0.5 * r(), v: 3.4 + 2.2 * r(), a: r() * 7, k: 3 + 4 * r(), s: 0.8 + 0.7 * r() }; });
  im.frustumCulled = false; im.userData.run = (T, t0, at) => { im.visible = T > t0; if (!im.visible) return; P.forEach((p, i) => { const x = T - t0 - p.d, y = 7 - p.v * x; o.position.set(at[0] + p.x + 0.35 * Math.sin(p.k * x + p.a), Math.max(0.4, y), at[2] + p.z); o.rotation.set(p.k * x * 1.3, p.a + x * 2, p.a); o.scale.setScalar(x > 0 ? p.s : 0.0001); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; };
  return im;
}
export function hill(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const { IN, CURVE, TERM, CLIFF, FALL, FLAT, ALMOST, WIN, CUP, BACK, BAD, OUT } = CUE.hill, FX = Z[0] + 11.3;
  add(floor(Z[0] + 8, Z[2], 96, 60));
  const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(0, TOP); for (let x = 2.1; x <= LEN; x += 0.2) s.lineTo(x, ground(x)); s.lineTo(LEN, 0); s.closePath(); const land = add(mesh(extrude(s, { depth: 3.2, bevel: 0.1, seg: 3, crease: 0.5 }), mat.white())); land.position.set(Z[0], 0, Z[2]); const hsh = add(blob(24, 7, 0.34)); hsh.position.set(Z[0] + 7, 0.01, Z[2] + 1);
  const edge = add(O.liveLine(180, { r: 0.1 })), card1 = add(card(5.2, 2.2, 0.34, (x, w) => { print(x, "Term 02/70", w / 2, 0.8, 0.33, { color: PAL.black }); print(x, "Learning Curve", w / 2, 1.55, 0.46, { set: "head", color: PAL.black }); }));
  const pc = add(O.computer()), l1 = add(label("TYPED COMMANDS", { h: 0.56 })), l2 = add(label("AI", { h: 0.66, fill: PAL.lav, ink: PAL.black, edge: PAL.black })), g = add(O.chatgpt()), c = add(O.claude()), cup = add(O.trophy()), rain = add(confetti(44, 4)), b1 = add(burst(18, 17, { size: 0.17, speed: 9, up: 4, colors: [PAL.white, PAL.lav] })), s1 = add(shock(PAL.white)), you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4)), top = (x) => ground(x - Z[0]) + 0.02;
  return { root, from: IN - 0.25, to: OUT + 0.35, shakes: [[FALL + 0.5, 0.6], [CUP, 0.8]], quick: [[FALL + 0.2, FALL + 0.5, 4], [CUP - 0.16, CUP + 0.05, 4]],
    views: [
      [IN + 0.5, { look: [Z[0] + 5.4, 3.1, Z[2]], d: 57, yaw: -0.18, pitch: 0.1 }, E.io4], [CLIFF, { look: [Z[0] + 5.4, 3.1, Z[2]], d: 55, yaw: -0.04, pitch: 0.12 }, E.sine],
      [CLIFF + 0.42, { look: [Z[0] + 0.1, 3.6, Z[2]], d: 38, yaw: -0.24, pitch: 0.08 }, E.io4], [FLAT - 0.12, { look: [Z[0] + 0.1, 3.5, Z[2]], d: 37, yaw: -0.16, pitch: 0.09 }, E.sine],
      [FLAT + 0.42, { look: [FX - 0.3, 2.3, Z[2]], d: 33, yaw: 0.12, pitch: 0.09 }, E.io4], [WIN, { look: [FX, 2.4, Z[2]], d: 32, yaw: 0.06, pitch: 0.1 }, E.sine], [BACK, { look: [FX, 2.5, Z[2]], d: 32.5, yaw: 0, pitch: 0.1 }, E.sine],
      [BACK + 0.4, { look: [Z[0] + 1.0, 5.6, Z[2]], d: 28, yaw: -0.12, pitch: 0.06 }, E.io4], [OUT, { look: [Z[0] + 1.0, 5.6, Z[2]], d: 26.5, yaw: 0, pitch: 0.07 }, E.sine],
    ],
    update(T) {
      // the black line that makes it a curve is drawn along the edge of the hill
      const p = seg(T, CURVE - 0.1, CURVE + 0.75, E.io2), z = Z[2] + 1.62, path = (u) => { const d = u * p * (TOP + LEN); return d < TOP ? [Z[0], d, z] : [Z[0] + d - TOP, ground(Math.max(0.01, d - TOP)), z]; }; edge.visible = p > 0.01; if (edge.visible) edge.userData.line(path);
      size(card1, 1.2 * pop(T, TERM - 0.06, CLIFF - 0.02)); card1.position.set(Z[0] + 7.6, 5.0, Z[2] + 1.2); face(card1, cam);
      put(pc, Z[0] + 1.1, TOP, Z[2], 0.66); pc.userData.show(T < BAD - 0.1 && T < FALL ? "typed" : "bad"); pc.userData.talk(T, 1);
      size(l1, pop(T, CLIFF + 0.35, FLAT)); l1.position.set(Z[0] + 1.9, 1.7, Z[2] + 2.0); face(l1, cam); size(l2, pop(T, FLAT + 0.4, WIN)); l2.position.set(FX + 0.1, 3.6, Z[2] + 0.4); face(l2, cam);
      const sink = 5 * seg(T, BACK - 0.24, BACK + 0.04, E.in2), joy = seg(T, CUP, CUP + 0.12), bob = (k) => 0.4 * joy * Math.abs(Math.sin(T * 7 + k)), y = (x) => top(x) + 0.08; put(g, FX - 1.5, y(FX - 1.5) + bob(0), Z[2] - 0.1, 0.56); g.rotation.set(0, 0.08, 0.05 * Math.sin(T * 5) * joy); g.userData.turn(T, [WIN, CUP, CUP + 0.45]); put(c, FX + 1.65, y(FX + 1.65) + bob(1.3), Z[2] - 0.1, 0.54); c.userData.spark(T, { flares: [WIN, CUP] });
      const d = drop(T, CUP, 7, { fall: 0.3 }); cup.visible = T > CUP - 0.3; put(cup, FX + 0.05, y(FX) + 2.0 + d.y + bob(0.7), Z[2] - 0.4, 0.62, d.s); [g, c, cup].forEach((o) => { o.position.y -= sink; }); cup.rotation.y = 0.35 * Math.sin(T * 1.8); rain.userData.run(T, CUP, [FX, 0, Z[2]]); if (T > BACK + 0.02) rain.visible = false; b1.userData.run(T, CUP + 0.02, [FX, 3.6, Z[2] + 0.6]); s1.position.set(Z[0] - 1.5, 0.03, Z[2] + 2); s1.userData.run(T, FALL + 0.5, { to: 4 });
      // you climb the cliff, slip, and drop; then you simply walk
      let q, lean = 0.07 * Math.sin(T * 5), on = 0;
      if (T < CLIFF) q = { x: Z[0] - 1.5, y: 0.25 * Math.abs(Math.sin(T * 5)) * seg(T, CURVE, CURVE + 0.2), z: Z[2] + 1.4, s: 0 };
      else if (T < FALL) { const u = seg(T, CLIFF + 0.2, FALL); q = { x: Z[0] - 0.85, y: 3.3 * E.out2(u) + 0.12 * Math.sin(T * 16) * (u < 1 ? 1 : 0), z: Z[2] + 1.4, s: 0.1 * Math.sin(T * 16) }; lean = 0.2 + 0.1 * Math.sin(T * 16); }
      else if (T < FLAT + 0.1) { const u = seg(T, FALL, FALL + 0.5); q = { x: Z[0] - 0.85 - 0.75 * u, y: 3.3 * (1 - u * u), z: Z[2] + 1.6, s: T > FALL + 0.5 ? -0.45 * Math.exp(-6 * (T - FALL - 0.5)) : 0 }; lean = 0.2 + Math.PI * 2 * u; }
      else { const u = seg(T, FLAT + 0.1, WIN - 0.1); q = { x: mix(FX - 5, FX + 0.05, u), y: 0, z: Z[2] + 1.15, s: 0 }; on = top(q.x) + 0.07; q.y = on + 0.22 * Math.abs(Math.sin(u * Math.PI * 6)) + jolt(T, CUP, 0.5) - sink; }
      const lead = T > CLIFF && T < FLAT; put(you, q.x, q.y, q.z, T < FLAT + 0.1 ? 0.95 : 0.72); you.userData.pose(q.s, lean); face(you, cam); ush.position.set(q.x, on + 0.014, q.z + 0.05); ush.userData.lift(lead ? q.y : 0);
    },
  };
}
