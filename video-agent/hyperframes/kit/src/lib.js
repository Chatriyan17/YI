// Shared kit for the "AI vs AI" films: palette, time functions, the 3D stage, letters, labels and cards.
// Every value on screen is a pure function of time, so any frame can render on its own.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import FONT from "./glyphs.json";

export { THREE, RoundedBoxGeometry };

// UXplained's palette, 60-30-10: Cream is the world (60), black and white draw everything on it (30),
// Lavender (the New AI, and whatever is being said) and Brick (you, the cursor) share the last 10
export const PAL = { bg: "#F7E8D5", line: "#E9D6BF", black: "#0B090B", white: "#FFFFFF", lav: "#A98CC7", brick: "#A84F49", grey: "#8E8580" };

// ------------------------------------------------------------------ time
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a, b, p) => a + (b - a) * p;
const io = (f) => (p) => (p < 0.5 ? f(p * 2) / 2 : 1 - f(2 - p * 2) / 2);
const pow = (n) => (p) => Math.pow(p, n);
const flip = (f) => (p) => 1 - f(1 - p);
export const E = {
  lin: (p) => p,
  in2: pow(2), out2: flip(pow(2)), io2: io(pow(2)),
  in3: pow(3), out3: flip(pow(3)), io3: io(pow(3)),
  in4: pow(4), out4: flip(pow(4)), io4: io(pow(4)),
  inX: (p) => (p <= 0 ? 0 : Math.pow(2, 10 * p - 10)),
  outX: (p) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p)),
  ioX: (p) => (p <= 0 ? 0 : p >= 1 ? 1 : p < 0.5 ? Math.pow(2, 20 * p - 10) / 2 : (2 - Math.pow(2, -20 * p + 10)) / 2),
  sine: (p) => 0.5 - Math.cos(Math.PI * p) / 2,
  back: (s = 1.7) => (p) => 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2),
};
/** eased 0..1 progress of t between a and b */
export const seg = (t, a, b, e = E.lin) => e(clamp((t - a) / (b - a)));
/** keyframes: kf(t, [t0, v0], [t1, v1, ease], ...) */
export function kf(t, ...k) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i += 1) {
    if (t < k[i][0]) return mix(k[i - 1][1], k[i][1], seg(t, k[i - 1][0], k[i][0], k[i][2] || E.lin));
  }
  return k[k.length - 1][1];
}
/** closed-form damped spring from 0 to 1, starting at t0. f = Hz, z = damping ratio */
export function spring(t, t0, f = 2.4, z = 0.5) {
  const x = t - t0;
  if (x <= 0) return 0;
  const w = 2 * Math.PI * f;
  const wd = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * x) * (Math.cos(wd * x) + ((z * w) / wd) * Math.sin(wd * x));
}
/** decaying wobble around 0, starting at t0 */
export const ring = (t, t0, amp = 1, f = 4, d = 7) => (t < t0 ? 0 : amp * Math.exp(-d * (t - t0)) * Math.sin(2 * Math.PI * f * (t - t0)));
/** landing squash: returns [xz, y] scale factors */
export function squash(t, t0, amp = 0.2, f = 3.4, d = 8) {
  if (t < t0) return [1, 1];
  const v = amp * Math.exp(-d * (t - t0)) * Math.cos(2 * Math.PI * f * (t - t0));
  return [1 + v * 0.6, 1 - v];
}
export const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let x = Math.imul(a ^ (a >>> 15), 1 | a); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
}
/** camera shake after an impact: a thud, not a rattle. One and a half swings, because a hard edge that jitters many times a second
 *  flickers, and more than three flashes a second can harm photosensitive viewers */
export function shake(t, t0, dur = 0.45, amp = 0.25) {
  if (t < t0 || t > t0 + dur) return [0, 0];
  const x = (t - t0) / dur, k = (1 - x) ** 2 * amp;
  return [0.55 * k * Math.sin(3 * Math.PI * x), k * Math.cos(3 * Math.PI * x)];
}

