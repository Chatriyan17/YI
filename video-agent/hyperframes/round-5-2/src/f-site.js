// What it means for you: first your tick on the plan, then the crane. The robot has a plan too. And then it goes shopping.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, shock, burst } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { python } from "./python.js";
import { CUE } from "./script.js";

const { site: B, shop: M, button: N } = CUE, v = (o) => (x, y, z) => [o[0] + x, o[1] + y, o[2] + z];

export function site(scene, { cam }) {
  const X = 172, Z = -82, at = v([X, 0, Z]), root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), FH = P.FL.h, CH = 7.3, HX = 1.65, HZ = -3.2;
  const table = add(P.table()), sh = add(O.blob(5, 3, 0.36)), plan = add(P.blueprint(P.HOUSE_PLAN, 3.3, 2.75)), tick = add(P.tick(1.15)), crane = add(P.cut(P.crane(CH))), csh = add(O.blob(4, 2, 0.3)), hsh = add(O.blob(7, 3.6, 0.4)), house = [0, 1, 2, 3].map((i) => add(P.storey(i))), roof = add(P.roof()), you = actor(add, O.cursor(), { k: 0.95, sh: 1.6, deep: 0.5 });
  const bot = actor(add, O.robot(), { k: 1.0, sh: 2.6 }), own = add(P.blueprint(P.SNAKE_PLAN, 3.0, 2.5)), snake = add(python({ L: 9, r: 0.62, n: 130 })), rings = [B.TICK, B.ROOF].map(() => add(shock(PAL.white))), dust = [...B.FLOORS, B.ROOF].map((_, i) => add(burst(14, 90 + i, { size: 0.2, speed: 6, up: 1.4, life: 0.8, colors: [PAL.white, "#E2CFB9"] })));
  const HK = 5.1; // how far out on the arm the storeys hang
  return { root, from: B.IN - 0.1, to: B.OUT + 0.3, shakes: [...B.FLOORS.map((t) => [t, 0.3]), [B.ROOF, 0.5]], quick: [],
    views: [[B.IN + 0.42, { look: at(-0.75, 1.5, 1.6), d: 25.5, yaw: -0.16, pitch: 0.12 }, E.io4], [B.TICK + 0.15, { look: at(-0.75, 1.5, 1.6), d: 23.5, yaw: -0.04, pitch: 0.13 }, E.sine], [B.CRANE + 0.4, { look: at(0.0, 4.5, -1), d: 49, yaw: 0.06, pitch: 0.05 }, E.io3], [B.ROOF + 0.1, { look: at(0.0, 4.55, -1), d: 49, yaw: 0.14, pitch: 0.05 }, E.sine], [B.SHOW + 0.2, { look: at(-0.1, 4.2, 0), d: 46.5, yaw: 0.04, pitch: 0.06 }, E.io2], [B.OUT, { look: at(-0.05, 4.2, 0), d: 45, yaw: -0.08, pitch: 0.06 }, E.sine]],
    update(T) {
      const y = 9 * seg(T, B.OUT - 0.2, B.OUT + 0.18, E.in3), away = seg(T, B.ROBOT - 0.15, B.ROBOT + 0.25, E.in2);
      // the plan on its table, and your tick
      const TX = -0.9 - 9 * away; table.position.set(X + TX, -y, Z + 1.6); sh.position.set(X + TX, 0.011, Z + 1.8); sh.visible = y < 0.3; table.visible = away < 1; plan.position.set(X + TX, 1.55 + 0.09 - y, Z + 1.6 + 0.1); plan.rotation.x = 0.85 - Math.PI / 2; plan.visible = tick.visible = away < 1; plan.scale.setScalar(Math.max(0.01, pop(T, B.PLAN - 0.1)));
      tick.position.set(X + TX + 0.95, 1.55 + 0.42 - y, Z + 1.6 + 0.05); tick.rotation.x = 0.85 - Math.PI / 2; tick.userData.draw(seg(T, B.TICK - 0.16, B.TICK + 0.12)); tick.visible = tick.visible && T > B.TICK - 0.16;
      const pen = seg(T, B.TICK - 0.18, B.TICK + 0.14), q = jumps(T, [[0, at(1.05, 0, 3.0)], [B.TICK - 0.2, at(0.45, 1.0, 3.0), 0.7], [B.TICK + 0.7, at(-3.1, 0, 3.4), 1.3], [B.ROOF + 0.1, at(-3.1, 0, 3.4), 0.7], [B.ROBOT + 0.2, at(-3.35, 0, 3.4), 0.4], [B.SNAKES + 0.35, at(-3.4, 0, 3.4), 0.8]], 0.36), wr = Math.sin(Math.PI * pen); you.at(q.x + (pen > 0 && pen < 1 ? 0.75 * (pen - 0.4) : 0), q.y + 0.25 * wr - y, q.z, q.s); face(you.o, cam); you.u.pose(0, 0.06 * Math.sin(T * 4) + 0.2 * wr); you.s.visible = q.y < 0.9 && y < 0.3; if (T > B.OUT - 0.1) you.show(false);
      // only now the crane: it turns, and storey by storey the house grows behind you
      crane.position.set(X - 4.15, -9.5 * (1 - seg(T, B.CRANE + 0.14, B.CRANE + 0.46, E.out3)) - y, Z - 5.2); csh.position.set(X - 4.15, 0.011, Z - 5.1); csh.visible = hsh.visible = y < 0.3 && T > B.CRANE + 0.3; const beat = B.FLOORS.concat(B.ROOF), n = beat.filter((t) => T >= t).length, t1 = beat[n], t0 = n ? beat[n - 1] : B.CRANE - 0.2, f = t1 ? seg(T, t0, t1) : 1, goal = -0.34, swing = n > 4 ? goal - 0.9 * seg(T, B.ROOF + 0.2, B.ROOF + 1.6, E.io2) : f < 0.45 ? mix(n ? goal : 0.85, 0.35, seg(f, 0, 0.45, E.io2)) : mix(0.35, goal, seg(f, 0.45, 0.85, E.io2));
      crane.userData.turn(T < B.CRANE - 0.2 ? 0.85 + 0.01 * Math.sin(T) : swing); const topY = Math.min(n, 4) * FH, load = t1 && T > B.CRANE - 0.2, down = seg(f, 0.72, 1, E.in2), len = load ? mix(0.8, CH - topY - (n < 4 ? FH : 1.4) - 0.3, down) : 0.8; crane.userData.hook(HK, Math.max(0.6, len));
      const ax = X - 4.15 + HK * Math.cos(swing), az = Z - 5.2 - HK * Math.sin(swing);
      [...house, roof].forEach((h, i) => { const put1 = T >= beat[i], mine = i === n && load && f > 0.42; h.visible = put1 || mine; const hh = i < 4 ? FH : 1.4, k = put1 ? 1 + 0.05 * Math.exp(-9 * (T - beat[i])) * Math.cos(24 * (T - beat[i])) : 1; if (put1) h.position.set(X + HX, Math.min(i, 4) * FH + (i > 0 ? jolt(T, beat[Math.min(n, 5) - 1], 0.02) : 0) - y, Z + HZ); else if (mine) { const g = seg(f, 0.6, 0.85, E.io2); h.position.set(mix(ax, X + HX, g), Math.max(topY, CH - len - 0.3 - hh), mix(az, Z + HZ, g)); } h.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); if (mine) h.scale.multiplyScalar(seg(f, 0.42, 0.55, E.out2) || 0.01); });
      hsh.position.set(X + HX, 0.011, Z + HZ + 0.4); hsh.material.opacity = 0.4 * seg(T, B.FLOORS[0] - 0.2, B.FLOORS[0]); dust.forEach((d, i) => d.userData.run(T, beat[i], at(HX, Math.min(i, 4) * FH + 0.05, HZ + 1.2))); rings[0].position.set(X + TX + 0.9, 2.3, Z + 2.2); rings[0].userData.run(T, 1e9); rings[1].position.set(X + HX, 0.03, Z + HZ); rings[1].userData.run(T, B.ROOF, { from: 2, to: 7 });
      // the robot marches in with a plan of its own
      const ri = seg(T, B.ROBOT, B.ROBOT + 0.8), show = E.back(1.4)(seg(T, B.SHOW - 0.1, B.SHOW + 0.22)); bot.show(ri > 0); bot.at(X + mix(7, 0.75, E.out2(ri)), jolt(T, B.SNAKES, 0.7, 0.4) + jolt(T, B.SNAKES + 0.42, 0.4, 0.32) - y, Z + 3.0); bot.o.rotation.set(0, -0.3 + 0.05 * Math.sin(T * 2.2), 0); bot.u.walk(T, 1 - seg(ri, 0.85, 1), 17); bot.u.arms(mix(0.3, 2.2, show), mix(0.3, 0.7, show) + 0.7 * Math.abs(Math.sin((T - B.SNAKES) * 8)) * (T > B.SNAKES)); bot.u.look(-0.25 + 0.2 * Math.sin(T * 3), 0.1 * Math.sin(T * 5) * (T > B.SNAKES)); bot.u.wind(T, 1.1); bot.u.talk(T, 1); bot.s.visible = bot.o.visible && y < 0.3;
      own.visible = ri > 0.02; const op = { x: bot.o.position.x - 1.75, y: bot.o.position.y + mix(1.0, 1.95, show) }; own.position.set(op.x + 0.9 * (1 - show), op.y, Z + 3.7); own.rotation.set(0, 0.1, (1 - show) * 1.45 + 0.04 * Math.sin(T * 5) * show); own.scale.set(1, mix(0.12, 1, show), 1);
      // and one tenant has moved in already
      const o = seg(T, B.SNAKES + 0.15, B.SNAKES + 0.6, E.out3); snake.visible = o > 0; if (o > 0) { const wy = FH * 3.55, w = 0.25 * Math.sin(T * 3); snake.userData.crawl([[X + HX, wy, Z + HZ - 1.5], [X + HX, wy, Z + HZ + 1.0], [X + HX + 0.1, wy + 0.1, Z + HZ + 2.2], [X + HX - 0.1 + w, wy, Z + HZ + 3.6], [X + HX - 0.45 + w * 2, wy - 0.35, Z + HZ + 5.6]].map(([a, b, c]) => [a, b - y, c, 0, 1, 0.25]), 1.9 + 5.4 * o, { from: 2.5, tongue: Math.max(0, Math.sin(T * 7)) ** 2, T }); }
    },
  };
}

