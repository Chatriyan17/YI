// The main picture. One arrow, as heavy as a crane, between you and the computer. For decades it pointed at the computer. On 30 November 2022 it swung round.
import { THREE, PAL, E, seg, mix, clamp, ring, actor, face, jolt, drop, shock, burst, size } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 150, Z = -82, TILT = 0.34, SIZE = [1.55, 1.4, 1.3, 1.05, 0.9];
export function arrow(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LAND, PARTS, COMP, DATE, GPT, TURN, THERE, OUT } = CUE.arrow;
  const arm = add(P.arrow()), au = arm.userData, ash = actor(add, new THREE.Group(), { sh: 8, deep: 0.5 }), t1 = add(P.tower(1.4)), t2 = add(P.tower(1.75)), you = actor(add, O.cursor(), { k: 0.82, sh: 1 }), pc = actor(add, O.computer({ mine: P.shout("MY WAY"), hm: P.shout("???"), yours: P.shout("YOUR WAY") }), { k: 0.46, sh: 2.4 }), ways = SIZE.map((_, i) => { const w = P.way(i); au.jib.add(w); return w; }), cal = actor(add, P.date(), { k: 0.95, sh: 4.2, deep: 0.4 }), g = actor(add, O.chatgpt(), { k: 0.34, sh: 1 });
  const s1 = add(shock(PAL.white)), s2 = add(shock(PAL.white)), s3 = add(shock(PAL.white, { flat: false, w: 0.05 })), b1 = add(burst(26, 41, { size: 0.2, speed: 9, up: 3, colors: [PAL.white, PAL.black] })), b2 = add(burst(34, 42, { size: 0.2, speed: 9, up: 4, colors: [PAL.white, PAL.lav] })), lands = PARTS.map((t) => t + 1.2);
  return { root, from: IN - 0.1, to: OUT + 0.35, shakes: [[LAND, 0.9], [DATE, 1.0], [THERE, 1.1]], quick: [[LAND - 0.2, LAND + 0.05, 4], [DATE - 0.2, DATE + 0.05, 4]],
    views: [[IN + 0.42, { look: [X - 0.7, 3.5, Z], d: 36, yaw: -0.3, pitch: 0.03 }, E.io4], [LAND + 0.15, { look: [X - 0.7, 3.5, Z], d: 35, yaw: -0.26, pitch: 0.04 }, E.sine], [PARTS[0] + 0.7, { look: [X + 0.5, 3.95, Z], d: 45, yaw: -0.08, pitch: 0.07 }, E.io3], [DATE - 0.25, { look: [X + 0.5, 3.9, Z], d: 43.5, yaw: 0.1, pitch: 0.09 }, E.sine], [TURN, { look: [X + 0.4, 3.75, Z], d: 45, yaw: 0.12, pitch: 0.1 }, E.io3], [mix(TURN, THERE, 0.55), { look: [X + 0.1, 3.7, Z], d: 45, yaw: 0.0, pitch: 0.19 }, E.sine], [THERE + 0.05, { look: [X - 0.3, 3.75, Z], d: 44, yaw: -0.14, pitch: 0.11 }, E.sine], [OUT, { look: [X - 0.75, 3.55, Z], d: 41, yaw: 0.02, pitch: 0.08 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), dn = -10 * go, fall = drop(T, LAND, 9, { fall: 0.4, bounce: 0.12, amp: 0.05 }), boom = (t, a) => jolt(T, t, a, 0.4);
      // it creaks, comes loose, swings through the picture and stops dead at you
      const turn = seg(T, TURN, THERE, (p) => E.io3(p)) - 0.012 * Math.sin(Math.PI * seg(T, TURN - 0.3, TURN)) + ring(T, THERE, 0.02, 2.2, 5), tilt = mix(TILT, -TILT, seg(T, TURN, THERE, E.io2)) + ring(T, LAND, 0.05, 2.6, 5) - ring(T, DATE, 0.07, 3, 5) + ring(T, THERE, -0.05, 2.4, 5) - PARTS.reduce((v, t, i) => v + ring(T, t, 0.02 * SIZE[i], 3, 6), 0) + 0.006 * Math.sin(T * 2);
      arm.visible = T > LAND - 0.4; arm.position.set(X, fall.y + dn, Z); arm.scale.set(1, 1 + fall.s, 1); au.aim(turn, tilt); ash.at(X, 0, Z + 0.2); ash.show(T > LAND - 0.3 && go < 0.3);
      // five ways to operate a computer ride from you to the machine, each smaller than the one before
      ways.forEach((w, i) => { const t = PARTS[i], x = T - t; w.visible = x > -0.22 && x < 1.24; if (!w.visible) return; const f = drop(T, t, 1.7, { fall: 0.22, bounce: 0.12, amp: 0.2 }), u = seg(x, 0.24, 1.0, E.in2), a = seg(x, 0.96, 1.22, E.in2), s = SIZE[i] * (1 - 0.8 * a); w.position.set(mix(-2.85, 0.35, u) + 0.9 * a - (x < 0 ? 2.2 * f.y / 1.7 : 0), P.ARM.TOP + 0.07 + f.y - 0.95 * a, 0); w.scale.set(s * (1 - 0.5 * f.s), s * (1 + f.s), s); w.rotation.set(0, 0, -0.07 * u); // the arrow swallows it
      });
      const push = PARTS.reduce((v, t) => v + jolt(T, t, 0.4, 0.3), 0), rise = 1.35 + 0.35 * seg(T, THERE, THERE + 0.35, E.back(2)); t1.position.set(X - 4.4, 0, Z); t1.userData.to(rise * seg(T, IN + 0.1, IN + 0.5, E.back(1.4)) + dn); you.at(X - 4.38, rise * seg(T, IN + 0.1, IN + 0.5, E.back(1.4)) + push + boom(LAND, 0.6) + boom(DATE, 0.6) + boom(THERE, 1.0) + 0.35 * Math.abs(Math.sin((T - THERE) * 6)) * seg(T, THERE + 0.4, THERE + 0.5) + dn, Z + 0.3); you.s.visible = false; const slip = seg(T, PARTS[0], PARTS[0] + 0.2) * (1 - seg(T, DATE, DATE + 0.2)); you.u.pose(0, 0.12 * Math.sin(T * 6) - 0.16 * slip); face(you.o, cam);
      // the computer sits on its tower. When the arrow has turned, the tower sinks, and it comes down to you
      const down = seg(T, THERE + 0.12, THERE + 0.55, E.in2), H = (mix(4.75, 1.0, down) - 1.2 * seg(T, THERE + 1.0, THERE + 1.3, E.in2)) * seg(T, IN + 0.1, IN + 0.55, E.back(1.2)); t2.position.set(X + 4.2, 0, Z - 0.9); t2.userData.to(H + dn); const gulp = lands.reduce((v, t) => v + (T > t ? 0.13 * Math.exp(-9 * (T - t)) * Math.cos(22 * (T - t)) : 0), 0);
      if (T < THERE + 0.55) pc.at(X + 4.2, H + boom(LAND, 0.4) + boom(COMP, 0.35) + boom(DATE, 0.5) + dn, Z - 0.9); else pc.hop(T, THERE + 0.6, THERE + 1.0, [X + 4.2, 1.0, Z - 0.9], [X - 2.95, 0, Z + 1.7], 2.0), (pc.o.position.y += dn); pc.o.scale.x *= 1 + gulp; pc.o.scale.y *= 1 + gulp; pc.sway(T, T < THERE + 0.8 ? -0.25 : -0.3); pc.s.visible = T > THERE + 0.8 && go < 0.2; pc.u.show(T < DATE ? "mine" : T < THERE + 0.6 ? "hm" : "yours"); pc.u.talk(T, 1);
      // the date lands in front of it
      cal.show(T > DATE - 0.28); cal.drop(T, DATE, [X + 0.85, 0, Z + 2.0], 9, { bounce: 0.1, amp: 0.12 }); cal.o.position.y += boom(THERE, 0.2) + dn; cal.o.rotation.y = 0.05 + 0.04 * Math.sin(T * 1.7); g.show(T > GPT - 0.28); g.drop(T, GPT, [X - 1.5, 0, Z + 2.1], 5, {}); g.o.position.y += boom(THERE, 0.5) + dn; g.o.rotation.z = 0.05 * Math.sin(T * 3); g.u.turn(T, [GPT, TURN + 0.3, THERE]); g.u.talk(T, 1);
      s1.position.set(X, 0.03, Z); s1.userData.run(T, LAND, { from: 1.8, to: 9 }); s2.position.set(X + 0.75, 0.03, Z + 2.0); s2.userData.run(T, DATE, { from: 1.4, to: 8 }); s3.position.set(X - 3.8, 2.6, Z + 0.8); s3.userData.run(T, THERE, { from: 0.4, to: 3 }); b1.userData.run(T, LAND, [X, 0.3, Z + 0.6]); b2.userData.run(T, DATE, [X + 0.75, 0.2, Z + 2.5]);
    },
  };
}
