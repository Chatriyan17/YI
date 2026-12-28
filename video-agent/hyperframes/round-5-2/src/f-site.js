// What it means for you: first your tick on the plan, then the crane. The robot has a plan too. And then it goes shopping.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, jumps, arc, shock, burst, size, put } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { python } from "./python.js";
import { CUE } from "./script.js";

const { site: B, shop: M, button: N } = CUE, v = (o) => (x, y, z) => [o[0] + x, o[1] + y, o[2] + z];

export function site(scene, { cam }) {
  const X = 172, Z = -82, at = v([X, 0, Z]), root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), FH = P.FL.h, HX = 0.85, HZ = -3.2;
  const table = add(P.table()), sh = add(O.blob(5, 3, 0.36)), plan = add(P.blueprint(P.HOUSE_PLAN, 3.3, 2.75)), tick = add(P.tick(1.15)), crane = add(P.crane(10)), csh = add(O.blob(4, 2, 0.3)), hsh = add(O.blob(7, 3.6, 0.4)), house = [0, 1, 2, 3].map((i) => add(P.storey(i))), roof = add(P.roof()), you = actor(add, O.cursor(), { k: 0.95, sh: 1.6, deep: 0.5 });
  const bot = actor(add, O.robot(), { k: 1.0, sh: 2.6 }), own = add(P.blueprint(P.SNAKE_PLAN, 3.0, 2.5)), snake = add(python({ L: 7, r: 0.4, n: 130 })), rings = [B.TICK, B.ROOF].map(() => add(shock(PAL.white))), dust = [...B.FLOORS, B.ROOF].map((_, i) => add(burst(14, 90 + i, { size: 0.2, speed: 6, up: 1.4, life: 0.8, colors: [PAL.white, "#E2CFB9"] })));
  const HK = 5.1; // how far out on the arm the storeys hang
  return { root, from: B.IN - 0.1, to: B.OUT + 0.3, shakes: [...B.FLOORS.map((t) => [t, 0.3]), [B.ROOF, 0.5]], quick: [],
    views: [[B.IN + 0.42, { look: at(-0.75, 2.7, 1), d: 33, yaw: -0.16, pitch: 0.11 }, E.io4], [B.TICK + 0.15, { look: at(-0.75, 2.65, 1), d: 30.5, yaw: -0.04, pitch: 0.12 }, E.sine], [B.FLOORS[1], { look: at(0.0, 4.5, -1), d: 47, yaw: 0.06, pitch: 0.05 }, E.io3], [B.ROOF + 0.1, { look: at(0.0, 4.6, -1), d: 48, yaw: 0.14, pitch: 0.05 }, E.sine], [B.SHOW + 0.2, { look: at(-0.1, 4.2, 0), d: 45, yaw: 0.04, pitch: 0.06 }, E.io2], [B.OUT, { look: at(-0.05, 4.2, 0), d: 43, yaw: -0.08, pitch: 0.06 }, E.sine]],
    update(T) {
      const y = 9 * seg(T, B.OUT - 0.2, B.OUT + 0.18, E.in3), cr = seg(T, B.CRANE, B.CRANE + 0.4, E.io2), away = seg(T, B.ROBOT - 0.15, B.ROBOT + 0.25, E.in2);
      // the plan on its table, and your tick
      const TX = -0.9 - 9 * away; table.position.set(X + TX, -y, Z + 1.6); sh.position.set(X + TX, 0.011, Z + 1.8); sh.visible = y < 0.3; table.visible = away < 1; plan.position.set(X + TX, 1.55 + 0.09 - y, Z + 1.6 + 0.1); plan.rotation.x = 0.85 - Math.PI / 2; plan.visible = tick.visible = away < 1; plan.scale.setScalar(Math.max(0.01, pop(T, B.PLAN - 0.1)));
      tick.position.set(X + TX + 0.95, 1.55 + 0.42 - y, Z + 1.6 + 0.05); tick.rotation.x = 0.85 - Math.PI / 2; tick.userData.draw(seg(T, B.TICK - 0.16, B.TICK + 0.12)); tick.visible = tick.visible && T > B.TICK - 0.16;
      const pen = seg(T, B.TICK - 0.18, B.TICK + 0.14), q = jumps(T, [[0, at(1.6, 0, 3.2)], [B.TICK - 0.2, at(0.45, 1.0, 3.0), 0.7], [B.TICK + 0.7, at(-3.1, 0, 3.4), 1.3], [B.ROOF + 0.1, at(-3.1, 0, 3.4), 0.7], [B.ROBOT + 0.2, at(-3.35, 0, 3.4), 0.4], [B.SNAKES + 0.35, at(-3.4, 0, 3.4), 0.8]], 0.36), wr = Math.sin(Math.PI * pen); you.at(q.x + (pen > 0 && pen < 1 ? 0.75 * (pen - 0.4) : 0), q.y + 0.25 * wr - y, q.z, q.s); face(you.o, cam); you.u.pose(0, 0.06 * Math.sin(T * 4) + 0.2 * wr); you.s.visible = q.y < 0.9 && y < 0.3;
      // only now the crane: it turns, and storey by storey the house grows behind you
      crane.position.set(X - 4.15, -y, Z - 5.2); csh.position.set(X - 4.15, 0.011, Z - 5.1); csh.visible = hsh.visible = y < 0.3; const beat = B.FLOORS.concat(B.ROOF), n = beat.filter((t) => T >= t).length, t1 = beat[n], t0 = n ? beat[n - 1] : B.CRANE - 0.2, f = t1 ? seg(T, t0, t1) : 1, goal = -0.34, swing = n > 4 ? goal - 0.9 * seg(T, B.ROOF + 0.2, B.ROOF + 1.6, E.io2) : f < 0.45 ? mix(n ? goal : 0.85, 0.35, seg(f, 0, 0.45, E.io2)) : mix(0.35, goal, seg(f, 0.45, 0.85, E.io2));
      crane.userData.turn(T < B.CRANE - 0.2 ? 0.85 + 0.01 * Math.sin(T) : swing); const topY = Math.min(n, 4) * FH, load = t1 && T > B.CRANE - 0.2, down = seg(f, 0.72, 1, E.in2), len = load ? mix(1.4, 10 - topY - (n < 4 ? FH : 1.4) - 0.3, down) : 1.4; crane.userData.hook(HK, Math.max(0.6, len)); void cr;
      const ax = X - 4.15 + HK * Math.cos(swing), az = Z - 5.2 - HK * Math.sin(swing);
      [...house, roof].forEach((h, i) => { const put1 = T >= beat[i], mine = i === n && load && f > 0.42; h.visible = put1 || mine; const hh = i < 4 ? FH : 1.4, k = put1 ? 1 + 0.05 * Math.exp(-9 * (T - beat[i])) * Math.cos(24 * (T - beat[i])) : 1; if (put1) h.position.set(X + HX, Math.min(i, 4) * FH + (i > 0 ? jolt(T, beat[Math.min(n, 5) - 1], 0.02) : 0) - y, Z + HZ); else if (mine) { const g = seg(f, 0.6, 0.85, E.io2); h.position.set(mix(ax, X + HX, g), Math.max(topY, 10 - len - 0.3 - hh), mix(az, Z + HZ, g)); } h.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); if (mine) h.scale.multiplyScalar(seg(f, 0.42, 0.55, E.out2) || 0.01); });
      hsh.position.set(X + HX, 0.011, Z + HZ + 0.4); hsh.material.opacity = 0.4 * seg(T, B.FLOORS[0] - 0.2, B.FLOORS[0]); dust.forEach((d, i) => d.userData.run(T, beat[i], at(HX, Math.min(i, 4) * FH + 0.05, HZ + 1.2))); rings[0].position.set(X + TX + 0.9, 2.3, Z + 2.2); rings[0].userData.run(T, 1e9); rings[1].position.set(X + HX, 0.03, Z + HZ); rings[1].userData.run(T, B.ROOF, { from: 2, to: 7 });
      // the robot marches in with a plan of its own
      const ri = seg(T, B.ROBOT, B.ROBOT + 0.8), show = E.back(1.4)(seg(T, B.SHOW - 0.1, B.SHOW + 0.22)); bot.show(ri > 0); bot.at(X + mix(7, 1.9, E.out2(ri)), jolt(T, B.SNAKES, 0.7, 0.4) + jolt(T, B.SNAKES + 0.42, 0.4, 0.32) - y, Z + 3.0); bot.o.rotation.set(0, -0.3 + 0.05 * Math.sin(T * 2.2), 0); bot.u.walk(T, 1 - seg(ri, 0.85, 1), 17); bot.u.arms(mix(0.3, 2.2, show), mix(0.3, 0.7, show) + 0.7 * Math.abs(Math.sin((T - B.SNAKES) * 8)) * (T > B.SNAKES)); bot.u.look(-0.25 + 0.2 * Math.sin(T * 3), 0.1 * Math.sin(T * 5) * (T > B.SNAKES)); bot.u.wind(T, 1.1); bot.u.talk(T, 1); bot.s.visible = bot.o.visible && y < 0.3;
      own.visible = ri > 0.02; const op = { x: bot.o.position.x - 1.75, y: bot.o.position.y + mix(1.0, 1.95, show) }; own.position.set(op.x + 0.9 * (1 - show), op.y, Z + 3.7); own.rotation.set(0, 0.1, (1 - show) * 1.45 + 0.04 * Math.sin(T * 5) * show); own.scale.set(1, mix(0.12, 1, show), 1);
      // and one tenant has moved in already
      const o = seg(T, B.SNAKES + 0.15, B.SNAKES + 0.6, E.out3); snake.visible = o > 0; if (o > 0) { const wy = FH * 3.55, w = 0.25 * Math.sin(T * 3); snake.userData.crawl([[X + HX, wy, Z + HZ - 1.5], [X + HX, wy, Z + HZ + 1.0], [X + HX + 0.1, wy + 0.1, Z + HZ + 2.2], [X + HX + 0.7 + w, wy - 0.3, Z + HZ + 3.3], [X + HX + 1.0 + w * 2, wy - 0.7, Z + HZ + 4.6]].map(([a, b, c]) => [a, b - y, c, 0, 1, 0.25]), 1.9 + 4.6 * o, { from: 2.5, tongue: Math.max(0, Math.sin(T * 7)) ** 2, T }); }
      void clamp; void arc; void size; void put;
    },
  };
}