export function shop(scene, { cam }) {
  const X = 212, Z = -82, at = v([X, 0, Z]), root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), FAR = -21, END = N.GO + 0.14;
  const front = add(P.shop()), row = [0, 1, 2].map(() => add(P.trolley())), own = add(P.trolley()), bot = actor(add, O.robot(), { k: 1.02, sh: 2.6 }), you = actor(add, O.cursor(), { k: 1.05, sh: 1.8, deep: 0.5 }), osh = add(O.blob(3.4, 1.8, 0.36)), rsh = add(O.blob(6, 2, 0.3)), clank = add(burst(12, 44, { size: 0.12, speed: 5, up: 2, life: 0.6, colors: [PAL.white, PAL.black] })), steps = Array.from({ length: 6 }, () => add(shock(PAL.white, { flat: false, w: 0.12 })));
  return { root, from: M.IN - 0.1, to: END, shakes: [[M.GRAB, 0.35]], quick: [],
    views: [[M.IN + 0.42, { look: at(0.05, 3.3, 0), d: 38, yaw: -0.13, pitch: 0.09 }, E.io4], [M.GO, { look: at(0.0, 3.3, 0), d: 37, yaw: -0.04, pitch: 0.09 }, E.sine], [M.ALONE, { look: at(0.0, 3.4, -2), d: 37, yaw: 0.03, pitch: 0.11 }, E.io2], [N.GO - 0.02, { look: at(0.0, 3.4, -3), d: 37, yaw: 0.04, pitch: 0.11 }, E.sine]],
    update(T) {
      const y = 9 * seg(T, N.GO - 0.16, N.GO + 0.16, E.in3); front.position.set(X + 0.4, -y, Z + FAR); front.userData.open(seg(T, M.ALONE - 0.5, M.ALONE + 0.3, E.io2));
      row.forEach((c, i) => { c.position.set(X + 4.6 + 0.75 * i, -y, Z - 0.6); c.rotation.y = Math.PI; }); rsh.position.set(X + 5.2, 0.011, Z - 0.6); rsh.visible = osh.visible = y < 0.3;
      // it pulls one out, turns it towards the shop and off it goes. One wheel has a mind of its own
      const pull = seg(T, M.GRAB - 0.05, M.GRAB + 0.32, E.out3), turn = seg(T, M.GRAB + 0.12, M.GO + 0.12, E.io2), wob = Math.sin(T * 15) * seg(T, M.GO, M.GO + 0.3);
      const way = (t) => { const s = Math.max(0, t - M.GO); return [1.75 * Math.sin(s * 3.5 + 0.35) * (1 - 0.12 * s), 1.0 - 4.9 * s - 0.35 * s * s]; }, p = way(T), p2 = way(Math.max(T, M.GO) + 0.02), l = Math.hypot(p2[0] - way(Math.max(T, M.GO))[0], p2[1] - way(Math.max(T, M.GO))[1]) || 1, fx = (p2[0] - way(Math.max(T, M.GO))[0]) / l, fz = (p2[1] - way(Math.max(T, M.GO))[1]) / l;
      const th = Math.atan2(-fz, fx), ph = Math.atan2(fx, fz), ang = mix(Math.PI, th, turn) + 0.05 * wob, cx = mix(mix(3.85, 2.6, pull), p[0] + fx * 2.25, turn), cz = mix(-0.6, p[1] + fz * 2.25, turn); own.position.set(X + cx, 0.03 * Math.abs(wob) - y, Z + cz); own.rotation.y = ang; own.userData.roll(Math.max(0, T - M.GO) * 7); own.userData.wobble(0.7 * wob); osh.position.set(X + cx, 0.011, Z + cz); osh.rotation.z = ang;
      const rq = jumps(T, [[0, at(-0.6, 0, 0.6)], [M.GRAB - 0.1, at(-0.1, 0, 0.6), 0.5], [M.GO, at(way(M.GO)[0], 0, 1.0), 0.45]], 0.34), on = T > M.GO; bot.at(on ? X + p[0] : rq.x, rq.y - y, on ? Z + p[1] : rq.z, rq.s); const face0 = 1.2, ph2 = ph < 0 ? ph + Math.PI * 2 : ph; bot.o.rotation.set(0, mix(face0, ph2, turn) + 0.05 * wob, 0.05 * wob * turn); bot.u.walk(T, seg(T, M.GO, M.GO + 0.2), 17); const r = seg(T, M.GRAB - 0.2, M.GRAB); bot.u.arms(0.12, 0.12); bot.u.reach(1.35 * r); bot.u.look(0.1 * Math.sin(T * 4), 0); bot.u.wind(T, 1.3); bot.u.talk(T, 1); bot.s.visible = y < 0.3; clank.userData.run(T, M.GRAB, at(3.2, 1.4, 0));
      steps.forEach((s, i) => { const t = M.GO + 0.15 + 0.42 * i; s.position.set(own.position.x + 0.95, 0.75, own.position.z + 0.6); s.quaternion.copy(cam.quaternion); s.userData.run(T, t, { from: 0.12, to: 0.62, dur: 0.34 }); });
      // you look after it
      const q = jumps(T, [[0, at(-2.9, 0, 1.8)], [M.GRAB + 0.12, at(-2.9, 0, 1.8), 0.5], [M.GO + 0.7, at(-2.85, 0, 0.6), 0.5], [M.ALONE + 0.15, at(-2.85, 0, -0.4), 0.35]], 0.34); you.at(q.x, q.y - y, q.z, q.s); face(you.o, cam); you.u.pose(0, 0.05 * Math.sin(T * 3) - 0.16 * seg(T, M.ALONE, M.ALONE + 0.3)); you.s.visible = y < 0.3;
    },
  };
}
