// The big things of this round. Each says in one line where its origin is and how to use it.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, burst, shock, text3, decal, print, rr, card, em, cap, blob } from "./lib.js";

const at = (x, y, z = 0) => ({ x, y, z });
export const WATER = "#CFC9E6"; // one calm, pale colour for everything wet

// ------------------------------------------------------------------ the tap
/** the shape of a drop, 1 wide and about 1.5 high, origin at its tip on top */
const dropGeo = () => { const P = []; for (let i = 0; i <= 34; i += 1) { const u = i / 34, a = u * Math.PI, y = -1.5 + 0.75 * (1 - Math.cos(a)); P.push(new THREE.Vector2(Math.max(0.0001, 0.5 * Math.sin(a) * Math.pow(Math.cos(a / 2), 0.62) * 1.32), y)); } return new THREE.LatheGeometry(P, 40); };
export const TAP = { mouth: 3.02, TOP: 4.55, big: 1.12 };
/**
 * A tap as tall as a house, white and soft, with a black cross handle. Origin on the floor, right below the spout; the body stands 2.05 to the right, TAP.TOP high.
 * Use: const tap = add(bigTap()); in update: tap.position.set(x, y, z); tap.userData.drip(T, [t1, t2]) = a drop as big as a car swells, hangs and LANDS at each second t
 *   drip(T, t, { floor: 0.4 })  lands at that height (on water, on a head) instead of on the floor
 *   hang(T, p, shiver)          one drop that stays up: p = how big (0 to 1), shiver = how much it trembles. After drip(), not together with it
 *   turn(a)                     the handle, in radians
 */
export function bigTap() {
  const white = mat.white({ roughness: 0.42, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.1 }), black = mat.black({ roughness: 0.45 }), g = new THREE.Group(), X = 2.05, tube = (pts, r, m = white, n = 60) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "centripetal"), n, r, 28), m), cyl = (r0, r1, h, x, y, m = white) => mesh(new THREE.CylinderGeometry(r0, r1, h, 48), m, at(x, y, 0)), ring = (r, k, x, y, m = white) => { const q = mesh(new THREE.TorusGeometry(r, k, 14, 48), m, at(x, y, 0)); q.rotation.x = Math.PI / 2; return q; };
  // the foot, the body, the spout
  g.add(cyl(0.92, 1.0, 0.26, X, 0.13), ring(0.9, 0.12, X, 0.27), cyl(0.5, 0.6, 2.5, X, 1.45), ring(0.55, 0.13, X, 0.75), mesh(new THREE.SphereGeometry(0.72, 40, 28), white, at(X, 2.62, 0)), cyl(0.42, 0.5, 0.5, X, 3.3), ring(0.44, 0.1, X, 3.5));
  g.add(tube([[X, 2.62, 0], [1.45, 2.8, 0], [1.0, 3.35, 0], [0.5, 3.72, 0], [0.1, 3.62, 0], [0, 3.35, 0], [0, 3.1, 0]], 0.36), cyl(0.44, 0.44, 0.3, 0, 3.17), ring(0.4, 0.07, 0, 3.03), mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.02, 40), mat.flat("#8B7F92"), at(0, 3.01, 0)));
  // the handle leans to the lens, so that you see the cross
  const lean = group(), handle = group(), arm = (a) => { const q = group(mesh(new THREE.CylinderGeometry(0.115, 0.15, 0.62, 20), black, at(0, 0.42, 0)), mesh(new THREE.SphereGeometry(0.23, 24, 18), black, at(0, 0.78, 0))); q.rotation.set(Math.PI / 2, 0, a, "ZXY"); return q; };
  [0, 1, 2, 3].forEach((i) => { const q = arm(0); const h = group(q); h.rotation.y = Math.PI / 4 + (i * Math.PI) / 2; handle.add(h); });
  handle.add(mesh(new THREE.SphereGeometry(0.3, 28, 20), black), mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.1, 32), white, at(0, 0.29, 0))); lean.add(handle, mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.5, 24), black, at(0, -0.3, 0))); lean.position.set(X, 3.98, 0); lean.rotation.x = 0.62; g.add(lean);
  // the drop, its ring and its splash
  const wet = new THREE.MeshStandardMaterial({ color: WATER, roughness: 0.18, emissive: new THREE.Color("#EDE9FA"), emissiveIntensity: 0.22 }), drop = mesh(dropGeo(), wet), glint = mesh(new THREE.SphereGeometry(0.075, 16, 12), mat.flat("#FFFFFF"), at(-0.2, -0.95, 0.37)); glint.scale.set(0.8, 1.7, 0.5); glint.rotation.z = -0.25; drop.add(glint); g.add(drop);
  const waves = [0, 1].map(() => { const s = shock("#FFFFFF", { w: 0.07 }); g.add(s); return s; }), spray = burst(16, 8, { size: 0.2, speed: 4.6, up: 3.6, life: 0.8, colors: ["#EFEBFA", WATER] }); spray.geometry = new THREE.SphereGeometry(0.12, 12, 10); g.add(spray);
  const u = g.userData = { drop, wet, handle, X,
    /** where the tip of the drop is, for something that watches it */
    turn(a) { handle.rotation.y = a; },
    hang(T, p, shiver = 0) { drop.visible = p > 0.01; const s = TAP.big * p, q = shiver * Math.sin(T * 31); drop.position.set(0.02 * q, TAP.mouth + 0.12, 0); drop.scale.set(s * (1 + 0.05 * q), s * (1 + 0.14 * p - 0.05 * q), s * (1 + 0.05 * q)); waves[0].visible = waves[1].visible = spray.visible = false; },
    drip(T, t, { floor = 0, swell = 1.5, fall = 0.4 } = {}) {
      const all = [].concat(t), next = all.find((q) => q > T), last = [...all].reverse().find((q) => q <= T); u.hang(T, 0);
      if (next !== undefined) { const go = next - fall, p = seg(T, last === undefined ? go - swell : Math.max(last + 0.12, go - swell), go, E.io2); if (T < go) u.hang(T, p, 0.5 * p ** 6); else { const q = (T - go) / fall, s = TAP.big, k = 0.2 * Math.sin(Math.PI * q); drop.visible = true; drop.position.set(0, mix(TAP.mouth + 0.12, floor + s * 1.3, q * q), 0); drop.scale.set(s * (1 - k * 0.5), s * (1 + k), s * (1 - k * 0.5)); } }
      if (last !== undefined) { waves.forEach((w, i) => { w.position.y = floor + 0.03; w.userData.run(T, last + 0.16 * i, { dur: 1.1, from: 0.5, to: i ? 3.2 : 5.2, o: 0.9 }); }); spray.userData.run(T, last, [0, floor + 0.15, 0]); }
      if (last !== undefined && T - last < 0.14) { const q = (T - last) / 0.14, s = TAP.big; drop.visible = true; drop.position.set(0, floor + s * mix(1.3, 0.12, q), 0); drop.scale.set(s * mix(1, 2.3, q), s * mix(0.87, 0.08, q), s * mix(1, 2.3, q)); } // it bursts
      return clamp(next === undefined ? 0 : 1 - (next - T) / swell);
    } };
  u.turn(0); u.hang(0, 0); return g;
}

