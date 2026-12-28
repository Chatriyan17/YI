// Finish this: Keyboard types a rhyme, three rows of heavy blocks with a gap at the end, and you stand in the gap. The star knocks you out of it. Then the road of
// words that grows out of the rhyme: the robot shoves in whatever fits, and there's always a new gap.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, jumps, shock, burst, mat, mesh, rbox } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [92, 0, -82], c = CUE.rhyme, H = 1.03, STEP = 1.08, BASE = 1.12, ROAD = ["HOW I", "WONDER", "WHERE", "YOU", "PARKED"];
export function rhyme(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), X = -0.2, RX = -0.45;
  const rows = ["TWINKLE", "TWINKLE", "LITTLE"].map((t) => add(P.block(t, H, { d: 1.0, k: 0.6 }))), W = rows.map((r) => r.userData.w), left = X - W[0] / 2 - 0.1, GW = 1.3, gx = left + W[2] + 0.1 + GW / 2, gap = add(P.gap(GW, H)), st = add(P.star(0.58)), kb = actor(add, O.keyboard(), { k: 0.86, sh: 5, deep: 0.5 }), you = actor(add, O.cursor(), { k: 0.55, sh: 1.1, deep: 0.5 }), plinth = add(mesh(rbox(W[0] + 0.5, BASE, 1.3, 0.14, 4), mat.lav(), P.at(X - 0.1, BASE / 2, 0)));
  const ring = add(shock(PAL.white, { flat: false })), bits = add(burst(22, 21, { size: 0.14, speed: 6, up: 2.5, life: 0.8, colors: [PAL.black, PAL.white, PAL.lav] }));
  // the road: boards that lie on the floor and come towards us, one under the other like the lines of a page
  const slabs = ROAD.map((t) => { const s = add(P.sham(t, 1.25, { d: 0.12, k: 0.66 })); s.userData.props.visible = false; return s; }), bot = actor(add, P.sureRobot(), { k: 0.62, sh: 1.6 }), next = add(P.gap(2.6, 1.25)), Z0 = 0.62, SZ = 1.36, look = (x, y, z) => [B[0] + x, B[1] + y, B[2] + z], w = c.WORDS, bz = (i) => Z0 + SZ * (i + 0.5) + 0.1;
  return { root, from: c.IN - 0.1, to: c.OUT + 0.3, shakes: [...c.ROWS.map((t) => [t, 0.4]), [c.STAR, 0.45], ...w.map((t) => [t, 0.16])], quick: [[c.STAR - 0.18, c.STAR + 0.02, 4]],
    views: [[c.IN + 0.42, { look: look(0, 2.4, 0), d: 32, yaw: 0.16, pitch: 0.12 }, E.io4], [c.GAP + 0.2, { look: look(0.05, 2.35, 0), d: 30, yaw: 0.02, pitch: 0.1 }, E.sine], [c.STAR, { look: look(0.1, 2.3, 0), d: 28.5, yaw: -0.04, pitch: 0.1 }, E.sine], [c.ROAD, { look: look(0, 2.35, 0), d: 30.5, yaw: -0.12, pitch: 0.12 }, E.sine], [w[0], { look: look(0, 0.6, 2.4), d: 33, yaw: -0.05, pitch: 0.5 }, E.io2], [c.OUT, { look: look(0, 0.3, 4.9), d: 34, yaw: 0.07, pitch: 0.6 }, E.sine]],
    update(T) {
      const go = 9 * seg(T, c.OUT - 0.26, c.OUT + 0.02, E.in3); root.position.y = B[1] - go;
      const down = seg(T, c.ROAD, c.ROAD + 0.5, E.io3), base = BASE * (1 - down), away = seg(T, c.ROAD - 0.05, c.ROAD + 0.4, E.in3); plinth.position.y = BASE / 2 - BASE * 1.05 * down; plinth.visible = down < 1;
      // three rows slide into place, each one lifts the others up. When the road begins, the first two leave and the last line comes down to the floor
      rows.forEach((r, i) => { const t = c.ROWS[i], p = seg(T, t - 0.26, t, E.in2), side = i % 2 ? 1 : -1, x0 = left + W[i] / 2, out = i < 2 ? away : 0; let y = base; for (let j = i + 1; j < 3; j += 1) y += STEP * seg(T, c.ROWS[j] - 0.2, c.ROWS[j], E.io2); r.visible = p > 0 && out < 1; const b = c.ROWS.reduce((v, q) => v + jolt(T, q, 0.12, 0.24), 0) + jolt(T, c.STAR, 0.12, 0.24); r.position.set(x0 + side * (6.5 * (1 - p) + 8 * out), y + b, 0); r.rotation.z = side * 0.12 * (1 - p); const s = T > t ? -0.12 * Math.exp(-9 * (T - t)) * Math.cos(21 * (T - t)) : 0; r.scale.set(1 - s * 0.4, 1 + s, 1); });
      gap.position.set(gx, base, 0.35); gap.userData.on(T, pop(T, c.GAP - 0.12, c.STAR - 0.06)); gap.userData.q.visible = false; // you are the question mark
      const fly = seg(T, c.STAR - 0.2, c.STAR, E.in2), at = T > c.STAR ? T - c.STAR : 0; st.visible = T > c.STAR - 0.2; st.position.set(mix(0.6, gx, fly), mix(0.9, base + 0.56, fly) + 1.0 * Math.sin(Math.PI * fly) + jolt(T, c.STAR + 0.12, 0.25), mix(2.6, 0.15, fly)); st.rotation.set(0, 0.12 * Math.sin(T * 2.2), (1 - fly) * -5 + 0.22 * Math.exp(-5 * at) * Math.sin(20 * at) * (at ? 1 : 0)); st.scale.setScalar(mix(0.5, 1, fly) * (1 + (at ? 0.22 * Math.exp(-7 * at) * Math.cos(19 * at) : 0)));
      ring.position.set(gx, base + 0.6, 0.5); ring.userData.run(T, c.STAR, { from: 0.5, to: 2.6 }); bits.userData.run(T, c.STAR, [gx, base + 0.5, 0.7]);
      // Keyboard lies in front and types; every row comes with a press. For the road it hops off to the right
      const press = [...c.ROWS, c.STAR - 0.2].reduce((v, t) => v + jolt(T, t - 0.12, 0.22, 0.26), 0), k2 = c.ROAD - 0.05; if (T < k2) kb.at(X - 0.05, 0.06 + press + jolt(T, c.JOB, 0.18), 1.75); else kb.hop(T, k2, k2 + 0.45, [X - 0.05, 0.06, 1.75], [6.6, 0, 0.6], 1.4); kb.o.rotation.set(-1.12, 0, 0.012 * Math.sin(T * 2.6)); kb.u.talk(T, 0.5); const busy = c.ROWS.some((t) => T > t - 0.4 && T < t + 0.1); if (busy) kb.u.press(T, 1); kb.show(T < k2 + 0.45);
      // you ride up on the rows, jump down into the gap and think. Then the star needs the place
      const top = (n) => BASE + n * STEP - 0.05, R = c.ROWS, YZ = 0.35; let lift = 0; if (T < R[0] + 0.3) lift = 0;
      const rise = R.map((t) => seg(T, t - 0.2, t, E.io2)), up = BASE + STEP * (rise[0] + rise[1] + rise[2]); const HOP = R[2] - 0.32; if (T < HOP) you.at(gx, up + R.reduce((v, t) => v + jolt(T, t - 0.05, 0.3, 0.3), 0) + jolt(T, c.IN + 0.75, 0.3), 0.45); else if (T < c.STAR - 0.03) you.hop(T, HOP, HOP + 0.34, [gx, top(2), 0.45], [gx + 0.08, BASE, 0.85], 0.25);
      else you.walk(T, [[c.STAR - 0.03, [gx + 0.08, BASE, 0.85]], [c.STAR + 0.4, [-2.55, 0, 2.6], 1.4], ...w.map((t, i) => [t + 0.14, [-2.75, 0, Z0 + SZ * (i + 1.7)], 0.45])], 0.4);
      const spin = seg(T, c.STAR - 0.03, c.STAR + 0.4); you.u.pose(0, (T > c.GAP + 0.4 && T < c.STAR - 0.03 ? 0.2 * Math.sin(T * 4.6) : 0.08 * Math.sin(T * 5)) + (spin > 0 && spin < 1 ? Math.PI * 2 * spin : 0)); face(you.o, cam);
      slabs.forEach((s, i) => { const t = w[i], p = seg(T, t - 0.24, t, E.in2), z = Z0 + SZ * (i + 0.5) + 0.62; s.visible = p > 0; s.rotation.x = -Math.PI / 2; s.position.set(RX + 4.6 * (1 - p), 0.08 + jolt(T, t, 0.22, 0.24), z); });
      const n = w.filter((t) => T > t - 0.02).length; next.visible = T > c.ROAD + 0.3; if (next.visible) { next.userData.on(T, pop(T, n ? w[n - 1] + 0.06 : c.ROAD + 0.3)); next.rotation.x = -Math.PI / 2; next.position.set(RX, 0.03, Z0 + SZ * (n + 0.5) + 0.62); }
      // the robot runs along the edge and shoves, looking the other way
      const RB = 2.25; bot.show(T > c.ROAD + 0.1); const near = w.findIndex((t) => T < t + 0.06), i = near < 0 ? 5 : near, push = i < 5 ? seg(T, w[i] - 0.24, w[i]) * (1 - seg(T, w[i], w[i] + 0.06)) : 0; bot.walk(T, [[c.ROAD, [6.2, 0, 1.0]], [w[0] - 0.24, [RB, 0, bz(0)], 0.3], ...w.slice(1).map((t, k) => [t - 0.26, [RB, 0, bz(k + 1)], 0.35]), [w[4] + 0.36, [RB, 0, bz(5)], 0.35]], 0.32); bot.o.position.x -= 0.4 * push; bot.o.rotation.set(0, -0.35, 0.16 * push); bot.u.walk(T, 1, 16); bot.u.arms(0.3 + 1.2 * push, 0.4); bot.u.reach(0.6 * push, 0.2); bot.u.look(0.7, 0.05 * Math.sin(T * 9)); bot.u.wind(T, 1.6); bot.u.sure(T, 1);
    },
  };
}
