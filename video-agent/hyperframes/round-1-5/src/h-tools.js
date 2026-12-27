// The lesson for the viewer: tools land on the arrow and push each other off, the arrow stays where it points. Then the present for the next round.
import { THREE, PAL, E, seg, mix, actor, face, jolt, drop, ring, shock, burst, mat } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 238, Z = -82, G = X + 13, TILT = 0.34;
export function tools(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, SWAP, RAM, GIFT, LAND, WHAT, DO, YOU } = CUE.tools, END = CUE.button.GO;
  const arm = add(P.arrow()), au = arm.userData, ash = actor(add, new THREE.Group(), { sh: 8, deep: 0.5 }), t1 = add(P.tower(1.4)), you = actor(add, O.cursor(), { k: 0.82, sh: 1.3, deep: 0.55, dz: 0.05 }), pc = actor(add, O.computer({ run: P.shout("..."), ouch: P.shout("OUCH") }), { k: 0.55, sh: 2.2 }), gift = actor(add, P.present(), { k: 1, sh: 5 }), g = actor(add, O.chatgpt(), { k: 0.33, sh: 1.3 }), c = actor(add, O.claude(), { k: 0.31, sh: 1.2 });
  const kit = [P.way(3), P.way(2), P.way(4), O.gear(0.55, 9, mat.lav(), 0.3)].map(add), size = [1.35, 1.4, 1.35, 1.35], s1 = add(shock(PAL.white)), s2 = add(shock(PAL.white)), b1 = add(burst(26, 61, { size: 0.17, speed: 8, up: 4, colors: [PAL.white, PAL.lav] }));
  // where a tool stands on the arrow: a little left of the middle of the shaft
  const spot = (u) => [X + u * Math.cos(TILT) - P.ARM.TOP * Math.sin(TILT), P.ARM.Y + u * Math.sin(TILT) + P.ARM.TOP * Math.cos(TILT) + 0.1];
  return { root, from: IN - 0.1, to: END + 0.34, shakes: [[RAM, 0.5], [LAND, 0.8]], quick: [[SWAP[0], SWAP[3] + 0.2, 2], [LAND - 0.2, LAND + 0.05, 4]],
    views: [[IN + 0.42, { look: [X + 0.3, 3.8, Z], d: 43, yaw: 0.12, pitch: 0.07 }, E.io4], [RAM - 0.3, { look: [X + 0.1, 3.8, Z], d: 42, yaw: -0.04, pitch: 0.08 }, E.sine], [GIFT, { look: [X - 0.1, 3.75, Z], d: 41.5, yaw: -0.08, pitch: 0.08 }, E.sine], [GIFT + 0.45, { look: [G, 2.4, Z], d: 34, yaw: 0.14, pitch: 0.12 }, E.io4], [DO, { look: [G, 2.4, Z], d: 31.5, yaw: -0.02, pitch: 0.11 }, E.sine], [END - 0.02, { look: [G, 2.4, Z], d: 29.5, yaw: -0.08, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = seg(T, GIFT - 0.02, GIFT + 0.2, E.in2), dn = -9 * go;
      arm.position.set(X, dn, Z); arm.visible = go < 1; au.aim(1, -TILT + ring(T, RAM, 0.006, 5, 8)); ash.at(X, 0, Z + 0.2); ash.show(go < 0.3);
      kit.forEach((w, i) => { const t = SWAP[i], out = SWAP[i + 1] ?? 1e9, d = drop(T, t, 2.2, { fall: 0.2, bounce: 0.2 }), x = Math.max(0, T - out + 0.02), [a, b] = spot(1.0), wheel = i === 3; w.visible = T > t - 0.2 && x < 0.75 && go < 1; w.position.set(a - 7 * x, b + d.y + (wheel ? 0.75 : 0) + 4.6 * x - 13 * x * x + dn, Z + 1.2 * Math.min(1, x * 4)); w.scale.set(size[i] * (1 - 0.5 * d.s), size[i] * (1 + d.s), size[i]); w.rotation.set(0, 0, x ? 9 * x : wheel ? -T * 1.6 : TILT * 0.4 + 0.05 * Math.sin(T * 5)); });
      const rise = 1.7; t1.position.set(X - 4.4, 0, Z); t1.userData.to(rise + dn);
      // Old Computer runs into the arrow. The arrow doesn't mind
      const run = seg(T, RAM - 0.32, RAM, E.in2), back = seg(T, RAM, RAM + 0.5, E.out2); pc.show(T < GIFT + 0.2); pc.at(X + mix(3.6, 1.42, run) + 1.7 * back, 0.35 * Math.abs(Math.sin(run * Math.PI * 2)) + 4 * 0.9 * back * (1 - back) + dn, Z + 1.0, T > RAM && back < 1 ? -0.16 * (1 - back) : 0); pc.o.rotation.set(0, -0.35, 0.18 * run * (1 - back) - (T > RAM ? 0.34 * Math.sin(Math.PI * Math.min(1, back)) : 0)); pc.u.show(T > RAM ? "ouch" : "run");
      // you ride along to the present, and knock on it
      if (T < GIFT + 0.05) { you.at(X - 4.38, rise + SWAP.reduce((v, t) => v + jolt(T, t, 0.25), 0) + jolt(T, RAM, 0.5), Z + 0.3); you.s.visible = false; } else you.walk(T, [[GIFT, [G - 7, 1, Z + 2]], [GIFT + 0.42, [G - 2.6, 0, Z + 2.2], 1.6], [WHAT + 0.1, [G - 1.75, 0, Z + 2.5], 0.7], [YOU + 0.1, [G - 0.95, 0, Z + 2.7], 1.0]]);
      const knock = seg(T, DO - 0.05, DO + 0.05) * (1 - seg(T, DO + 0.5, DO + 0.6)); you.o.position.y += T > GIFT ? jolt(T, LAND, 0.8) : 0; you.u.pose(0, 0.08 * Math.sin(T * 5) + 0.28 * knock * Math.sin(T * 26 * 0.75)); face(you.o, cam);
      const last = seg(T, END - 0.28, END, E.in3), d2 = -8 * last; gift.show(T > LAND - 0.28 && last < 1); gift.drop(T, LAND, [G + 0.25, 0, Z], 8, { bounce: 0.16, amp: 0.16 }); gift.o.position.y += d2; gift.o.rotation.set(0, 0.16 + 0.05 * Math.sin(T * 1.6), 0.022 * knock * Math.sin(T * 22)); const peek = Math.max(0, Math.sin((T - DO) * 9)) * knock * 0.7 + 0.45 * seg(T, YOU, YOU + 0.15) * (0.75 + 0.25 * Math.sin(T * 12)); gift.u.lift(peek);
      g.show(T > LAND + 0.25 && last < 1); g.hop(T, LAND + 0.25, LAND + 0.6, [G - 6, 0, Z - 1.6], [G - 2.5, 0, Z - 1.0], 1.8); c.show(T > LAND + 0.35 && last < 1); c.hop(T, LAND + 0.35, LAND + 0.7, [G + 6, 0, Z - 1.6], [G + 2.5, 0, Z + 1.6], 1.8); [g, c].forEach((q, i) => { q.o.position.y += jolt(T, DO + 0.1 * i, 0.4) + d2; q.o.rotation.set(0, i ? -0.15 : 0.15, 0.05 * Math.sin(T * 4 + i)); }); g.u.turn(T, [WHAT, YOU]); c.u.spark(T, { flares: [WHAT, YOU] }); you.o.position.y += d2; if (last > 0.2) you.s.visible = false;
      s1.position.set(X + 1.0, 0.03, Z + 1); s1.userData.run(T, RAM, { from: 0.6, to: 3.5 }); s2.position.set(G + 0.25, 0.03, Z); s2.userData.run(T, LAND, { from: 1.6, to: 7 }); b1.userData.run(T, LAND, [G + 0.25, 0.2, Z + 1.2]);
    },
  };
}
