// What several shots of this round share: the signs, the elephant with everything that sticks to it, and the eight slides.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, decal, print, em, cap, rr, put, ring, pop, size, actor, blob } from "./lib.js";
import * as O from "./objects.js";
import { elephant, cloth, REST } from "./elephant.js";
import { loud } from "./voice.js";

const V = THREE.Vector3, TU = 0.2; // TU: where on the trunk its sign sits
/** the five answers: words, whose sign (0 Old AI, 1 New AI), where the stick goes in, where the board is, how it leans, and on what it sits */
export const ANSWERS = [
  [["FROM", "NOTHING"], 1, null, [-3.85, 2.55, 3.6], 0.1, "trunk"],
  [["LESS", "EFFORT"], 1, [-1.35, 5.2, 0.9], [-0.2, 6.1, 2.2], -0.1, "head"],
  [["DECISIONS"], 1, [-0.55, 1.35, 1.6], [-0.85, 1.75, 3.25], 0.06, "body"],
  [["SKILL", "GAP"], 0, [1.0, 3.05, 1.7], [1.15, 3.4, 3.1], -0.06, "body"],
  [["HEAD", "START"], 0, [2.6, 2.75, 1.3], [3.3, 3.3, 2.5], -0.1, "body"],
];
/** a board on a stick. The origin is where the stick goes in, to = the middle of the board from there */
export function sign(words, team, to = [0, 1.6, 0], lean = 0) {
  const w = 1.95, h = words.length > 1 ? 1.12 : 0.78, L = Math.hypot(...to), ink = team ? PAL.black : PAL.white, stick = mesh(new THREE.CylinderGeometry(0.075, 0.075, L, 12), mat.solid(team ? "#F3EFF2" : "#1D191E")), g = new THREE.Group();
  stick.position.set(to[0] / 2, to[1] / 2, to[2] / 2 - 0.05); stick.quaternion.setFromUnitVectors(new V(0, 1, 0), new V(...to).normalize());
  const k = Math.min(0.31, ...words.map((t) => (cap("head") * (w - 0.34)) / em(t))), f = decal(w - 0.06, h - 0.06, (x, a, b) => { x.strokeStyle = ink; x.lineWidth = 0.028; rr(x, 0.055, 0.055, a - 0.11, b - 0.11, 0.1); x.stroke(); words.forEach((t, i) => print(x, t, a / 2, b / 2 + k / 2 + (i - (words.length - 1) / 2) * k * 1.38, k, { set: "head", color: ink })); }, { ppu: 230 }); f.position.z = 0.1;
  const b = group(mesh(rbox(w, h, 0.18, 0.09, 4), team ? mat.lav() : mat.black()), f); b.position.set(...to); b.rotation.z = lean; g.add(stick, b); g.userData = { board: b, w, h }; return g;
}
/** the elephant under its cloth, with the five signs. x, z: where it stands. run(T, { pose, pull, dents, lift, signs: [{ in: planted at, shake, off: falls down at }], bare: no cloth }) */
export function herd(add, [x, z], { k = 1, covered = true } = {}) {
  const e = elephant(), g = group(e), c = covered ? cloth() : null, sh = add(blob(12.5, 6.2, 0.4)), U = e.userData; if (c) g.add(c); add(g); g.position.set(x, 0, z); g.scale.setScalar(k); sh.position.set(x + 0.1 * k, 0.011, z + 0.4); sh.scale.setScalar(k);
  U.pose(0, REST); g.position.set(0, 0, 0); g.scale.setScalar(1); g.updateMatrixWorld(true);
  const S = ANSWERS.map(([words, team, at0, to, lean, on]) => { const at = at0 || U.head.localToWorld(U.onTrunk(TU).clone()).toArray(), d = to.map((v, i) => v - at[i]), s = sign(words, team, d, lean); if (on === "body") { g.add(s); s.position.set(...at); } else { g.add(s); s.position.copy(U.head.worldToLocal(new V(...at))); s.quaternion.copy(U.head.getWorldQuaternion(new THREE.Quaternion()).invert()); } return { s, p0: s.position.clone(), q0: s.quaternion.clone(), on, t0: on === "trunk" ? U.onTrunk(TU).clone() : null }; });
  g.position.set(x, 0, z); g.scale.setScalar(k); const ez = new V(0, 0, 1), q = new THREE.Quaternion(), M = new THREE.Matrix4(), mp = new V(), mq = new THREE.Quaternion(), ms = new V();
  return { g, e, c, S, sh, at: (i) => ANSWERS[i][3].map((v, j) => v * k + [x, 0, z][j]),
    run(T, { pose = {}, pull = 1e9, dents, lift, signs = [], y = 0, stretch = 0, breath = 1, grow = 1 } = {}) {
      const open = !c || T > pull - 0.02; e.visible = open; U.pose(T, open ? pose : REST); if (c) c.userData.run(T, pull, { dents, lift, breath }); g.position.y = y; e.scale.set(1 - 0.5 * stretch, 1 + stretch, 1 - 0.5 * stretch).multiplyScalar(grow); sh.userData.o = 0.4; sh.material.opacity = 0.4 * clamp(1 + y / 3); U.head.updateMatrix(); U.inn.updateMatrix(); e.updateMatrix(); M.copy(e.matrix).scale(ms.setScalar(1 / grow)).multiply(U.inn.matrix).multiply(U.head.matrix); M.decompose(mp, mq, ms);
      S.forEach((a, i) => { const o = signs[i] || {}, t = o.in ?? -9, p = seg(T, t - 0.3, t, E.in3), s = a.s; s.visible = T > t - 0.3 && !(o.gone >= 1); if (!s.visible) return;
        s.position.copy(a.p0); if (a.t0) s.position.add(U.onTrunk(TU)).sub(a.t0); if (a.on !== "body") s.position.applyMatrix4(M); const up = 1.3 * (1 - p); s.position.y += up; s.scale.setScalar(mix(0.7, 1, p));
        if (o.gone) s.scale.multiplyScalar(Math.max(0.001, 1 - o.gone)); const w = ring(T, t, 0.22, 3.6, 6) + (o.shake || 0) + (1 - p) * 0.5; q.setFromAxisAngle(ez, w); s.quaternion.copy(a.q0).multiply(q); if (a.on !== "body") s.quaternion.premultiply(mq);
        if (o.off !== undefined && T > o.off) { const u = T - o.off; s.position.y -= 9 * u * u * 1.4; s.position.z += 1.6 * u; q.setFromAxisAngle(ez, (i % 2 ? -1 : 1) * 2.2 * u); s.quaternion.multiply(q); }
      });
    } };
}
/** the five who answer, each at its side of the thing: [name of the maker, scale, place, shadow] */
export const CAST = [[O.gamma, 0.4, [-3.75, 0, 3.6], 2], [O.chatgpt, 0.36, [2.45, 5.2, 0.4], 0.01], [O.claude, 0.38, [-1.95, 0, 4.4], 1.9], [O.keyboard, 0.4, [0.75, 0, 4.5], 2.4], [O.powerpoint, 0.4, [3.35, 0, 3.7], 2]];
export const cast = (add) => CAST.map(([make, k, p, sh]) => { const a = actor(add, make(), { k, sh }); a.p = p; return a; });
/** they talk, float, press keys and click, each in its own way */
export const alive = (a, T, beats = []) => { const u = a.u; u.talk(T, 1); if (u.float) u.float(T); if (u.turn) u.turn(T, beats); if (u.spark) u.spark(T, { flares: beats }); };

