// The hook: eight perfect slides, and out of the first one crawls the wrong python. The robot sweeps everything off and wants to start again.
import { THREE, PAL, E, seg, mix, kf, clamp, mat, mesh, actor, face, pop, jolt, jumps, arc, hash, shock, burst, size, put } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { python } from "./python.js";
import { CUE } from "./script.js";

const X = 0, Z = -82, SZ = Z - 2; // where the screen stands
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), H = CUE.hook, STOP = H.STOP, END = CUE.intro.SLAM;
  const screen = add(P.cut(P.bigScreen())), MID = screen.userData.MID, slides = P.deck(P.SNAKE).map(add), done = add(O.badge("check", 0.62)), ssh = add(O.blob(12, 5, 0.34)), snake = add(python({ L: 44, r: 0.72 }));
  const hole = add(mesh(new THREE.CircleGeometry(0.8, 40), mat.flat("#120D10")));
  const bot = actor(add, O.robot(), { k: 1.12, sh: 2.8 }), stick = mesh(new THREE.CylinderGeometry(0.035, 0.05, 1.7, 10).translate(0, 0.7, 0), mat.black()); stick.rotation.x = Math.PI; stick.position.set(0.05, -0.86, 0.05); bot.u.hand[1].add(stick);
  const kb = actor(add, O.keyboard(), { k: 0.62, sh: 3.2 }), gm = actor(add, O.gamma(), { k: 0.56, sh: 2.8 }), page = add(P.sheet8()), pc = actor(add, O.computer(), { k: 0.62, sh: 2.8 }), you = add(O.cursor());
  const seats = [-1.75, 2.35, -0.55, 1.55].map((x, i) => ({ x, s: add(P.seat(P.LINES[i], i)), m: add(P.mate()), b: add(O.blob(1.9, 0.8, 0.34)), z: [4.6, 4.5, 2.4, 2.3][i] })), mine = { x: 0.3, z: 5.2, s: add(P.seat(P.LINES[3], 3)), b: add(O.blob(1.9, 0.8, 0.34)) };
  const lamps = [0, 1, 2, 3].map((i) => add(P.lamp(i))), rings = [H.KB, H.HEAP, H.PC].map(() => add(shock(PAL.white))), dust = add(burst(26, 9, { size: 0.24, speed: 8, up: 3, colors: [PAL.white, "#E2CFB9"] }));
  const bite = (T) => { // the path: out of the first slide, once round the whole screen, and then over the heads of the team
    const d = seg(T, H.DOWN, H.DOWN + 0.42, E.io3), n = seg(T, H.TONGUE - 0.1, H.TONGUE + 0.25, E.io2), lift = 0.18 * Math.sin(T * 2.3);
    return [[-2.94, 6.46, -3.2, 0, 0, 1], [-2.94, 6.46, -1.2, 0, 1, 0.4], [-2.2, 6.3, 0.8, 0, 0.8, 0.8], [-0.6, 5.6, 2.3, 0, 1, 0.6], [1.5, 4.5, 2.6, 0.1, 0.6, 1], [4.3, 4.3, 1.0, 0.6, 0.2, 1], [5.4, 4.3, -1.6, 1, 0, 0.1], [4.6, 4.2, -3.9, 0.7, 0, -0.8], [2.4, 4.2, -4.2, 0, 0, -1], [-2.4, 3.6, -4.2, 0, 0, -1], [-5.2, 3.1, -3.3, -1, 0, -0.5], [-5.3, 2.8, -1.1, -1, 0, 0.4], [-3.2, 2.3, 0.9, -0.2, 0.5, 1], [mix(-0.9, -1.6, d), mix(2.2, 3.1, d), mix(1.6, 2.3, d), 0, 1, 0.4], [mix(0.9, -0.3, d), mix(2.6, 3.9, d) + lift * 0.4, mix(2.2, 3.6, d), 0, 1, 0.1 + 0.2 * d], [mix(2.2, 0.55, d), mix(3.5, 3.0, d) + lift, mix(3.0, 5.0, d), 0, 1, -0.3 * (1 - d) + 0.5 * d], [mix(2.7, 0.7, d), mix(4.0, 1.9, d) + lift - 0.25 * n, mix(3.9, 5.9, d), 0, mix(1, 0.6, d), mix(-0.4, 0.8, d)]].map(([a, b, c, ...u]) => [X + a, b, Z + c, ...u]);
  };
  const SEE = snake.userData; SEE.crawl(bite(0), 5, {}); const FULL0 = SEE.total;
  return { root, from: -1, to: END, shakes: [[H.KB, 0.4], [H.HEAP, 0.65], [H.PC, 0.35]], quick: [[H.SWEEP - 0.05, H.HEAP, 3], [H.OH + 0.15, H.SWEEP, 3]],
    views: [[0, { look: [X + 0.25, 4.1, Z], d: 49, yaw: -0.13, pitch: 0.05 }], [H.DOWN - 0.1, { look: [X + 0.3, 4.05, Z], d: 47.5, yaw: 0.08, pitch: 0.06 }, E.sine], [H.KB + 0.15, { look: [X + 0.4, 4.1, Z + 1], d: 45, yaw: 0.14, pitch: 0.06 }, E.io3], [H.OH - 0.1, { look: [X + 0.4, 4.1, Z + 1], d: 43.5, yaw: 0.05, pitch: 0.06 }, E.sine], [H.OH + 0.35, { look: [X + 0.3, 3.9, Z], d: 48, yaw: -0.06, pitch: 0.06 }, E.io3],
      [H.GAMMA - 0.1, { look: [X + 0.3, 3.8, Z], d: 46, yaw: -0.1, pitch: 0.07 }, E.sine], [H.GAMMA + 0.5, { look: [X + 0.35, 2.7, Z + 2], d: 35, yaw: -0.05, pitch: 0.08 }, E.io3], [H.PC - 0.2, { look: [X + 0.35, 2.7, Z + 2], d: 33.5, yaw: 0.06, pitch: 0.08 }, E.sine], [H.LAMPS + 0.3, { look: [X + 0.3, 3.5, Z + 1], d: 43, yaw: 0.02, pitch: 0.07 }, E.io3], [STOP, { look: [X + 0.3, 3.5, Z + 1], d: 41.5, yaw: -0.05, pitch: 0.07 }, E.sine], [STOP + 0.12, { look: [X + 0.3, 3.3, Z + 1], d: 36, yaw: -0.05, pitch: 0.08, roll: 0.025 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03);
      screen.position.set(X, -8.4 * seg(T, H.GAMMA - 0.5, H.GAMMA + 0.15, E.in2), SZ); screen.visible = screen.position.y > -8.3; ssh.visible = T < H.GAMMA; ssh.position.set(X, 0.011, SZ + 0.8); size(done, pop(T, 2.35, H.SWEEP - 0.05)); const g8 = P.GRID(8); done.position.set(X + g8[0], MID + g8[1], SZ + 0.4); done.rotation.z = -0.1 + 0.04 * Math.sin(T * 3);
      // ---- the python: already half out at second 0, round the screen by the end of the first line, and back into its slide when the robot starts again
      const full = SEE.total || FULL0, out = kf(T, [0, 8.6], [0.6, 10.2, E.sine], [2.45, full - 1.2, E.io2], [H.DOWN, full, E.out2]), back = seg(T, H.OH + 0.12, H.SWEEP + 0.08, E.in2), tg = T > H.TONGUE ? Math.max(0, Math.sin((T - H.TONGUE) * 8)) * (T < H.TONGUE + 0.8) : T < 2.4 ? Math.max(0, Math.sin(T * 5 + 0.6)) ** 2 : 0;
      snake.visible = back < 1; if (snake.visible) SEE.crawl(bite(T), T < H.DOWN ? out : mix(full, 0.4, back), { from: 1.45, tongue: tg, T });
      // ---- the slides: perfect rows, then one sweep, a pile
      slides.forEach((s, i) => { const [a, b, c] = P.GRID(i), t = H.SWEEP + 0.05 + 0.045 * (i % 3) + 0.03 * Math.floor(i / 3), p = seg(T, t, H.HEAP - 0.04 + 0.05 * (i % 4), E.in2), h = T > H.HEAP ? jolt(T, H.HEAP + 0.05 * (i % 4), 0.3 + 0.2 * hash(i), 0.3) : 0, to = [X + 2.9 + 1.5 * (hash(i + 3) - 0.5), 0.35 + 0.23 * i, Z + 2.2 + 0.9 * (hash(i + 9) - 0.5)], q = arc(p, [X + a, MID + b, SZ + c + 0.05], to, 1.6 + 0.7 * hash(i));
        s.position.set(q[0], q[1] + h, q[2]); const e = E.io2(p); s.rotation.set(-1.33 * e, 0.3 * (hash(i + 5) - 0.5) * e, (2 * Math.PI * (i % 2 ? 1 : -1) + 0.9 * (hash(i + 7) - 0.5)) * e + (T < H.SWEEP ? 0.012 * Math.sin(T * 2 + i) : 0)); s.scale.setScalar(mix(1, 0.86, e)); });
      hole.position.set(X - 2.94, MID + 1.76, SZ + 0.29); hole.visible = T < H.SWEEP + 0.1; hole.scale.setScalar(1 - 0.95 * seg(T, H.SWEEP - 0.1, H.SWEEP + 0.06));
      // ---- the robot: proud, then surprised, then one big jump with its arm out, and it winds itself up again
      const R0 = [X - 3.75, 0, Z + 3.2], R1 = [X - 1.7, 0, Z + 2.4], rq = jumps(T, [[0, R0], [H.KB + 0.05, R0, 0.35], [H.OH + 0.3, R0, 0.4], [H.SWEEP + 0.5, R1, 3.0], [H.GAMMA + 0.3, [X - 3.3, 0, Z + 1.4], 0.5]], T > H.SWEEP - 0.1 && T < H.SWEEP + 0.6 ? 0.56 : 0.34), sw = seg(T, H.SWEEP - 0.08, H.SWEEP + 0.3, E.io2);
      bot.at(rq.x, rq.y, rq.z, rq.s); bot.o.rotation.set(0, 0.34 - 0.5 * seg(T, H.OH, H.OH + 0.2) + 0.06 * Math.sin(T * 2), sw > 0 && sw < 1 ? -0.35 * Math.sin(Math.PI * sw) : 0); const proud = T < H.OH ? 1 : 0, wound = seg(T, H.HEAP + 0.1, H.HEAP + 0.4) * (1 - seg(T, H.GAMMA, H.GAMMA + 0.3));
      bot.u.arms(proud ? 0.5 + 0.12 * Math.sin(T * 6) : mix(0.25, 2.5, wound * Math.abs(Math.sin(T * 9))), proud ? 2.35 + 0.14 * Math.sin(T * 5) : T < H.SWEEP + 0.5 ? mix(0.3, 1.9, sw) : mix(0.25, 2.5, wound * Math.abs(Math.cos(T * 9)))); bot.u.look(T < H.DOWN ? 0.15 * Math.sin(T * 3) : T < H.OH + 0.3 ? 0.6 : T > H.GAMMA ? 0.7 : 0, T > H.OH && T < H.SWEEP ? 0.18 : 0); bot.u.walk(T, wound, 16); bot.u.wind(T < H.HEAP ? T * 0.4 : H.HEAP * 0.4 + (T - H.HEAP) * 1.8, 1); bot.u.talk(T, 1); stick.visible = T < H.SWEEP + 0.45;
      // ---- your team, with their laptops. When the head comes down, everybody rolls back
      const flee = seg(T, H.DOWN + 0.1, H.KB + 0.25, E.out3), home = seg(T, H.OH + 0.1, H.OH + 0.6, E.io2), off = seg(T, H.HEAP - 0.35, H.HEAP + 0.05, E.in2), roll = (s, i, side) => { const x = X + s.x + side * 1.2 * flee * (1 - home) - 9 * off * (s.x < 1 ? 1 : -1), z = Z + s.z + 0.3 * flee * (1 - home); s.s.position.set(x, 0, z); s.b.position.set(x + 0.1, 0.012, z + 0.1); s.s.visible = s.b.visible = off < 1; s.s.rotation.set(0, 0.05 * Math.sin(T * 1.3 + i), side * -0.13 * Math.sin(Math.PI * flee)); return [x, z]; };
      seats.forEach((s, i) => { const [x, z] = roll(s, i, Math.sign(s.x - 0.5)); s.m.visible = s.s.visible; put(s.m, x - 0.1, 0.72 + 0.05 * Math.abs(Math.sin(T * 3 + i)) + jolt(T, H.KB + 0.05 * i, 0.45) + jolt(T, H.DOWN + 0.15 + 0.04 * i, 0.4), z + 0.15, 0.72); face(s.m, cam); s.m.userData.pose(0, 0.07 * Math.sin(T * 3.3 + i * 2) + Math.sign(s.x) * -0.2 * flee * (1 - home)); });
      const [mx, mz] = roll(mine, 3, 1), stay = off > 0; // you stay when the others have rolled away
      const yq = stay ? jumps(T, [[H.HEAP - 0.35, [X + mine.x, 0.72, Z + mine.z]], [H.HEAP, [X + 0.4, 0, Z + 3.4], 1.0], [H.HEAP + 0.32, [X + 0.4, 0, Z + 3.4], 0.5], [H.PC + 0.1, [X + 0.55, 0, Z + 3.4], 0.5], [H.LAMPS + 0.3, [X + 0.55, 0, Z + 3.6], 0.5]], 0.32) : { x: mx - 0.1, y: 0.72 + jolt(T, 0.6, 0.3) + jolt(T, H.KB, 0.6), z: mz + 0.15, s: 0 };
      put(you, yq.x, yq.y, yq.z, 0.82, yq.s); face(you, cam); you.userData.pose(0, 0.09 * Math.sin(T * 4) - 0.22 * flee * (1 - home));
      // ---- Keyboard, right between the rows, under the snake's nose
      const ko = seg(T, H.HEAP - 0.5, H.HEAP - 0.1, E.in3); kb.drop(T, H.KB, [X - 1.7, 0, Z + 6.2], 8); kb.o.position.y += jolt(T, H.TONGUE + 0.12, 0.5) + jolt(T, H.KB + 0.6, 0.25); kb.o.position.x -= 0.55 * seg(T, H.TONGUE, H.TONGUE + 0.2, E.out3) + 8 * ko; kb.s.position.x = kb.o.position.x; kb.o.rotation.set(0, 0.22, 0.04 * Math.sin(T * 3)); kb.u.talk(T, 1); if (ko >= 1) kb.show(false);
      // ---- Gamma: over the pile, with one sheet of paper
      const gi = seg(T, H.GAMMA, H.GAMMA + 0.6, E.out3), aside = seg(T, H.PC - 0.1, H.PC + 0.35, E.io2); gm.show(T > H.GAMMA); gm.at(X + mix(8.5, 2.35, gi) - 0.1 * aside, 2.6 + 0.12 * Math.sin(T * 2.2) + 0.6 * (1 - gi) + 0.1 * aside, Z + 2.8); gm.o.rotation.set(0, -0.12, -0.12 * (1 - gi) + 0.02 * Math.sin(T * 1.7)); gm.u.talk(T, 1); gm.u.float(T); gm.s.visible = false;
      const pg = pop(T, H.SHEET - 0.12, 1e9, 0.32); size(page, 0.44 * pg * (1 - 0.25 * aside)); page.position.set(X + mix(0.25, 0.6, aside), 2.9 + 0.08 * Math.sin(T * 2.4) + 0.1 * aside, Z + 3.0); page.rotation.set(0, 0.1, 0.05 * Math.sin(T * 1.9) + (1 - clamp(pg)) * 0.6); for (let i = 0; i < 8; i += 1) page.userData.line(i, clamp((T - H.SHEET - 0.05 * i) / 0.14)); 
      // ---- Old Computer rolls up like an examiner, and four lamps come out of the floor, all dark
      pc.drop(T, H.PC, [X - 2.1, 0, Z + 3.3], 8); pc.o.rotation.set(0, 0.3 + 0.04 * Math.sin(T * 2), 0.02 * Math.sin(T * 2.3)); pc.u.talk(T, 1);
      lamps.forEach((l, i) => { l.position.set(X - 3.35 + i * 2.2, 0, Z - 0.4); l.userData.rise(seg(T, H.LAMPS + 0.1 * i, H.LAMPS + 0.42 + 0.1 * i, E.back(1.2)), 5.35); l.userData.lit(0, T); l.userData.face(cam); });
      rings[0].position.set(X - 1.7, 0.02, Z + 6); rings[0].userData.run(T, H.KB, { to: 4 }); rings[1].position.set(X + 2.9, 0.02, Z + 2.2); rings[1].userData.run(T, H.HEAP, { from: 1, to: 6 }); rings[2].position.set(X - 2.1, 0.02, Z + 3.3); rings[2].userData.run(T, H.PC, { to: 4 }); dust.userData.run(T, H.HEAP, [X + 2.9, 0.3, Z + 2.6]);
    },
  };
}