// ------------------------------------------------------------------ water that carries things
/** calm water in one pale colour. waterAt(level, T, x, z, hits) = its height at a place; hits = [[second, x, z, strength]], each sends out one ring */
export const waterAt = (level, T, x, z, hits = []) => { let y = level + 0.045 * Math.sin(0.8 * x + 1.25 * T) + 0.04 * Math.sin(0.62 * z - 1.05 * T + 0.45 * x); for (const [t, a, b, k] of hits) { const q = T - t; if (q > 0 && q < 3.2) { const r = Math.hypot(x - a, z - b), w = (r - 5.2 * q) / 0.85; if (Math.abs(w) < 2.6) y += k * Math.exp(-w * w) * Math.exp(-0.75 * q); } } return y; };
/** the surface, from x0 to x1 and z0 to z1. run(T, level, hits, opacity) */
export function water(x0, x1, z0, z1, nx = 110, nz = 46) {
  const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, nx, nz); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, 0, (z0 + z1) / 2); const p = g.attributes.position, n = g.attributes.normal, m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: WATER, roughness: 0.5, transparent: true, emissive: new THREE.Color("#DAD4EE"), emissiveIntensity: 0.12 })); m.frustumCulled = false; m.renderOrder = -2;
  m.userData.run = (T, level, hits, o = 1) => { m.visible = o > 0.01; if (!m.visible) return; m.material.opacity = o; const now = hits.filter(([t]) => T > t && T < t + 3.2), row = nx + 1, dx = (x1 - x0) / nx, dz = (z1 - z0) / nz; for (let i = 0; i < p.count; i += 1) p.array[i * 3 + 1] = waterAt(level, T, p.array[i * 3], p.array[i * 3 + 2], now);
    for (let i = 0; i < p.count; i += 1) { const c = i % row, r = Math.floor(i / row), y = (k) => p.array[k * 3 + 1], a = (y(c < nx ? i + 1 : i) - y(c ? i - 1 : i)) / (dx * (c && c < nx ? 2 : 1)), b = (y(r < nz ? i + row : i) - y(r ? i - row : i)) / (dz * (r && r < nz ? 2 : 1)), l = Math.hypot(a, 1, b); n.array[i * 3] = -a / l; n.array[i * 3 + 1] = 1 / l; n.array[i * 3 + 2] = -b / l; } p.needsUpdate = n.needsUpdate = true; };
  return m;
}
/** the lid of a pot, upside down: it floats. 1.45 in radius. Origin on the water, things stand at y 0.14 */
export function potLid() { const V = (...p) => p.map(([a, b]) => new THREE.Vector2(a, b)), rim = mesh(new THREE.TorusGeometry(1.42, 0.085, 12, 64), mat.black(), at(0, 0.24, 0)); rim.rotation.x = Math.PI / 2; const ears = [-1, 1].map((s) => { const e = mesh(new THREE.TorusGeometry(0.24, 0.08, 10, 24), mat.black(), at(s * 1.55, 0.22, 0)); e.rotation.x = Math.PI / 2; return e; }); return group(mesh(new THREE.LatheGeometry(V([0.0001, -0.12], [0.9, -0.1], [1.3, 0.05], [1.44, 0.24], [1.36, 0.24], [1.2, 0.13], [0.0001, 0.12]), 64), mat.white({ side: THREE.DoubleSide })), rim, ...ears); }