// ------------------------------------------------------------------ frame
export const W = 1080, H = 1920, FOV = 30;
export const SHIFT = 165; // lens shift: what the camera looks at sits at px (540, 795), the middle of the space between headline and caption
/** px per unit at a distance d from the camera */
export const pxAt = (d) => H / 2 / Math.tan((FOV * Math.PI) / 360) / d;
export function camera() {
  const c = new THREE.PerspectiveCamera(FOV, W / H, 0.3, 400);
  c.setViewOffset(W, H, 0, SHIFT, W, H);
  return c;
}

// ------------------------------------------------------------------ materials: soft matte bodies and flat print
export const mat = {
  black: (o = {}) => new THREE.MeshStandardMaterial({ color: "#1D191E", roughness: 0.6, ...o }),
  white: (o = {}) => new THREE.MeshStandardMaterial({ color: "#F3EFF2", roughness: 0.75, ...o }),
  lav: (o = {}) => new THREE.MeshStandardMaterial({ color: "#A083C2", roughness: 0.62, ...o }),
  brick: (o = {}) => new THREE.MeshStandardMaterial({ color: "#A5443D", roughness: 0.6, ...o }),
  solid: (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.65, ...o }),
  flat: (color, o = {}) => new THREE.MeshBasicMaterial({ color, ...o }),
  /** a company's own colour (or its picture, as map): a face that looks at the lens comes out exactly as given, edges still get light
   *  and shade. LIT and SHINE are what lights() does to such a face, measured; a third of the colour glows by itself */
  brand: (color, { map, glow = 0.35, ...o } = {}) => {
    const m = new THREE.MeshStandardMaterial({ roughness: 0.65, ...o }), c = new THREE.Color(color); if (map) { m.map = m.emissiveMap = map; }
    m.emissive.copy(c).multiplyScalar(glow); m.color.setRGB(...["r", "g", "b"].map((k, i) => (c[k] * (1 - glow) - (map ? 0 : SHINE)) / LIT[i])); return m;
  },
};
const LIT = [0.84, 0.808, 0.776], SHINE = 0.0086;

// ------------------------------------------------------------------ geometry helpers
export const rbox = (w, h, d, r = 0.2, s = 5) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2, h / 2, d / 2) * 0.999);
export function mesh(geo, material, { x = 0, y = 0, z = 0 } = {}) { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); return m; }
export function group(...kids) { const g = new THREE.Group(); kids.forEach((k) => k && g.add(k)); return g; }
export function roundRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
export function extrude(shapes, { depth = 0.5, bevel = 0.08, seg: bs = 4, curve = 10, crease = 0.7, offset = true } = {}) {
  const g = new THREE.ExtrudeGeometry(shapes, {
    depth: Math.max(0.001, depth - bevel * 2), bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel,
    bevelOffset: offset ? -bevel : 0, bevelSegments: bs, curveSegments: curve,
  });
  g.translate(0, 0, -(depth - bevel * 2) / 2);
  g.deleteAttribute("uv");
  return bevelNormals(g, crease);
}
/** Smooth bevels, dead-flat faces: a vertex next to a cap takes the cap's normal. */
function bevelNormals(geo, crease) {
  const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = p.count, F = [], map = new Map();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), min = Math.cos(crease);
  const key = (i) => `${Math.round(p.getX(i) * 5e3)},${Math.round(p.getY(i) * 5e3)},${Math.round(p.getZ(i) * 5e3)}`;
  for (let i = 0; i < n; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    const nn = c.clone().sub(b).cross(a.clone().sub(b)), area = nn.length(); nn.divideScalar(area || 1);
    const f = { n: nn, area, cap: Math.abs(nn.z) > 0.9995 }; F.push(f);
    for (let j = 0; j < 3; j += 1) { const k = key(i + j); if (!map.has(k)) map.set(k, []); map.get(k).push(f); }
  }
  const out = new Float32Array(n * 3), v = new THREE.Vector3();
  for (let i = 0; i < n; i += 1) {
    const f = F[Math.floor(i / 3)];
    if (f.cap || !f.area) v.copy(f.n);
    else {
      const near = map.get(key(i)), cap = near.find((q) => q.cap && q.n.dot(f.n) > min);
      if (cap) v.copy(cap.n);
      else { v.set(0, 0, 0); near.forEach((q) => { if (q.area && q.n.dot(f.n) > min) v.add(q.n); }); v.normalize(); }
    }
    out[i * 3] = v.x; out[i * 3 + 1] = v.y; out[i * 3 + 2] = v.z;
  }
  g.setAttribute("normal", new THREE.BufferAttribute(out, 3));
  return g;
}

