// Shared kit for the "AI vs AI" films: palette, time functions, studio, 3D letters.
// Every value on screen is a pure function of time, so any frame can render on its own.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import GLYPHS from "./glyphs.json";

export { THREE, RoundedBoxGeometry };

// 60-30-10: black and white (one colour) 60, UXplained Lavender 30, UXplained Brick 10.
export const PAL = { black: "#0B090B", white: "#FFFFFF", lav: "#A98CC7", brick: "#A84F49", cream: "#F7E8D5" };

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

// ------------------------------------------------------------------ frame: 1 unit = 100 px at z = 0
export const W = 1080, H = 1920, FOV = 30;
export const CAM_Z = H / 200 / Math.tan((FOV * Math.PI) / 360);
export const SHIFT = 300; // lens shift: the world origin sits at px (540, 660), mid-way in the area apps leave clear
export const px = (x, y) => [(x - W / 2) / 100, (H / 2 - SHIFT - y) / 100];
export function camera(shift = SHIFT) {
  const c = new THREE.PerspectiveCamera(FOV, W / H, 0.5, 260);
  c.setViewOffset(W, H, 0, shift, W, H);
  c.position.set(0, 0, CAM_Z);
  return c;
}

// ------------------------------------------------------------------ materials
export const mat = {
  gloss: (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.34, clearcoat: 0.85, clearcoatRoughness: 0.16, ...o }),
  satin: (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, ...o }),
  matte: (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.92, ...o }),
  chrome: (o = {}) => new THREE.MeshStandardMaterial({ color: "#F1EFF3", metalness: 1, roughness: 0.1, ...o }),
  flat: (color, o = {}) => new THREE.MeshBasicMaterial({ color, toneMapped: false, ...o }),
};

