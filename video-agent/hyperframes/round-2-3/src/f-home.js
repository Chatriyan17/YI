// Can it still work here? It may. The roller paints Gamma's screen and everybody hops. Then only the screen is left, with eight questions on it.
import { THREE, PAL, E, seg, mix, clamp, actor, face, jolt, pop, hop, shock, burst, tint } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = [180, 0, -82];
export function home(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LOOK, PAINT, LOVE, BACK, ONE, MARKS, FIND } = CUE.home, GO = CUE.button.GO;
  const win = add(P.app()), W = win.userData, g = actor(add, O.gamma(), { k: 0.5, sh: 2.6 }), boy = actor(add, P.picker(), { k: 0.78, sh: 1.4 }), pc = actor(add, P.guard({ heart: P.heart }), { k: 0.5, sh: 2.4 }), kb = actor(add, O.keyboard(), { k: 0.44, sh: 2.3 }), you = actor(add, O.cursor(), { k: 0.54, sh: 1.1, deep: 0.55, dz: 0.05 });
  const Q = Array.from({ length: 8 }, () => { const q = P.quest(); W.board.add(q); return q; }), rg = add(shock(PAL.white)), bits = add(burst(36, 41, { size: 0.17, speed: 8, up: 5, colors: [PAL.white, P.PAINT, PAL.lav, PAL.black] }));
  const spot = (i) => [(i % 4 - 1.5) * 1.42, 0.7 - Math.floor(i / 4) * 1.28], DONE = PAINT + 0.75;
  return { root, from: IN - 0.1, to: GO + 0.25, shakes: [[LOVE, 0.4], [ONE, 0.5]], quick: [],
    views: [[IN + 0.42, { look: [X[0] - 0.2, 2.65, X[2]], d: 34, yaw: 0.2, pitch: 0.07 }, E.io4], [PAINT - 0.12, { look: [X[0] - 0.2, 2.65, X[2]], d: 31, yaw: 0.08, pitch: 0.07 }, E.sine], [PAINT + 0.5, { look: [X[0] - 0.2, 2.65, X[2]], d: 32.5, yaw: -0.02, pitch: 0.08 }, E.io3], [BACK, { look: [X[0] - 0.2, 2.6, X[2]], d: 31, yaw: -0.12, pitch: 0.09 }, E.sine], [ONE + 0.1, { look: [X[0] - 0.1, 2.75, X[2]], d: 27, yaw: 0, pitch: 0.05 }, E.io3], [GO - 0.02, { look: [X[0] - 0.1, 2.6, X[2]], d: 36, yaw: 0.1, pitch: 0.07 }, E.io2]],
    update(T) {
      const off = (d) => -8 * seg(T, BACK + d, BACK + d + 0.4, E.in3), go = seg(T, GO - 0.3, GO - 0.02, E.in3), hopAll = (i) => 0.55 * Math.abs(Math.sin((T - LOVE) * 6.2 + i * 0.7)) * seg(T, LOVE, LOVE + 0.12) * (1 - seg(T, BACK - 0.2, BACK));
      win.position.set(X[0] - 0.1, jolt(T, LOVE, 0.15) + jolt(T, ONE, 0.2) - 9 * go, X[2] - 1.3); win.rotation.y = 0.02 * Math.sin(T * 1.2); const pr = seg(T, PAINT, DONE, E.io2); W.paint(pr * (1 - 0) );
      W.parts.forEach((p, i) => { const s = Math.max(0.001, 1 - seg(T, BACK + 0.35 + 0.05 * i, BACK + 0.6 + 0.05 * i, E.in2)); p.visible = s > 0.002; p.scale.setScalar(s); p.position.z = 0.28 + 0.05 * Math.sin(T * 2 + i); });
      Q.forEach((q, i) => { const t = MARKS + 0.1 * i, [x, y] = spot(i), u = pop(T, ONE + 0.03 * i), wob = T > FIND ? 0.1 * Math.sin((T - FIND) * 7 + i * 0.8) * seg(T, FIND, FIND + 0.2) : 0; q.visible = u > 0.002; q.scale.setScalar(Math.max(0.002, u * (1 + (T > t ? 0.25 * Math.exp(-7 * (T - t)) : 0)))); q.position.set(x, y - 0.3, 0.28); q.rotation.z = wob; q.userData.light(seg(T, t, t + 0.16, E.out2)); });
      g.at(X[0] - 2.65, 0.08 + 0.05 * Math.sin(T * 2.4) + hopAll(0) + off(0), X[2] + 1.4).sway(T, 0.42 - 0.3 * seg(T, PAINT, PAINT + 0.4)).u.talk(T, 1); g.u.float(T);
      pc.at(X[0] + 1.95, hopAll(1) + off(0.06), X[2] + 1.0).sway(T, -0.25); pc.u.show("heart"); pc.u.talk(T, 1);
      kb.hop(T, LOVE - 0.42, LOVE, [X[0] + 7, 0, X[2] + 1.9], [X[0] + 1.75, 0, X[2] + 2.3], 1.6).sway(T, -0.15, 2); kb.o.position.y += hopAll(2) + off(0.12); if (T > LOVE) kb.u.press(T, 1); else kb.u.press(T, 0);
      // the roller: first small and unsure in the middle, then up along the screen, then back to its friends
      const a = [X[0] + 0.3, 0, X[2] + 2.4]; let x = a[0], y = 0, z = a[2], s = 0; if (T > PAINT - 0.25 && T < DONE) { const up = seg(T, PAINT - 0.25, PAINT + 0.05, E.io2); x = mix(a[0], X[0] - 3.0 + 5.9 * pr, up); y = mix(0, 1.9 + 0.55 * Math.sin(pr * Math.PI * 3), up) + 0.5 * Math.sin(Math.PI * up); z = mix(a[2], X[2] - 0.5, up); } else if (T >= DONE) { const h = hop(T, DONE, DONE + 0.42, [X[0] + 2.9, 1.9, X[2] - 0.5], a, 1.4); ({ x, y, z, s } = h); y += hopAll(3); } y += off(0.03);
      boy.at(x, y, z, s); boy.s.visible = T < BACK + 0.3 && (T < PAINT - 0.1 || T > DONE + 0.2); boy.u.talk(T, 1); if (pr > 0 && pr < 1) boy.u.roll(-pr * 16); const plead = seg(T, LOOK - 0.1, LOOK + 0.15) * (1 - seg(T, PAINT - 0.3, PAINT)), glad = seg(T, LOVE, LOVE + 0.1); boy.o.rotation.set(-0.06 * plead, mix(-0.5 * plead, 0, pr), 0.05 * Math.sin(T * 2.6)); boy.u.tilt(0.2 * plead); boy.u.wave(mix(-0.3, 1, glad), T);
      // you jump from question to question
      const F = [[BACK + 0.2, [X[0] - 1.0, 0, X[2] + 3.0]]]; const home0 = F[0][1]; if (T < FIND - 0.35) you.at(home0[0] + 0.0, jolt(T, LOVE, 0.5) + jolt(T, ONE, 0.5) + jolt(T, MARKS + 0.4, 0.4), home0[2]); else { const u = clamp((T - FIND + 0.35) / 0.3), from = home0, sp = (i) => [X[0] - 0.1 + spot(i)[0] + 0.45, W.MID - 0.3 + spot(i)[1] - 1.15, X[2] - 0.2], stops = [5, 2], k = T < FIND + 0.42 ? 0 : 1, p0 = k ? sp(stops[0]) : from, p1 = sp(stops[k]), v = k ? clamp((T - FIND - 0.42) / 0.3) : u, h = hop(v, 0, 1, p0, p1, 0.5); you.at(h.x, h.y - 9 * go, h.z); you.s.visible = false; } you.o.position.y -= T < FIND - 0.35 ? 9 * go : 0; you.u.pose(0, 0.09 * Math.sin(T * 5)); face(you.o, cam);
      rg.position.set(X[0] - 0.2, 0.02, X[2] + 1.6); rg.userData.run(T, LOVE, { from: 1, to: 6 }); bits.userData.run(T, LOVE, [X[0] - 0.2, 2.4, X[2] + 0.4]); if (T > BACK + 0.4) bits.visible = false; void tint;
    },
  };
}