// ------------------------------------------------------------------ letters: "head" (Gantari Black) and "mono" (JetBrains Mono Bold)
export const cap = (set) => FONT[set].cap;
const glyph = (ch, set) => { const g = FONT[set].g[ch]; if (!g) throw new Error(`no letter "${ch}" in ${set}`); return g; };
/** width of a line of text in em */
export const em = (str, set = "head", track = 0) => [...str].reduce((a, c) => a + glyph(c, set).w + track, -track);
const paths = new Map();
function path2d(ch, set) {
  const k = set + ch; if (paths.has(k)) return paths.get(k);
  const p = new Path2D();
  glyph(ch, set).p.forEach((c) => { if (c[0] === "M") p.moveTo(c[1], -c[2]); else if (c[0] === "L") p.lineTo(c[1], -c[2]); else if (c[0] === "Q") p.quadraticCurveTo(c[1], -c[2], c[3], -c[4]); else if (c[0] === "C") p.bezierCurveTo(c[1], -c[2], c[3], -c[4], c[5], -c[6]); else p.closePath(); });
  paths.set(k, p); return p;
}
/** prints text on a 2D canvas. y = baseline, h = height of the capitals; stroke thickens the letters (px) */
export function print(x, str, px, py, h, { set = "mono", color = PAL.white, align = "center", track = 0, stroke = 0 } = {}) {
  const s = h / FONT[set].cap, w = em(str, set, track) * s; let cx = px - (align === "center" ? w / 2 : align === "right" ? w : 0);
  x.save(); x.fillStyle = x.strokeStyle = color; x.lineJoin = "round"; x.lineWidth = stroke / s;
  for (const ch of str) { x.save(); x.translate(cx, py); x.scale(s, s); const p = path2d(ch, set); x.fill(p); if (stroke) x.stroke(p); x.restore(); cx += (glyph(ch, set).w + track) * s; }
  x.restore(); return w;
}
const shapeCache = new Map(), letterGeo = new Map();
export function glyphShapes(ch, set = "head") {
  const key = set + ch;
  if (!shapeCache.has(key)) {
    const g = glyph(ch, set), sp = new THREE.ShapePath();
    g.p.forEach((c) => { if (c[0] === "M") sp.moveTo(c[1], c[2]); else if (c[0] === "L") sp.lineTo(c[1], c[2]); else if (c[0] === "Q") sp.quadraticCurveTo(c[1], c[2], c[3], c[4]); else if (c[0] === "C") sp.bezierCurveTo(c[1], c[2], c[3], c[4], c[5], c[6]); });
    shapeCache.set(key, { shapes: sp.toShapes(false), w: g.w });
  }
  return shapeCache.get(key);
}
function letterGeometry(ch, set, depth, bevel, curve) {
  const key = [ch, set, depth.toFixed(4), bevel.toFixed(4), curve].join("|");
  if (!letterGeo.has(key)) {
    const { shapes, w } = glyphShapes(ch, set); let g = null;
    if (shapes.length) { g = depth > 0 ? extrude(shapes, { depth, bevel, seg: 3, curve, crease: 0.6 }) : new THREE.ShapeGeometry(shapes, curve); g.translate(-w / 2, -FONT[set].cap / 2, 0); }
    letterGeo.set(key, { g, w });
  }
  return letterGeo.get(key);
}
/** Text as separate solid letters, each turning on its own centre. size = height of the capitals in units */
export function text3(str, material, { size = 1, depth = 0.3, bevel = 0.03, set = "head", track = 0, align = "center", curve = 8 } = {}) {
  const k = size / FONT[set].cap, g = new THREE.Group(), letters = []; let x = 0;
  [...str].forEach((ch) => {
    const { g: geo, w } = letterGeometry(ch, set, depth / k, bevel / k, curve);
    if (geo) { const m = new THREE.Mesh(geo, material); m.scale.setScalar(k); const h = group(m); h.position.x = x + (w * k) / 2; h.userData = { w: w * k, ch, mesh: m }; g.add(h); letters.push(h); }
    x += w * k + track;
  });
  const total = x - track, off = align === "center" ? -total / 2 : align === "right" ? -total : 0;
  letters.forEach((l) => { l.position.x += off; l.userData.x0 = l.position.x; });
  g.userData = { letters, width: total };
  return g;
}