// ------------------------------------------------------------------ geometry helpers
export const rbox = (w, h, d, r = 0.2, s = 5) => new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2, h / 2, d / 2) * 0.999);
export function mesh(geo, material, { x = 0, y = 0, z = 0, cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
export function group(...kids) { const g = new THREE.Group(); kids.forEach((k) => k && g.add(k)); return g; }
export function roundRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2);
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
/** speech bubble outline with one soft tail. side: -1 left, 1 right */
export function bubbleShape(w, h, r, side = -1, tail = 0.62) {
  const s = new THREE.Shape(), x = w / 2, y = h / 2; r = Math.min(r, x, y);
  const m = side; // draw for a left tail, mirror for right
  const P = (a, b) => [a * -m, b];
  const pts = [];
  const arc = (cx, cy, a0, a1, n = 14) => { for (let i = 0; i <= n; i += 1) { const a = a0 + ((a1 - a0) * i) / n; pts.push(P(cx + r * Math.cos(a), cy + r * Math.sin(a))); } };
  arc(x - r, -y + r, -Math.PI / 2, 0); arc(x - r, y - r, 0, Math.PI / 2); arc(-x + r, y - r, Math.PI / 2, Math.PI);
  arc(-x + r, -y + r, Math.PI, Math.PI * 1.2, 5);
  const bx = -x + r * 0.55;
  const q = (x0, y0, cx, cy, x1, y1, n = 8) => { for (let i = 1; i <= n; i += 1) { const u = i / n, v = 1 - u; pts.push(P(v * v * x0 + 2 * v * u * cx + u * u * x1, v * v * y0 + 2 * v * u * cy + u * u * y1)); } };
  const last = pts[pts.length - 1], lx = last[0] * -m, ly = last[1];
  q(lx, ly, -x + r * 0.32, -y - tail * 0.55, -x + r * 0.02, -y - tail);
  q(-x + r * 0.02, -y - tail, bx + tail * 0.7, -y - tail * 0.82, bx + tail * 1.5, -y);
  if (m === 1) pts.reverse();
  s.setFromPoints(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  s.closePath();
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
export const flatShape = (shapes, curve = 10) => new THREE.ShapeGeometry(shapes, curve);

// ------------------------------------------------------------------ letters
const CAP = 0.729;
const shapeCache = new Map();
export function glyphShapes(ch, set = "wide") {
  const key = set + ch;
  if (!shapeCache.has(key)) {
    const g = GLYPHS[set][ch] || GLYPHS.text[ch];
    if (!g) throw new Error("no glyph " + key);
    const sp = new THREE.ShapePath();
    g.p.forEach((c) => {
      if (c[0] === "M") sp.moveTo(c[1], c[2]);
      else if (c[0] === "L") sp.lineTo(c[1], c[2]);
      else if (c[0] === "Q") sp.quadraticCurveTo(c[1], c[2], c[3], c[4]);
      else if (c[0] === "C") sp.bezierCurveTo(c[1], c[2], c[3], c[4], c[5], c[6]);
    });
    shapeCache.set(key, { shapes: sp.toShapes(false), w: g.w });
  }
  return shapeCache.get(key);
}
const letterGeo = new Map();
function letterGeometry(ch, set, depth, bevel, curve) {
  const key = [ch, set, depth, bevel, curve].join("|");
  if (!letterGeo.has(key)) {
    const { shapes, w } = glyphShapes(ch, set);
    let g = null;
    if (shapes.length) {
      g = depth > 0 ? extrude(shapes, { depth, bevel, seg: 3, curve, crease: 0.6 }) : flatShape(shapes, curve);
      g.translate(-w / 2, -CAP / 2, 0); // pivot = centre of the letter
    }
    letterGeo.set(key, { g, w });
  }
  return letterGeo.get(key);
}
/**
 * Text as separate letter meshes, each pivoting on its own centre.
 * size = cap height in units; depth/bevel in units (0 depth = flat).
 */
export function text3(str, material, { size = 1, depth = 0, bevel = 0, set = "wide", track = 0, align = "center", curve = 8, cast = depth > 0 } = {}) {
  const em = size / CAP, g = new THREE.Group(), letters = [];
  let x = 0;
  [...str].forEach((ch) => {
    const { g: geo, w } = letterGeometry(ch, set, depth / em, bevel / em, curve);
    if (geo) {
      const m = mesh(geo, material, { cast, receive: depth > 0 });
      m.scale.setScalar(em);
      const holder = new THREE.Group();
      holder.add(m); holder.position.x = x + (w * em) / 2;
      holder.userData = { x0: holder.position.x, w: w * em, ch };
      g.add(holder); letters.push(holder);
    }
    x += w * em + track;
  });
  const total = x - track, off = align === "center" ? -total / 2 : align === "right" ? -total : 0;
  letters.forEach((l) => { l.position.x += off; l.userData.x0 = l.position.x; });
  g.userData = { letters, width: total };
  return g;
}

// ------------------------------------------------------------------ studio
function envMap(renderer, kind) {
  const s = new THREE.Scene();
  const dark = kind === "dark";
  s.add(new THREE.Mesh(new THREE.BoxGeometry(60, 60, 60), new THREE.MeshBasicMaterial({ color: dark ? 0x060506 : 0x9a969b, side: THREE.BackSide })));
  const soft = (w, h, x, y, z, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  };
  if (dark) {
    soft(16, 5, 0, 24, 8, 9); soft(5, 26, -26, 4, 6, 6); soft(4, 26, 26, 2, 2, 5); soft(22, 1.4, 0, -14, 24, 1.2);
  } else {
    soft(30, 22, 0, 27, 6, 5.5); soft(8, 34, -27, 4, 10, 4.2); soft(8, 34, 27, 0, 6, 2.6); soft(40, 6, 0, 6, 28, 1.6);
    const blk = (w, h, x, y, z) => soft(w, h, x, y, z, 0.012);
    blk(7, 40, -14, 0, 27); blk(7, 40, 15, 0, 26); blk(60, 5, 0, -9, 26);
  }
  const p = new THREE.PMREMGenerator(renderer);
  const tex = p.fromScene(s, 0.02).texture;
  p.dispose();
  return tex;
}

/** a horizon and two dark strips: the reflections that make metal look like metal */
function chromeEnv(renderer) {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 0, 512);
  [[0, "#8a878c"], [0.3, "#c9c6cb"], [0.44, "#ffffff"], [0.492, "#ffffff"], [0.504, "#0b090b"], [0.532, "#171317"], [0.575, "#7d797f"], [0.66, "#dedbe0"], [0.8, "#a19da3"], [1, "#5f5a60"]].forEach(([o, k]) => g.addColorStop(o, k));
  x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  const strip = (u, w, col) => { const s = x.createLinearGradient((u - w) * 1024, 0, (u + w) * 1024, 0); s.addColorStop(0, "rgba(11,9,11,0)"); s.addColorStop(0.35, col); s.addColorStop(0.65, col); s.addColorStop(1, "rgba(11,9,11,0)"); x.fillStyle = s; x.fillRect((u - w) * 1024, 60, 2 * w * 1024, 360); };
  strip(0.655, 0.03, "rgba(11,9,11,0.95)"); strip(0.86, 0.035, "rgba(11,9,11,0.9)"); strip(0.3, 0.06, "rgba(11,9,11,0.8)"); strip(0.1, 0.05, "rgba(11,9,11,0.8)");
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const p = new THREE.PMREMGenerator(renderer), e = p.fromEquirectangular(t).texture; p.dispose();
  return e;
}
/** give every metal part of an object the chrome reflections */
export function chromed(obj, stage, k = 1.15) {
  obj.traverse((o) => { if (o.material && o.material.metalness === 1) { o.material.envMap = stage.env.chrome; o.material.envMapIntensity = k; } });
  return obj;
}

export class Stage {
  constructor(canvas, pr = 1) {
    this.pr = pr;
    this.out = canvas; this.out.width = W * pr; this.out.height = H * pr;
    this.ctx = canvas.getContext("2d", { alpha: false });
    this.gl = document.createElement("canvas");
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas: this.gl, antialias: true, alpha: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }));
    r.setPixelRatio(pr); r.setSize(W, H, false);
    r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.VSMShadowMap;
    this.env = { light: envMap(r, "light"), dark: envMap(r, "dark"), chrome: chromeEnv(r) };
  }
  /** average n renders across the shutter (true motion blur), then show the frame. update(d) sets the scene d film seconds away */
  draw(scene, cam, update, n = 1, shutter = 1 / 55) {
    // shadows cost as much as the picture and are soft already: a blurred frame redraws them twice, not on every pass
    const sm = this.renderer.shadowMap, hold = n > 4 ? Math.ceil(n / 2) : n; sm.autoUpdate = false;
    for (let i = 0; i < n; i += 1) {
      update(n === 1 ? 0 : ((i + 0.5) / n - 0.5) * shutter);
      if (i % hold === 0) sm.needsUpdate = true;
      this.renderer.render(scene, cam);
      this.ctx.globalAlpha = 1 / (i + 1);
      this.ctx.drawImage(this.gl, 0, 0);
    }
    this.ctx.globalAlpha = 1;
  }
}
/** daylight studio: key light with soft shadows, sky fill */
export function lightRig(scene, stage, { env = "light", envI = 0.95, key = 2.2, dir = [-7, 15, 13], fill = 0.95, area = 13, map = 1024, soft = 9, target = [0, 0, 0] } = {}) {
  scene.environment = stage.env[env]; scene.environmentIntensity = envI;
  const k = new THREE.DirectionalLight("#ffffff", key);
  k.position.set(dir[0] + target[0], dir[1] + target[1], dir[2] + target[2]); k.target.position.set(...target);
  k.castShadow = true; k.shadow.mapSize.set(map, map); k.shadow.radius = soft; k.shadow.blurSamples = 14; k.shadow.bias = -0.0004; k.shadow.normalBias = 0.05;
  Object.assign(k.shadow.camera, { left: -area, right: area, top: area, bottom: -area, near: 0.5, far: 80 });
  const h = new THREE.HemisphereLight("#ffffff", env === "dark" ? "#000000" : "#E9DDD2", fill);
  scene.add(k, k.target, h);
  return { key: k, hemi: h };
}
/** two back lights that draw an edge on black objects standing on black */
export function rims(scene, a = "#FFFFFF", b = PAL.lav) {
  const l = new THREE.DirectionalLight(a, 0), r = new THREE.DirectionalLight(b, 0);
  l.position.set(-9, 7, -8); r.position.set(9, 5, -8); scene.add(l, r);
  return { set: (v) => { l.intensity = v; r.intensity = v * 1.2; } };
}
export function shadowPlane(scene, { y = 0, wall = false, z = 0, opacity = 0.2, size = 120 } = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShadowMaterial({ opacity, color: "#1a0f16", depthWrite: false }));
  if (wall) m.position.z = z; else { m.rotation.x = -Math.PI / 2; m.position.y = y; }
  m.receiveShadow = true; scene.add(m);
  return m;
}

