// The hook: ChatGPT claims 2022, Claude shows up right after, and three older AIs object, one place further back in time each.
import { THREE, PAL, E, seg, mix, kf, clamp, ring, rng, spring, tint, label, blob, card, decal, print, rr, face, pop, drop, hop, jolt, put, shock, burst, floor, mesh, group, extrude, mat } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const WORDS = ["soon", "there", "later", "tomorrow", "tonight", "again"];
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  // moments
  const { LAND, SUPER, Y22, CL, PIN, FLY, TRAF, Y18, KB, GUESS, WORD, YT, PICK, NEXTV, VID, WE, AI1, FIRST, WHY, LOVE, STOP } = CUE.hook, END = CUE.intro.SLAM;

  add(floor(0, -60, 96, 200)); add(O.cord([[-9, 0.05, 34], [-2, 0.05, 14], [0, 0.05, 0], [2, 0.05, -20], [-0.9, 0.05, -41], [0.5, 0.05, -56], [4, 0.05, -72], [0, 0.05, -86], [-4, 0.05, -98], [-0.5, 0.05, -104], [2.4, 0.05, -112]]));
  // ---- 2022
  const y22 = add(O.standing("2022", 1.5, { track: 0.05, depth: 0.7 })), g = add(O.chatgpt()), c = add(O.claude()), lg = add(label("CHATGPT", { h: 0.5 })), lc = add(label("CLAUDE", { h: 0.5 })), sh = add(blob(9, 3.4, 0.36)); sh.position.z = 0.2;
  const s1 = add(shock(PAL.white)), b1 = add(burst(26, 3, { size: 0.17, speed: 8, up: 4, colors: [PAL.white, PAL.white, PAL.lav] })), s2 = add(shock(PAL.white)), s3 = add(shock(PAL.white, { w: 0.06 })), halo = add(shock(PAL.white, { flat: false, w: 0.05 })), halo2 = add(shock(PAL.lav, { flat: false, w: 0.05 }));
  // ---- the years on the way back
  const years = ["2021", "2020", "2019"].map((y, i) => { const d = add(decal(8, 3.4, (x, w, h) => print(x, y, w / 2, h - 0.5, 2.4, { set: "head", color: "#DCC7AE" }), { ppu: 60 })); d.rotation.x = -Math.PI / 2; d.scale.y = 1.7; d.position.set([1.4, 1.6, 0.4][i], 0.02, [-12, -21, -30][i]); return d; });
  // ---- 2018: the map, the jam, the way around it
  const M = [0, -46], AV = -0.9, tile = add(card(8.4, 8.4, 0.5, (x) => {
    x.fillStyle = PAL.bg; [[0.25, 0.25, 2.75, 1.35], [0.25, 1.85, 2.75, 2.5], [0.25, 4.6, 2.75, 1.6], [0.25, 6.45, 2.75, 1.7], [3.95, 0.25, 1.8, 1.45], [6.25, 0.25, 1.9, 1.45], [3.95, 2.2, 1.8, 2.0], [6.25, 2.2, 1.9, 2.6], [3.95, 4.4, 1.8, 1.9], [6.25, 5.0, 1.9, 1.3], [3.95, 6.8, 1.8, 1.35], [6.25, 6.8, 1.9, 1.35]].forEach(([a, b, w, h]) => { rr(x, a, b, w, h, 0.14); x.fill(); });
    x.fillStyle = PAL.black; x.fillRect(4.2 + AV - 0.36, 0, 0.72, 8.4); x.strokeStyle = "#fff"; x.lineWidth = 0.05; x.setLineDash([0.22, 0.2]); x.beginPath(); x.moveTo(4.2 + AV, 0); x.lineTo(4.2 + AV, 8.4); x.stroke();
  }, { ppu: 95 })); tile.rotation.x = -Math.PI / 2; tile.position.set(M[0], 0.16, M[1]); const tsh = add(blob(13, 12, 0.3)); tsh.position.z = M[1] + 0.4;
  const cars = Array.from({ length: 8 }, (_, i) => { const q = add(group(mesh(new THREE.BoxGeometry(0.46, 0.26, 0.78), mat.white(), { x: 0, y: 0.17, z: 0 }), mesh(new THREE.BoxGeometry(0.4, 0.2, 0.4), mat.black(), { x: 0, y: 0.36, z: 0.04 }))); q.userData.z = 2.05 - i * 0.98; return q; });
  const route = [[AV, 4.0], [AV, 2.5], [1.8, 2.35], [1.8, -2.25], [AV, -2.25], [AV, -3.1]], RL = route.slice(1).map((p, i) => Math.hypot(p[0] - route[i][0], p[1] - route[i][1])), RT = RL.reduce((a, b) => a + b, 0);
  const along = (u) => { let s = clamp(u) * RT, i = 0; while (i < RL.length - 1 && s > RL[i]) { s -= RL[i]; i += 1; } const p = s / RL[i], a = route[i], b = route[i + 1]; return [M[0] + mix(a[0], b[0], p), 0.26, M[1] + mix(a[1], b[1], p)]; };
  const way = add(O.liveLine(120, { r: 0.13, color: PAL.brick })), pin = add(O.pin()), psh = add(blob(3, 1.5, 0.4)), lt = add(label("TRAFFIC JAM", { h: 0.62 })), y18 = add(O.standing("2018", 1.25, { track: 0.03, depth: 0.5 })), s4 = add(shock(PAL.white));
  // ---- the keyboard guesses a word
  const K = [4, -72], kb = add(O.keyboard()), ksh = add(blob(7, 2.6, 0.36)), field = add(card(5.0, 1.0, 0.3, (x, w, h) => print(x, "see you", 0.42, h / 2 + 0.2, 0.42, { set: "head", color: PAL.black, align: "left" })));
  const chipTex = (w, on) => { const d = decal(1.72, 0.72, (x) => { rr(x, 0.04, 0.04, 1.64, 0.64, 0.32); x.fillStyle = on ? PAL.brick : PAL.white; x.fill(); x.lineWidth = 0.07; x.strokeStyle = PAL.black; x.stroke(); print(x, w, 0.86, 0.45, 0.215, { color: on ? PAL.white : PAL.black }); }); return d.material.map; };
  const maps = WORDS.map((w) => chipTex(w)), hot = chipTex("tomorrow", true), chips = [-1.75, 0, 1.75].map((x) => { const q = add(decal(1.72, 0.72, () => {})); q.userData.x = x; return q; }), caret = add(mesh(new THREE.PlaneGeometry(0.06, 0.56), mat.flat(PAL.black)));
  // ---- YouTube picks a video
  const Y = [-4, -98], yt = add(O.youtube()), ysh = add(blob(6.4, 2.4, 0.36)), art = [
    (x, w, h) => { x.fillStyle = "#EFE1D2"; x.fillRect(0, 0, w, h); x.fillStyle = PAL.black; x.beginPath(); x.moveTo(0, h); x.lineTo(w * 0.36, h * 0.3); x.lineTo(w * 0.56, h * 0.66); x.lineTo(w * 0.7, h * 0.46); x.lineTo(w, h); x.fill(); x.beginPath(); x.arc(w * 0.78, h * 0.24, h * 0.1, 0, 7); x.fill(); },
    (x, w, h) => { x.fillStyle = PAL.black; x.fillRect(0, 0, w, h); x.strokeStyle = "#fff"; x.lineWidth = 0.09; x.beginPath(); for (let i = 0; i <= 40; i += 1) { const u = i / 40; x.lineTo(u * w, h / 2 + Math.sin(u * 22) * h * 0.3 * Math.sin(Math.PI * u)); } x.stroke(); },
    (x, w, h) => { x.fillStyle = PAL.lav; x.fillRect(0, 0, w, h); print(x, "10", w / 2, h * 0.72, h * 0.46, { set: "head", color: PAL.black }); },
    (x, w, h) => { x.fillStyle = PAL.black; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.beginPath(); x.arc(w / 2, h / 2, h * 0.3, 0, 7); x.fill(); x.fillStyle = PAL.black; x.beginPath(); x.arc(w / 2 + 0.1, h / 2 - 0.06, h * 0.2, 0, 7); x.fill(); },
    (x, w, h) => { x.fillStyle = "#EFE1D2"; x.fillRect(0, 0, w, h); x.fillStyle = PAL.black; for (let i = 0; i < 5; i += 1) x.fillRect(0.2 + i * 0.34, h - 0.2 - (0.2 + 0.16 * ((i * 3) % 5)), 0.22, 0.2 + 0.16 * ((i * 3) % 5)); },
  ], vids = art.map((d) => add(card(1.9, 1.2, 0.14, d, { edge: 0.07, rim: 0.05, gap: 0.05 }))), next = add(label("UP NEXT", { h: 0.42, fill: PAL.brick }));
  // ---- the line-up, the crowd that walks past it
  const old = add(label("OLD AI", { h: 0.72 })), s5 = add(shock(PAL.white)), N = 46, people = add(O.crowd(N)), r = rng(11), walk = Array.from({ length: N }, (_, i) => { const a = r() * Math.PI * 2, q = 1.6 + 3.2 * Math.sqrt(r()), side = i % 2 ? 1 : -1; return { a: [-4 + side * (3.2 + 5 * r()), -84 + 9 * r()], m: [-4 + side * (4.4 + 1.6 * r()), -98 - 2 * r()], b: [0.9 + Math.cos(a) * q * 1.05, -108.4 + Math.sin(a) * q * 0.62], t: WHY - 0.1 + 1.25 * r(), d: 0.85 + 0.35 * r(), f: 3 + r(), s: 0.36 + 0.12 * r() }; });
  const heart = new THREE.Shape(); heart.moveTo(0, -0.42); heart.bezierCurveTo(-0.7, 0.05, -0.42, 0.52, 0, 0.2); heart.bezierCurveTo(0.42, 0.52, 0.7, 0.05, 0, -0.42); const hearts = Array.from({ length: 9 }, (_, i) => { const h = add(mesh(extrude(heart, { depth: 0.2, bevel: 0.05, seg: 2 }), mat.lav())); h.userData = { x: -1.5 + i * 0.6, d: 0.09 * ((i * 4) % 9) }; return h; });
  const you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4));

  return { root, from: -1, to: END, shakes: [[LAND, 0.6], [PIN, 1.1], [Y18, 0.6], [VID, 0.5], [FIRST, 0.7]], quick: [[LAND - 0.12, LAND + 0.06, 4], [CL - 0.3, CL + 0.05, 4], [PIN - 0.18, PIN + 0.05, 5], [WORD, WORD + 0.2, 3], [VID - 0.2, VID + 0.04, 4]],
    views: [
      [0, { look: [0, 2.0, 0], d: 25.5, yaw: -0.2, pitch: 0.09 }], [2.7, { look: [0, 2.05, 0], d: 23.8, yaw: 0.04, pitch: 0.12 }, E.sine], [PIN, { look: [0, 2.05, 0], d: 24.6, yaw: 0.17, pitch: 0.13 }, E.sine], [FLY - 0.04, { look: [0, 1.95, 0.4], d: 25, yaw: 0.12, pitch: 0.17 }, E.sine],
      [FLY + 0.56, { look: [0.8, 1.3, -48.6], d: 35, yaw: 0.2, pitch: 0.52 }, E.io3], [KB - 0.24, { look: [1.0, 1.35, -48.5], d: 33, yaw: 0.3, pitch: 0.47 }, E.sine],
      [KB + 0.16, { look: [4, 2.45, -72], d: 31, yaw: -0.24, pitch: 0.09 }, E.io4], [YT - 0.2, { look: [4, 2.45, -72], d: 30, yaw: -0.06, pitch: 0.11 }, E.sine],
      [YT + 0.18, { look: [-4, 2.55, -98], d: 31.5, yaw: 0.26, pitch: 0.09 }, E.io4], [WE - 0.28, { look: [-4, 2.55, -98], d: 30, yaw: 0.1, pitch: 0.11 }, E.sine],
      [WE + 0.12, { look: [-3.95, 1.75, -97.4], d: 30, yaw: 0.02, pitch: 0.12 }, E.io3], [WHY - 0.12, { look: [-3.95, 1.75, -97.4], d: 28.8, yaw: -0.1, pitch: 0.13 }, E.sine],
      [WHY + 0.7, { look: [-2.0, 2.2, -103], d: 34, yaw: -0.16, pitch: 0.3 }, E.io3], [STOP, { look: [-2.35, 2.35, -103], d: 35, yaw: -0.24, pitch: 0.29 }, E.sine], [STOP + 0.12, { look: [-1.9, 2.45, -103], d: 30, yaw: -0.24, pitch: 0.29, roll: 0.035 }, E.out3],
    ],
    update(now) {
      const T = Math.min(now, STOP + 0.03); // "Stop.": everybody freezes
      const show = (o, a, b) => { o.visible = T >= a && T < b; return o.visible; };
      // 2022
      if ([y22, g, c, lg, lc, sh].map((o) => show(o, -1, FLY + 0.5))[0]) {
        const j = jolt(T, PIN, 0.55), d = drop(T, LAND, 0.32, { fall: 0.24, amp: 0.3 }), f = 1 + 0.17 * Math.sin(Math.PI * seg(T, SUPER, SUPER + 0.75)) + 0.06 * Math.sin(Math.PI * seg(T, SUPER + 0.62, SUPER + 0.9)), x = kf(T, [CL - 0.03, 0], [CL + 0.24, -1.5, E.back(2.2)]);
        put(g, x, 1.5 + d.y + j * 0.9, 0, 0.67 * f, d.s); g.rotation.z = ring(T, CL, 0.16, 2.2, 5) - ring(T, PIN, 0.12, 2.4, 5) + 0.05 * Math.sin(T * 2.2); g.rotation.y = 0.12 * Math.sin(T * 1.3); g.userData.talk(T, 1); g.userData.turn(T, [SUPER, Y22 + 0.3]);
        y22.userData.letters.forEach((l, i) => { const a = Y22 + i * 0.085, p = seg(T, a, a + 0.36, E.out3); l.rotation.y = Math.PI * 2 * p; l.position.y = jolt(T, a, 0.35, 0.36) + jolt(T, PIN + 0.02 * i, 0.4) - 0.1 * Math.exp(-9 * Math.max(0, T - LAND)) * (T > LAND ? 1 : 0); tint(l.userData.mesh.material.color, "#1D191E", "#A083C2", seg(T, a + 0.05, a + 0.13)); });
        const q = hop(T, CL - 0.46, CL, [6.4, 1.5, 2.5], [1.5, 1.5, 0], 1.6); c.visible = T > CL - 0.46; put(c, q.x, q.y + jolt(T, PIN, 0.4, 0.3), q.z, 0.61, q.s); c.rotation.z = -0.35 * (1 - seg(T, CL - 0.46, CL)) + ring(T, CL, -0.06, 2, 5) + ring(T, PIN, 0.1, 2.4, 5); c.rotation.y = -0.16; c.userData.spark(T, { in: CL - 0.24 }); c.userData.talk(T);
        const sink = seg(T, FLY - 0.03, FLY + 0.2, E.in2); y22.position.y = -3 * sink; g.position.y -= 5.4 * sink; c.position.y -= 5.4 * sink; // the claim drops away as the pin takes off
        lg.position.set(x - 0.05, 1.62 + j, 1.2); lg.scale.setScalar(pop(T, LAND + 0.12, FLY - 0.2)); face(lg, cam); lc.position.set(1.62, 1.62 + j, 1.2); lc.scale.setScalar(pop(T, CL + 0.12, FLY - 0.2)); face(lc, cam); sh.userData.lift(9 * sink);
      }
      s1.position.y = 1.54; s1.userData.run(T, LAND, { from: 1, to: 6.5 }); b1.userData.run(T, LAND, [0, 1.6, 0.2]); s2.position.set(1.5, 1.54, 0); s2.userData.run(T, CL, { to: 4 }); [halo, halo2].forEach((h, i) => { h.position.set(0, 2.9, -1.6); h.userData.run(T, SUPER + 0.12 + i * 0.16, { from: 1.4, to: 5.2, dur: 0.55 }); });
      // Google Maps drops in front of them, then leads the way to 2018
      if (show(pin, PIN - 0.3, KB + 0.02) || T >= WE - 0.35) {
        pin.visible = true; const d = drop(T, PIN, 9, { fall: 0.3, amp: 0.3 }), fl = seg(T, FLY - 0.02, FLY + 0.6, E.io2), dest = [M[0] + AV, 0.2, M[1] - 3.1], a = [0.05, 0, 2.6];
        if (T < WE - 0.35) { const [x, y, z] = fl > 0 ? [mix(a[0], dest[0], fl), 7.5 * Math.sin(Math.PI * fl) + mix(0, dest[1], fl), mix(a[2], dest[2], fl)] : [a[0], d.y, a[2]]; const l = T > FLY + 0.6 ? -0.28 * Math.exp(-8 * (T - FLY - 0.6)) * Math.cos(21 * (T - FLY - 0.6)) : fl > 0 ? 0.12 : d.s; put(pin, x, y, z, mix(0.9, 0.84, fl), l); pin.rotation.x = -0.5 * Math.sin(Math.PI * fl); pin.rotation.y = 0.1 * Math.sin(T * 2); pin.rotation.z = ring(T, PIN + 0.05, 0.16, 1.6, 2.8); }
        else { const h = hop(T, WE - 0.35, WE + 0.02, [-11, 0, -96], [-6.15, 0, -97], 2.6), k = hop(T, FIRST - 0.34, FIRST, [0, 0, 0], [0, 0, 0], 1.0); put(pin, h.x, h.y + k.y, h.z, 0.86, h.s + k.s * (T > FIRST - 0.45)); pin.rotation.set(0, 0, ring(T, WE + 0.02, 0.12, 1.8, 4)); }
        pin.userData.talk(T, 1); psh.visible = true; psh.position.set(pin.position.x, T > FLY + 0.3 && T < WE - 0.35 ? 0.185 : 0.01, pin.position.z + 0.1); psh.userData.lift(pin.position.y);
      } else psh.visible = false;
      s3.position.set(0, 0.03, 2.6); s3.userData.run(T, PIN, { from: 0.6, to: 7 });
      // the map (the years fade while the camera races over them: at that speed they would only flicker)
      years.forEach((d) => { d.material.opacity = 1 - 0.75 * seg(T, FLY, FLY + 0.16); });
      if ([tile, tsh, lt, y18, way, ...cars].map((o) => show(o, FLY, KB + 0.1))[0]) {
        cars.forEach((q, i) => { q.position.set(M[0] + AV, 0.16, M[1] + q.userData.z + 0.05 * Math.sin(T * 9 + i * 2)); q.rotation.x = 0.03 * Math.sin(T * 13 + i); q.scale.setScalar(pop(T, FLY + 0.47 + 0.035 * (7 - i))); }); const u = seg(T, FLY + 0.42, Y18 + 0.12, E.io2); way.userData.line((s) => along(Math.max(0.002, u) * s)); way.visible = u > 0.01;
        lt.position.set(M[0] + AV - 0.4, 1.5, M[1] + 0.3); lt.scale.setScalar(pop(T, TRAF)); face(lt, cam); const e = drop(T, Y18 + 0.06, 0, { amp: 0.35 }), up = seg(T, Y18 - 0.12, Y18 + 0.06, E.out3); y18.position.set(2.35, 0.17 - 1.6 * (1 - up), M[1] - 3.2); y18.scale.set(1 - 0.4 * e.s * up, 1 + e.s * up, 1); y18.visible = up > 0;
      }
      s4.position.set(M[0] + AV, 0.19, M[1] - 3.1); s4.userData.run(T, FLY + 0.6, { from: 0.4, to: 3.4 });
      // the keyboard
      if (T < WE - 0.2 ? [kb, ksh, field, caret, ...chips].map((o) => show(o, KB - 0.4, YT + 0.1))[0] : true) {
        if (T < WE - 0.2) {
          put(kb, K[0], 0.02, K[1], 1.1, 0); kb.rotation.set(-0.14, 0.1 * Math.sin(T * 1.5), 0); kb.userData.talk(T, 1); ksh.position.set(K[0], 0.01, K[1] + 0.3);
          const fy = 4.05; field.position.set(K[0], fy + 0.05 * Math.sin(T * 3), K[1]); field.scale.setScalar(1); const fly = seg(T, WORD + 0.05, WORD + 0.24, E.io3), n = Math.floor(T * 15);
          chips.forEach((q, i) => { const mid = i === 1, spin = T > GUESS - 0.1 && T < WORD - 0.12; q.material.map = mid && T > WORD ? hot : maps[spin ? (n + i * 2) % 6 : T >= WORD - 0.12 ? [0, 3, 2][i] : [0, 1, 2][i]]; const jump = spin ? 0.06 * Math.abs(Math.sin(T * 24 + i)) : 0; q.position.set(mix(K[0] + q.userData.x, K[0] + 1.18, mid ? fly : 0), mix(2.92 + jump, field.position.y, mid ? fly : 0), K[1] + mix(0.1, 0.12, mid ? fly : 0)); q.scale.setScalar(mid ? 1 - 0.14 * Math.sin(Math.PI * seg(T, WORD - 0.05, WORD + 0.1)) + 0.16 * fly : 1 - 0.25 * seg(T, WORD, WORD + 0.15)); q.material.opacity = mid ? 1 : 1 - 0.6 * seg(T, WORD, WORD + 0.15); });
          caret.position.set(K[0] + (fly > 0.8 ? 2.24 : 0.12), field.position.y, K[1] + 0.06); caret.visible = Math.floor(T * 3.2) % 2 === 0 || fly > 0;
        } else {
          [field, caret, ...chips].forEach((o) => { o.visible = false; }); kb.visible = ksh.visible = true; const h = hop(T, WE - 0.06, WE + 0.34, [5, 0, -95], [-1.7, 0, -96.4], 2.4), k = hop(T, FIRST - 0.3, FIRST + 0.03, [0, 0, 0], [0, 0, 0], 0.9); put(kb, h.x, h.y + k.y, h.z, 0.64, h.s + k.s * (T > FIRST - 0.45)); kb.rotation.set(-0.1, -0.24 + 1.25 * seg(T, WHY + 0.1, WHY + 0.45, E.io3), ring(T, WE + 0.34, 0.08, 2, 4)); kb.userData.talk(T, 1); ksh.position.set(h.x, 0.012, h.z + 0.2); ksh.scale.setScalar(0.7);
        }
      }
      // YouTube
      if ([yt, ysh].map((o) => show(o, YT - 0.14, 99))[0]) {
        const k = hop(T, FIRST - 0.32, FIRST + 0.01, [0, 0, 0], [0, 0, 0], 1.0), sq = T > VID ? -0.16 * Math.exp(-8 * (T - VID)) * Math.cos(20 * (T - VID)) : 0, m = seg(T, WE - 0.25, WE + 0.1, E.io2); put(yt, Y[0], k.y, mix(Y[1], Y[1] - 1.2, m), mix(1.02, 0.92, m), sq + k.s * (T > FIRST - 0.45)); yt.rotation.y = 0.12 * Math.sin(T * 1.7) * (1 - m) + 0.95 * seg(T, WHY + 0.2, WHY + 0.55, E.io3); yt.userData.talk(T, 1); yt.userData.press(T, VID); ysh.position.set(Y[0], 0.01, yt.position.z + 0.2);
        vids.forEach((v, i) => { const a = Math.PI / 2 - (i - 2) * 0.55, out = seg(T, PICK - 0.06 + i * 0.025, PICK + 0.24 + i * 0.025, E.back(1.5)), me = i === 3, up = me ? seg(T, NEXTV, NEXTV + 0.14, E.out3) : 0, go = me ? seg(T, VID - 0.18, VID, E.in3) : 0, gone = me ? seg(T, VID, VID + 0.05) : seg(T, VID - 0.05, VID + 0.18, E.in2), R = 2.62 * out + 0.32 * up; v.visible = out > 0.01 && gone < 1; v.position.set(mix(Y[0] + Math.cos(a) * R * 1.02, Y[0], go), mix(1.55 + Math.sin(a) * R, 1.62, go), mix(Y[1] - 1.1 + 0.24 * (2 - Math.abs(i - 2)) + 0.9 * up, Y[1] + 0.6, go)); v.rotation.z = mix(-(i - 2) * 0.16, 0, go); v.scale.setScalar(Math.max(0.001, out * (1 + 0.24 * up + 0.7 * go) * (1 - gone))); });
        const v3 = vids[3]; next.position.set(v3.position.x + 0.1, v3.position.y + 0.95, v3.position.z + 0.3); next.scale.setScalar(pop(T, NEXTV + 0.03, VID - 0.22)); face(next, cam);
      } else { vids.forEach((v) => { v.visible = false; }); next.scale.setScalar(0); }
      // we were first; and everybody walks past
      old.position.set(-3.9, 3.62 + 0.05 * Math.sin(T * 4), -96.2); old.scale.setScalar(pop(T, AI1, WHY + 0.2)); face(old, cam); s5.position.set(-3.9, 0.03, -97); s5.userData.run(T, FIRST, { from: 1, to: 7 });
      if (show(people, WHY - 0.4, 99)) {
        walk.forEach((w, i) => { const p = (T - w.t) / w.d, u = clamp(p), e = E.io2(u), x = (1 - e) ** 2 * w.a[0] + 2 * e * (1 - e) * w.m[0] + e * e * w.b[0], z = (1 - e) ** 2 * w.a[1] + 2 * e * (1 - e) * w.m[1] + e * e * w.b[1], y = Math.abs(Math.sin(Math.PI * (u < 1 ? u * 4 : (T - w.t) * w.f * 0.62))) * (u < 1 ? 0.6 : 0.42); people.userData.put(i, x, y, z, p > 0 ? w.s : 0, 0.18 * Math.sin(T * 9 + i)); }); people.userData.done();
        const v = 0.12 * Math.abs(Math.sin(T * 6)), up = (t) => Math.max(0.001, pop(T, t, 1e9, 0.36)); g.visible = T > WHY - 0.02; c.visible = T > WHY + 0.12; put(g, -0.75, v, -108.6, 0.84 * up(WHY), 0); g.rotation.set(0, 0.06, 0.03 * Math.sin(T * 5)); g.userData.talk(T, 0); g.userData.turn(T, [WHY + 0.55, LOVE - 0.05, LOVE + 0.4]); put(c, 2.5, 0.1 * Math.abs(Math.sin(T * 6 + 1)), -108.9, 0.8 * up(WHY + 0.14), 0); c.rotation.set(0, -0.12, 0); c.userData.spark(T, { in: WHY + 0.16, flares: [LOVE, LOVE + 0.45] });
      }
      hearts.forEach((h, i) => { const x = T - LOVE - h.userData.d; h.visible = x > 0 && x < 1.5; h.position.set(h.userData.x + 0.2 * Math.sin(x * 5 + i), 3.15 + 1.15 * x, -107.6); h.scale.setScalar(0.62 * E.back(2)(clamp(x / 0.25)) * (1 - seg(x, 1.1, 1.5))); h.rotation.z = 0.25 * Math.sin(x * 4 + i); });
      // you: thrown about by every landing, then along for the ride
      let q; if (T < CL) q = hop(T, LAND, LAND + 0.6, [-2.45, 0, 1.2], [2.05, 1.5, 0.35], 1.7); else if (T < PIN) q = hop(T, CL - 0.02, CL + 0.55, [2.05, 1.5, 0.35], [-2.0, 0, 1.9], 1.5); else if (T < FLY - 0.02) q = hop(T, PIN, PIN + 0.5, [-2.0, 0, 1.9], [-1.85, 0, 2.9], 1.7);
      else if (T < FLY + 0.42) { const p = pin.position; q = { x: p.x, y: p.y + 3.2, z: p.z, s: 0 }; } else if (T < KB - 0.12) { const [x, y, z] = along(0.9 * seg(T, FLY + 0.42, Y18 + 0.12, E.io2)); q = { x: x + 0.25, y: y + 0.12 * Math.abs(Math.sin(T * 14)), z: z + 0.2, s: 0 }; }
      else if (T < YT - 0.05) q = T < WORD - 0.3 ? hop(T, KB + 0.1, KB + 0.45, [7.2, 0, -70], [6.1, 2.4, -72], 1.4) : hop(T, WORD - 0.3, WORD, [6.1, 2.4, -72], [4.75, 2.2, -71.4], 0.9);
      else if (T < WE - 0.1) q = T < VID ? hop(T, PICK, PICK + 0.4, [-7.4, 0, -96.6], [-6.0, 0, -96.2], 1.2) : hop(T, VID, VID + 0.4, [-6.0, 0, -96.2], [-6.5, 0, -95.8], 1.5); else if (T < WHY + 0.1) q = hop(T, WE, WE + 0.4, [-6.5, 0, -95.8], [-4.0, 0, -94.9], 1.8); else { const u = seg(T, WHY + 0.15, WHY + 1.35); q = { x: mix(-4, 0.9, E.io2(u)), y: 0.55 * Math.abs(Math.sin(u * Math.PI * 5)), z: mix(-94.9, -106.4, E.io2(u)), s: 0 }; }
      const lead = T > FLY + 0.42 && T < KB - 0.12; put(you, q.x, q.y, q.z, 0.66); you.userData.pose(q.s, 0.12 * Math.sin(T * 5) + (lead ? -0.3 : 0)); face(you, cam); ush.position.set(q.x, lead ? 0.2 : 0.012, q.z + 0.05); ush.userData.lift(q.y); ush.visible = !(T < CL && T > LAND + 0.4) && !(T > KB - 0.12 && T < YT - 0.05);
    },
  };
}