// ------------------------------------------------------------------ print: labels, cards, shadows
/** a canvas turned into a picture for the 3D scene. draw(ctx, w, h) works in units * ppu */
export function sheet(w, h, draw, ppu = 150) {
  const c = document.createElement("canvas"); c.width = Math.ceil(w * ppu); c.height = Math.ceil(h * ppu);
  const x = c.getContext("2d"); x.scale(ppu, ppu); draw(x, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true;
  return t;
}
export const rr = (x, a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, Math.min(r, w / 2, h / 2)); };
/** a picture on a flat plane, w x h units */
export function decal(w, h, draw, { ppu = 150, fog = true } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: sheet(w, h, draw, ppu), transparent: true, depthWrite: false, fog }));
  m.userData = { w, h }; return m;
}
/** the reel's small label: white capitals in a black pill with a white hairline. h = height of the pill in units */
export function label(str, { h = 0.62, fill = PAL.black, ink = PAL.white, edge = PAL.white, ppu = 170, r = 1 } = {}) {
  const c = h * 0.4, track = 0.06, pad = h * 0.52, w = em(str, "mono", track) * (c / cap("mono")) + pad * 2, e = h * 0.06, m = 0.04;
  const g = decal(w + m * 2, h + m * 2, (x) => { rr(x, m + e / 2, m + e / 2, w - e, h - e, (h / 2) * r); x.fillStyle = fill; x.fill(); x.lineWidth = e; x.strokeStyle = edge; x.stroke(); print(x, str, m + w / 2, m + h / 2 + c / 2, c, { color: ink, track }); }, { ppu });
  g.renderOrder = 20; g.userData.w = w; return g;
}
/** a white card with the reel's double outline. draw(ctx, w, h) prints on it */
export function card(w, h, r, draw, { ppu = 130, fill = PAL.white, edge = 0.1, rim = 0.09, gap = 0.09, depth = 0.12 } = {}) {
  const g = new THREE.Group(), out = edge + gap + rim;
  const back = new THREE.Mesh(new THREE.ExtrudeGeometry(roundRect(w + edge * 2, h + edge * 2, r + edge), { depth, bevelEnabled: false, curveSegments: 10 }), mat.flat(PAL.black)); back.position.z = -depth;
  const ring = roundRect(w + out * 2, h + out * 2, r + out); ring.holes.push(roundRect(w + (edge + gap) * 2, h + (edge + gap) * 2, r + edge + gap));
  const halo = new THREE.Mesh(new THREE.ShapeGeometry(ring, 10), mat.flat(PAL.black)); halo.position.z = -depth;
  const face = decal(w, h, (x, a, b) => { rr(x, 0, 0, a, b, r); x.fillStyle = fill; x.fill(); x.save(); x.clip(); if (draw) draw(x, a, b); x.restore(); }, { ppu }); face.position.z = 0.012; face.material.depthWrite = true; face.material.alphaTest = 0.4;
  g.add(back, halo, face); g.userData = { w, h, face, halo, back }; return g;
}
let blobTex;
/** a soft shadow on the floor under a thing */
export function blob(w, d = w * 0.5, opacity = 0.34) {
  if (!blobTex) { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 12; i += 1) { const u = i / 12; g.addColorStop(u, `rgba(60,34,38,${((1 - u * u) ** 2.2).toFixed(4)})`); } x.fillStyle = g; x.fillRect(0, 0, 128, 128); blobTex = new THREE.CanvasTexture(c); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.01; m.renderOrder = 1; m.userData = { o: opacity };
  /** height of the thing above the floor: the shadow spreads and fades */
  m.userData.lift = (y) => { const k = clamp(y / 5); m.scale.setScalar(1 + 0.5 * k); m.material.opacity = opacity * (1 - 0.85 * k); };
  return m;
}
/** turns flat things to the lens */
export const face = (o, cam) => { o.quaternion.copy(cam.quaternion); if (o.parent) { const q = new THREE.Quaternion(); o.parent.getWorldQuaternion(q); o.quaternion.premultiply(q.invert()); } };

