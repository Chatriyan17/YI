// Handwriting (from 7.1), CTRL with its bow tie (from 7.4), and the last picture: the box with a snail's shell and the air conditioner.
import { THREE, PAL, E, seg, mix, clamp, hash, mat, mesh, group, rbox, decal, print, em, cap, blob } from "./lib.js";
import { rocketBox } from "./props.js";

const at = (x, y, z = 0) => ({ x, y, z });
// ------------------------------------------------------------------ from round 7.1
/** hand("TEXT", height): written by hand, write(p) draws it from 0 to 1. Origin in its middle */
const HAND = {
  A: [4, "0,0 2.1,6 4,-.2", ".8,2.1 3.4,2.3"], B: [3.4, "0,6 0,0", "~0,6 2.4,5.8 2.7,4.5 1.8,3.3 0,3.1", "~0,3.1 2.5,3 3.4,1.6 2.4,.2 0,0"], C: [3.6, "~3.5,5 2.2,6 .6,5 0,3 .6,.9 2.2,0 3.6,.9"], D: [3.6, "0,6 0,0", "~0,6 2.4,5.5 3.6,3 2.4,.5 0,0"],
  E: [3.2, "3.1,6 0,5.9 0,0 3.2,.1", "0,3 2.6,3.2"], F: [3.1, "3.1,6.1 0,5.9 0,-.1", "0,3.1 2.5,3.2"], G: [3.8, "~3.5,5 2.2,6 .6,5 0,3 .6,.8 2.3,0 3.7,1.2", "3.7,-.2 3.7,2.7 2.2,2.7"], H: [3.6, "0,6 0,0", "3.6,6.1 3.6,0", "0,3 3.6,3.2"], I: [0.5, ".25,6 .25,0"], J: [2.8, "~2.8,6 2.8,1.6 1.4,0 0,1.3"],
  K: [3.4, "0,6 0,0", "3.3,6 0,2.6 3.5,0"], L: [2.9, "0,6 0,0 2.9,.1"], M: [4.6, "0,0 .4,6 2.3,1.8 4.2,6 4.6,0"], N: [3.7, "0,0 0,6 3.7,0 3.7,6"], O: [4, "~2,6 .3,4.8 .1,2 1.8,0 3.7,1.2 3.8,4.4 2,6"], P: [3.2, "0,6 0,0", "~0,6 2.6,5.8 3.2,4.3 2.2,2.9 0,2.7"], R: [3.4, "0,6 0,0", "~0,6 2.6,5.8 3.1,4.4 2.1,3.1 0,2.9", "1.4,3 3.5,0"],
  S: [3.2, "~3.1,5.2 1.7,6 .2,4.9 1.4,3.3 3.1,2 1.7,0 0,.8"], T: [3.8, "0,6 3.8,6.1", "1.9,6 1.9,0"], U: [3.6, "~0,6 0,1.8 1.8,0 3.5,1.8 3.6,6"], V: [3.8, "0,6 1.9,0 3.8,6.1"], W: [5, "0,6 1.2,0 2.5,4.2 3.8,0 5,6"], X: [3.6, "0,6 3.6,0", "3.5,6 0,0"], Y: [3.6, "0,6 1.8,3 3.6,6.1", "1.8,3 1.7,0"], Z: [3.4, "0,6 3.4,6 0,0 3.4,0"],
  1: [1.4, "0,4.8 1.2,6 1.2,0"], 2: [3.2, "~.1,4.8 1.6,6 3.1,4.6 1.8,2 0,0", "0,0 3.2,.1"], 3: [3.2, "~.2,5.4 1.8,6 3,4.6 1.3,3.2", "~1.3,3.2 3.3,2.4 2.8,.4 .9,-.1 0,.9"], 6: [3.2, "~2.9,5.8 .8,4.4 .1,1.8 1.6,0 3.1,1.4 2,3.1 .3,2.2"], 7: [3.1, "0,6 3.1,6 1.1,0"], "'": [0.5, ".4,6.3 .1,4.8"], ".": [0.4, ".1,0 .2,.1"], ":": [0.5, ".2,1.2 .3,1.3", ".2,4 .3,4.1"], "?": [2.8, "~0,4.8 1.4,6 2.7,4.6 1.4,3 1.3,1.8", "1.3,0 1.4,.1"], " ": [2],
};
/** a line in your own handwriting, h high. write(p) = how much of it is there, mess(m) = 1 terrible, 0 neat. Origin in the middle of the line */
export function hand(text, h, { color = PAL.brick, pen = 0.13, align = "center", seed = 1, neat = 0.1, max = 99 } = {}) {
  let x = 0; const L = [...text].map((c, i) => { const g = HAND[c]; if (!g) throw new Error("no handwriting for " + c); const l = { x, w: g[0], i, s: g.slice(1).map((q) => { const smooth = q[0] === "~", P = q.replace("~", "").split(" ").map((p) => { const [a, b] = p.split(",").map(Number); return new THREE.Vector3(a, b, 0); }); if (smooth) return new THREE.CatmullRomCurve3(P, false, "centripetal").getPoints((P.length - 1) * 5); return P.flatMap((p, k) => (k < P.length - 1 ? [0, 1, 2, 3].map((u) => p.clone().lerp(P[k + 1], u / 4)) : [p])); }) }; x += g[0] + 1.35; return l; });
  const W = x - 1.35, k = Math.min(h / 6, max / W), off = align === "center" ? -W / 2 : 0, R = (pen * h) / k / 2, SIDES = 8, n = L.reduce((a, l) => a + l.s.reduce((b, s) => b + s.length * (SIDES + 1) + (s.length - 1) * 4, 0), 0), pos = new Float32Array(n * 3), idx = [], geo = new THREE.BufferGeometry(); let v = 0;
  const build = (first) => (m) => { v = 0; let put = (a, b) => { pos[v * 3] = (a + off) * k; pos[v * 3 + 1] = (b - 3) * k; pos[v * 3 + 2] = 0; v += 1; return v - 1; };
    L.forEach((l) => { const r = (q) => hash(seed * 31 + l.i * 7 + q) - 0.5, a = m * r(1) * 1.3, dy = m * r(2) * 3.6, sx = 1 - m * 0.5 * (r(3) + 0.5), c = Math.cos(a), s = Math.sin(a), f = (p) => { const u = (p.x - l.w / 2) * sx + m * 0.85 * Math.sin(p.y * 1.5 + l.i * 2.1), w = p.y - 3 + m * 0.7 * Math.sin(p.x * 1.9 + l.i * 1.3); return [l.x + l.w / 2 + u * c - w * s, 3 + u * s + w * c + dy]; };
      l.s.forEach((S) => { const Q = S.map(f); Q.forEach(([a0, b0], i) => { if (i) { const [a1, b1] = Q[i - 1], d = Math.hypot(a0 - a1, b0 - b1) || 1, nx = (-(b0 - b1) / d) * R, ny = ((a0 - a1) / d) * R, o = put(a1 + nx, b1 + ny); put(a1 - nx, b1 - ny); put(a0 + nx, b0 + ny); put(a0 - nx, b0 - ny); if (first) idx.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); } const o = put(a0, b0); for (let j = 0; j < SIDES; j += 1) { const t = (j / SIDES) * Math.PI * 2; put(a0 + Math.cos(t) * R, b0 + Math.sin(t) * R); if (first) idx.push(o, o + 1 + j, o + 1 + ((j + 1) % SIDES)); } }); }); }); if (geo.attributes.position) geo.attributes.position.needsUpdate = true; };
  build(true)(neat); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx); const q = new THREE.Mesh(geo, mat.flat(color, { side: THREE.DoubleSide })); q.frustumCulled = false; let was = neat; const again = build(false);
  q.userData = { width: W * k, write(p) { q.visible = p > 0.001; geo.setDrawRange(0, Math.floor((idx.length / 3) * clamp(p)) * 3); }, mess(m) { const t = mix(neat, 1, clamp(m)); if (t !== was) { again(t); was = t; } } }; return q;
}

