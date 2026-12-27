// The star: the balance. It stays on stage from "Every job" to the result. Everything that lands in a pan is a child of that pan, and the tilt is
// the sum of all landings, so the beam swings, overshoots and settles by itself.
import { THREE, PAL, E, seg, mix, clamp, kf, actor, face, pop, jolt, hop, shock, burst, size, show, put, jumps, stamp, label } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const S = [100, 0, -82], FULL = -Math.PI * 2; // the camera's whole turn at the end: until then it stands one turn back (see scenes.js)
const H = P.H, on2 = H; // the second weight stands on the first
export function scale(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), C = CUE.scale, { IN, PINS, THINK, TAPS, DOING, GAMMA, W1, W2, T1, T2, PAGES, LENS, THEY, FOLD, CHECK, CARD, LIGHT, HELP, CLEAR, PPT, TAP1, TAP2, F1, F2, GPT, WORDS, SHOUT, BANG, ORBIT, OUT } = C;
  const bal = add(P.balance()), [L, R] = bal.userData.pans, floor = add(P.under(64)), inL = (o) => (L.add(o), o), inR = (o) => (R.add(o), o);
  const pins = inL(P.places()), think = inL(P.weight("THINKING")), doing = inL(P.weight("DOING")), btn = inL(group2(P, O)), many = inL(O.tally(TAPS.map((_, i) => i + 1), 0.8, { depth: 0.3, color: "brick" }));
  const think2 = inR(P.weight("THINKING")), doing2 = inR(P.weight("DOING")), check = inR(P.checking()), blocks = P.words().map((b) => inR(b)), look2 = inR(P.checking()), glass2 = inR(P.lens(0.62)), f1 = inL(P.feather(2.1)), f2 = inL(P.feather(2.1));
  const g = actor(add, O.gamma(), { k: 0.5, sh: 2.4 }), kb = actor(add, O.keyboard(), { k: 0.5, sh: 2.4 }), pp = actor(add, O.powerpoint(), { k: 0.52, sh: 2.4 }), gp = actor(add, O.chatgpt(), { k: 0.52, sh: 2.2 }), you = actor(add, O.cursor(), { k: 0.66, sh: 1.2, deep: 0.5, dz: 0.05 });
  const pages = add(P.outline()), glass = add(P.lens(0.8)), term = add(O.term("Terms 10-11/70", "Thinking, doing", "and checking effort")), sl = add(P.headed(4.3)), B = add(O.keycap("B", { w: 1.15, h: 1.15, d: 0.6 }));
  const r1 = add(shock(PAL.white)), r2 = add(shock(PAL.white)), bits = [THINK, DOING, CHECK, BANG].map((t, i) => [t, add(burst(i === 3 ? 34 : 18, 40 + i, { size: 0.15, speed: i === 3 ? 9 : 6, up: 2.5, colors: [PAL.white, PAL.black, PAL.lav] }))]);
  // what tilts the beam: [when, how much]. Positive = the left pan goes down
  const STEPS = [[THINK, 0.2], [DOING, 0.16], [W1, -0.18], [W2, -0.18], [T1 + 0.1, 0.18], [T2 + 0.1, 0.18], [CHECK, -0.13], [CLEAR + 0.12, -0.23, 0.9, 0.4], [F1, 0.02, 1.2], [F2, 0.02, 1.2], ...WORDS.map((t) => [t, -0.021, 1.5, 0.5]), [BANG, -0.238, 1.5, 0.62]];
  const tilt = (T) => P.tilting(T, STEPS), at = (side, a) => { const [x, y] = P.panAt(side, a); return [S[0] + x, y, S[2]]; };
  /** a weight comes in from the front, above the edge of the pan, and lands at t (in the pan's own space) */
  const land = (o, T, t, y, k = 1, fall = 0.3) => { const p = seg(T, t - fall, t), x = T - t; o.visible = T > t - fall; o.position.set(0, y + 6.5 * (1 - p * p), 3.4 * (1 - p)); o.rotation.set(0, 0, 0); const q = x > 0 ? -0.12 * Math.exp(-8 * x) * Math.cos(20 * x) : 0.06; o.scale.set(k * (1 - q * 0.5), k * (1 + q), k * (1 - q * 0.5)); };
  /** and is thrown out of it again at t, to the side s */
  const fling = (o, T, t, y, s, spin = 1) => { const x = T - t; if (x <= 0) return; o.position.set(s * 13 * x, y + 8 * x - 7 * x * x, 5 * x); o.rotation.set(0, 0, -s * 3.4 * x * spin); o.visible = x < 0.75; };
  const Y = (v) => ({ yaw: FULL + v }), V = (t, x, y, z, d, yaw, pitch, e = E.sine, o = {}) => [t, { look: [S[0] + x, y, S[2] + z], d, ...Y(yaw), pitch, ...o }, e];
  // two kinds of pictures: the whole scale under the headline, or so close that the beam is above it
  const VIEWS = [
    V(IN + 0.42, 0.1, 4.3, 0, 48, 0.34, -0.035, E.io4), V(PINS - 0.1, 0.1, 4.2, 0, 47, 0.26, -0.035), // from below, as big as a house
    V(PINS + 0.4, -3.0, 2.3, 0.4, 24, 0.1, 0.34, E.io3), V(THINK - 0.1, -3.0, 2.3, 0.4, 22.5, -0.05, 0.31), V(THINK + 0.35, -2.9, 1.85, 0.4, 24.5, -0.04, 0.12, E.io2), V(TAPS[11], -2.9, 1.75, 0.4, 24, 0.06, 0.1), // inside the left pan
    V(DOING + 0.3, 0.1, 3.95, 0, 50, -0.08, 0.05, E.io3), V(W2, 0.15, 3.95, 0, 48.5, 0.02, 0.05), V(T2 + 0.5, 0.35, 3.9, 0, 48, 0.12, 0.05), // the whole scale
    V(PAGES + 0.4, -0.1, 3.85, 0.5, 48, 0.02, 0.06, E.io3), V(THEY, -0.1, 3.8, 0.5, 46, -0.06, 0.07), V(FOLD, -0.1, 3.8, 0.5, 46, -0.06, 0.07), // the pages
    V(CHECK - 0.12, 3.0, 2.5, 0, 31, 0.05, 0.05, E.io3), V(CHECK + 0.45, 2.9, 2.1, 0, 30, 0.12, 0.05, E.sine), V(CARD + 0.35, 0.1, 3.95, 0, 48, 0.02, 0.05, E.io3), V(LIGHT - 0.1, 0.1, 3.95, 0, 47, -0.06, 0.05),
    V(LIGHT + 0.5, 0.2, 3.95, 0, 45, -0.8, 0.07, E.io3), V(CLEAR - 0.05, 0.25, 3.95, 0, 43.5, -0.95, 0.06), // along the beam
    V(PPT + 0.3, -0.35, 1.4, 2, 33, 0.02, 0.07, E.io3), V(TAP2 + 0.35, -0.35, 1.35, 2, 31, 0.08, 0.07), V(F1 + 0.12, -2.4, 1.95, 0.4, 29, 0.1, 0.11, E.io3), V(F2 + 0.7, -2.4, 1.9, 0.4, 27, 0.02, 0.11),
    V(GPT + 0.25, 2.0, 1.9, 1, 34, 0.06, 0.05, E.io3), V(WORDS[0], 2.1, 1.8, 1, 32, 0.08, 0.06), V(WORDS[11], 2.1, 2.1, 1, 32, -0.08, 0.05), V(SHOUT + 0.4, 1.9, 2.1, 1, 32.5, -0.12, 0.05, E.io2), V(BANG - 0.3, 1.9, 2.15, 1, 33, -0.1, 0.05), V(BANG + 0.3, 0.2, 3.95, 0, 49, -0.04, 0.05, E.io3), V(ORBIT, 0.2, 3.95, 0, 48.5, 0, 0.05),
    [OUT - 0.25, { look: [S[0], 3.95, S[2]], d: 47, yaw: 0, pitch: 0.06 }, (p) => mix(E.sine(p), p, 0.35)], [OUT, { look: [S[0], 3.8, S[2]], d: 47, yaw: 0.02, pitch: 0.06 }, E.sine],
  ];
  return { root, from: IN - 0.1, to: OUT + 0.3, views: VIEWS, shakes: [[THINK, 0.55], [DOING, 0.65], [CHECK, 0.45], [PPT, 0.4], [GPT, 0.4], [BANG, 0.9]], quick: [[T1, T2 + 0.4, 3], [CLEAR, CLEAR + 0.35, 3]],
    update(T) {
      const a = tilt(T), go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), sink = 11 * go; bal.position.set(S[0], -sink, S[2]); bal.userData.set(a, T); floor.position.set(S[0], 0, S[2]);
      const l = at(-1, a), r = at(1, a), cast = seg(T, ORBIT - 0.1, ORBIT + 0.22, E.in2); // the logos jump off before the camera goes round: nobody sees them from behind
      // -------- the left pan: by hand
      const sq = seg(T, THINK - 0.05, THINK); pins.userData.run(T, PINS, sq); show(T > PINS && T < THINK + 0.02, pins);
      land(think, T, THINK, 0); land(doing, T, DOING, on2); fling(think, T, CLEAR + 0.06, 0, -1); fling(doing, T, CLEAR, on2, -1, 1.3);
      const BT = THINK + 0.3, bt = pop(T, BT, DOING - 0.3); size(btn, bt); const down = TAPS.reduce((v, t) => Math.max(v, 1 - Math.abs(T - t) / 0.035), 0); btn.position.set(-0.42, H + 0.75, 0.55); btn.userData.cap.position.z = 0.22 - 0.2 * clamp(down); many.position.set(1.12, H + 0.36, 0.75); many.visible = T > TAPS[0] && T < DOING - 0.16; many.userData.run(T, TAPS); if (T > DOING - 0.3) many.scale.setScalar(Math.max(0.01, 1 - seg(T, DOING - 0.3, DOING - 0.17)));
      [[f1, F1, 0.16, -0.34], [f2, F2, 0.42, 0.34]].forEach(([f, t, y, x]) => { const p = seg(T, t - 0.6, t, E.out2), b = seg(T, BANG, BANG + 0.7); f.visible = T > t - 0.6; f.position.set(x + 0.9 * Math.sin((1 - p) * 6) * (1 - p), y + 2.3 * (1 - p) + 1.1 * Math.sin(Math.PI * b), 0.35); f.rotation.set(-0.35, 0, (x < 0 ? 0.1 : -0.12) + 0.7 * Math.sin((1 - p) * 7) * (1 - p) + 0.6 * Math.sin(b * Math.PI * 2) * (1 - b)); });
      // -------- the right pan: with AI
      land(think2, T, W1, 0); land(doing2, T, W2, on2); fling(doing2, T, T1, on2, 1); fling(think2, T, T2, 0, 1, 1.3);
      const fly = seg(T, FOLD + 0.4, CHECK, E.io2); check.visible = T > CHECK - 0.14; if (check.visible) { const k = stamp(T, CHECK, 0.45); check.scale.setScalar(Math.max(0.01, k)); check.position.set(0, 0.5 * (1 - seg(T, CHECK - 0.1, CHECK, E.in2)), 0); check.rotation.set(0, 0, 0); fling(check, T, CLEAR + 0.03, 0, 1); }
      blocks.forEach((b, i) => { const t = WORDS[i], [x, y, z] = b.userData.at, p = seg(T, t - 0.26, t), q = T > t ? -0.16 * Math.exp(-9 * (T - t)) * Math.cos(22 * (T - t)) : 0; b.visible = p > 0; const x0 = -2.0 + 0.1 * i, y0 = 0.6 - (r[1] - 0.4); b.position.set(mix(x0, x, p), mix(y0, y, p) + 4 * (0.8 + 0.12 * Math.floor(i / 2)) * p * (1 - p), mix(3.4, z, p)); const k = mix(0.45, 1, p); b.scale.set(k * (1 - q / 2), k * (1 + q), k); b.rotation.set(0, 0, 0.5 * (1 - p)); });
      land(look2, T, BANG, 6 * P.BH, 0.8); if (T > BANG) look2.position.z = 0.4; const G2 = BANG - 0.62; size(glass2, pop(T, G2)); glass2.visible = T > G2 && T < ORBIT + 99; glass2.position.set(mix(-0.7, 0.62, seg(T, BANG + 0.1, BANG + 0.45, E.io2)), 6 * P.BH + (T < BANG ? 0.35 - 0.5 * seg(T, G2, BANG) * 2 + 0.6 : 1.55) , 1.1); if (T < BANG + 0.1) glass2.position.x = mix(-1.0, 0.7, seg(T, G2 + 0.15, BANG - 0.1, E.io2)); glass2.rotation.z = 0.12 * Math.sin(T * 2.3);
      // -------- Gamma
      const swoop = seg(T, T1 - 0.18, T2 + 0.12), gx = kf(T, [GAMMA - 0.15, 9], [GAMMA + 0.3, 1.15, E.out3], [T1 - 0.2, 1.05], [T2 + 0.15, 1.2, E.io2], [PAGES + 0.1, 1.35], [PAGES + 0.45, 2.55, E.io2], [FOLD + 0.2, 2.5], [CHECK - 0.4, 0.55, E.io2], [LIGHT + 0.05, 0.8], [LIGHT + 0.5, 3.0, E.io2], [CLEAR, 3.0], [CLEAR + 0.32, 11, E.in2]), gy = kf(T, [GAMMA, 3.6], [T1 - 0.2, 3.9], [T1, 2.6, E.in2], [T2 + 0.15, 3.3, E.out2], [PAGES + 0.45, 3.3, E.io2], [FOLD + 0.2, 3.2], [CHECK - 0.4, 2.2, E.io2], [CARD - 0.1, 2.2], [CARD + 0.35, 4.2, E.io2], [LIGHT + 0.05, 4.2], [LIGHT + 0.5, 0.15, E.io2], [CLEAR, 0.15]);
      g.show(T > GAMMA - 0.15 && T < CLEAR + 0.34); g.at(S[0] + gx, gy + 0.14 * Math.sin(T * 2.4) + jolt(T, THEY, 0.5) + jolt(T, HELP, 0.6, 0.45), S[2] + kf(T, [T2 + 0.4, 1.9], [PAGES + 0.4, 0.6], [CHECK - 0.4, 1.9], [LIGHT, 1.9], [LIGHT + 0.5, 0.4])); g.o.rotation.set(0, (T > LIGHT ? -0.6 * seg(T, LIGHT, LIGHT + 0.5) : 0) + 0.1 * Math.sin(T * 1.8), 0.05 * Math.sin(T * 2.1) - 0.5 * Math.sin(Math.PI * swoop) - 0.35 * jolt(T, HELP, 1, 0.45)); g.u.talk(T, 1); g.u.float(T);
      // -------- Keyboard: on top of the weights, then under your feet
      const KA = PAGES - 0.35, KT = GPT - 0.1, top = [l[0], l[1] + 2 * H + 0.55, l[2] + 0.2], early = T < CLEAR + 0.4; kb.show((T > KA && early) || T > KT - 0.35);
      if (early) { kb.hop(T, KA, KA + 0.36, [S[0] - 9, 2, S[2] + 1], top, 1.6); kb.o.scale.multiplyScalar(0.92); const x = Math.max(0, T - CLEAR); kb.o.position.x -= 12 * x; kb.o.position.y += 7 * x - 6 * x * x; kb.s.visible = false; kb.o.rotation.set(0.05, 0.16 - (T > LIGHT ? 0.8 * seg(T, LIGHT, LIGHT + 0.5) : 0), 0.03 * Math.sin(T * 2.6) + 4 * x); }
      else { kb.hop(T, KT - 0.34, KT, [S[0] - 8, 0, S[2] + 4.4], [S[0] + 0.5, 0, S[2] + 4.0], 1.6); kb.o.position.y += jolt(T, SHOUT + 0.05, 0.5) + jolt(T, SHOUT + 0.42, 0.3) + jolt(T, BANG, 0.7) - 4 * cast; kb.s.position.y -= 4 * cast; const d = WORDS.reduce((v, t) => Math.max(v, 1 - Math.abs(T - t + 0.24) / 0.09), 0); kb.o.scale.y *= 1 - 0.1 * clamp(d); kb.o.rotation.set(-0.2, 0.18, 0.02 * Math.sin(T * 3)); }
      kb.u.talk(T, 1); if (T > WORDS[0] - 0.3 && T < WORDS[11]) kb.u.press(T, 1, 12);
      // -------- PowerPoint, ChatGPT
      pp.drop(T, PPT, [S[0] - 3.0, 0, S[2] + 3.4], 8); const aside = seg(T, F1 - 0.35, F1, E.io2); pp.o.position.x += 2.75 * aside; pp.s.position.x += 2.75 * aside; pp.o.position.z -= 1.4 * aside; pp.s.position.z -= 1.4 * aside; pp.o.position.y += 1.6 * aside * (1 - aside) * 2; const pout = seg(T, KT - 0.55, KT - 0.15, E.in2); pp.o.position.x -= 6 * pout; pp.s.position.x -= 6 * pout; pp.o.position.y += 1.2 * Math.sin(Math.PI * pout) + jolt(T, TAP2, 0.4); pp.o.rotation.set(0, 0.22, 0.03 * Math.sin(T * 2.3)); pp.u.talk(T, 1); if (T > KT) pp.show(false);
      gp.drop(T, GPT, [S[0] - 1.15, 0, S[2] + 2.4], 8); if (T > GPT) { const b = seg(T, SHOUT, SHOUT + 0.3, E.out3); gp.o.position.x -= 0.35 * b; gp.o.position.y += jolt(T, BANG, 0.6) - 4 * cast; gp.s.position.y -= 4 * cast; gp.o.rotation.set(0, 0.26 - 0.3 * b, 0.03 * Math.sin(T * 2.4) + 0.1 * b); } gp.u.turn(T, [GPT + 0.15, WORDS[0], WORDS[4], WORDS[8], WORDS[11]]); gp.u.talk(T, 1); if (cast >= 1) show(false, kb.o, kb.s, gp.o, gp.s);
      // -------- the pages: they unfold in front of you, and fold up into the third weight
      const op = seg(T, PAGES + 0.12, PAGES + 0.95, E.out3) * (1 - seg(T, FOLD, FOLD + 0.38, E.in2)), pgk = pop(T, PAGES + 0.02, 1e9, 0.2) * mix(1, 0.5, fly); size(pages, T < CHECK ? pgk : 0); pages.userData.open(op); pages.position.set(mix(S[0] - 0.55, r[0], fly), mix(0.1 + 0.05 * Math.sin(T * 2), r[1] + 0.2, fly) + 4 * 1.0 * fly * (1 - fly), mix(S[2] + 3.4, S[2] + 0.3, fly)); pages.rotation.set(-0.06, 6.28 * fly, 0);
      // -------- the slide with one heading, and the B
      const sp = pop(T, PPT + 0.22, F1 - 0.35); size(sl, sp); sl.position.set(S[0] + 0.15, 2.82, S[2] + 3); sl.userData.bold(T > TAP2); if (T > TAP2) sl.scale.multiplyScalar(1 + 0.06 * Math.exp(-9 * (T - TAP2)) * Math.cos(22 * (T - TAP2))); face(sl, cam); size(B, pop(T, PPT + 0.4, F1 - 0.35)); const bd = seg(T, TAP2 - 0.07, TAP2) * (1 - 0.5 * seg(T, TAP2 + 0.08, TAP2 + 0.25)); B.position.set(S[0] + 0.1, 0.86, S[2] + 3.9 - 0.3 * bd); B.rotation.set(-0.12, 0.04, 0); B.userData.skin.color.set(T > TAP2 ? "#A083C2" : "#F3EFF2");
      // -------- the card with the terms
      size(term, stamp(T, CARD + 0.1, 0.4) * (1 - seg(T, LIGHT + 0.02, LIGHT + 0.22, E.in2))); term.position.set(S[0] - 0.05, 1.95, S[2] + 4.6); face(term, cam);
      // -------- you, small beside it, in every shot
      let q, lean = 0.08 * Math.sin(T * 5), k = 0.66, sh = true; const J = (list, d) => jumps(T, list, d), pan = (p, x, y, z = 1.0) => [p[0] + x, p[1] + y, p[2] + z];
      if (T < THINK + 0.05) { // from the floor up into the pan, and round and round between the forty pins: which one?
        const u = T - PINS; if (u < 0.28) q = hop(T, PINS - 0.12, PINS + 0.28, [S[0] - 1.35, 0, S[2] + 3.4], pan(l, 0, 0.75, 1.2), 1.4); else { const w = (u - 0.28) * 5.2, m = Math.min(1, (THINK - 0.3 - T) / 0.3); q = { x: l[0] + 1.05 * Math.sin(w) * Math.max(0, m), y: l[1] + 0.62 + 0.22 * Math.abs(Math.sin(w * 2.5)), z: l[2] + 1.25 + 0.2 * Math.cos(w), s: 0 }; lean = 0.35 * Math.cos(w); if (T > THINK - 0.3) q = hop(T, THINK - 0.3, THINK + 0.05, [q.x, q.y, q.z], pan(l, 0.95, H + 0.12, 0.95), 0.9); } }
      else if (T < DOING - 0.3) { const d = clamp(down); q = { x: l[0] + 0.5, y: l[1] + H - 0.5 - 0.14 * (1 - d), z: l[2] + 1.7 - 0.2 * d, s: 0 }; lean = 0.06 * d; } // twelve presses
      else if (T < PAGES) q = J([[0, [l[0] + 0.5, l[1] + H - 0.5, l[2] + 1.6]], [DOING - 0.02, [S[0] - 1.05, 0, S[2] + 3.3], 1.6], [W1 + 0.05, [S[0] - 1.05, 0, S[2] + 3.3], 0.3], [W2 + 0.05, [S[0] - 1.05, 0, S[2] + 3.3], 0.3], [T2 + 0.2, [S[0] - 0.85, 0, S[2] + 3.3], 0.6]], 0.3);
      else if (T < FOLD + 0.3) { q = J([[0, [S[0] - 0.85, 0, S[2] + 3.3]], [PAGES + 0.35, [S[0] - 3.6, 0, S[2] + 4.7], 0.8]], 0.36); const rd = seg(T, LENS + 0.3, FOLD - 0.1, E.io2); if (T > PAGES + 0.35) { q = { x: S[0] - 3.6 + 5.2 * rd, y: 0.12 * Math.abs(Math.sin(rd * 14)) + jolt(T, THEY, 0.5), z: S[2] + 4.7, s: 0 }; lean = -0.12; } }
      else if (T < CLEAR) q = J([[0, [S[0] + 1.6, 0, S[2] + 4.7]], [FOLD + 0.72, [S[0] + 1.75, 0, S[2] + 3.2], 0.6], [CHECK + 0.05, [S[0] + 1.75, 0, S[2] + 3.2], 0.5], [CARD + 0.3, [S[0] + 1.6, 3.22, S[2] + 4.5], 0.9], [LIGHT + 0.4, pan(r, 0, 1.3, 0.4), 1.8], [HELP + 0.1, pan(r, 0, 1.3, 0.4), 0.5], [HELP + 0.5, pan(r, 0, 1.3, 0.4), 0.35]], 0.38);
      else if (T < F1 - 0.4) { q = J([[0, pan(r, 0, 1.3, 0.4)], [PPT + 0.1, [S[0] + 2.0, 1.2, S[2] + 4.4], 1.2], [TAP1, [S[0] + 0.3, 2.2, S[2] + 4.0], 0.35], [TAP2, [S[0] + 0.72, 0.1, S[2] + 4.6], 0.5]], 0.34); lean = 0; }
      else if (T < GPT - 0.1) q = J([[0, [S[0] + 0.72, 0.1, S[2] + 4.6]], [F1 - 0.05, [S[0] - 4.3, 0, S[2] + 2.6], 1.8], [F2 + 0.05, [S[0] - 4.3, 0, S[2] + 2.6], 0.3], [F2 + 0.5, [S[0] - 4.3, 0, S[2] + 2.6], 0.3]], 0.3);
      else if (T < WORDS[0] - 0.5) q = J([[0, [S[0] - 4.3, 0, S[2] + 2.6]], [GPT + 0.45, [S[0] + 0.3, 1.02, S[2] + 4.3], 1.6]], 0.36);
      else if (T < BANG - 0.35) { const keys = WORDS.map((t, i) => [t - 0.2, [S[0] + 0.5 + [-0.75, 0.3, -0.35, 0.45, -0.7, 0.1, 0.4, -0.55, 0.3, -0.8, 0.0, 0.4][i], 1.02 - 0.0, S[2] + 4.3], 0.34]); q = J([[0, [S[0] + 0.3, 1.02, S[2] + 4.3]], ...keys], 0.22); if (T > SHOUT) q.y += jolt(T, SHOUT + 0.05, 0.5) + jolt(T, SHOUT + 0.42, 0.3); }
      else { q = J([[0, [S[0] + 1.6, 1.02, S[2] + 4.3]], [BANG + 0.3, pan(l, 0.1, 1.25, 0.7), 1.6], [ORBIT + 0.1, pan(l, 0.1, 1.25, 0.7), 0.4], [ORBIT + 1.6, pan(l, 0.1, 1.25, 0.7), 0.4]], 0.45); }
      you.at(q.x, Math.max(q.y, 0.2) - sink, q.z, q.s * 0.7, k); you.s.visible = sh && q.y < 1.3 && go === 0; face(you.o, cam); you.u.pose(0, lean); you.show(go < 1); you.s.visible = q.y < 1.3 && go === 0;
      // the magnifying glass: it drops into your hand, you read page after page, and it goes into the weight
      const gk = pop(T, LENS - 0.05); size(glass, T < FOLD + 0.35 ? gk * (1 - seg(T, FOLD + 0.1, FOLD + 0.35)) : 0); glass.position.set(q.x - 1.0, q.y + 1.75 + 1.6 * (1 - seg(T, LENS - 0.05, LENS + 0.28, E.in2)), q.z - 0.3); face(glass, cam);
      // -------- landings
      bits.forEach(([t, b], i) => b.userData.run(T, t, [i < 2 ? l[0] : r[0], (i === 3 ? 0.2 : l[1] * (i < 2) + r[1] * (i === 2) + 0.3), S[2] + 1.4])); r1.position.set(S[0] + 3.0, 0.03, S[2]); r1.userData.run(T, BANG, { from: 1, to: 7 }); r2.position.set(S[0] - (T < W1 ? 3 : 3.1), 0.03, S[2] + (T > CLEAR ? 3.6 : 0)); r2.userData.run(T, T > CLEAR ? PPT : DOING, { from: 0.8, to: 5 });
    },
  };
}
/** the ADD button: a black frame with a white key in it */
function group2(P_, O_) { const g = new THREE.Group(), base = O_.keycap(" ", { w: 2.1, h: 1.15, d: 0.4, m: undefined }), c = O_.keycap("ADD", { w: 1.8, h: 0.86, d: 0.5 }); base.userData.skin.color.set("#1D191E"); g.add(base, c); g.userData = { cap: c }; return g; }