// ------------------------------------------------------------------ the stage
export class Stage {
  constructor(canvas, pr = 1) {
    this.out = canvas; this.out.width = W * pr; this.out.height = H * pr; this.ctx = canvas.getContext("2d", { alpha: false });
    this.gl = document.createElement("canvas");
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas: this.gl, antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }));
    r.setPixelRatio(pr); r.setSize(W, H, false); r.toneMapping = THREE.NoToneMapping; r.localClippingEnabled = true; // a material with clippingPlanes is cut off there: things can rise out of the floor (step in round-5-1)
  }
  /** averages n pictures across the shutter (true motion blur). update(d) sets the scene d seconds away */
  draw(scene, cam, update, n = 1, shutter = 1 / 50) {
    for (let i = 0; i < n; i += 1) { update(n === 1 ? 0 : ((i + 0.5) / n - 0.5) * shutter); this.renderer.render(scene, cam); this.ctx.globalAlpha = 1 / (i + 1); this.ctx.drawImage(this.gl, 0, 0); }
    this.ctx.globalAlpha = 1;
  }
}
/** one soft key from the upper left, a cool-free fill, a faint edge from behind */
export function lights(scene) {
  const k = new THREE.DirectionalLight("#ffffff", 2.3), b = new THREE.DirectionalLight("#ffffff", 0.9), h = new THREE.HemisphereLight("#ffffff", "#d9c3b0", 1.55);
  k.position.set(-6, 11, 9); b.position.set(7, 6, -9); scene.add(k, b, h); return { k, b, h };
}

