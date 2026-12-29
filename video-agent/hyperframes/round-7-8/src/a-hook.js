// The market: a white box with a rocket shoots past so close that everything soft bends after it. Sold! Then the lid opens.
import { THREE, PAL, E, seg, mix, kf, clamp, actor, face, jolt, hop, blob, shock, burst, rbox, mat, mesh, group, size, show } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], K = 0.66, STOPS = [-4.6, 3.2]; // K = how big the box is, STOPS = where it stands in the end
// its second round: from the right, behind everybody, once round the front, and once more
const WAY = new THREE.CatmullRomCurve3([[13, -5.6], [5, -5.0], [-3.5, -4.6], [-6.6, -1.2], [-4.4, 3.6], [1, 4.6], [6.2, 2.4], [6.0, -3.4], [0, -5.2], [-6.4, -4.2], [-9.6, -1.2], [-8.4, 2.9], STOPS].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { ZOOM, GONE, PROUD, SOLD, LAP, DING, LID, MOTH, PEEK, TURN, SHAKE, SLIP, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const box = add(P.rocketBox()), bs = add(blob(4.0, 2.4, 0.42)), stand = add(P.stand()), ss = add(blob(5.4, 2.6, 0.36)), rob = actor(add, O.robot(), { k: 0.68, sh: 0.01 }), kb = actor(add, O.keyboard(), { k: 0.58, sh: 3 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 }), cap = add(P.cap3());
  const desk = add(group(mesh(rbox(1.75, 0.95, 1.0, 0.14, 4), mat.white(), { x: 0, y: 0.475, z: 0 }), mesh(rbox(1.9, 0.14, 1.15, 0.06, 3), mat.black(), { x: 0, y: 1.0, z: 0 }))), ds = add(blob(2.4, 1.4, 0.36)), coins = add(P.coins(150)), moth = add(P.moth(0.62)), slip = add(P.slipOf()), puff = add(P.trail(30, { r: 0.55, life: 1.1 })), puff2 = add(P.trail(40, { r: 0.42, life: 0.9 })), ring = add(shock(PAL.white)), ring2 = add(shock(PAL.white));
  const D = [-0.35, 0, 0.9], SELL = [1.15, 0.8, -0.9], v = new THREE.Vector3(), t3 = new THREE.Vector3();
  // the first pass: slowly at first (you can read it), then it's gone
  const first = (T) => -1.45 + 1.1 * T + 60 * Math.max(0, T - ZOOM) ** 2, F = [8.8];
  const lap = (T) => E.io2(seg(T, LAP - 0.12, DING));
  return { root, from: -1, to: END, shakes: [[ZOOM + 0.22, 0.7], [SOLD, 0.4], [DING, 0.3], [TURN + 0.3, 0.3]], quick: [[ZOOM, GONE, 8], [LAP - 0.1, DING - 0.25, 8]],
    views: [[0, { look: [A[0], 2.3, A[2]], d: 32, yaw: 0.05, pitch: 0.07 }], [GONE, { look: [A[0], 2.35, A[2]], d: 32, yaw: 0.0, pitch: 0.07 }, E.sine], [PROUD + 0.3, { look: [A[0] + 0.6, 2.35, A[2]], d: 26.5, yaw: -0.05, pitch: 0.07 }, E.io3], [SOLD - 0.55, { look: [A[0] + 0.6, 2.35, A[2]], d: 25.5, yaw: -0.08, pitch: 0.07 }, E.sine], [SOLD + 0.03, { look: [A[0] - 0.75, 2.0, A[2]], d: 27, yaw: 0.1, pitch: 0.12 }, E.io3], [LAP - 0.15, { look: [A[0] - 0.7, 2.0, A[2]], d: 26, yaw: 0.14, pitch: 0.12 }, E.sine], [LAP + 0.3, { look: [A[0], 1.9, A[2]], d: 37, yaw: 0.04, pitch: 0.2 }, E.io3], [DING - 0.1, { look: [A[0] - 2.2, 1.9, A[2]], d: 36, yaw: -0.04, pitch: 0.2 }, E.sine],
      [LID + 0.35, { look: [A[0] - 4.95, 1.72, A[2] + 2.5], d: 26.5, yaw: 0.1, pitch: 0.62 }, E.io3], [PEEK, { look: [A[0] - 4.95, 1.68, A[2] + 2.5], d: 24.6, yaw: 0.04, pitch: 0.66 }, E.sine], [TURN - 0.12, { look: [A[0] - 4.95, 1.7, A[2] + 2.5], d: 24.8, yaw: -0.02, pitch: 0.6 }, E.sine], [TURN + 0.32, { look: [A[0] - 3.7, 2.3, A[2] + 2], d: 30, yaw: -0.1, pitch: 0.12 }, E.io3], [STOP, { look: [A[0] - 3.9, 2.2, A[2] + 2], d: 27.5, yaw: 0.02, pitch: 0.12 }, E.sine], [STOP + 0.12, { look: [A[0] - 3.8, 2.3, A[2] + 2], d: 24, yaw: 0.05, pitch: 0.12, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), gust = (x) => { const s = ZOOM + 0.2 + 0.025 * (x + 4); return seg(T, s - 0.08, s + 0.1, E.out2) * (1 - seg(T, s + 0.22, s + 1.0, E.io2)) + (T > s + 0.4 ? 0.12 * Math.exp(-3 * (T - s - 0.4)) * Math.sin(14 * (T - s)) : 0); }, on = seg(T, LAP + 0.1, LAP + 0.35) * (1 - seg(T, DING - 0.2, DING + 0.3)), wind = (x) => gust(x) + 0.45 * on * (1 + 0.4 * Math.sin(T * 13 + x));
      stand.position.set(A[0] + SELL[0], 0, A[2] + SELL[2]); stand.userData.wind(wind(1.2), T); ss.position.set(A[0] + SELL[0], 0.012, A[2] + SELL[2] + 0.1); desk.position.set(A[0] + D[0], 0, A[2] + D[2]); ds.position.set(A[0] + D[0], 0.012, A[2] + D[2]);
      // the box
      let x, y = 0, z, yaw = 0, roll = 0, open = 0, k = K;
      if (T < LAP - 0.12) { x = A[0] + first(T); z = A[2] + F[0]; k = 0.74; box.visible = x < 30; box.userData.roll(first(T)); box.userData.fire(0.75 + 0.5 * seg(T, ZOOM - 0.1, ZOOM + 0.1), T); }
      else {
        const u = lap(T); WAY.getPointAt(u, v); WAY.getTangentAt(Math.min(0.9999, u), t3); x = A[0] + v.x; z = A[2] + v.z; yaw = Math.atan2(-t3.z, t3.x); if (u > 0.9) yaw *= 1 - seg(u, 0.93, 1, E.io2); box.visible = true; box.userData.roll(60 * u); box.userData.fire(1.1 * (1 - seg(T, DING - 0.35, DING - 0.1)), T);
        const s = T - DING; if (s > 0) roll = -0.05 * Math.exp(-7 * s) * Math.sin(20 * s); open = E.back(1.25)(seg(T, LID, LID + 0.4)); y = 0.06 * Math.abs(Math.sin(18 * (T - DING))) * Math.exp(-6 * Math.max(0, s)) * (s > 0 ? 1 : 0);
      }
      // Keyboard lifts it over its head, upside down, and shakes it
      const up = seg(T, TURN - 0.05, TURN + 0.32, E.io2), sh = T > SHAKE ? Math.sin((T - SHAKE) * 13) * (1 - seg(T, SLIP + 0.35, SLIP + 0.7)) : 0; x = mix(x, A[0] - 5.2, up); z = mix(z, A[2] + 2.4, up); y = mix(y, 4.35, up) + 0.9 * Math.sin(Math.PI * up) * 0.4 + 0.13 * sh;
      box.position.set(x, y, z); box.rotation.set(0, yaw, roll + Math.PI * up + 0.07 * sh * up); box.scale.setScalar(k); box.userData.open(open * (1 - 0.35 * up)); box.userData.load.visible = !(T > LID + 0.55 && T < TURN); // behind the open lid nobody sees the rocket, and nothing shines through
      bs.position.set(x, 0.012, z + 0.05); bs.rotation.z = yaw; bs.visible = box.visible; bs.scale.setScalar((k / K) * (1 + 0.3 * up)); bs.material.opacity = 0.42 * (1 - 0.5 * up);
      puff.userData.run(T, (i) => { const t = 0.24 + i * 0.022; return [A[0] + first(t) - 2.6, 3.0 + 0.2 * Math.sin(i), A[2] + F[0], t]; }); puff2.userData.run(T, (i) => { const t = mix(LAP, DING - 0.35, i / 40), p = WAY.getPointAt(lap(t), v); return [A[0] + p.x, 1.6, A[2] + p.z, t + 0.07]; });
      // the robot: very proud
      const cheer = kf(T, [0, 2.6], [GONE, 2.6], [PROUD + 0.1, 0.35, E.io2], [SOLD - 1.2, 0.35], [SOLD - 0.95, 2.6, E.out3], [SOLD + 0.8, 2.6], [LAP, 0.5, E.io2], [LAP + 0.2, 2.7, E.out3], [LID, 2.7], [LID + 0.4, 0.3, E.io2]); rob.at(A[0] + SELL[0], SELL[1] + jolt(T, LAP + 0.05, 0.4) + 0.06 * Math.abs(Math.sin(T * 6)) * seg(T, SOLD - 1.0, SOLD - 0.8) * (1 - seg(T, LID, LID + 0.2)), A[2] + SELL[2] + 0.35).sway(T, -0.12, 1); rob.s.visible = false; rob.u.arms(cheer, cheer + 0.08 * Math.sin(T * 8)); rob.u.look(0.25 * Math.sin(T * 1.4) - 0.3 * seg(T, SOLD, SOLD + 0.2), -0.12 * seg(T, GONE, PROUD)); rob.u.wind(T, 0.8); rob.u.talk(T, 1);
      // Keyboard bends in the wind, pays, turns after the box, looks in, lifts it
      const w = wind(-2.3), look = seg(T, PEEK - 0.3, PEEK, E.io2) * (1 - seg(T, TURN - 0.1, TURN + 0.1)), hold = seg(T, TURN - 0.05, TURN + 0.25, E.io2), start = [A[0] - 2.45, 0, A[2] + 0.5], side = [A[0] - 6.95, 0, A[2] + 3.8];
      if (T < LID) kb.at(start[0], jolt(T, SOLD - 0.1, 0.7, 0.4) + 0.12 * Math.abs(Math.sin(T * 12)) * seg(T, SOLD, SOLD + 0.1) * (1 - seg(T, LAP, LAP + 0.2)), start[2]); else if (T < TURN) kb.hop(T, LID - 0.12, LID + 0.42, start, side, 1.7); else kb.hop(T, TURN - 0.05, TURN + 0.25, side, [A[0] - 5.2, 0, A[2] + 2.5], 0.3);
      kb.o.position.y += 0.42 * look + (T > PEEK ? jolt(T, PEEK, 0.5) : 0) + 0.06 * sh * hold; kb.o.rotation.set(-0.5 * look, 0.16 + 0.35 * look + 0.5 * on * Math.sin(T * 5), -0.42 * w + 0.03 * Math.sin(T * 2.6) - 0.2 * look); kb.u.talk(T, 1); kb.u.keys.forEach((q, i) => { q.position.x = q.userData.x0 ?? (q.userData.x0 = q.position.x); q.rotation.set(0, 0.95 * w * (0.8 + 0.4 * Math.sin(i * 1.7)), 0); q.position.x = q.userData.x0 + 0.13 * w; q.position.z += 0.12 * w; });
      // you lose your cap
      const g = wind(1.9), yp = [A[0] + 2.0, 0, A[2] + 1.7]; if (T < LID) you.at(yp[0], jolt(T, SOLD, 0.35), yp[2]); else if (T < TURN) you.hop(T, LID + 0.05, LID + 0.45, yp, [A[0] - 2.35, 0, A[2] + 3.3], 1.6); else you.at(A[0] - 2.35, jolt(T, SLIP + 0.3, 0.4), A[2] + 4.2); you.u.pose(0, 0.08 * Math.sin(T * 5) - 0.5 * g); face(you.o, cam);
      const off = Math.max(0, T - ZOOM - 0.3), tip = [you.o.position.x - 0.42, you.o.position.y + 0.9, you.o.position.z + 0.1]; cap.visible = off < 1.2; cap.scale.setScalar(0.66); if (off > 0) cap.position.set(tip[0] + 9 * off, tip[1] + 2.0 * Math.sin(Math.min(1, off * 1.4) * 2.2) - 0.4 * off, tip[2]); else cap.position.set(...tip); cap.rotation.set(0.15, 0, 0.32 - 9 * off);
      size(coins, 0.42); coins.position.set(A[0] + D[0], 1.07, A[2] + D[2]); coins.userData.pour(T, SOLD); ring.position.set(A[0] + D[0], 1.1, A[2] + D[2]); ring.userData.run(T, SOLD + 0.05, { to: 3 }); ring2.position.set(A[0] + STOPS[0], 0.03, A[2] + STOPS[1]); ring2.userData.run(T, DING, { from: 1, to: 5 });
      // the moth: out of the box, to the right and away in front of the white lid, never up to the headline
      const m = T - MOTH; if (show(m > 0 && T < TURN + 0.9, moth)) { const u = m / 2.1; moth.position.set(A[0] - 4.7 + 0.55 * Math.sin(m * 2.6) + 2.4 * seg(u, 0.55, 1.2, E.in2), 1.1 + 1.6 * seg(m, 0, 1.2, E.out2) + 0.16 * Math.sin(m * 6), A[2] + 3.4 + 1.3 * seg(m, 0.1, 1.6)); moth.rotation.set(-0.6, 0, 0.35 * Math.sin(m * 3.1)); moth.userData.fly(T); }
      // the receipt sails down out of the open box
      const s = T - SLIP; if (show(s > 0, slip)) { const d = seg(s, 0, 0.62, E.io2); slip.position.set(mix(A[0] - 4.8, A[0] - 3.5, d) + 0.35 * Math.sin(d * 7) * (1 - d), mix(3.2, 2.75, d), A[2] + mix(2.9, 5.2, d)); slip.rotation.set(0.9 * (1 - d), 0, 0.55 * Math.sin(d * 8) * (1 - d) - 0.06); size(slip, 0.35 + 0.42 * d); }
    },
  };
}
