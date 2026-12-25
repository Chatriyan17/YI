// The test, second half: four typos for New AI, and still an answer. Then the keyboard's fair objection, and what is really different.
import { THREE, PAL, E, seg, mix, ring, label, blob, card, print, face, pop, drop, hop, jolt, put, size, shock, burst, floor, mesh, group, mat } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const A = [186, 0, -82], B = [206, 0, -82], ROWS = ["giv me a tomatoe", "soop recipy"], BAD = [[0, "", "giv"], [0, "giv me a ", "tomatoe"], [1, "", "soop"], [1, "soop ", "recipy"]], CH = 0.4;
export function turn(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const { IN, OUR, TYPO, SOUP, RECIPE, KB, FIX, FIXED, YOU, THEY, ANS, OUT } = CUE.turn;
  add(floor(196, -82, 80, 60));
  // your message, with its four typos; each gets its line as Claude counts
  let left = 0; const w = 5.7, h = 1.75, ask = add(group(O.bubble("", { h, w, fill: PAL.brick, side: 1, draw: (x, L, Y) => { ROWS.forEach((t, i) => print(x, t, L + 0.42, Y + 0.72 + i * 0.68, CH, { set: "head", align: "left" })); } }))), probe = document.createElement("canvas").getContext("2d"), wide = (t) => (t ? print(probe, t, 0, 0, CH, { set: "head" }) : 0), H = h * 1.26 + 0.24;
  const lines = BAD.map(([r, before, word]) => { const a = wide(before), b = wide(word), m = mesh(new THREE.PlaneGeometry(b, 0.085), mat.flat(PAL.white), { x: -w / 2 + 0.42 + a + b / 2, y: H / 2 - 0.12 - 0.72 - r * 0.68 - 0.13, z: 0.03 }); m.userData.x0 = -w / 2 + 0.42 + a; m.userData.b = b; ask.add(m); return m; });
  const g = add(O.chatgpt()), c = add(O.claude()), gsh = add(blob(2.8, 1.2, 0.4)), csh = add(blob(2.8, 1.2, 0.4)), ans = add(O.bubble("tomato soup?", { h: 0.98, side: -1, edge: 0.05 })), bowl = add(O.soup()), bsh = add(blob(3.4, 1.5, 0.4)), s1 = add(shock(PAL.white)), you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4));
  // the keyboard fixes a word; the AI answers it
  const word = (t, col) => card(2.75, 0.85, 0.26, (x, a, b) => print(x, t, a / 2, b / 2 + 0.17, 0.38, { set: "head", color: col }), { edge: 0.07, rim: 0.05, gap: 0.05 }), wrong = add(word("recipy", PAL.brick)), right = add(word("recipe", PAL.black)), ok = add(O.badge("check", 0.42)), kb = add(O.keyboard()), ksh = add(blob(4, 1.6, 0.38)), l1 = add(label("FIXES THE WORDS", { h: 0.46 })), l2 = add(label("ANSWERS THEM", { h: 0.46, fill: PAL.lav, ink: PAL.black, edge: PAL.black })), pop1 = add(burst(26, 31, { size: 0.17, speed: 8, up: 4, colors: [PAL.lav, PAL.white, PAL.black] }));
  return { root, from: IN - 0.25, to: OUT + 0.35, shakes: [[RECIPE, 0.6], [KB + 0.35, 0.3], [ANS, 0.4]], quick: [[RECIPE - 0.12, RECIPE + 0.05, 4]],
    views: [
      [IN + 0.42, { look: [A[0], 2.45, A[2]], d: 32.5, yaw: -0.14, pitch: 0.08 }, E.io4], [SOUP, { look: [A[0], 2.45, A[2]], d: 31.5, yaw: 0, pitch: 0.09 }, E.sine], [KB - 0.1, { look: [A[0], 2.4, A[2]], d: 31, yaw: 0.12, pitch: 0.11 }, E.sine],
      [KB + 0.3, { look: [B[0], 1.95, B[2]], d: 27, yaw: 0.12, pitch: 0.1 }, E.io4], [YOU, { look: [B[0], 1.95, B[2]], d: 26.5, yaw: 0, pitch: 0.1 }, E.sine], [THEY, { look: [B[0] + 0.2, 2.05, B[2]], d: 32.5, yaw: -0.06, pitch: 0.1 }, E.io2], [OUT, { look: [B[0] + 0.2, 2.05, B[2]], d: 31, yaw: -0.14, pitch: 0.1 }, E.sine],
    ],
    update(T) {
      const show = (v, ...o) => { o.forEach((x) => { x.visible = v; }); return v; }, a = T < KB + 0.2, bob = (k, f = 7) => Math.abs(Math.sin(T * f + k));
      size(ask, pop(T, OUR - 0.05, KB - 0.42)); ask.position.set(A[0], 4.15 + 0.04 * Math.sin(T * 3), A[2] + 0.4); face(ask, cam); lines.forEach((m, i) => { const p = seg(T, TYPO[i], TYPO[i] + 0.16, E.out3); m.visible = p > 0; m.scale.x = Math.max(0.01, p); m.position.x = m.userData.x0 + (m.userData.b * p) / 2; });
      size(ans, pop(T, SOUP, KB - 0.38)); ans.position.set(A[0] - 0.75, 2.6, A[2] + 0.9); face(ans, cam);
      show(a || T > THEY - 0.3, g, gsh, bowl, bsh); show(a, c, csh);
      let q; const sink = 4.5 * seg(T, KB - 0.32, KB - 0.04, E.in2); // everything drops away before the camera races past it
      if (a) {
        put(g, A[0] - 2.35, 0.25 * bob(0) * seg(T, RECIPE, RECIPE + 0.1) + jolt(T, SOUP, 0.3), A[2], 0.54); g.rotation.set(0, 0.12, 0.04 * Math.sin(T * 4)); g.userData.talk(T, 1); g.userData.turn(T, [SOUP, RECIPE]); gsh.position.set(A[0] - 2.35, 0.012, A[2] + 0.1); put(c, A[0] + 2.35, jolt(T, OUR, 0.3) + TYPO.reduce((v, t) => v + jolt(T, t, 0.18, 0.18), 0), A[2], 0.52); c.rotation.set(0, -0.12, 0); c.userData.spark(T, { flares: [OUR, RECIPE] }); c.userData.talk(T, 1); csh.position.set(A[0] + 2.35, 0.012, A[2] + 0.1);
        const d = drop(T, RECIPE, 6, { fall: 0.28 }); show(T > RECIPE - 0.28, bowl, bsh); put(bowl, A[0] + 0.05, d.y, A[2] + 1.3, 0.95, d.s); bsh.position.set(A[0] + 0.05, 0.012, A[2] + 1.35); bsh.userData.lift(d.y); [g, c, bowl].forEach((o) => { o.position.y -= sink; }); if (sink > 1) show(false, gsh, csh, bsh); q = hop(T, RECIPE, RECIPE + 0.45, [A[0] + 1.0, 0, A[2] + 2.7], [A[0] + 1.75, 0, A[2] + 2.6], 1.0); q.y -= sink;
      } else {
        const m = seg(T, THEY - 0.3, THEY, E.back(1.4)), j = 0.35 * bob(0.5) * seg(T, ANS, ANS + 0.1); put(g, B[0] + 1.85, j, B[2], Math.max(0.01, 0.6 * m)); g.rotation.set(0, -0.1, 0); g.userData.turn(T, [ANS]); g.userData.talk(T, 0); gsh.position.set(B[0] + 1.85, 0.012, B[2] + 0.1); const d = drop(T, ANS, 5, { fall: 0.26 }); show(T > ANS - 0.26, bowl, bsh); bsh.visible = false; put(bowl, B[0] + 1.85, 2.1 + j + d.y, B[2], 0.72, d.s);
        q = hop(T, THEY - 0.1, THEY + 0.3, [B[0] + 2.6, 0, B[2] + 1.8], [B[0] + 0.15, 0, B[2] + 2.2], 1.0);
      }
      bowl.userData.steam(T); s1.position.set(A[0], 0.03, A[2] + 1.3); s1.userData.run(T, RECIPE, { to: 5 }); pop1.userData.run(T, ANS, [B[0] + 1.85, 3.0, B[2] + 0.5]);
      const mv = seg(T, THEY - 0.35, THEY, E.io2), kx = B[0] - 1.75 * mv, k = mix(0.95, 0.62, mv); if (show(T > KB - 0.1, kb, ksh)) { const e = hop(T, KB, KB + 0.35, [B[0] - 7, 0, B[2]], [B[0], 0, B[2]], 1.4), x = T < KB + 0.4 ? e.x : kx; put(kb, x, e.y, B[2], k, e.s); kb.rotation.set(-0.1, 0.1 * mv, 0); kb.userData.talk(T, 1); if (T > FIX && T < FIXED) kb.userData.press(T, 1); ksh.position.set(x, 0.012, B[2] + 0.2); }
      const f = T >= FIXED, s = pop(T, KB + 0.42); size(wrong, f ? 0 : s); size(right, f ? 1 + 0.18 * Math.exp(-8 * (T - FIXED)) : 0); [wrong, right].forEach((o) => { o.position.set(kx, mix(3.0, 2.35, mv), B[2] + 0.4); face(o, cam); }); size(ok, pop(T, FIXED + 0.05)); ok.position.set(kx + 1.45, mix(3.45, 2.8, mv), B[2] + 0.8); face(ok, cam);
      size(l1, pop(T, YOU)); l1.position.set(B[0] - mix(0, 1.75, mv), 0.12, B[2] + 1.5); face(l1, cam); size(l2, pop(T, ANS)); l2.position.set(B[0] + 1.85, 0.12, B[2] + 1.5); face(l2, cam);
      put(you, q.x, q.y, q.z, 0.64); you.userData.pose(q.s, 0.08 * Math.sin(T * 5)); face(you, cam); ush.position.set(q.x, 0.013, q.z + 0.05); ush.userData.lift(q.y);
    },
  };
}