// ------------------------------------------------------------------ effects
/** thin ring that grows from a landing. flat = lies on the floor */
export function shock(color = PAL.white, { flat = true, w = 0.045 } = {}) {
  const m = new THREE.Mesh(new THREE.RingGeometry(1 - w, 1, 120), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
  if (flat) m.rotation.x = -Math.PI / 2; m.position.y = flat ? 0.02 : 0; m.renderOrder = 2;
  m.userData.run = (t, t0, { dur = 0.6, from = 0.4, to = 4, o = 0.95 } = {}) => { const p = seg(t, t0, t0 + dur, E.out4); m.visible = t >= t0 && t < t0 + dur; m.scale.setScalar(mix(from, to, p)); m.material.opacity = o * (1 - seg(t, t0 + dur * 0.35, t0 + dur)); };
  return m;
}
/** a burst of small solids from a landing: white, black, or a mix */
export function burst(n, seed, { size = 0.15, speed = 7, up = 3.5, gravity = 11, spread = [1, 0.7, 0.7], life = 1.1, colors = [PAL.white] } = {}) {
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(size, size, size), new THREE.MeshBasicMaterial({ color: "#ffffff" }), n), r = rng(seed), P = [], o = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i += 1) { const a = r() * Math.PI * 2, b = Math.acos(2 * r() - 1), v = speed * (0.4 + 0.8 * r()); P.push({ v: [Math.sin(b) * Math.cos(a) * v * spread[0], Math.abs(Math.cos(b)) * v * spread[1] + up * r(), Math.sin(b) * Math.sin(a) * v * spread[2]], q: [r() * 9, r() * 9], s: 0.35 + r() * 0.95, l: life * (0.55 + 0.45 * r()) }); im.setColorAt(i, c.set(colors[Math.floor(r() * colors.length)])); }
  im.frustumCulled = false; im.visible = false;
  im.userData.run = (t, t0, at = [0, 0, 0]) => {
    const x = t - t0; im.visible = x >= 0 && x < life; if (!im.visible) return; const k = (1 - Math.exp(-3 * x)) / 3;
    P.forEach((p, i) => { o.position.set(at[0] + p.v[0] * k, Math.max(0.05 - 9 * (at[1] < 0), at[1] + p.v[1] * k - 0.5 * gravity * x * x * 0.6), at[2] + p.v[2] * k); o.rotation.set(p.q[0] * x, p.q[1] * x, 0); o.scale.setScalar(p.s * clamp((p.l - x) / 0.3)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.instanceMatrix.needsUpdate = true;
  };
  return im;
}
/** hop from a to b: returns [x, y, z] at progress p, with height h */
export const arc = (p, a, b, h) => [mix(a[0], b[0], p), mix(a[1], b[1], p) + 4 * h * p * (1 - p), mix(a[2], b[2], p)];
const _a = new THREE.Color(), _b = new THREE.Color();
export const tint = (target, from, to, p) => target.copy(_a.set(from)).lerp(_b.set(to), clamp(p));

// ------------------------------------------------------------------ moves everything shares
/** scale of something that pops in at t0 (0 before), and out again at t1 */
export const pop = (t, t0, t1 = 1e9, dur = 0.26) => (t < t0 || t > t1 + 0.14 ? 0 : E.back(2.1)(clamp((t - t0) / dur)) * (1 - seg(t, t1, t1 + 0.14, E.in2)));
/** a thing that falls from height h and lands at t0: y above the ground, and s, how much taller (+) or flatter (-) it is */
export function drop(t, t0, h = 5, { fall = 0.32, bounce = 0.28, amp = 0.24 } = {}) {
  if (t < t0) return { y: h * (1 - clamp((t - t0 + fall) / fall) ** 2), s: 0.1 };
  const x = t - t0, b = clamp(x / 0.3); return { y: 4 * bounce * b * (1 - b), s: -amp * Math.exp(-8.5 * x) * Math.cos(2 * Math.PI * 3.3 * x) };
}
/** a hop from a to b between t0 and t1, height h: position, and s (stretch) */
export function hop(t, t0, t1, a, b, h = 1.5) { const p = seg(t, t0, t1), [x, y, z] = arc(p, a, b, h), k = t > t1 ? -0.22 * Math.exp(-9 * (t - t1)) * Math.cos(2 * Math.PI * 3.4 * (t - t1)) : t < t0 ? -0.16 * seg(t, t0 - 0.1, t0, E.out2) : 0.12 * Math.sin(Math.PI * p); return { x, y, z, s: k }; }
/** a small jump on the spot at t0 (a landing nearby shakes the floor) */
export const jolt = (t, t0, h = 0.35, dur = 0.34) => { const p = (t - t0) / dur; return p > 0 && p < 1 ? 4 * h * p * (1 - p) : 0; };
export const put = (o, x, y, z, s = 1, stretch = 0) => { o.position.set(x, y, z); o.scale.set(s * (1 - 0.5 * stretch), s * (1 + stretch), s * (1 - 0.5 * stretch)); };
/** faint lines on the floor, so the camera's travel can be felt */
export function floor(cx, cz, w = 60, l = 60, step = 6) {
  const p = [], z = 0.004; for (let x = -w / 2; x <= w / 2 + 0.01; x += step) p.push(cx + x, z, cz - l / 2, cx + x, z, cz + l / 2); for (let y = -l / 2; y <= l / 2 + 0.01; y += step) p.push(cx - w / 2, z, cz + y, cx + w / 2, z, cz + y);
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); return new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: PAL.line }));
}
/** scale and visibility in one: nothing is drawn while it has no size */
export const size = (o, s) => { o.visible = s > 0.002; o.scale.setScalar(Math.max(0.002, s)); return o; };