export function shop(scene, { cam }) {
  const X = 212, Z = -82, at = v([X, 0, Z]), root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), FAR = -26, END = N.GO + 0.14;
  const front = add(P.shop()), row = [0, 1, 2].map(() => add(P.trolley())), own = add(P.trolley()), bot = actor(add, O.robot(), { k: 1.02, sh: 2.6 }), you = actor(add, O.cursor(), { k: 1.05, sh: 1.8, deep: 0.5 }), osh = add(O.blob(3.4, 1.8, 0.36)), rsh = add(O.blob(6, 2, 0.3)), clank = add(burst(12, 44, { size: 0.12, speed: 5, up: 2, life: 0.6, colors: [PAL.white, PAL.black] })), steps = Array.from({ length: 6 }, () => add(shock(PAL.white, { flat: false, w: 0.12 })));
  return { root, from: M.IN - 0.1, to: END, shakes: [[M.GRAB, 0.35]], quick: [],
    views: [[M.IN + 0.42, { look: at(0.05, 2.9, 0), d: 35, yaw: -0.13, pitch: 0.09 }, E.io4], [M.GO, { look: at(0.0, 2.9, 0), d: 34, yaw: -0.04, pitch: 0.09 }, E.sine], [M.ALONE, { look: at(0.0, 3.1, -3), d: 34, yaw: 0.05, pitch: 0.11 }, E.io2], [N.GO - 0.02, { look: at(0.0, 3.0, -4), d: 34, yaw: 0.08, pitch: 0.11 }, E.sine]],
    update(T) {
      const y = 9 * seg(T, N.GO - 0.16, N.GO + 0.16, E.in3), g = seg(T, M.GO - 0.05, N.GO + 0.1, (p) => 0.35 * p * p + 0.65 * p); front.position.set(X + 0.4, -y, Z + FAR); front.userData.open(seg(T, M.ALONE - 0.5, M.ALONE + 0.3, E.io2));
      row.forEach((c, i) => { c.position.set(X + 4.6 + 0.75 * i, -y, Z - 0.6); c.rotation.y = Math.PI; }); rsh.position.set(X + 5.2, 0.011, Z - 0.6); rsh.visible = osh.visible = y < 0.3;
      // it pulls one out, turns it towards the shop and off it goes. One wheel has a mind of its own
      const pull = seg(T, M.GRAB - 0.05, M.GRAB + 0.32, E.out3), turn = seg(T, M.GRAB + 0.12, M.GO + 0.15, E.io2), wob = Math.sin(T * 15) * seg(T, M.GO, M.GO + 0.3), sx = 0.35 * Math.sin((T - M.GO) * 3.4) * seg(T, M.GO, M.GO + 0.5) * (1 - 0.4 * g), rz = 1.0 - 22 * g, rx = mix(0.55, 0.4, g) + sx, ang = mix(Math.PI, Math.PI / 2, turn) + 0.05 * wob;
      const cx = mix(mix(3.85, 2.0, pull), rx, turn), cz = mix(-0.6, rz - 2.2, turn); own.position.set(X + cx, 0.03 * Math.abs(wob) - y, Z + cz); own.rotation.y = ang; own.userData.roll(g * 22); own.userData.wobble(0.7 * wob); osh.position.set(X + cx, 0.011, Z + cz); osh.rotation.z = turn * Math.PI / 2;
      const rq = jumps(T, [[0, at(-0.6, 0, 0.6)], [M.GRAB - 0.1, at(0.55, 0, 0.4), 0.5], [M.GO, at(rx, 0, 1.0), 0.45]], 0.34); bot.at(turn > 0.95 ? X + rx : rq.x, rq.y - y, turn > 0.95 ? Z + rz : rq.z, rq.s); bot.o.rotation.set(0, mix(0.9, Math.PI, turn) + (turn > 0.9 ? 0.09 * wob : 0), 0); bot.u.walk(T, seg(T, M.GO, M.GO + 0.2), 14); const r = seg(T, M.GRAB - 0.2, M.GRAB); bot.u.arms(0.12, 0.12); bot.u.reach(1.35 * r); bot.u.look(0.1 * Math.sin(T * 4), 0); bot.u.wind(T, 1.3); bot.u.talk(T, 1); bot.s.visible = y < 0.3; clank.userData.run(T, M.GRAB, at(3.2, 1.4, 0));
      steps.forEach((s, i) => { const t = M.GO + 0.15 + 0.42 * i; s.position.set(own.position.x + 0.95, 0.75, own.position.z + 0.6); s.quaternion.copy(cam.quaternion); s.userData.run(T, t, { from: 0.12, to: 0.62, dur: 0.34 }); });
      // you look after it
      const q = jumps(T, [[0, at(-2.75, 0, 2.6)], [M.GRAB + 0.12, at(-2.75, 0, 2.6), 0.5], [M.GO + 0.7, at(-2.1, 0, 3.6), 0.5], [M.ALONE + 0.15, at(-2.1, 0, 3.6), 0.35]], 0.34); you.at(q.x, q.y - y, q.z, q.s); face(you.o, cam); you.u.pose(0, 0.05 * Math.sin(T * 3) - 0.16 * seg(T, M.ALONE, M.ALONE + 0.3)); you.s.visible = y < 0.3; void pop; void mix;
    },
  };
}