// ------------------------------------------------------------------ from round 7.4: he's married to Z
/** the key CTRL with a bow tie. Origin on the floor, 1.35 wide, 1.45 high */
export function ctrl() {
  const key = (t) => { const w = 1.35, h = 1.45, f = decal(w - 0.12, h - 0.12, (x, a, b) => { const k = Math.min(0.62, (cap("head") * (w - 0.4)) / em(t, "head")); print(x, t, a / 2, b / 2 + k / 2 - 0.2, k, { set: "head", color: PAL.black }); }, { ppu: 260 }); f.position.set(0, h / 2, 0.462); f.renderOrder = 1; const b = group(mesh(rbox(w, h, 0.9, 0.2, 5), mat.white(), at(0, h / 2)), f); return group(b); };
  const c = key("CTRL"), tie = new THREE.Group(), k = mat.black(), wing = (q) => { const p = new THREE.Shape(); p.moveTo(q * 0.05, 0.06); p.quadraticCurveTo(q * 0.26, 0.13, q * 0.4, 0.2); p.quadraticCurveTo(q * 0.46, 0, q * 0.4, -0.2); p.quadraticCurveTo(q * 0.26, -0.13, q * 0.05, -0.06); p.closePath(); return mesh(new THREE.ExtrudeGeometry(p, { depth: 0.08, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 10 }), k); }; tie.add(wing(-1), wing(1), mesh(rbox(0.17, 0.2, 0.2, 0.06, 4), k, at(0, 0, 0.06))); tie.position.set(0, 0.3, 0.5); c.children[0].add(tie);

  return c;
}
/** a snail's shell, about 2R wide, its spiral looks at +z. Origin in its middle */
export function shell(R = 1.35, m = mat.lav()) {
  const N = 150, M = 20, turns = 2.7, pos = [], idx = [];
  for (let i = 0; i <= N; i += 1) { const q = i / N, a = q * turns * Math.PI * 2 - 0.9, g = Math.exp(1.02 * (q * turns - turns)), r = 0.62 * R * g, t = 0.42 * R * g; for (let j = 0; j <= M; j += 1) { const b = (j / M) * Math.PI * 2, d = r + t * Math.cos(b); pos.push(Math.cos(a) * d, Math.sin(a) * d, t * 1.25 * Math.sin(b) + 0.3 * R * (1 - g)); if (i < N && j < M) { const o = i * (M + 1) + j; idx.push(o, o + M + 1, o + 1, o + 1, o + M + 1, o + M + 2); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); m.side = THREE.DoubleSide; const end = (turns * Math.PI * 2 - 0.9), lip = mesh(new THREE.SphereGeometry(0.42 * R, 24, 16), mat.black(), at(Math.cos(end) * 0.62 * R, Math.sin(end) * 0.62 * R)); lip.scale.set(0.98, 0.3, 1.22); lip.rotation.z = end; return group(mesh(g, m), lip);
}
/** the same box as rocketBox, but slow: a snail's shell instead of the rocket and two feelers in front. feel(T) moves them. 6 high, drives to +x */
export function snailBox() {
  const b = rocketBox({ back: null }), u = b.userData, s = shell(1.72), horns = [0.55, -0.55].map((z) => { const h = group(mesh(new THREE.CapsuleGeometry(0.07, 0.85, 4, 12), mat.black(), at(0, 0.45)), mesh(new THREE.SphereGeometry(0.17, 20, 14), mat.black(), at(0, 0.98))); h.position.set(2.0, -0.85, z); u.load.add(h); return h; });
  s.scale.x = -1; s.rotation.z = -0.55; s.position.set(-0.35, 0, 0); s.position.y = -0.9 - new THREE.Box3().setFromObject(s).min.y; u.load.add(s); const sh = blob(3.0, 2.0, 0.36); sh.position.set(-0.45, -0.765, 0); sh.material.polygonOffset = false; u.load.add(sh);
  u.shell = s; u.feel = (T) => horns.forEach((h, i) => { h.rotation.z = -0.35 + 0.14 * Math.sin(T * 1.7 + i * 1.3); }); return b;
}
/** An air conditioner as big as a bus: white, long and round, a louvre at the bottom, and one small closed flap on the right with light behind it. No brand.
 *  Origin in the middle of its back, so it hangs on a wall at z = 0; 8 wide, 2.2 high, 1.9 deep.
 *  const a = airCon(), u = a.userData;  u.glow(p) = the light behind the flap, 0 to 1;  u.lift(p) = the flap opens upwards, 1 = all the way;  u.louvre(p) = 0 shut, 1 open. FLAP = where the flap's middle is */
export const FLAP = [2.75, -0.12, 1.98];
export function airCon() {
  const w = 8, h = 2.2, d = 1.9, white = mat.white({ color: "#FBF8FA", roughness: 0.45 }), grey = mat.flat("#CFC4C8"), dark = mat.solid("#4A4048", { roughness: 0.8 }), g = group(mesh(rbox(w, h, d, 0.62, 10), white, at(0, 0, d / 2)));
  // the seam of the front panel, the slot at the bottom and its slats
  g.add(mesh(rbox(w - 1.1, 0.035, 0.05, 0.015, 2), grey, at(0, -0.52, d - 0.005)), mesh(rbox(w - 1.5, 0.34, 0.2, 0.1, 4), dark, at(0, -0.79, d - 0.12)));
  const slats = [0, 1].map((i) => { const s = mesh(rbox(w - 1.62, 0.13, 0.05, 0.02, 2), white); s.position.set(0, -0.72 - 0.15 * i, d - 0.0); g.add(s); return s; });
  // the small flap: a dark gap round it, a light behind it, a soft shine over it
  const [fx, fy] = FLAP, gold = new THREE.Color("#FFB84D"), off = new THREE.Color("#B9ABB1"), gm = mat.flat("#B9ABB1"), gap = mesh(rbox(1.16, 0.76, 0.06, 0.2, 5), gm, at(fx, fy, d)), hinge = new THREE.Group(), flap = mesh(rbox(1.04, 0.64, 0.1, 0.16, 5), white, at(0, -0.32, 0.03)); hinge.position.set(fx, fy + 0.32, d + 0.03); hinge.add(flap, mesh(rbox(0.3, 0.07, 0.06, 0.03, 3), grey, at(0, -0.55, 0.09)));
  const halo = decal(4.2, 3.2, (x, a, b) => { x.save(); x.translate(a / 2, b / 2); x.scale(1, b / a); const q = x.createRadialGradient(0, 0, 0.2, 0, 0, a / 2); q.addColorStop(0, "rgba(255,190,90,.85)"); q.addColorStop(0.35, "rgba(255,190,90,.35)"); q.addColorStop(1, "rgba(255,190,90,0)"); x.fillStyle = q; x.fillRect(-a, -a, 2 * a, 2 * a); x.restore(); }, { ppu: 60 }); halo.position.set(fx, fy, d + 0.05); halo.material.transparent = true; halo.material.depthWrite = false; halo.renderOrder = 2; hinge.children.forEach((m) => { m.renderOrder = 4; });
  g.add(gap, hinge, halo); g.userData = { glow(p) { gm.color.copy(off).lerp(gold, clamp(p * 1.4)); halo.visible = p > 0.01; halo.material.opacity = 0.9 * p; }, lift(p) { hinge.rotation.x = -1.9 * p; }, louvre(p) { slats.forEach((s) => { s.rotation.x = -1.1 * p; }); } }; g.userData.glow(0); return g;
}
/** a window with a thin curtain that breathes: run(T, wind). Origin at the bottom, in the middle; it hangs on a wall at z = 0 */
export function windowWith(w = 2.0, h = 2.3) {
  const frame = mat.white(), n = 34, geo = new THREE.PlaneGeometry(w * 0.62, h + 0.1, n, 10), p = geo.attributes.position, home = Float32Array.from(p.array), pane = decal(w, h, (x, a, b) => { const q = x.createLinearGradient(0, 0, 0, b); q.addColorStop(0, "#8F7BA8"); q.addColorStop(1, "#E3C4B8"); x.fillStyle = q; x.fillRect(0, 0, a, b); }, { ppu: 60 }); pane.position.set(0, h / 2, 0.03);
  const cloth = mesh(geo, mat.solid("#FFFDFB", { side: THREE.DoubleSide, roughness: 0.9 }), at(-w * 0.24, h / 2 + 0.02, 0.36)), bar = (a, b, x, y) => mesh(rbox(a, b, 0.24, 0.05, 3), frame, at(x, y, 0.1));
  const g = group(pane, bar(w + 0.3, 0.16, 0, h), bar(w + 0.5, 0.18, 0, 0), bar(0.16, h, -w / 2, h / 2), bar(0.16, h, w / 2, h / 2), bar(0.09, h, 0, h / 2), mesh(new THREE.CapsuleGeometry(0.055, w + 0.5, 4, 12).rotateZ(Math.PI / 2), mat.black(), at(0, h + 0.14, 0.36)), cloth);
  g.userData = { run(T, wind = 1) { for (let i = 0; i < p.count; i += 1) { const x = home[i * 3], y = home[i * 3 + 1], v = 0.5 - y / (h + 0.1); p.setXYZ(i, x + v * v * wind * (0.16 + 0.12 * Math.sin(T * 1.3)), y + 0.05 * v * v * wind * Math.sin(T * 1.3), 0.09 * Math.sin(x * 17) + v * v * wind * (0.25 + 0.18 * Math.sin(T * 1.3 - v * 1.5))); } p.needsUpdate = true; geo.computeVertexNormals(); } }; return g;
}