// ------------------------------------------------------------------ actors: a thing together with its shadow on the floor
/** actor(add, object, { k: its scale, sh: how wide its shadow is }). Every move takes the shadow along; show(false) hides both.
 *  Call one of at / drop / hop / walk for every picture while the thing is on stage */
export function actor(add, o, { k = 0.5, sh = 2.7, deep = 0.42, dz = 0.1 } = {}) {
  add(o); const s = add(blob(sh, sh * deep, 0.4)), A = { o, s, k, u: o.userData,
    show(v = true) { o.visible = s.visible = !!v; return !!v; },
    at(x, y, z, stretch = 0, scale = A.k) { put(o, x, y, z, scale, stretch); s.position.set(x, 0.012, z + dz); s.userData.lift(y); return A; },
    /** falls from h onto the spot and lands at t. Nobody sees it before that */
    drop(T, t, [x, y, z], h = 7, opt = {}) { const fall = opt.fall || 0.28, d = drop(T, t, h, { fall, ...opt }); A.show(T > t - fall); return A.at(x, y + d.y, z, d.s); },
    /** one jump from a to b, between t0 and t1, h high */
    hop(T, t0, t1, a, b, h = 1.4) { const q = hop(T, t0, t1, a, b, h); return A.at(q.x, q.y, q.z, q.s); },
    /** several jumps: [[lands at, [x, y, z], height], ...]. The first entry is where it starts */
    walk(T, stops, dur = 0.36) { const q = jumps(T, stops, dur); return A.at(q.x, q.y, q.z, q.s); },
    /** a turn to the lens and a little sway, so nothing ever stands quite still */
    sway(T, yaw = 0, phase = 0) { o.rotation.set(0, yaw + 0.1 * Math.sin(T * 1.7 + phase), 0.035 * Math.sin(T * 2.6 + phase)); return A; } };
  return A;
}
/** where something is on a walk of several jumps, see actor().walk: { x, y, z, s } */
export function jumps(T, stops, dur = 0.36) { let i = stops.length - 1; while (i > 0 && T < stops[i][0] - dur) i -= 1; const [t, b, h = 1.3] = stops[i]; return i ? hop(T, t - dur, t, stops[i - 1][1], b, h) : { x: b[0], y: b[1], z: b[2], s: 0 }; }
/** the letters of objects.js standing() fall into place one after the other, from t on. They start below the headline (h above their place) and grow while
 *  they fall, so nothing black ever crosses it */
export const rain = (w, T, t, h = 2.5, gap = 0.035) => { w.userData.letters.forEach((l, i) => { const a = t + i * gap, e = drop(T, a, h, { fall: 0.24, bounce: 0.12 }), g = seg(T, a - 0.24, a - 0.1, E.out2); l.visible = g > 0; l.position.y = e.y; l.scale.set(g, g * (1 + e.s * 0.8), g); }); };
/** scale of something that is stamped down at t: large, then right, with a small ring */
export const stamp = (T, t, from = 1.9) => { const p = seg(T, t - 0.1, t, E.in2); return p > 0 ? mix(from, 1, p) * (1 + (T > t ? -0.1 * Math.exp(-10 * (T - t)) * Math.cos(24 * (T - t)) : 0)) : 0; };
/** hides or shows many things at once, and says which it was */
export const show = (v, ...o) => { o.flat().forEach((x) => { x.visible = !!v; }); return !!v; };