/** soft radial glow behind things on dark sets */
export function glow(scene, color, size = 14, z = -8) {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (let i = 0; i <= 10; i += 1) { const u = i / 10; g.addColorStop(u, `rgba(255,255,255,${Math.pow(1 - u, 2.2).toFixed(4)})`); }
  x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ color, map: new THREE.CanvasTexture(c), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, dithering: true, blending: THREE.AdditiveBlending }));
  m.position.z = z; scene.add(m);
  return m;
}
/** thin expanding ring (shockwave) facing the camera or lying on the floor */
export function shock(scene, color, { flat = false, w = 0.05 } = {}) {
  const m = new THREE.Mesh(new THREE.RingGeometry(1 - w, 1, 200), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
  if (flat) m.rotation.x = -Math.PI / 2;
  scene.add(m);
  m.userData.run = (t, t0, dur, r0, r1, o = 0.9) => {
    const p = seg(t, t0, t0 + dur, E.outX);
    m.visible = t >= t0 && t < t0 + dur;
    m.scale.setScalar(mix(r0, r1, p)); m.material.opacity = o * (1 - seg(t, t0, t0 + dur, E.in2));
  };
  return m;
}
/** a burst of small solids; pure function of time since the hit */
export function burst(scene, material, n, seed, { size = 0.16, speed = 9, up = 0, gravity = 6, spread = [1, 1, 0.8], life = 1.3 } = {}) {
  const im = new THREE.InstancedMesh(rbox(size, size, size, size * 0.2, 2), material, n), r = rng(seed), P = [];
  for (let i = 0; i < n; i += 1) {
    const a = r() * Math.PI * 2, b = Math.acos(2 * r() - 1), v = speed * (0.45 + 0.75 * r());
    P.push({ v: [Math.sin(b) * Math.cos(a) * v * spread[0], Math.sin(b) * Math.sin(a) * v * spread[1] + up, Math.cos(b) * v * spread[2]], q: [r() * 9, r() * 9], s: 0.5 + r() * 1.1, l: life * (0.6 + 0.4 * r()) });
  }
  im.castShadow = true; im.frustumCulled = false; scene.add(im);
  const o = new THREE.Object3D();
  im.userData.run = (t, t0, at = [0, 0, 0]) => {
    const x = t - t0; im.visible = x >= 0 && x < life;
    if (!im.visible) return;
    P.forEach((p, i) => {
      const k = (1 - Math.exp(-3.2 * x)) / 3.2;
      o.position.set(at[0] + p.v[0] * k, at[1] + p.v[1] * k - 0.5 * gravity * x * x, at[2] + p.v[2] * k);
      o.rotation.set(p.q[0] * x, p.q[1] * x, 0);
      o.scale.setScalar(p.s * clamp((p.l - x) / 0.35)); o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    });
    im.instanceMatrix.needsUpdate = true;
  };
  return im;
}
/** colour lerp that writes into a target */
const _a = new THREE.Color(), _b = new THREE.Color();
export const tint = (target, from, to, p) => target.copy(_a.set(from)).lerp(_b.set(to), clamp(p));

/**
 * The arena: a lavender court with white lines, seen under every daylight scene.
 * Lavender is the 30 of 60-30-10; the wall behind stays white. The floor is unlit so it
 * shows the exact brand colour; shadows are laid over it.
 */
export function court(scene, { y = 0, back = -13, color = PAL.lav, w = 0.16, shade = 0.3, num = "1.1", numZ = 17.2, numSize = 2.7, stretch = 2.3, half = null } = {}) {
  const g = new THREE.Group(); g.position.y = y; scene.add(g);
  const add = (geo, m, x, z, h, o) => { const q = new THREE.Mesh(geo, m); q.rotation.x = -Math.PI / 2; q.position.set(x, h, z); q.renderOrder = o; g.add(q); return q; };
  const fm = mat.flat(color), lm = mat.flat(PAL.white, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  add(new THREE.PlaneGeometry(240, 90), fm, 0, back + 45, 0, 0);
  const hm = half && mat.flat(half, { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), hp = half && add(new THREE.PlaneGeometry(240, 90), hm, -120, back + 45, 0.002, 0.5);
  add(new THREE.RingGeometry(4.6 - w, 4.6, 128), lm, 0, 0, 0.004, 1);
  add(new THREE.PlaneGeometry(w, -back - 4.6), lm, 0, (back - 4.6) / 2, 0.004, 1); add(new THREE.PlaneGeometry(200, w), lm, 0, back + 0.9, 0.004, 1);
  const sh = new THREE.ShadowMaterial({ opacity: shade, color: "#25142f", depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const sp = add(new THREE.PlaneGeometry(240, 90), sh, 0, back + 45, 0.008, 2); sp.receiveShadow = true;
  const nm = mat.flat(PAL.white, { transparent: true, opacity: 0.2, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  if (num) { const n = text3(num, nm, { size: numSize, set: "slim", track: 0.1 }); n.rotation.x = -Math.PI / 2; n.scale.y = stretch; n.position.set(0, 0.004, numZ); n.traverse((o) => { o.renderOrder = 1; }); g.add(n); }
  g.userData = { floor: fm, lines: lm, shadow: sh, num: nm, half: hm, split: (x) => { hp.position.x = x - 120; } };
  return g;
}
/** a name as a standing sign: extruded letters on the floor */
export function sign(str, color = PAL.black, size = 0.5) {
  const g = text3(str, mat.gloss(color, { roughness: 0.4 }), { size, depth: 0.2, bevel: 0.025, set: "text", track: 0.03 });
  return g;
}
/** a name painted on the court */
export function painted(str, size = 0.8, color = PAL.white, set = "mid") {
  const t = text3(str, mat.flat(color, { polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), { size, set, track: 0.05 }); t.rotation.x = -Math.PI / 2;
  return group(t);
}

/** closed outline -> n points, evenly spaced, clockwise from the top centre (so any two outlines can morph) */
export function outline(points, n = 140) {
  let P = points.map((p) => new THREE.Vector2(p.x, p.y)); if (P[0].distanceTo(P[P.length - 1]) < 1e-5) P.pop();
  if (THREE.ShapeUtils.area(P) > 0) P.reverse();
  const cx = P.reduce((a, p) => a + p.x, 0) / P.length, top = Math.max(...P.map((p) => p.y)); let best = 0, bd = 1e9;
  P.forEach((p, i) => { const d = Math.abs(p.x - cx) + 3 * (top - p.y); if (d < bd) { bd = d; best = i; } });
  P = P.slice(best).concat(P.slice(0, best)); P.push(P[0].clone());
  const L = [0]; for (let i = 1; i < P.length; i += 1) L.push(L[i - 1] + P[i].distanceTo(P[i - 1]));
  const out = []; let k = 0;
  for (let i = 0; i < n; i += 1) { const s = (L[L.length - 1] * i) / n; while (L[k + 1] < s) k += 1; out.push(P[k].clone().lerp(P[k + 1], (s - L[k]) / (L[k + 1] - L[k] || 1))); }
  return out;
}