// ------------------------------------------------------------------ the wall
export const WALL = { z: -3, d: 0.9, h: 5.4, front: -2.55, sill: 1.0 };
/**
 * The wall in two halves with morning behind it. Origin on the floor in the middle of the gap. set(g, T) = half the gap: 0.05 a coin, 0.4 a hand, 0.8 a person,
 * 1.35 a door, 2.3 a garage, 5 a gate. drop(p) lets the sill down that keeps the water in. day(o) fades the light behind it. left and right carry whatever hangs on the halves
 */
export function wall({ l = 17, r = 13 } = {}) {
  const g = new THREE.Group(), skin = () => mat.solid("#E4D9EA", { roughness: 0.85, emissive: new THREE.Color("#CDBBDC"), emissiveIntensity: 0.1 }), left = group(mesh(rbox(l, WALL.h, WALL.d, 0.14, 4), skin(), at(-l / 2, WALL.h / 2, 0))), right = group(mesh(rbox(r, WALL.h, WALL.d, 0.14, 4), skin(), at(r / 2, WALL.h / 2, 0))), sun = new THREE.Color(PAL.bg);
  const edge = (s) => mesh(new THREE.BoxGeometry(0.03, WALL.h - 0.3, WALL.d - 0.26), mat.flat("#FFF6EA"), at(s * 0.012, WALL.h / 2, 0)); left.add(edge(1)); right.add(edge(-1)); // the morning on the cut faces
  const skirt = (w, x) => mesh(rbox(w, 0.34, 0.2, 0.06, 2), mat.white(), at(x, 1.42, WALL.d / 2)); left.add(skirt(l - 0.3, -l / 2 - 0.1)); right.add(skirt(r - 0.3, r / 2 + 0.1));
  const sill = mesh(rbox(12, WALL.sill, 0.6, 0.1, 3), mat.white(), at(0, WALL.sill / 2, 0)), day = mesh(new THREE.PlaneGeometry(1, WALL.h - 0.1), new THREE.MeshBasicMaterial({ color: sun, fog: false, transparent: true }), at(0, WALL.h / 2 - 0.05, -1.5)); day.renderOrder = -3;
  // light on the water in front of the gap, wider the further it goes
  const N = 12, geo = new THREE.BufferGeometry(), pos = new Float32Array((N + 1) * 5 * 3), col = new Float32Array((N + 1) * 5 * 4), idx = []; for (let i = 0; i < N; i += 1) for (let j = 0; j < 4; j += 1) { const a = i * 5 + j; idx.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); } geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 4)); geo.setIndex(idx); const beam = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide })); beam.frustumCulled = false; beam.renderOrder = 0;
  g.add(left, right, sill, day, beam); g.position.z = WALL.z;
  g.userData = { left, right, sill, beam,
    set(v) { left.position.x = -v; right.position.x = v; day.scale.x = 2 * (v + 0.75); }, day(o) { day.material.opacity = o; day.visible = o > 0.01; }, drop(p) { sill.position.y = WALL.sill / 2 - 1.4 * p; sill.visible = p < 1; },
    /** height(x, z) = the water there, o = how bright */
    light(v, height, o = 1) { beam.visible = o > 0.01; for (let i = 0; i <= N; i += 1) { const u = i / N, z = 0.5 + 9 * u, w = v * (1 + 1.7 * u) + 0.12 + 0.9 * u; for (let j = 0; j < 5; j += 1) { const k = i * 5 + j, x = [-1.25, -0.85, 0, 0.85, 1.25][j] * w; pos[k * 3] = x; pos[k * 3 + 1] = height(x, z + WALL.z) + 0.035; pos[k * 3 + 2] = z; col[k * 4] = 1; col[k * 4 + 1] = 0.9; col[k * 4 + 2] = 0.72; col[k * 4 + 3] = o * (j % 4 ? 0.8 : 0) * (1 - u) ** 1.4; } } geo.attributes.position.needsUpdate = geo.attributes.color.needsUpdate = true; } };
  g.userData.set(0.05); return g;
}
/** a sign to hang on the wall, with a small arrow to its left. Origin in the middle */
export function plate(t, { w = 3.3, h = 0.86, arrow = true } = {}) { const f = decal(w - 0.1, h - 0.1, (x, a, b) => { const k = Math.min(0.4, ((a - (arrow ? 1.0 : 0.4)) * cap("head")) / em(t, "head")); print(x, t, a / 2 + (arrow ? 0.28 : 0), b / 2 + k / 2, k, { set: "head", color: PAL.black }); if (arrow) { x.strokeStyle = PAL.black; x.lineWidth = 0.1; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(0.62, b / 2); x.lineTo(0.24, b / 2); x.moveTo(0.4, b / 2 - 0.17); x.lineTo(0.23, b / 2); x.lineTo(0.4, b / 2 + 0.17); x.stroke(); } }, { ppu: 220 }); f.position.z = 0.112; f.renderOrder = 1; return group(mesh(rbox(w + 0.14, h + 0.14, 0.14, 0.14, 4), mat.black()), mesh(rbox(w, h, 0.18, 0.1, 4), mat.flat("#FFFFFF"), at(0, 0, 0.012)), f); }
/** the counter Old Computer sits at. Origin at the wall; it stands on TOP */
export const COUNTER = 1.62;
export function counter() { const g = group(mesh(rbox(2.7, 0.24, 1.7, 0.09, 3), mat.black(), at(0, COUNTER - 0.12, 0.75))); [-0.9, 0.9].forEach((x) => { const b = mesh(rbox(0.2, 0.2, 1.5, 0.05, 2), mat.black(), at(x, COUNTER - 0.62, 0.55)); b.rotation.x = -0.62; g.add(b); }); return g; }
/** a big round clock: hands at h o'clock. Origin in the middle */
export function wallClock(r = 0.8) { const f = decal(r * 1.8, r * 1.8, (x) => { x.translate(r * 0.9, r * 0.9); x.strokeStyle = PAL.black; x.lineCap = "round"; for (let i = 0; i < 12; i += 1) { x.lineWidth = i % 3 ? r * 0.045 : r * 0.1; const a = (i * Math.PI) / 6; x.beginPath(); x.moveTo(Math.sin(a) * r * 0.66, Math.cos(a) * r * 0.66); x.lineTo(Math.sin(a) * r * 0.78, Math.cos(a) * r * 0.78); x.stroke(); } }, { ppu: 240 }); f.position.z = 0.1; f.renderOrder = 1; const disc = (R, m, z, d = 0.16) => { const q = mesh(new THREE.CylinderGeometry(R, R, d, 56), m, at(0, 0, z)); q.rotation.x = Math.PI / 2; return q; }, hand = (l, w) => { const q = mesh(rbox(w, l, 0.05, 0.02, 2), mat.black(), at(0, l / 2 - 0.06, 0)); return group(q); }, h = hand(r * 0.5, r * 0.12), m = hand(r * 0.72, r * 0.085); h.position.z = 0.14; m.position.z = 0.17; const g = group(disc(r, mat.black(), 0), disc(r * 0.88, mat.flat("#FFFFFF"), 0.015), f, h, m, disc(r * 0.09, mat.brick(), 0.2, 0.06)); g.userData = { set(hour, min) { h.rotation.z = -((hour + min / 60) * Math.PI) / 6; m.rotation.z = (-min * Math.PI) / 30; } }; g.userData.set(3, 0); return g; }