// ------------------------------------------------------------------ the presentation
const bar = (x, a, b, w, h, c) => { rr(x, a, b, w, h, h / 2); x.fillStyle = c; x.fill(); }, head = (x, w, t, c, k = 0.24) => print(x, c, w * 0.07, 0.28 + k, k, { set: "head", align: "left", color: t.ink });
const dot = (t) => (t.pic === PAL.white ? t.two : t.pic), S = O.SLIDES;
const why = (c) => (x, w, h, t) => { head(x, w, t, c); [0, 1, 2].forEach((i) => { const y = h * (0.42 + i * 0.18); x.fillStyle = dot(t); x.beginPath(); x.arc(w * 0.1, y + 0.1, 0.13, 0, 7); x.fill(); bar(x, w * 0.17, y, w * [0.66, 0.5, 0.6][i], 0.2, t.soft); }); };
/** eight headings and the eight slides that belong to them: the same words in the outline and on the cards */
export const TITLES = ["AI IN DESIGN", "WHY AI ?", "THE IDEA", "RESULTS", "A QUOTE", "TIMELINE", "TOOLS", "THANK YOU"], NEWWORD = "WHY NOW ?";
export const PAGES = [S.title, why(NEWWORD),
  (x, w, h, t) => { S.photo(x, w, h, t); x.fillStyle = t.bg; x.fillRect(w * 0.58, 0.3, w * 0.4, 0.6); print(x, "THE IDEA", w * 0.58, 0.68, 0.2, { set: "head", align: "left", color: t.ink }); },
  S.chart, S.quote, S.timeline,
  (x, w, h, t) => { head(x, w, t, "TOOLS"); [0, 1, 2].forEach((i) => { rr(x, w * (0.07 + i * 0.3), h * 0.42, w * 0.26, h * 0.42, 0.12); x.fillStyle = [t.pic, t.ink, t.two][i]; x.fill(); bar(x, w * (0.11 + i * 0.3), h * 0.6, w * 0.18, 0.13, t.bg); }); },
  (x, w, h, t) => { print(x, "THANK YOU", w / 2, h / 2 + 0.17, 0.34, { set: "head", color: t.ink }); bar(x, w * 0.36, h * 0.68, w * 0.28, 0.13, t.soft); }];
/** the slide with the bullets, turned into a diagram: the same three points, now connected */
export const asDiagram = (x, w, h, t) => { head(x, w, t, NEWWORD); const P = [[0.2, 0.68], [0.5, 0.54], [0.8, 0.68]].map(([a, b]) => [a * w, b * h]); x.strokeStyle = t.ink; x.lineWidth = 0.07; x.beginPath(); P.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); P.forEach(([a, b], i) => { x.fillStyle = i === 1 ? t.two : PAL.white; x.beginPath(); x.arc(a, b, 0.42, 0, 7); x.fill(); x.stroke(); print(x, String(i + 1), a, b + 0.15, 0.3, { set: "head", color: i === 1 ? PAL.white : PAL.black }); }); };
/** two slides back to back: turn it round and the other one shows */
export function twoSided(a, b, themeA, themeB, w) { const f = O.slide(a, { w, theme: themeA }), r = O.slide(b, { w, theme: themeB }); r.rotation.y = Math.PI; f.position.z = 0.1; r.position.z = -0.1; return group(f, r); }
export { REST, loud };
