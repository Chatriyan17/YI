// The room. The switch on the left, eight boxes on the right, THE OUTLINE over them. AI off: three jobs land on you.
// AI on: light runs to the boxes and the outline writes itself. Then PowerPoint lands, and the switch jumps back.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, shock, burst, size, hop, drop, ring, put } from "./lib.js";
import * as O from "./objects.js";
import { emptyBox, wallSwitch, lever, lightCord, pool, sign, BOX } from "./props.js";
import { CUE } from "./script.js";

export const S = [100, 0, -82], G = S[0] + 8.4; // the switch, and the middle of the boxes
const HEADS = ["AI IN DESIGN", "WHY NOW ?", "THE TOOLS", "THE RISKS", "OUR PLAN", "EXAMPLES", "NEXT STEPS", "QUESTIONS"], GX = 1.56, GY = 1.34, TOP = 0.64 + GY + BOX.h / 2 + 0.04;
export const KNOB = (v) => { const a = mix(-0.62, 0.62, v); return [S[0], 2.2 - Math.sin(a) * 1.75, S[2] - 0.2 + 0.3 + Math.cos(a) * 1.75]; };
/** you run up, jump, hang on the lever, it gives way, you drop off: position and stretch around the flip at t */
export function hang(T, t, from) {
  const grab = t - 0.42, k = KNOB(T < t - 0.1 ? 0 : seg(T, t - 0.1, t, E.in3)), under = (q) => [q[0] + 0.3, q[1] - 1.18, q[2] + 0.35], a = under(KNOB(0)), land = [S[0] + 1.15, 0, S[2] + 2.9];
  if (T < grab) return hop(T, grab - 0.34, grab, from, a, 0.9); if (T < t + 0.22) { const p = under(k), x = T - grab; return { x: p[0] + 0.12 * Math.sin(x * 15) * Math.exp(-3 * x), y: Math.max(0, p[1]), z: p[2], s: T < t ? 0.16 : -0.25 * Math.exp(-10 * (T - t)) }; }
  return hop(T, t + 0.22, t + 0.55, under(KNOB(1)), land, 0.8);
}
export function room(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), R = CUE.room, Q = CUE.wall, { IN, SIGN, OFF0, YOURS, JOBS, RUN, ON, WRITE, SPLIT, EIGHT, ZERO } = R, OFF = Q.OFF, END = Q.GO + 0.1, z = S[2];
  const sw = actor(add, wallSwitch(), { k: 1, sh: 4.6 }), boxes = HEADS.map((t, i) => actor(add, emptyBox(t, { lens: [[1, 0.7, 0.85], [0.8, 1, 0.6], [0.9, 0.6, 1]][i % 3] }), { k: 1, sh: 1.8, deep: 0.5 })), plate = add(sign("THE OUTLINE", { w: 4.9, y: 4.5 }));
  const kb = actor(add, O.keyboard(), { k: 0.47, sh: 2.4 }), g = actor(add, O.gamma(), { k: 0.36, sh: 1.6 }), p = actor(add, O.powerpoint(), { k: 0.6, sh: 3 }), you = actor(add, O.cursor(), { k: 0.66, sh: 1.3, deep: 0.55, dz: 0.05 });
  const jobs = ["THINK", "TYPE", "SPLIT"].map((t) => actor(add, O.plank(t, { w: 2.9, h: 0.8, d: 1.3 }), { k: 1, sh: 3.4, deep: 0.45 })), cord = add(lightCord([[S[0] + 1.2, 0.09, z + 0.35], [S[0] + 1.9, 0.09, z + 1.3], [S[0] + 4, 0.09, z + 0.7], [G - 3.4, 0.09, z + 1.4], [G - 1.0, 0.09, z + 1.0], [G + 1.6, 0.09, z + 1.5], [G + 3.6, 0.09, z + 0.9], [G + 5, 0.09, z - 2]])), glow = add(pool(13)), r1 = add(shock(PAL.white)), r2 = add(shock(PAL.white)), r3 = add(shock(PAL.white)), r4 = add(shock(PAL.white)), dust = add(burst(26, 9, { size: 0.18, speed: 8, up: 4, colors: [PAL.white, PAL.lav] }));
  const JX = G - 1.75, spot = (i) => [G + ((i % 4) - 1.5) * GX, 0.64 + (i < 4 ? 1 : 0) * GY, z - 0.3];
  return { root, from: IN - 0.1, to: END, shakes: [...JOBS.map((t, i) => [t, 0.4 + 0.08 * i]), [ON, 0.75], [OFF, 0.75], [SIGN, 0.2]], quick: [[ON - 0.12, ON + 0.04, 4], [OFF - 0.14, OFF + 0.04, 4]],
    views: [[IN + 0.42, { look: [G + 0.2, 2.6, z], d: 34.5, yaw: 0.2, pitch: 0.09 }, E.io4], [OFF0 - 0.5, { look: [G + 0.1, 2.6, z], d: 32, yaw: 0.02, pitch: 0.09 }, E.sine], [OFF0 - 0.05, { look: [S[0] + 0.55, 2.3, z], d: 27, yaw: -0.26, pitch: 0.05 }, E.io4], [YOURS - 0.18, { look: [S[0] + 0.55, 2.3, z], d: 25.5, yaw: -0.2, pitch: 0.05 }, E.sine],
      [YOURS + 0.32, { look: [G, 2.72, z], d: 33, yaw: 0.12, pitch: 0.09 }, E.io4], [RUN - 0.02, { look: [G - 0.1, 2.6, z], d: 31, yaw: -0.08, pitch: 0.1 }, E.sine], [RUN + 0.62, { look: [S[0] + 0.45, 2.3, z], d: 28, yaw: -0.2, pitch: 0.05 }, E.io3], [ON, { look: [S[0] + 0.35, 2.2, z], d: 26.5, yaw: -0.34, pitch: 0.02 }, E.sine], [ON + 0.26, { look: [S[0] + 0.55, 2.2, z], d: 27, yaw: -0.3, pitch: 0.03 }, E.sine],
      [WRITE + 0.02, { look: [G, 2.72, z], d: 31.5, yaw: 0.12, pitch: 0.09 }, E.io3], [ZERO, { look: [G, 2.72, z], d: 30, yaw: -0.02, pitch: 0.1 }, E.sine], [OFF - 0.55, { look: [G, 2.72, z], d: 31, yaw: -0.08, pitch: 0.1 }, E.sine], [OFF - 0.12, { look: [S[0] + 1.45, 2.4, z], d: 32, yaw: -0.16, pitch: 0.05 }, E.io4], [Q.GO, { look: [S[0] + 1.35, 2.4, z], d: 29.5, yaw: -0.28, pitch: 0.05 }, E.sine]],
    update(T) {
      const kick = OFF + 0.16, v = lever(T, [[ON, 1], [kick, 0]]) + (T > OFF0 && T < ON - 1 ? 0.07 * Math.exp(-5 * (T - OFF0)) * Math.sin(24 * (T - OFF0)) : 0) + (T > ON - 0.42 && T < ON - 0.1 ? 0.05 + 0.03 * Math.sin((T - ON) * 30) : 0); sw.at(S[0], 0, z - 0.2, T > ON ? -0.02 * Math.exp(-9 * (T - ON)) * Math.cos(20 * (T - ON)) : 0); sw.u.set(v);
      const lit = seg(T, ON + 0.05, WRITE + 0.1, E.io2), dead = seg(T, kick, kick + 0.5, E.io2); cord.userData.run(dead, lit); glow.position.set(mix(S[0] + 1, S[0] + 5.2, lit), 0.006, z + 0.6); glow.userData.run(lit, 0.42 * (1 - dead));
      const sink = seg(T, OFF - 0.38, OFF - 0.08, E.in2);
      // the boxes: idle, then mouths wide open, then full
      boxes.forEach((b, i) => {
        const s = spot(i), c = (i % 4) * 0.09 + Math.floor(i / 4) * 0.16, say = T > OFF0 ? seg(T, OFF0 + 0.03 * i, OFF0 + 0.2 + 0.03 * i, E.back(2)) : 0, begs = 0.12 * Math.sin(T * 7 - i), hd = seg(T, WRITE - 0.12 + c, WRITE + 0.45 + c), pt = seg(T, SPLIT + c * 0.6, SPLIT + 0.45 + c * 0.6), w = EIGHT + 0.06 * i, dance = jolt(T, w, 0.4, 0.4) + jolt(T, ZERO + 0.05 * (i % 4), 0.22) + JOBS.reduce((q, t) => q + jolt(T, t, 0.1), 0);
        b.at(s[0], s[1] + dance - 5 * sink, s[2]); b.o.visible = sink < 1; b.s.visible = i > 3 && sink < 0.2; b.o.rotation.z = 0.02 * Math.sin(T * 3 + i); b.u.gape(mix(mix(0.35, 0.86, say) + begs * (1 - hd), 1.25, hd)); b.u.fill(hd, pt, 0.55 * Math.sin(Math.PI * seg(T, w, w + 0.5)));
      });
      // the sign drops in and stays
      const d = drop(T, SIGN, 5, { fall: 0.3, bounce: 0.1 }); plate.visible = T > SIGN - 0.3 && sink < 1; plate.position.set(G - 0.1, d.y - 6 * sink, z - 1.1); plate.scale.y = 1 + 0.35 * d.s; plate.rotation.z = ring(T, SIGN, 0.02, 1.8, 3); r4.position.set(G, 0.03, z - 0.4); r4.userData.run(T, SIGN, { from: 1, to: 6 });
      // Keyboard on top of the boxes, throwing the jobs; with the AI on it falls off the back
      const off = seg(T, SPLIT - 0.05, SPLIT + 0.45, E.in2); kb.show(off < 1); kb.at(G - 2.05 + 0.2 * Math.sin(T * 1.2) * (T < ON ? 1 : 0), TOP + jolt(T, IN + 0.6, 0.4) + JOBS.reduce((q, t) => q + jolt(T, t - 0.3, 0.45), 0) + jolt(T, WRITE, 0.3) + 0.9 * Math.sin(Math.PI * Math.min(1, off * 1.6)) - 3.6 * off * off, z - 0.35 - 1.9 * seg(off, 0.1, 0.6)); kb.sway(T, 0.1); kb.o.rotation.x = -2.2 * off; kb.u.talk(T, 1); kb.s.visible = false;
      // Gamma glides in along the light
      const gi = seg(T, WRITE - 0.35, WRITE + 0.02, E.out3); g.show(T > WRITE - 0.35 && sink < 1); g.at(mix(G + 8, G + 1.9, gi), TOP + 0.08 + 0.05 * Math.sin(T * 2.4) + 1.2 * Math.sin(Math.PI * gi) + jolt(T, ZERO, 0.15) - 6 * sink, z - 0.2); g.sway(T, -0.2, 1); g.o.rotation.z += 0.12 * (1 - gi); g.u.talk(T, 1); g.u.float(T); g.s.visible = false;
      // the three jobs
      const n = JOBS.filter((t) => T >= t).length, sag = JOBS.reduce((q, t) => q + (T > t ? 0.35 * Math.exp(-8 * (T - t)) : 0), 0), base = 0.86 - 0.08 * n * (T > JOBS[0] ? 1 : 0), freed = T > RUN;
      jobs.forEach((j, i) => {
        const t = JOBS[i], go = [WRITE + 0.1, WRITE + 0.32, SPLIT + 0.12][2 - i], roll = seg(T, go, go + 0.75, E.in2), down = seg(T, RUN, RUN + 0.16, E.in2), e = drop(T, t, 6, { fall: 0.26, bounce: 0.05 }), y = mix(base - 0.1 * sag, 0, down) + (i ? 0.82 * i : 0), lx = [0, 0.13, -0.1][i];
        j.show(T > t - 0.26 && roll < 1); const a = -roll * Math.PI * 1.5, fall = Math.max(0, y - 1.6 * roll * (i ? 1.4 : 0)); j.at(JX + lx - 7.5 * roll, (roll > 0 ? fall + 0.75 * Math.abs(Math.sin(a)) : y) + e.y + jolt(T, RUN + 0.02 * i, 0.16), z + 1.7, roll > 0 ? 0 : e.s * 0.6); j.o.rotation.set(0, 0, roll > 0 ? -a : [0.012, -0.03, 0.025][i] + 0.012 * Math.sin(T * 5 + i)); if (i && roll === 0) j.s.visible = false;
      });
      // you
      let q, lean = 0.08 * Math.sin(T * 5); const wait = [JX + 0.1, 0, z + 1.9], run = [S[0] + 1.6, 0, z + 3];
      if (T < OFF0 - 0.45) q = { x: JX + 0.1 + 0.3 * Math.sin((T - OFF0 + 0.45) * 1.6), y: jolt(T, SIGN, 0.4) + jolt(T, IN + 0.75, 0.6), z: z + 1.9, s: 0 };
      else if (T < YOURS - 0.2) q = hop(T, OFF0 - 0.45, OFF0 - 0.02, wait, [S[0] + 1.75, 0, z + 2.6], 1);
      else if (T < RUN) { q = hop(T, YOURS - 0.2, YOURS + 0.32, [S[0] + 1.75, 0, z + 2.6], wait, 1); if (T > JOBS[0]) { q.s = -(0.09 * n + sag); lean = 0.03 * Math.sin(T * 13); } }
      else if (T < ON + 1.0) { if (T < RUN + 0.75) { const u = seg(T, RUN + 0.02, RUN + 0.75); q = { x: mix(wait[0], run[0], E.io2(u)), y: 0.45 * Math.abs(Math.sin(u * Math.PI * 4)), z: mix(wait[2] + 1.2, run[2], u), s: 0.1 * Math.sin(u * 19) }; lean = 0.3 * Math.sin(Math.PI * u); } else { q = hang(T, ON, run); lean = T < ON + 0.22 ? 0.2 * Math.sin((T - ON) * 11) : lean; } }
      else { q = hop(T, ZERO - 0.32, ZERO + 0.05, [G - 1.2, 0, z + 1.6], [G - 0.15, TOP, z - 0.1], 1.6); const on = seg(T, ZERO + 0.05, ZERO + 0.15) * (1 - seg(T, OFF - 0.7, OFF - 0.6)); q.y += 0.3 * Math.abs(Math.sin((T - ZERO) * 7)) * on; lean = 0.16 * Math.sin((T - ZERO) * 7) * on; if (T < ZERO - 0.32) { q.y += 0.1 * Math.abs(Math.sin(T * 6)); }
        if (T > OFF - 0.55) { q = hop(T, OFF - 0.5, OFF - 0.18, [G - 3.5, 0, z + 2.6], [S[0] - 1.0, 0, z + 2.9], 0.8); q.y += jolt(T, OFF, 1.7, 0.6); lean = T > OFF ? -6.283 * seg(T, OFF, OFF + 0.55) : 0.1; } }
      you.at(q.x, q.y, q.z, q.s, T > ZERO - 0.32 && T < OFF - 0.55 ? 0.56 : 0.66); you.u.pose(0, lean); face(you.o, cam);
      // PowerPoint lands so hard that the switch gives up
      p.drop(T, OFF, [S[0] + 3.0, 0, z + 1.5], 8, { fall: 0.26, bounce: 0.1 }); if (T > Q.GO - 0.3) { const u = hop(T, Q.GO - 0.3, Q.GO + 0.06, [S[0] + 3.0, 0, z + 1.5], [S[0] + 7, 0, z + 1.5], 1.8); p.at(u.x, u.y, u.z, u.s); } p.sway(T, -0.2, 1); p.u.talk(T, 1);
      r1.position.set(S[0], 2.0, z + 1.8); r1.rotation.x = 0; r1.userData.run(T, ON, { from: 0.8, to: 3.4 }); r2.position.set(S[0] + 3.0, 0.03, z + 1.5); r2.userData.run(T, OFF, { from: 1, to: 7 }); r3.position.set(JX, 0.03, z + 2.4); r3.userData.run(T, JOBS[2], { from: 1, to: 6 }); dust.userData.run(T, T > OFF - 1 ? OFF : ON, T > OFF - 1 ? [S[0] + 3, 0.2, z - 0.2] : [S[0], 0.2, z - 0.3]);
    },
  };
}