// ------------------------------------------------------------------ what goes through the wall, and what comes back
/** Keyboard's crooked sentence: solid white letters that dance on a black board, 4.7 long. Origin in the middle. wobble(T) */
export function crooked(t, w = 4.7) { const h = 0.8, size = Math.min(0.42, ((w - 0.4) * cap("head")) / em(t, "head", 0.03)), row = text3(t, mat.flat("#FFFFFF"), { size, depth: 0.16, bevel: 0.02, track: 0.03 * size }), g = group(mesh(rbox(w, h, 0.4, 0.14, 4), mat.black()), row); row.position.z = 0.24; g.userData = { wobble(T) { row.userData.letters.forEach((l, i) => { l.position.y = 0.07 * Math.sin(i * 1.9 + T * 5); l.rotation.z = 0.22 * Math.sin(i * 2.7 + T * 3.4); }); } }; g.userData.wobble(0); return g; }
/** a big soft pillow, 3.1 wide, 2 deep. Origin at its underside. sag(p) = how much weight lies on it */
export function pillow(w = 3.1, d = 2.05, tone = "#FFFFFF") {
  const N = 26, side = (s) => { const g = new THREE.PlaneGeometry(2, 2, N, N), p = g.attributes.position; for (let i = 0; i < p.count; i += 1) { const u = p.getX(i), v = p.getY(i), c = 1 + 0.03 * (u * u * v * v) - 0.07 * (1 - Math.abs(u * v)), t = 0.62 * Math.pow(Math.max(0, (1 - u * u) * (1 - v * v)), 0.42); p.setXYZ(i, (u * c * w) / 2, s * t, (-v * c * d) / 2); } g.computeVertexNormals(); return mesh(g, new THREE.MeshStandardMaterial({ color: tone, roughness: 0.95, side: THREE.DoubleSide })); };
  const P = []; for (let i = 0; i < 80; i += 1) { const a = i / 20, k = Math.floor(a), f = (a - k) * 2 - 1, [u, v] = [[f, -1], [1, f], [-f, 1], [-1, -f]][k], c = 1 + 0.03 * (u * u * v * v) - 0.07 * (1 - Math.abs(u * v)); P.push(new THREE.Vector3((u * c * w) / 2, 0, (v * c * d) / 2)); } const pipe = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, true), 160, 0.06, 8, true), mat.lav()), b = group(side(1), side(-1), pipe); b.position.y = 0.5; const g = group(b);
  g.userData = { TOP: 1.0, sag(p) { b.scale.y = 1 - 0.3 * p; b.scale.x = b.scale.z = 1 + 0.05 * p; b.position.y = 0.5 - 0.15 * p; } }; return g;
}
/** the long paper with everything said tonight, newest line at the bottom. Origin at its torn upper end, it hangs down from there; it ends in the water. ink(0..1), lit(0..1) = the first word */
export function longPaper(lines, { w = 2.45, gap = 0.74, foot = 0.72 } = {}) {
  const L = lines.length * gap + 3.2, ROLL = 4.7, clip = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -foot), new THREE.Plane(new THREE.Vector3(0, -1, 0), ROLL)], sheet = (draw, z, o) => { const d = decal(w, L, draw, { ppu: 120 }); d.position.set(0, -L / 2, z); Object.assign(d.material, { clippingPlanes: clip, side: THREE.DoubleSide }); d.renderOrder = o; return d; }, tear = (x) => { x.beginPath(); x.moveTo(0, 0.2); for (let j = 1; j <= 14; j += 1) x.lineTo((w * j) / 14, j % 2 ? 0.04 : 0.2); x.lineTo(w, L); x.lineTo(0, L); x.closePath(); };
  const say = (color) => (x) => lines.forEach((t, i) => { const k = Math.min(i ? 0.26 : 0.34, ((w - 0.36) * cap("head")) / em(t, "head")); print(x, t, 0.18, 0.92 + i * gap, k, { set: "head", align: "left", color }); });
  const paper = sheet((x) => { tear(x); x.fillStyle = "#FFFFFF"; x.fill(); }, 0, 1); paper.material.alphaTest = 0.5; paper.material.depthWrite = true; const pale = sheet(say("#EFE9F1"), 0.012, 2), dark = sheet(say(PAL.black), 0.016, 3), k0 = Math.min(0.34, ((w - 0.36) * cap("head")) / em(lines[0], "head")), chip = sheet((x) => { rr(x, 0.08, 0.92 - k0 - 0.17, w - 0.16, k0 + 0.34, 0.13); x.fillStyle = PAL.lav; x.fill(); }, 0.014, 2.5), edge = sheet((x) => { tear(x); x.strokeStyle = "#B9A9BD"; x.lineWidth = 0.05; x.stroke(); }, 0.008, 1.5);
  const g = group(paper, edge, pale, chip, dark); g.userData = { L, ROLL, hang(p) { clip[0].constant = -mix(ROLL, foot, p); }, ink(p) { dark.material.opacity = p; pale.material.opacity = 1; }, lit(p) { chip.material.opacity = p; chip.visible = p > 0.01; } }; g.userData.lit(0); return g;
}
/** a tap drawn flat, for photos and little videos: cx, cy = below its spout, s = scale (it's about 3.4 wide and 4.6 high) */
export function drawTap(x, cx, cy, s, { body = "#FFFFFF", ink = PAL.black, drop = WATER } = {}) {
  x.save(); x.translate(cx, cy); x.scale(s, s); x.lineCap = x.lineJoin = "round"; const line = (c, w, f) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); f(); x.stroke(); }, both = (w, f) => { line(ink, w + 0.2, f); line(body, w, f); };
  line(ink, 0.24, () => { x.moveTo(2.05, -3.3); x.lineTo(2.05, -4.05); x.moveTo(1.2, -4.05); x.lineTo(2.9, -4.05); }); [1.2, 2.9, 2.05].forEach((a, i) => { x.fillStyle = ink; x.beginPath(); x.arc(a, i === 2 ? -4.1 : -4.05, 0.27, 0, 7); x.fill(); });
  both(0.72, () => { x.moveTo(0, -3.1); x.bezierCurveTo(0, -4.0, 1.1, -3.6, 1.35, -2.9); x.lineTo(2.05, -2.55); }); both(1.05, () => { x.moveTo(2.05, -3.0); x.lineTo(2.05, -0.5); }); both(0.3, () => { x.moveTo(1.2, -0.1); x.lineTo(2.9, -0.1); }); line(body, 0.7, () => { x.moveTo(1.4, -2.85); x.lineTo(2.05, -2.55); });
  x.fillStyle = drop; x.beginPath(); x.moveTo(0, -2.45); x.bezierCurveTo(0.12, -2.0, 0.42, -1.75, 0.42, -1.4); x.arc(0, -1.4, 0.42, 0, Math.PI); x.bezierCurveTo(-0.42, -1.75, -0.12, -2.0, 0, -2.45); x.fill(); x.restore();
}
/** your photo of the tap, as big as a garage door: 4.3 wide, 3.1 high, printed on white. Origin at its lower edge. ring(p) = the circle that closes round one part, 0 to 1 */
export const PHOTO = [4.3, 3.1], PART = [0.86, 1.98];
export function photo() {
  const [w, h] = PHOTO, b = group(mesh(rbox(w, h, 0.22, 0.1, 3), mat.flat("#FFFFFF"), at(0, h / 2, 0)), mesh(rbox(w + 0.1, h + 0.1, 0.18, 0.12, 3), mat.black(), at(0, h / 2, -0.03))), pic = decal(w - 0.3, h - 0.3, (x, a, c) => { rr(x, 0, 0, a, c, 0.08); x.fillStyle = "#7D6A93"; x.fill(); x.save(); x.clip(); x.fillStyle = "#6B5980"; x.fillRect(0, c * 0.84, a, c); drawTap(x, 1.2, 2.66, 0.55); x.restore(); }, { ppu: 210 }); pic.position.set(0, h / 2, 0.118); pic.renderOrder = 1; b.add(pic);
  const [X, Y] = PART, eye = decal(1.5, 1.5, (x) => { x.beginPath(); x.arc(0.75, 0.75, 0.72, 0, 7); x.fillStyle = "#F7E8D5"; x.fill(); x.lineWidth = 0.06; x.strokeStyle = PAL.black; x.beginPath(); x.moveTo(0.38, 0.1); x.lineTo(0.38, 1.4); x.moveTo(1.12, 0.1); x.lineTo(1.12, 1.4); x.stroke(); x.beginPath(); x.ellipse(0.75, 0.78, 0.34, 0.17, 0, 0, 7); x.lineWidth = 0.17; x.strokeStyle = PAL.brick; x.stroke(); }, { ppu: 260 }); eye.position.set(X, Y, 0.14); eye.renderOrder = 2;
  const ring = mesh(new THREE.TorusGeometry(0.78, 0.085, 12, 64), mat.lav(), at(X, Y, 0.17)); const g = group(b, eye, ring); g.userData = { ring(p) { ring.visible = p > 0; ring.scale.setScalar(mix(2.1, 1, p)); eye.visible = p >= 0.98; } }; g.userData.ring(0); return g;
}
/** the washer: a rubber ring as big as a swimming ring, lying flat. Origin in its middle. gold(p) = 0 rubber, 1 gold. R = the middle of the tube */
export const RING = { R: 1.42, r: 0.36 };
export function washer({ R = RING.R, r = RING.r } = {}) { const m = mat.black({ roughness: 0.5 }), t = mesh(new THREE.TorusGeometry(R, r, 26, 80), m); t.rotation.x = Math.PI / 2; const g = group(t), a = new THREE.Color("#1D191E"), b = new THREE.Color("#DDA63A"), e = new THREE.Color("#5A3A08"); g.userData = { tube: t, skin: m, gold(p) { m.color.copy(a).lerp(b, p); m.emissive.setRGB(0, 0, 0).lerp(e, p); m.roughness = mix(0.5, 0.28, p); } }; return g; }
/** a little tap video: a white card with a tap and a play button, 1.5 wide. Origin in the middle; i changes its colour */
export function tapVideo(i, w = 1.5) { const h = w * 0.64; return card(w, h, 0.09, (x, a, b) => { x.fillStyle = [PAL.lav, "#D9CDDA", PAL.brick, "#8D79A6"][i % 4]; x.fillRect(0, 0, a, b); drawTap(x, a * (i % 2 ? 0.52 : 0.16), b * 0.98, b * 0.2); const px = a * (i % 2 ? 0.27 : 0.73); x.fillStyle = PAL.black; x.beginPath(); x.arc(px, b / 2, b * 0.2, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.moveTo(px - b * 0.06, b / 2 - b * 0.1); x.lineTo(px + b * 0.11, b / 2); x.lineTo(px - b * 0.06, b / 2 + b * 0.1); x.fill(); }, { ppu: 240, edge: 0.045, rim: 0.0001, gap: 0.0001, depth: 0.07 }); }
/** the empty packet of the washer: a clear bag with a paper top, 1.7 wide, 2.3 high, and on it the number: 1/2. Origin in the middle */
export function packet() { const w = 1.7, h = 2.3, g = group(mesh(rbox(w, h, 0.1, 0.09, 3), mat.black()), mesh(rbox(w - 0.09, h - 0.09, 0.12, 0.07, 3), mat.flat("#FFFFFF"))), f = decal(w - 0.12, h - 0.12, (x, a, b) => { rr(x, 0, 0, a, 0.52, 0.06); x.fillStyle = PAL.black; x.fill(); print(x, "WASHER", a / 2, 0.36, 0.2, { set: "head" }); print(x, "PART NUMBER", a / 2, 0.86, 0.115, { color: PAL.black }); print(x, "1/2", a / 2, 1.88, Math.min(0.72, ((a - 0.24) * cap("head")) / em("1/2", "head")), { set: "head", color: PAL.black }); }, { ppu: 300 }); f.position.z = 0.068; f.renderOrder = 1; const hole = mesh(new THREE.TorusGeometry(0.1, 0.035, 8, 24), mat.black(), at(0, h / 2 + 0.1, 0)); g.add(f, hole); return g; }
/** an open door to stand in the way: 2.5 wide, 3.6 high, the leaf swings to the back. Origin on the floor in the middle of the opening */
export function openDoor() { const m = mat.white(), g = group(mesh(rbox(0.3, 3.7, 0.5, 0.08, 3), m, at(-1.35, 1.85, 0)), mesh(rbox(0.3, 3.7, 0.5, 0.08, 3), m, at(1.35, 1.85, 0)), mesh(rbox(3.0, 0.3, 0.5, 0.08, 3), m, at(0, 3.7, 0))); return g; }
/** a small scooter to stand on, it drives to the right (+x). Deck 0.53 high, 3 long, the handlebar ends at 1.5. The robot stands in the middle at k 0.85. Origin on the road */
export const DECK = 0.53;
export function scooter() {
  const k = mat.black(), l = mat.lav(), w = mat.white(), wheel = (x) => { const q = group(mesh(new THREE.TorusGeometry(0.29, 0.12, 14, 36), k), mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.16, 24).rotateX(Math.PI / 2), w)); q.position.set(x, 0.41, 0); return q; };
  const front = group(mesh(rbox(0.2, 1.15, 0.8, 0.09, 4), l, at(0, 0.62, 0)), mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 14), k, at(0, 1.2, 0)), mesh(new THREE.CapsuleGeometry(0.075, 1.15, 4, 14).rotateX(Math.PI / 2), k, at(0, 1.38, 0)), mesh(new THREE.SphereGeometry(0.16, 20, 14), w, at(0.13, 0.95, 0))); front.position.set(1.18, 0.2, 0); front.rotation.z = 0.12;
  const g = group(mesh(rbox(2.4, 0.16, 0.78, 0.07, 4), l, at(0.02, DECK - 0.08, 0)), mesh(rbox(0.75, 0.14, 0.5, 0.06, 3), k, at(-1.35, 0.86, 0)), front), wheels = [wheel(-1.35), wheel(1.45)]; g.add(...wheels); g.userData = { front, wheels, bar: 1.55 }; return g;
}
/** the traffic jam: `lanes` = [[z, first x, how many, nudge], …], soft toy cars bumper to bumper, all heading to the right (+x). Each 3.4 long, one every 3.95, roof at CAR.top.
 *  run(T, { sink, hum }) lets them idle on the spot, each in its own time; sink moves them all down. roof(lane, i) = where to land on one. Origin on the road */
