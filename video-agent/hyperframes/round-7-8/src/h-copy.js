// CTRL and C copy the box. Two, four, eight, a wall. Then you take one out, turn its blank side round and write down what it's good for.
import { THREE, PAL, E, seg, mix, kf, clamp, mat, mesh, rbox, actor, face, jolt, blob, hop, burst, size } from "./lib.js";
import * as O from "./objects.js";
import { rocketBox, BOX } from "./props.js";
import { ctrl, hand } from "./things.js";
import { CUE } from "./script.js";

const P = [170.5, 0, -82], K = 0.34, DX = 1.86, DY = 1.76, ROWS = 3, COLS = 7, MID = 3;
// which boxes come with which click: [row, column]
const SETS = [[[0, 4]], [[0, 2], [0, 5]], [[1, 2], [1, 3], [1, 4], [1, 5]]];
export function copy(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LEFT, RIGHT, CLICK, WALL, PICK, WRITE, DONE, OUT } = CUE.copy;
  const seen = (r, c) => { for (let i = 0; i < 3; i += 1) if (SETS[i].some(([a, b]) => a === r && b === c)) return CLICK[i] + 0.05; return CLICK[3] + 0.05 + 0.035 * Math.abs(c - MID) + 0.05 * r; };
  const one = add(rocketBox()), os = add(blob(5.2, 3.2, 0.4)), pale = mat.white({ color: "#F3ECEE", roughness: 0.75 }); let n = 0;
  const all = []; for (let r = 0; r < ROWS; r += 1) for (let c = 0; c < COLS; c += 1) { if (r === 0 && c === MID) continue; const b = add(rocketBox({ n: "× 1,0" + String(1 + n).padStart(2, "0") })); n += 1; b.userData.load.traverse((m) => { if (m.isMesh) m.material = pale; }); b.userData.fire(0, 0); if (b.userData.rocket) b.userData.rocket.traverse((m) => { if (m.isMesh && m.material.transparent) m.visible = false; }); all.push({ b, r, c, t: seen(r, c) }); }
  const planks = [1, 2].map((r) => ({ m: add(mesh(rbox(COLS * DX + 0.5, 0.13, 1.35, 0.06, 3), mat.white())), t: (r === 1 ? CLICK[2] : CLICK[3]) - 0.1, r })), rs = add(blob(COLS * DX + 1.5, 2.2, 0.36));
  const cu = actor(add, ctrl(), { k: 0.92, sh: 1.8, deep: 0.6, dz: 0.05 }), ck = actor(add, O.keycap("C", { w: 1.35, h: 1.45, d: 0.9 }), { k: 0.92, sh: 1.8, deep: 0.6, dz: 0.05 }), coin = add(O.coin()), cs = add(blob(2.2, 1.0, 0.38)), you = actor(add, O.cursor(), { k: 0.5, sh: 1.2, deep: 0.55, dz: 0.05 }), stars = add(burst(16, 6, { size: 0.13, speed: 5, up: 3, colors: [PAL.white, PAL.lav] }));
  // the blank side: written by hand, two lines
  const lines = [hand("BRINGS ME", 0.82, { max: 3.9, pen: 0.17, seed: 3 }), hand("HOME", 0.82, { max: 3.9, pen: 0.17, seed: 5 })], ink = new THREE.Group(); lines.forEach((l, i) => { l.position.set(0, i ? -0.55 : 0.55, 0); ink.add(l); }); ink.position.set(0, BOX.floor + BOX.h / 2 + 0.02, -BOX.d / 2 - 0.075); ink.rotation.y = Math.PI; one.userData.body.add(ink);
  const F = [P[0] + 0.15, 0, P[2] + 4.4], KF = 0.79, HALF = WRITE + 0.62 * (DONE - 0.15 - WRITE), W = [[WRITE, HALF - 0.08, lines[0]], [HALF + 0.06, DONE - 0.15, lines[1]]];
  const eye = (r, t) => seg(r, t, t + 0.12, E.io2);
  return { root, from: IN - 0.2, to: OUT + 0.42, shakes: [...CLICK.slice(0, 3).map((t) => [t, 0.18]), [CLICK[3], 0.7]],
    views: [[IN + 0.42, { look: [P[0] - 0.75, 1.75, P[2] + 2], d: 26, yaw: 0.14, pitch: 0.09 }, E.io4], [CLICK[0], { look: [P[0] - 0.7, 1.75, P[2] + 2], d: 25.5, yaw: 0.04, pitch: 0.09 }, E.sine], [CLICK[2] + 0.1, { look: [P[0] + 0.1, 2.05, P[2] + 1], d: 31, yaw: 0.0, pitch: 0.08 }, E.sine], [CLICK[3] + 0.35, { look: [P[0], 2.45, P[2]], d: 45, yaw: 0.05, pitch: 0.07 }, E.io3], [PICK, { look: [P[0], 2.45, P[2]], d: 43.5, yaw: 0.0, pitch: 0.08 }, E.sine], [PICK + 0.85, { look: [F[0] - 0.2, 1.95, F[2]], d: 29, yaw: 0.0, pitch: 0.08 }, E.io3], [OUT, { look: [F[0] - 0.15, 1.98, F[2]], d: 27, yaw: 0.02, pitch: 0.08 }, E.sine]],
    update(T) {
      const dim = 1 - 0.68 * seg(T, PICK - 0.35, PICK + 0.05), far = -15 * seg(T, PICK + 0.05, PICK + 0.85, E.io3), go = seg(T, OUT + 0.06, OUT + 0.38, E.in3), dn = -8 * go, shy = go < 0.3, press = Math.max(0, ...CLICK.map((t) => seg(T, t - 0.09, t, E.in2) * (1 - seg(T, t + 0.05, t + 0.2))));
      all.forEach(({ b, r, c, t }) => { const q = E.back(1.5)(seg(T, t, t + 0.24)); size(b, K * q); b.position.set(P[0] + (c - MID) * DX, r * DY + dn, P[2] + far); b.userData.roll(0.2 * Math.sin(T * 1.2 + c)); b.userData.face.material.opacity = dim; });
      planks.forEach(({ m, t, r }) => { const q = seg(T, t, t + 0.2, E.out3); m.visible = q > 0; m.scale.x = Math.max(0.01, q); m.position.set(P[0], r * DY - 0.065 + dn, P[2] + far); }); rs.position.set(P[0], 0.011, P[2] + 0.1 + far); rs.visible = shy && T > CLICK[3] + 0.1;
      // the first box, later the only one with a colour
      const o = seg(T, PICK - 0.05, PICK + 0.6, E.io3), tn = seg(T, PICK + 0.25, PICK + 0.95, E.io3), k0 = seg(T, IN - 0.1, IN + 0.2, E.out3); one.scale.setScalar(Math.max(0.01, mix(K, KF, o) * k0)); one.position.set(mix(P[0], F[0], o), dn + jolt(T, DONE, 0.3), mix(P[2], F[2], o)); one.rotation.y = Math.PI * tn + 0.05 * Math.sin(T * 1.5) * (1 - tn * 0.5); one.userData.fire(0.25 * seg(T, DONE, DONE + 0.2), T); os.scale.setScalar(mix(K, KF, o)); os.position.set(one.position.x, 0.013, one.position.z + 0.1); os.visible = shy; stars.userData.run(T, DONE, [F[0], 2.3, F[2] + 1]);
      // he's married: a look to the left, a look to the right, and then he leans over to C
      const away = seg(T, WALL + 0.15, WALL + 0.6, E.in2), z = P[2] + 3.5, l = eye(T, LEFT) * (1 - eye(T, RIGHT - 0.04)), r = eye(T, RIGHT) * (1 - eye(T, CLICK[0] - 0.28)); cu.show(T > IN && away < 1); cu.at(P[0] - 2.82 - 7 * away, 0.12 * jolt(T, LEFT, 1, 0.16) + 0.12 * jolt(T, RIGHT, 1, 0.16) + dn, z, -0.16 * press); cu.o.rotation.set(0.05 * (l + r), -0.75 * l + 0.75 * r + 0.1, -0.13 * seg(T, CLICK[0] - 0.25, CLICK[0] - 0.1, E.io2) * (1 - away) - 0.05 * press);
      ck.show(T > IN && away < 1); ck.at(P[0] - 1.46 - 7 * away, dn + 0.67, z, -0.24 * press); ck.o.position.y = 0.67 * (1 - 0.24 * press) + dn; ck.o.rotation.set(0, 0.06 * Math.sin(T * 2), 0); [cu, ck].forEach((q) => { q.s.visible = q.o.visible && shy; });
      const ci = seg(T, WALL + 0.2, WALL + 0.7, E.out3), cx = mix(-10, -2.95, ci), c = 0.42; coin.visible = ci > 0; coin.scale.setScalar(c); coin.position.set(P[0] + cx, 1.98 * c + dn, F[2] + 0.4); coin.rotation.set(0, 0.2 * Math.sin(T * 1.8), -(cx + 2.95) / (1.95 * c)); coin.userData.talk(T, 1); cs.position.set(P[0] + cx, 0.013, F[2] + 0.5); cs.visible = coin.visible && shy;
      // you: next to the wall, then at the box with your tip on the line you write
      const u0 = [P[0] + 1.08, 0, z + 0.7], u1 = [P[0] + 1.3, 0, P[2] + 1.6], u2 = [F[0] + 2.75, 0, F[2] + 0.6]; you.show(T > IN); you.walk(T, [[IN, u0], [PICK, u1, 1.0], [PICK + 0.55, u2, 0.9]], 0.4); face(you.o, cam); you.u.pose(0, 0.08 * Math.sin(T * 5));
      const q = seg(T, WRITE - 0.25, WRITE - 0.02, E.io2) * (1 - seg(T, DONE - 0.08, DONE + 0.2, E.io2)); if (q > 0) { const i = T < (W[0][1] + W[1][0]) / 2 ? 0 : 1, half = (j) => (W[j][2].userData.width / 2) * KF, p = seg(T, W[i][0], W[i][1]), tip = (j, a) => [F[0] + mix(-half(j), half(j), a), (BOX.floor + BOX.h / 2 + 0.02 + (j ? -0.55 : 0.55)) * KF], jump = seg(T, W[0][1], W[1][0], E.io2), a0 = tip(0, seg(T, W[0][0], W[0][1])), a1 = tip(1, seg(T, W[1][0], W[1][1])), x = mix(a0[0], a1[0], jump), y = mix(a0[1], a1[1], jump) + 0.2 * Math.sin(T * 27) * (p < 1 ? 1 : 0), k = 0.5; you.o.position.lerp(new THREE.Vector3(x + 0.69 * k, y - 1.56 * k, F[2] + BOX.d * KF / 2 + 0.75), q); you.s.visible = false; } else you.s.visible = shy; you.o.position.y += dn;
      W.forEach(([a, b, l1]) => l1.userData.write(seg(T, a, b)));
    },
  };
}
