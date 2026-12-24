// The host settles the first half: both teams are right, AI wasn't born in 2022, and behind the party wall the old AIs did the work.
import { THREE, PAL, E, seg, mix, kf, clamp, ring, rng, hash, spring, label, blob, card, decal, print, rr, text3, face, pop, drop, hop, jolt, put, shock, burst, floor, mesh, group, rbox, mat } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

export function old(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), PI = Math.PI;
  const { OPEN, TEAMS, ARE, RIGHT, AI, WASNT, Y22, THEY, WORK, BUT, NOBODY, TALK, THEM, OUT } = CUE.old;
  // ---- the seesaw
  const S = [300, 0, 0], see = group(), beam = group(mesh(rbox(8.2, 0.2, 1.9, 0.09, 3), mat.black())), coin = O.coin(), K1 = 0.42, K2 = 0.5; see.position.set(...S); add(see); see.add(coin, beam); coin.scale.setScalar(0.46);
  const tower = (x, parts) => { const t = group(); t.position.set(x, 0.1, 0); beam.add(t); let p = t; const joints = []; parts.forEach(([o, k, h]) => { const j = group(o); o.scale.setScalar(k); if (p !== t) j.position.y = p.userData.h; j.userData.h = h * k; p.add(j); joints.push(j); p = j; }); return joints; };
  const kb1 = O.keyboard(), yt1 = O.player(), pin1 = O.pin(), g1 = O.chatgpt(), c1 = O.claude(), tl = tower(-2.45, [[kb1, K1, 2.12], [yt1, K1, 2.75], [pin1, K1, 3.8]]), tr = tower(2.45, [[g1, K2, 3.2], [c1, K2, 3.4]]);
  const ok = [-1, 1].map(() => add(O.badge("check", 0.62))), ssh = add(blob(8.6, 3, 0.3)); ssh.position.set(S[0], 0.01, 0.2); add(floor(S[0] + 13, -6, 90, 60));
  const tilt = (T) => kf(T, [OPEN, 0.2], [OPEN + 0.32, 0.17, E.sine], [TEAMS - 0.02, -0.15, E.sine], [RIGHT - 0.03, 0.05, E.sine], [RIGHT + 0.12, 0, E.sine]) + ring(T, RIGHT + 0.1, 0.035, 2.2, 5);
  // ---- the birthday party that comes too late
  const C = [318, 0, 0], KC = 0.86, ck = add(O.cake()), wallF = add(card(7.2, 3.95, 0.34, (x, w, h) => { print(x, "HAPPY BIRTHDAY", w / 2, 0.62, 0.32, { color: PAL.black, track: 0.05 }); x.strokeStyle = PAL.black; x.lineWidth = 0.035; x.beginPath(); x.moveTo(0, 0.45); x.quadraticCurveTo(w / 2, 1.5, w, 0.45); x.stroke(); for (let i = 0; i < 11; i += 1) { const u = (i + 0.5) / 11, X = u * w, Y = 0.45 + 1.05 * 2 * u * (1 - u); x.fillStyle = [PAL.lav, PAL.black, "#E3CFB8"][i % 3]; x.beginPath(); x.moveTo(X - 0.21, Y - 0.01); x.lineTo(X + 0.21, Y - 0.01); x.lineTo(X, Y + 0.38); x.fill(); } }, { ppu: 100 }));
  ck.position.set(...C); const csh = add(blob(9.6, 5, 0.34)); csh.position.set(C[0], 0.012, 0.3); wallF.position.set(C[0], 2.28, -4.0); ck.scale.setScalar(KC);
  const num = [], numG = add(new THREE.Group()), t22 = text3("2022", mat.lav(), { size: 0.92, depth: 0.3, bevel: 0.045, track: 0.04 }); numG.position.set(C[0], 0, 0.55); t22.userData.letters.forEach((l) => { const f = O.flame(), h = group(l, f, mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 8), mat.black(), { x: 0, y: 1.0, z: 0 })); h.userData = { x: l.userData.x0, f }; l.position.set(0, 0.46, 0); f.position.set(0, 1.06, 0.02); numG.add(h); num.push(h); });
  const puffs = Array.from({ length: 12 }, () => add(mesh(new THREE.SphereGeometry(0.16, 16, 12), mat.flat(PAL.white, { transparent: true })))), wind = Array.from({ length: 5 }, () => add(mesh(new THREE.PlaneGeometry(1.5, 0.055), mat.flat(PAL.black, { transparent: true })))), thud = add(shock(PAL.white));
  // ---- behind the wall
  const WZ = 1.0, back = add(new THREE.Group()); back.position.set(C[0], 0, -4.5); back.rotation.y = PI; const in2 = (o) => (back.add(o), o), wallB = in2(card(7.2, 3.95, 0.34, null)); wallB.position.set(0, 2.28, 0.1);
  const steel = mat.solid("#CFB9A0"), G = [O.gear(0.9, 12, steel), O.gear(1.2, 16, steel), O.gear(0.9, 12, steel)], GP = [[-1.88, 2.64], [0, 3.02], [1.88, 2.64]]; G.forEach((q, i) => { q.position.set(GP[i][0], GP[i][1], 0.5); in2(q); });
  const tags = ["TRAFFIC", "NEXT WORD", "NEXT VIDEO"].map((t) => in2(label(t, { h: 0.5 }))), pin = in2(O.pin()), kb = in2(O.keyboard()), yt = in2(O.player()), sh3 = [-2.45, 0.05, 2.5].map((x) => { const b = in2(blob(2.8, 1.3, 0.36)); b.position.set(x, 0.012, WZ + 0.1); return b; });
  const bub = [1.35, 1.55, 1.45].map((w, i) => in2(O.bubble("", { h: 0.9, w, fill: PAL.white, edge: 0.06, side: i === 2 ? 1 : -1, draw: (x, L, Y, W, H) => { x.fillStyle = "#CDBBA6"; for (let k = -1; k < 2; k += 1) { x.beginPath(); x.arc(L + W / 2 + k * 0.27, Y + H / 2, 0.075, 0, 7); x.fill(); } } }))), zero = in2(label("0 MESSAGES", { h: 0.66, fill: PAL.brick }));
  const you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4));
  const spin = (T) => { const a = WORK - 1.6, s = BUT + 0.1; return 1.9 * (T < s ? T - a : s - a + (1 - Math.exp(-7 * (T - s))) / 7); };

  return { root, from: OPEN - 0.45, to: OUT + 0.45, jump: true, shakes: [[Y22 + 0.42, 0.5], [TALK, 0.25]], quick: [[RIGHT, RIGHT + 0.12, 3], [WASNT, WASNT + 0.16, 4], [Y22, Y22 + 0.5, 4]],
    views: [
      [OPEN - 0.3, { look: [S[0], 2.85, 0], d: 40, yaw: -0.2, pitch: 0.06 }], [OPEN + 0.5, { look: [S[0], 2.85, 0], d: 36, yaw: -0.1, pitch: 0.08 }, E.out3], [AI - 0.2, { look: [S[0], 2.85, 0], d: 35, yaw: 0.06, pitch: 0.09 }, E.sine],
      [AI + 0.2, { look: [C[0], 2.3, 0], d: 31.5, yaw: -0.16, pitch: 0.12 }, E.io4], [Y22 - 0.1, { look: [C[0], 2.3, 0], d: 30.5, yaw: 0.04, pitch: 0.13 }, E.sine], [THEY + 0.02, { look: [C[0], 2.25, 0.2], d: 30.5, yaw: 0.12, pitch: 0.12 }, E.sine],
      [WORK - 0.12, { look: [C[0], 2.25, -5.4], d: 31.5, yaw: PI - 0.16, pitch: 0.1 }, E.io4], [BUT, { look: [C[0], 2.25, -5.4], d: 30.5, yaw: PI + 0.05, pitch: 0.09 }, E.sine], [OUT, { look: [C[0], 2.1, -5.8], d: 29.5, yaw: PI + 0.14, pitch: 0.09 }, E.sine],
    ],
    update(T) {
      const show = (v, ...o) => { o.forEach((q) => { q.visible = v; }); return v; };
      if (show(T < AI + 0.3, see, ssh)) {
        const a = tilt(T); coin.position.set(0, 0.9, 0); coin.rotation.z = -a * 1.4; beam.position.set(-a * 0.9, 1.9, 0); beam.rotation.z = a; const w = (k, f) => -a * k + 0.028 * Math.sin(T * f);
        tl[0].rotation.z = w(0.25, 5); tl[1].rotation.z = w(0.55, 5.6); tl[2].rotation.z = w(0.7, 6.2); tr[0].rotation.z = w(0.45, 5.2); tr[1].rotation.z = w(0.75, 6); const j = jolt(T, RIGHT + 0.02, 0.32, 0.3); tl[0].position.y = tr[0].position.y = j; g1.userData.dots.forEach((d, i) => { d.position.y = 0.02 + 0.16 * Math.max(0, Math.sin(T * 7 - i)); });
        ok.forEach((o, i) => { const t = i ? RIGHT + 0.04 : ARE; o.visible = true; o.position.set(S[0] + (i ? 3.75 : -3.75), 4.75, 1.2); o.scale.setScalar(Math.max(0.001, pop(T, t))); face(o, cam); o.rotateZ(ring(T, t, 0.3, 2.5, 6)); });
        put(you, S[0] - a * 0.9 - 2.2 * a, 2.0 + j, 0.75, 0.6); you.userData.pose(0, a * 1.3 + 0.06 * Math.sin(T * 6)); ush.visible = false;
      } else ok.forEach((o) => { o.visible = false; });
      // the party, over before the camera swings round. The swing would flicker with everything in it, so the cake goes, the
      // walls lose their thin outline on the way and the workers stay close to the wall and only start bobbing at the end
      const over = seg(T, THEY - 0.02, THEY + 0.2, E.in2); ck.scale.setScalar(KC * Math.max(0.001, 1 - over)); numG.scale.setScalar(Math.max(0.001, 1 - over)); csh.material.opacity = 0.34 * (1 - over); ck.visible = numG.visible = csh.visible = over < 1;
      wallF.userData.halo.visible = T < THEY + 0.25; wallB.userData.halo.visible = T > WORK - 0.2;
      if (T > AI - 0.25) {
        ush.visible = true; num.forEach((h, i) => { const t = Y22 + 0.03 + i * 0.075, q = hop(T, t, t + 0.36, [h.userData.x, ck.userData.TOP * KC, 0], [h.userData.x * 1.32, 0.1, 2.7 + 0.25 * (i % 2)], 0.9), dip = T < t ? 0.07 * Math.abs(Math.sin(T * 5 + i)) : 0; h.position.set(q.x, q.y + dip + jolt(T, t + 0.36, 0.28, 0.22), q.z); h.rotation.x = -1.32 * seg(T, t, t + 0.36) - ring(T, t + 0.36, 0.1, 3, 8); h.rotation.z = (i - 1.5) * -0.16 * seg(T, t, t + 0.36); const f = h.userData.f, out = seg(T, WASNT + 0.06 + i * 0.045, WASNT + 0.17 + i * 0.045); f.visible = out < 1; f.scale.set(1 - 0.5 * out, (1 + 0.14 * Math.sin(T * 23 + i * 2)) * (1 - out), 1); f.rotation.z = -1.25 * seg(T, WASNT - 0.02, WASNT + 0.1) + 0.12 * Math.sin(T * 17 + i); });
        puffs.forEach((p, i) => { const k = i % 4, t = WASNT + 0.16 + k * 0.045 + 0.1 * Math.floor(i / 4), x = T - t; p.visible = x > 0 && x < 0.9; p.position.set(C[0] + num[k].userData.x + 0.35 * x + 0.12 * Math.sin(x * 7 + i), 3.35 + 1.0 * x, 0.6); p.scale.setScalar(0.5 + 1.5 * x); p.material.opacity = 0.95 * (1 - seg(x, 0.35, 0.9)); });
        wind.forEach((q, i) => { const p = seg(T, WASNT - 0.06 + i * 0.03, WASNT + 0.2 + i * 0.03); q.visible = p > 0 && p < 1; q.position.set(C[0] + mix(-3.6, 1.6, p), 3.1 + 0.16 * i, 1.0); q.scale.x = Math.sin(PI * p); q.material.opacity = 0.9; });
        thud.position.set(C[0], 0.03, 2.9); thud.userData.run(T, Y22 + 0.4, { from: 0.8, to: 5, dur: 0.5 });
      } else [...puffs, ...wind].forEach((p) => { p.visible = false; });
      // behind the wall
      if (show(T > THEY, pin, kb, yt, ...G, ...tags)) {
        const a = spin(T), run = 1 - seg(T, BUT, BUT + 0.25), b = (k) => Math.abs(Math.sin(a * 3.1 + k)) * 0.34 * run * seg(T, WORK - 0.3, WORK), sad = -0.17 * seg(T, THEM - 0.05, THEM + 0.25, E.out3), look = (x) => clamp((you.position.x - C[0]) * -1 - x, -5, 5) * 0.13 * seg(T, NOBODY - 0.1, NOBODY + 0.15);
        G[0].rotation.z = -a * (16 / 12); G[1].rotation.z = a + 0.13; G[2].rotation.z = -a * (16 / 12) + 0.1; tags.forEach((t, i) => { t.position.set(GP[i][0] * 1.16, GP[i][1] + [0.34, 0.2, 0.2][i], 0.95); t.scale.setScalar(Math.max(0.001, pop(T, WORK + 0.14 * i, NOBODY - 0.08))); });
        put(pin, -2.45, b(0), WZ, 0.58, sad); put(kb, 0.05, b(1.2), WZ, 0.52, sad); put(yt, 2.5, b(2.3), WZ, 0.54, sad); pin.rotation.y = look(-2.45); kb.rotation.y = look(0.05); yt.rotation.y = look(2.5); kb.userData.press(T, run); yt.userData.progress(((T * 0.6) % 1) * run + 0.3 * (1 - run)); [pin, kb, yt].forEach((o, i) => { o.rotation.z = 0.05 * Math.sin(a * 3.1 + i) * run; });
        bub.forEach((o, i) => { const t = NOBODY + i * 0.1, d = seg(T, THEM, THEM + 0.3, E.io2); o.position.set([-2.3, 0.35, 2.35][i], [2.72, 1.78, 2.05][i] - 0.35 * d + 0.05 * Math.sin(T * 4 + i), 2.6); const s = pop(T, t); o.scale.set(Math.max(0.001, s * (1 + 0.1 * d)), Math.max(0.001, s * (1 - 0.45 * d)), 1); });
        zero.position.set(0, 3.2, 2.4); zero.scale.setScalar(Math.max(0.001, pop(T, TALK + 0.02)));
      } else [...bub, zero].forEach((o) => o.scale.setScalar(0.001));
      // you: blow the candles out, then walk past without a word
      if (T >= AI - 0.1) {
        let q; if (T < THEY + 0.55) { q = T < Y22 ? hop(T, AI - 0.05, AI + 0.3, [C[0] - 5, 0, 2.6], [C[0] - 3.05, 0, 2.4], 1.4) : hop(T, Y22, Y22 + 0.5, [C[0] - 3.05, 0, 2.4], [C[0], 2.62 * KC, 0.4], 1.6); if (T > THEY) { const d = drop(T, THEY + 0.26, 2.62 * KC, { fall: 0.22, amp: 0.3 }); q = { x: C[0], y: d.y, z: 0.4 + 1.2 * seg(T, THEY + 0.02, THEY + 0.26), s: d.s }; } you.userData.pose(q.s + 0.3 * Math.sin(PI * seg(T, WASNT - 0.2, WASNT + 0.12)), kf(T, [WASNT - 0.22, 0], [WASNT - 0.05, 0.3, E.out2], [WASNT + 0.06, -0.4, E.in2], [WASNT + 0.4, 0, E.sine]) + 0.05 * Math.sin(T * 6)); }
        else { const u = seg(T, BUT + 0.05, OUT + 0.3), n = Math.abs(Math.sin(u * PI * 7)); q = { x: C[0] - mix(4.7, -4.4, u), y: 0.42 * n, z: -4.5 - 4.1 }; you.userData.pose(0, -0.1 * Math.sin(u * PI * 7)); }
        put(you, q.x, q.y, q.z, 0.72); ush.position.set(q.x, 0.014, q.z); ush.userData.lift(q.y); ush.visible = q.y < 1.9;
      }
      face(you, cam);
    },
  };
}