export const CAR = { l: 3.4, step: 3.95, top: 1.62 };
export function jam(lanes) {
  const cars = lanes.flatMap(([z, x0, n, nudge = 0], q) => Array.from({ length: n }, (_, i) => ({ x: x0 + nudge + i * CAR.step, z, f: 6 + ((i * 7 + q * 5) % 5), a: i * 1.7 + q, c: (i * 2 + q * 3 + 1) % 5 }))), g = new THREE.Group(), o = new THREE.Object3D();
  const paint = ["#EFE8F0", "#B39ACF", "#D9CDDA", "#A390B8", "#C07A72"].map((c) => new THREE.Color(c)), part = (geo, m, spots, tinted) => { const im = new THREE.InstancedMesh(geo, m, cars.length * spots.length); im.frustumCulled = false; im.userData.spots = spots; if (tinted) cars.forEach((c, i) => spots.forEach((_, j) => im.setColorAt(i * spots.length + j, paint[c.c]))); g.add(im); return im; };
  const W4 = [-1, 1].flatMap((a) => [-1, 1].map((b) => [a * 1.02, 0.34, b * 0.72])), body = [part(rbox(CAR.l, 0.72, 1.6, 0.24, 5), mat.solid("#FFFFFF", { roughness: 0.55 }), [[0, 0.68, 0]], 1), part(rbox(1.95, 0.75, 1.36, 0.26, 5), mat.solid("#FFFFFF", { roughness: 0.55 }), [[-0.16, 1.24, 0]], 1), part(rbox(1.62, 0.42, 1.4, 0.13, 4), mat.solid("#85789A", { roughness: 0.4 }), [[-0.16, 1.24, 0]]), part(rbox(1.99, 0.42, 1.08, 0.13, 4), mat.solid("#85789A", { roughness: 0.4 }), [[-0.16, 1.24, 0]]), part(rbox(0.12, 0.2, 0.3, 0.05, 2), mat.solid("#FFF6E2"), [[1.68, 0.76, 0.5], [1.68, 0.76, -0.5]]), part(rbox(0.12, 0.18, 0.3, 0.05, 2), mat.solid("#8E3B35"), [[-1.68, 0.78, 0.5], [-1.68, 0.78, -0.5]])], wheels = [part(new THREE.CylinderGeometry(0.34, 0.34, 0.28, 26).rotateX(Math.PI / 2), mat.solid("#574C62"), W4), part(new THREE.CylinderGeometry(0.16, 0.16, 0.31, 18).rotateX(Math.PI / 2), mat.solid("#F3EFF2"), W4)];
  const shade = cars.map((c) => { const s = blob(4.1, 2.3, 0.36); s.position.set(c.x, 0.012, c.z); g.add(s); return s; });
  g.userData = { cars, roof: (x, z) => [x - 0.16, CAR.top, z], run(T, { sink = 0, hum = 1, hit = () => 0 } = {}) {
    [...body, ...wheels].forEach((im) => { const wh = wheels.includes(im), s = im.userData.spots; cars.forEach((c, i) => { const up = wh ? 0 : 0.028 * hum * Math.sin(T * c.f + c.a) - hit(c, T); s.forEach((p, j) => { o.position.set(c.x + p[0], p[1] + up - sink, c.z + p[2]); o.updateMatrix(); im.setMatrixAt(i * s.length + j, o.matrix); }); }); im.instanceMatrix.needsUpdate = true; }); shade.forEach((s) => { s.visible = sink < 0.3; });
  } }; g.userData.run(0); return g;
}
