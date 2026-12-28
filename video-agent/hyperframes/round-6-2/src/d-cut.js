// What a piece is: words ride past on a belt. A short one goes through whole, a long one is cut by the blade, and then the host's own name.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, drop, shock, burst, size, stamp, clamp, mat, mesh, rbox, group } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [90, 0, -82], c = CUE.cut, TOP = 0.95, H = 1.45;
/** a word that can be cut into its pieces. set(gaps) pulls them apart; whole = white, a cut piece = lavender. Origin at the bottom, in the middle */
function word(parts, h) {
  const g = new THREE.Group(), solid = P.piece(parts.join(""), h, { m: mat.white() }), W = solid.userData.w, bits = parts.map((t) => P.piece(t, h)); g.add(solid, ...bits); const total = bits.reduce((a, b) => a + b.userData.w, 0);
  g.userData = { W, solid, bits, /** cut(i) = how open the cut after piece i is, 0 to 1; lift(i) = how high piece i jumps */
    set(cuts, lift = () => 0) { const open = cuts.some((q) => q > 0); solid.visible = !open; let x = -total / 2 - 0.5 * cuts.reduce((a, q) => a + 0.34 * q, 0); bits.forEach((b, i) => { b.visible = open; b.position.set(x + b.userData.w / 2, lift(i), 0); x += b.userData.w + 0.34 * (cuts[i] || 0); }); } }; return g;
}
/** the blade in its frame: high(p) 0 = down on the belt, 1 = up. Origin on the floor, the word passes through it */
function guillotine(h = 4.5) {
  const w = mat.white(), g = group(...[-1, 1].map((s) => mesh(rbox(0.36, h, 0.42, 0.1, 3), w, P.at(0, h / 2, s * 1.15))), mesh(rbox(0.62, 0.42, 2.9, 0.14, 4), w, P.at(0, h, 0))), s = new THREE.Shape(); s.moveTo(-1.05, 0.42); s.lineTo(1.05, 0); s.lineTo(1.05, 1.6); s.lineTo(-1.05, 1.6); s.closePath();
  const bl = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.1, bevelEnabled: false }).translate(0, 0, -0.05).rotateY(Math.PI / 2), mat.solid("#CFC4CC", { roughness: 0.35 })), wt = mesh(rbox(0.5, 0.55, 2.1, 0.12, 4), mat.black()); const blade = group(bl, wt); wt.position.y = 1.75; g.add(blade); g.userData = { high(p) { blade.position.y = mix(TOP - 0.05, h - 2.2, p); } }; return g;
}
export function cut(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), GX = 0.55;
  const belt = add(group(mesh(rbox(26, 0.5, 2.0, 0.24, 5), mat.black(), P.at(0, TOP - 0.25, 0)))), dots = Array.from({ length: 22 }, (_, i) => { const m = mesh(rbox(0.5, 0.1, 0.05, 0.03, 2), mat.white(), P.at(0, TOP - 0.25, 1.0)); belt.add(m); return m; }), legs = [-4.4, -1.6, 2.6, 5.6].map((x) => add(mesh(rbox(0.4, TOP - 0.4, 1.2, 0.08, 3), mat.black(), P.at(x, (TOP - 0.4) / 2, 0)))), sb = add(O.blob(22, 4, 0.34)); sb.position.z = 0.4;
  const card = add(O.term("Terms 13-14/70", "Input tokens", "Output tokens")), gl = add(guillotine()), soup = add(word(["soup"], H)), onion = add(word(["On", "ion"], H)), name = add(word(["Chat", "ri", "yan"], H)), gpt = actor(add, O.chatgpt(), { k: 0.4, sh: 1.6 }), you = actor(add, O.cursor(), { k: 0.72, sh: 1.2, deep: 0.5 }), pow = [0, 1, 2].map((i) => add(burst(14, 60 + i, { size: 0.13, speed: 5, up: 3, life: 0.7, colors: [PAL.white, "#CBB9E0"] })));
  const NW = name.userData.bits.map((b) => b.userData.w), tot = NW.reduce((a, b) => a + b), OW = onion.userData.bits.map((b) => b.userData.w);
  const xo = GX - (OW[0] - (OW[0] + OW[1]) / 2), n1 = GX - (NW[0] - tot / 2), n2 = GX - (NW[0] + NW[1] - tot / 2) - 0.17, nEnd = -0.45, ride = [[c.IN, 0], [c.DOWN, 0], [c.SOUP + 0.35, 1], [c.CHOP - 0.1, 2]];
  const cuts = [c.CHOP, c.ONE, c.TWO];
  return { root, from: c.IN - 0.1, to: c.OUT + 0.3, shakes: [[c.CARD, 0.35], [c.DOWN + 0.3, 0.35], ...cuts.map((t) => [t, 0.5])], quick: cuts.map((t) => [t - 0.1, t + 0.03, 3]),
    views: [[c.IN + 0.42, { look: [B[0] - 0.25, 2.35, B[2]], d: 33, yaw: 0.16, pitch: 0.12 }, E.io4], [c.DOWN, { look: [B[0] - 0.25, 2.35, B[2]], d: 32, yaw: 0.06, pitch: 0.13 }, E.sine], [c.DOWN + 0.6, { look: [B[0] - 0.1, 2.3, B[2]], d: 33, yaw: -0.46, pitch: 0.17 }, E.io2], [c.CHOP + 0.2, { look: [B[0] - 0.1, 2.25, B[2]], d: 31, yaw: -0.54, pitch: 0.18 }, E.sine], [c.BAR + 0.5, { look: [B[0] - 0.4, 2.25, B[2]], d: 34, yaw: -0.48, pitch: 0.18 }, E.io2], [c.TWO + 0.15, { look: [B[0] - 0.3, 2.25, B[2]], d: 34, yaw: -0.4, pitch: 0.17 }, E.sine], [c.GPT + 0.3, { look: [B[0] - 0.3, 2.3, B[2]], d: 33, yaw: 0.0, pitch: 0.13 }, E.io2], [c.OUT, { look: [B[0] - 0.35, 2.3, B[2]], d: 31, yaw: 0.12, pitch: 0.12 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, c.OUT - 0.3, c.OUT - 0.02, E.in3); root.position.y = B[1] - go; sb.visible = go < 0.4;
      // the belt runs whenever a word moves
      const move = 2.6 * (T - c.IN) + 5 * E.io2(seg(T, c.BAR - 0.1, c.BAR + 0.5)); dots.forEach((d, i) => { d.position.x = ((((i * 1.2 + move * 0.5) % 26.4) + 26.4) % 26.4) - 13.2; });
      size(card, 0.86 * stamp(T, c.CARD) * (1 - seg(T, c.DOWN - 0.05, c.DOWN + 0.12, E.in2))); card.position.set(-0.35, 3.5, -0.9); face(card, cam);
      const gd = drop(T, c.DOWN + 0.3, 8, { fall: 0.3, bounce: 0.1 }), gone = seg(T, c.GPT - 0.25, c.GPT + 0.1, E.in2), up = cuts.reduce((v, t) => v * (T < t ? 1 - seg(T, t - 0.09, t, E.in3) : seg(T, t + 0.1, t + 0.28, E.io2)), 1); gl.visible = T > c.DOWN && gone < 1; gl.position.set(GX, gd.y + 8 * gone, 0); gl.userData.high(Math.min(1, up));
      // soup: whole, already a token of its own
      const sx = mix(-7.5, -2.0, seg(T, c.IN + 0.1, c.CARD + 0.1, E.out2)) + mix(0, 9.5, seg(T, c.SOUP - 0.55, c.SOUP + 0.95, E.io2)); soup.position.set(sx, TOP + jolt(T, c.CARD, 0.3), 0); const lav = seg(T, c.SOUP + 0.08, c.SOUP + 0.16); soup.userData.set([lav > 0 ? 0.001 : 0]); soup.visible = sx < 7; soup.rotation.z = 0.02 * Math.sin(T * 9);
      // Onion: too long
      const ox = mix(-8.5, xo, seg(T, c.SOUP + 0.1, c.CHOP - 0.16, E.out2)) + mix(0, 9.5, seg(T, c.BAR - 0.1, c.BAR + 0.55, E.in2)), oc = seg(T, c.CHOP, c.CHOP + 0.2, E.back(2)); onion.position.set(ox, TOP, 0); onion.userData.set([oc], (i) => jolt(T, c.CHOP + 0.02, i ? 0.5 : 0.3, 0.3)); onion.visible = T > c.SOUP && ox < 7;
      // the host's name: one bar, two cuts, three pieces
      const nx = T < c.ONE + 0.06 ? mix(-10, n1, seg(T, c.BAR, c.ONE - 0.14, E.out3)) : mix(mix(n1, n2, seg(T, c.ONE + 0.08, c.TWO - 0.1, E.io2)), nEnd, seg(T, c.TWO + 0.2, c.TWO + 0.6, E.io2)); name.position.set(nx, TOP, 0); name.visible = T > c.BAR; name.userData.set([seg(T, c.ONE, c.ONE + 0.15, E.back(2)), seg(T, c.TWO, c.TWO + 0.15, E.back(2))], (i) => jolt(T, [c.ONE, c.ONE, c.TWO][i] + 0.02, 0.25, 0.3) + jolt(T, c.SAY[i], 0.55, 0.36));
      pow.forEach((b, i) => b.userData.run(T, cuts[i], [GX, TOP + 0.5, 0.6]));
      // ChatGPT says them one after the other, on top of each
      const px = (i) => nEnd + name.userData.bits[i].position.x, tp = TOP + H, q = jumps(T, [[0, [6.5, 0, 0.2]], [c.SAY[0] - 0.02, [px(0), tp, 0], 1.6], [c.SAY[1] - 0.02, [px(1), tp, 0], 0.9], [c.SAY[2] - 0.02, [px(2), tp, 0], 0.9]], 0.32), sit = [0, 1, 2].reduce((v, i) => v + jolt(T, c.SAY[i], 0.55, 0.36) * (T < (c.SAY[i + 1] || 1e9) - 0.34), 0); gpt.show(T > c.SAY[0] - 0.36); gpt.s.visible = false; gpt.at(q.x, q.y + sit, q.z, q.s); gpt.o.rotation.set(-0.06, 0.08 * Math.sin(T * 2), 0.05 * Math.sin(T * 3)); gpt.u.talk(T, 1); gpt.u.turn(T, c.SAY);
      const y = jumps(T, [[0, [-3.4, 0, 2.2]], [c.CARD + 0.2, [-2.6, 0, 2.2], 0.7], [c.DOWN + 0.5, [-1.6, 0, 2.2], 0.8], [c.CHOP + 0.25, [-2.4, 0, 2.2], 1.0], [c.ONE + 0.2, [-2.8, 0, 2.2], 0.5], [c.SAY[0] + 0.25, [-2.9, 0, 2.2], 0.7], [c.SAY[2] + 0.3, [-2.7, 0, 2.2], 1.0]], 0.34); you.at(y.x, y.y, y.z, y.s); face(you.o, cam); you.u.pose(0, 0.08 * Math.sin(T * 4.4));
    },
  };
}
