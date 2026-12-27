// The picture to remember: an arrow as long as a lorry between two signs. So far it went from the AI product to the service. It swings right round,
// the camera goes round to the other side with it, and there it reads: SERVICE, then AI PRODUCT. Then three steps, in that order.
import { THREE, PAL, E, seg, mix, kf, clamp, ring, actor, face, drop, jumps, put, shock, burst, blob, mat, jolt } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [140, 0, -82], STEP = [[2.72, 1.0], [0, 1.5], [-2.72, 2.0]];
export function sign(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, AIP, SRV, TURN, ROUND, STEPS, RISE, OUT } = CUE.sign, LAND = IN + 0.62;
  const arr = add(P.arrow()), ash = add(blob(5, 2.6, 0.42)), jsh = add(blob(8.6, 1.9, 0.26)), a = actor(add, P.place(["AI", "PRODUCT"], false), { k: 1, sh: 3.8 }), s = actor(add, P.place(["SERVICE"], true), { k: 1, sh: 3.8 }), you = actor(add, O.cursor(), { k: 0.86, sh: 1.4, deep: 0.5, dz: 0 }), r1 = add(shock(PAL.white)), dust = add(burst(18, 5, { size: 0.15, speed: 8, up: 1.5, spread: [1, 0.35, 0.9], colors: [PAL.white, PAL.line] })), end = add(burst(30, 15, { size: 0.16, speed: 7, up: 4, colors: [PAL.white, PAL.lav] })), glit = add(P.glitter(26, 21));
  const st = [P.step("1", ["SERVICE"], STEP[0][1], mat.black(), PAL.white), P.step("2", ["HARD", "WORK"], STEP[1][1], mat.brick(), PAL.white), P.step("3", ["AI"], STEP[2][1], mat.lav(), PAL.black)].map((o) => add(o)), ssh = add(blob(11, 3.4, 0.36));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[LAND, 0.6], [TURN + 0.62, 0.35]], quick: [[LAND - 0.2, LAND + 0.04, 4], [TURN, TURN + 0.62, 3]],
    views: [[IN + 0.42, { look: [B[0] - 0.2, 3.1, B[2]], d: 42, yaw: 0.2, pitch: 0.05 }, E.io4], [TURN, { look: [B[0] - 0.2, 3.15, B[2]], d: 41, yaw: -0.08, pitch: 0.07 }, E.sine], [ROUND, { look: [B[0] - 0.2, 3.1, B[2]], d: 43, yaw: 0.06, pitch: 0.12 }, E.sine], [ROUND + 1.05, { look: [B[0] + 0.3, 3.2, B[2]], d: 41.5, yaw: Math.PI - 0.12, pitch: 0.1 }, E.io2], [OUT, { look: [B[0] + 0.3, 3.2, B[2]], d: 39.5, yaw: Math.PI + 0.1, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = 9 * seg(T, OUT - 0.28, OUT + 0.02, E.in3), d = drop(T, LAND, 9, { fall: 0.34, bounce: 0.06, amp: 0.05 }), t = seg(T, TURN, TURN + 0.62, E.io2) + ring(T, TURN + 0.62, 0.045, 1.6, 4), far = ROUND + 0.5;
      arr.position.set(B[0], d.y - go, B[2]); arr.userData.aim(t, 0.018 * Math.sin(T * 1.9) + ring(T, LAND, 0.07, 2.2, 5)); arr.userData.now(T > TURN + 0.62 ? 1 : 0); ash.position.set(B[0], 0.012, B[2]); ash.visible = T > LAND - 0.1 && go < 0.05; jsh.position.set(B[0], 0.011, B[2]); jsh.rotation.z = -Math.PI * t; jsh.visible = ash.visible; r1.position.set(B[0], 0.03, B[2]); r1.userData.run(T, LAND, { to: 7 }); dust.userData.run(T, LAND, [B[0], 0.2, B[2] + 0.6]);
      const sink = 5 * seg(T, RISE - 0.1, RISE + 0.22, E.in3); a.drop(T, AIP, [B[0] - 2.95, 0, B[2] + 0.1], 7); a.o.position.y -= sink; s.drop(T, SRV, [B[0] + 2.95, 0, B[2] + 0.1], 7); s.o.position.y -= sink; [a, s].forEach((q) => { q.o.rotation.set(0, 0, 0.014 * Math.sin(T * 2 + q.o.position.x)); if (sink > 0.05) q.s.visible = false; });
      // the steps, on the other side: they come up one after the other, and give a little under your feet
      st.forEach((o, i) => { const u = seg(T, RISE + 0.12 * i, RISE + 0.12 * i + 0.4, E.back(1.3)), hit = T > STEPS[i] ? -0.13 * Math.exp(-7 * (T - STEPS[i])) * Math.cos(17 * (T - STEPS[i])) : 0; o.visible = T > RISE; o.position.set(B[0] + STEP[i][0], mix(-2.3, 0, u) + hit - go, B[2] - 2.0); }); ssh.position.set(B[0], 0.013, B[2] - 2.1); ssh.visible = T > RISE + 0.3 && go < 0.05; ssh.material.opacity = 0.36 * seg(T, RISE + 0.3, RISE + 0.6);
      // you: from the AI product to the service, dizzy with the arrow, then up the steps
      const zf = B[2] + 2.3, zb = B[2] - 3.9, zs = B[2] - 2.0, stops = [[AIP + 0.12, [B[0] - 1.1, 0, zf]], [AIP + 0.55, [B[0] - 0.1, 0, zf], 0.9], [SRV + 0.05, [B[0] + 1.0, 0, zf], 1.1], [TURN + 0.55, [B[0] + 0.1, 0, zf], 1.2], [ROUND + 0.75, [B[0] + 4.3, 0, zb + 0.5], 1.6], ...STEPS.map((q, i) => [q, [B[0] + STEP[i][0], STEP[i][1], zs], 1.3])], q = jumps(T, stops, 0.4);
      you.show(T > IN); const lift = STEPS.reduce((v, x, i) => v + (T > x && (i === 2 || T < STEPS[i + 1] - 0.4) ? -0.13 * Math.exp(-7 * (T - x)) * Math.cos(17 * (T - x)) : 0), 0) + (T > STEPS[2] + 0.3 ? 0.45 * Math.abs(Math.sin((T - STEPS[2] - 0.3) * 6.5)) : 0); you.at(q.x, q.y + lift + jolt(T, LAND, 0.6) - go, q.z, q.s); you.s.visible = q.y < 0.9 && T < STEPS[0] - 0.3 && go < 0.05; face(you.o, cam); you.u.pose(0, 0.09 * Math.sin(T * 5) + (T > TURN && T < TURN + 0.62 ? 6.283 * E.io2(seg(T, TURN, TURN + 0.62)) : 0));
      end.userData.run(T, STEPS[2], [B[0] + STEP[2][0], 2.3, zs - 0.6]); glit.userData.run(T, STEPS[2], [B[0] + STEP[2][0], 2.2, zs - 0.6], [B[0] + STEP[2][0] + 0.4, 4.2, zs - 0.8], 2.6, 1.8); void far; void clamp; void kf; void put;
    },
  };
}
