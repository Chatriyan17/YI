// The two old machines: the Rocket, the steam engine of 1829, and the printing press, Keyboard's grandma. Both our own soft objects. And the little carriage that brings people home.
import { THREE, PAL, E, seg, mix, clamp, hash, mat, mesh, group, rbox, extrude, roundRect, decal, print, em, cap, text3 } from "./lib.js";
import { loud } from "./voice.js";
const P = (x, y, z = 0) => ({ x, y, z });
const WOOD = "#8A6A5C", DARK = "#5E4640";
const wood = () => mat.solid(WOOD, { roughness: 0.8 }), dark = () => mat.solid(DARK, { roughness: 0.8 });

/** a wheel with spokes, white with a black tyre. Origin in its middle, it looks along z */
export function wheel(R, spokes = 12, w = 0.26) {
  const white = mat.white(), g = group(mesh(new THREE.TorusGeometry(R - 0.07, 0.1, 12, 72), mat.black())), rim = mesh(new THREE.TorusGeometry(R - 0.2, 0.09, 10, 72), white); rim.scale.z = 1.5; g.children[0].scale.z = 1.7; g.add(rim, mesh(new THREE.CylinderGeometry(0.2 * R ** 0.5, 0.2 * R ** 0.5, w + 0.1, 28).rotateX(Math.PI / 2), mat.black()));
  const geo = new THREE.CylinderGeometry(0.045, 0.06, R - 0.3, 10); for (let i = 0; i < spokes; i += 1) { const a = (i / spokes) * Math.PI * 2, s = mesh(geo, white, P(Math.cos(a) * (R - 0.2) * 0.55, Math.sin(a) * (R - 0.2) * 0.55)); s.rotation.z = a - Math.PI / 2; g.add(s); } return g;
}
/** The Rocket: one long barrel, a tall white chimney with a crown on top, two big front wheels, two small ones behind, slanting pistons, and a water barrel on the little wagon after it.
 *  It drives to the right. Origin on the rails (y = 0), under the middle of the engine; the engine goes from x = -2.9 to 2.5, the wagon to -6.9 ({ wagon: false } = without), 6.3 high, 2.6 deep.
 *  roll(x) turns wheels and rods for x units of way, talk(T) lets it breathe, CHIMNEY = where the steam comes out */
export const LOCO = { chimney: [1.75, 6.35, 0], R: 1.32 };
export function loco({ wagon = true } = {}) {
  const k = mat.black({ roughness: 0.5 }), w = mat.white({ roughness: 0.55 }), b = mat.brick(), g = new THREE.Group(), body = new THREE.Group(), R = LOCO.R, r = 0.72, X1 = 1.05, X2 = -1.75, Y = 2.55; g.add(body);
  const band = (x, rad, m = w, t = 0.13) => mesh(new THREE.CylinderGeometry(rad, rad, t, 48).rotateZ(Math.PI / 2), m, P(x, Y));
  body.add(mesh(new THREE.CapsuleGeometry(0.92, 2.7, 10, 48).rotateZ(Math.PI / 2).scale(0.86, 1, 1), k, P(0.0, Y)), ...[-1.05, 0.15, 1.3].map((x) => band(x, 0.955)), mesh(rbox(4.6, 0.26, 1.5, 0.08, 3), w, P(-0.35, 1.5)), mesh(rbox(1.15, 2.2, 1.75, 0.2, 5), k, P(-2.05, 2.3)), mesh(rbox(1.25, 0.16, 1.85, 0.07, 3), w, P(-2.05, 3.35)));
  const fire = mesh(rbox(0.05, 0.6, 0.8, 0.02, 2), mat.flat("#D98B5F"), P(-2.65, 2.0)); body.add(fire);
  // chimney with its crown, the dome, the plate
  const ch = new THREE.Group(); ch.position.set(1.75, Y + 0.35, 0); body.add(ch); ch.add(mesh(new THREE.CylinderGeometry(0.33, 0.4, 3.1, 36), w, P(0, 1.55)), mesh(new THREE.CylinderGeometry(0.52, 0.5, 0.5, 36), k, P(0, 0.35)), mesh(new THREE.CylinderGeometry(0.5, 0.34, 0.3, 36), w, P(0, 3.2)), mesh(new THREE.TorusGeometry(0.44, 0.07, 10, 40).rotateX(Math.PI / 2), w, P(0, 3.35))); for (let i = 0; i < 9; i += 1) { const a = (i / 9) * Math.PI * 2, s = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.36, 4), w); s.position.set(0.44 * Math.cos(a), 3.52, 0.44 * Math.sin(a)); s.rotation.y = -a + Math.PI / 4; ch.add(s); }
  ch.add(mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.03, 32), mat.solid("#6B5E63"), P(0, 3.34)));
  body.add(mesh(new THREE.SphereGeometry(0.34, 28, 16, 0, 7, 0, Math.PI / 2), w, P(-0.55, Y + 0.86)));
  const plate = group(mesh(rbox(2.35, 0.84, 0.1, 0.1, 3), w), decal(2.25, 0.74, (x, a, c) => { print(x, "THE ROCKET", a / 2, 0.36, 0.235, { set: "head", color: PAL.black }); print(x, "1829", a / 2, 0.66, 0.17, { color: PAL.black, track: 0.12 }); }, { ppu: 300 })); plate.children[1].position.z = 0.056; plate.children[1].renderOrder = 3; plate.position.set(0.02, Y + 0.26, 0.98); plate.rotation.x = -0.14; body.add(plate);
  // wheels, and on each side a cylinder that slants down to the front wheel, its rod moving in and out
  const big = [], small = []; [-1, 1].forEach((q) => { const a = wheel(R, 12), c = wheel(r, 8); a.position.set(X1, R, q * 1.18); c.position.set(X2, r, q * 1.12); g.add(a, c); big.push(a); small.push(c); }); [[X1, R], [X2, r]].forEach(([x, y]) => g.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 2.4, 14).rotateX(Math.PI / 2), k, P(x, y))));
  const CY = [-1.95, 3.0], ang = Math.atan2(R - CY[1], X1 - CY[0]), rods = [-1, 1].map((q) => { const c = group(mesh(new THREE.CylinderGeometry(0.27, 0.27, 1.15, 28).rotateZ(Math.PI / 2), b), mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.12, 28).rotateZ(Math.PI / 2), w, P(0.55, 0)), mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.12, 28).rotateZ(Math.PI / 2), w, P(-0.55, 0))); c.position.set(CY[0], CY[1], q * 1.38); c.rotation.z = ang; body.add(c); const rod = mesh(new THREE.CylinderGeometry(0.065, 0.065, 1, 12).rotateZ(Math.PI / 2), w), pin = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 18).rotateX(Math.PI / 2), b); g.add(rod, pin); return { rod, pin, q }; });
  let barrel; if (wagon) { const t = new THREE.Group(); t.position.x = -5.1; g.add(t); t.add(mesh(rbox(3.4, 0.3, 1.8, 0.1, 3), w, P(0, 1.25)), mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 10).rotateZ(Math.PI / 2), k, P(1.9, 1.25))); barrel = new THREE.Group(); barrel.position.set(-0.25, 2.3, 0); const V = [[0.0001, -1.25], [0.66, -1.25], [0.72, -1.2], [0.92, 0], [0.72, 1.2], [0.66, 1.25], [0.0001, 1.25]].map(([a, c]) => new THREE.Vector2(a, c)); barrel.add(mesh(new THREE.LatheGeometry(V, 44).rotateZ(Math.PI / 2), wood()), ...[-0.85, 0, 0.85].map((x) => mesh(new THREE.CylinderGeometry(0.95 - 0.17 * Math.abs(x) ** 1.2, 0.95 - 0.17 * Math.abs(x) ** 1.2, 0.14, 44).rotateZ(Math.PI / 2), k, P(x, 0)))); t.add(barrel); [-1.0, 1.0].forEach((x) => [-1, 1].forEach((q) => { const c = wheel(0.62, 8); c.position.set(x, 0.62, q * 1.05); t.add(c); small.push(c); })); }
  g.userData = { body, big, chimney: ch,
    roll(x) { const a = -x / R; big.forEach((c) => { c.rotation.z = a; }); small.forEach((c) => { c.rotation.z = -x / 0.68; }); rods.forEach(({ rod, pin, q }) => { const f = a + (q > 0 ? 0 : Math.PI / 2), px = X1 + 0.62 * Math.cos(f), py = R + 0.62 * Math.sin(f), sx = CY[0] + 0.5 * Math.cos(ang), sy = CY[1] + 0.5 * Math.sin(ang), d = Math.hypot(px - sx, py - sy); rod.position.set((px + sx) / 2, (py + sy) / 2, q * 1.42); rod.rotation.z = Math.atan2(py - sy, px - sx); rod.scale.x = d; pin.position.set(px, py, q * 1.42); }); if (barrel) barrel.rotation.x = 0.03 * Math.sin(x * 2); },
    talk(T, j = 1) { const v = loud("loco", T); body.scale.set(1 + 0.02 * v * j, 1 + 0.05 * v * j, 1 + 0.02 * v * j); ch.scale.set(1 + 0.1 * v * j, 1 - 0.05 * v * j, 1 + 0.1 * v * j); return v; } }; g.userData.roll(0); return g;
}
/** The printing press: a wooden frame, a big white screw with a long lever, a plate that comes down, and a flat bed with lead letters in front.
 *  Origin on the floor under the frame, 4.2 wide, 5.9 high; the bed reaches 2.9 to the front, its letters lie at y = BED. turn(p) = the screw comes down and the lever swings, sheet(p, i) = sheet i slides out of it and stands up, talk(T) */
export const PRESS = { BED: 1.86, H: 5.9 };
export function press(words = ["1455"]) {
  const w = wood(), d = dark(), white = mat.white(), k = mat.black(), g = new THREE.Group(), lead = mat.solid("#B9B1B6", { roughness: 0.45 }), body = new THREE.Group(); g.add(body);
  [-1, 1].forEach((q) => body.add(mesh(rbox(0.62, 5.4, 1.0, 0.14, 4), w, P(q * 1.75, 2.75)), mesh(rbox(0.95, 0.42, 2.6, 0.14, 4), d, P(q * 1.75, 0.21, 0)))); body.add(mesh(rbox(4.5, 0.75, 1.2, 0.18, 4), w, P(0, 5.35)), mesh(rbox(3.2, 0.6, 1.0, 0.12, 4), d, P(0, 4.15)), mesh(rbox(3.2, 0.5, 0.9, 0.12, 4), w, P(0, 0.95)));
  // the screw: a white spindle with a thread, a lever through it, the plate below
  const sp = new THREE.Group(); body.add(sp); const th = new THREE.CatmullRomCurve3(Array.from({ length: 80 }, (_, i) => new THREE.Vector3(0.3 * Math.cos(i * 0.5), i * 0.024 - 0.95, 0.3 * Math.sin(i * 0.5)))); sp.add(mesh(new THREE.CylinderGeometry(0.29, 0.29, 2.4, 28), white, P(0, 0)), mesh(new THREE.TubeGeometry(th, 300, 0.065, 8), white), mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.42, 28), k, P(0, -0.75)));
  const lev = new THREE.Group(); lev.position.y = -0.75; sp.add(lev); lev.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.0, 16).rotateZ(Math.PI / 2), k, P(1.5, 0)), mesh(new THREE.SphereGeometry(0.24, 22, 16), mat.brick(), P(3.0, 0)));
  const plate = mesh(rbox(2.5, 0.42, 1.7, 0.1, 3), k); body.add(plate);
  // the bed on its rails, with rows of lead letters
  const bed = new THREE.Group(); body.add(bed); bed.add(mesh(rbox(2.7, 0.34, 4.2, 0.1, 3), d, P(0, 1.42, 0.9)), mesh(rbox(2.5, 0.14, 3.9, 0.05, 2), white, P(0, 1.62, 0.9)), ...[-1, 1].map((q) => mesh(rbox(0.3, 1.3, 0.3, 0.08, 3), d, P(q * 1.0, 0.65, 2.6)))); const type = [];
  ["ABC", "KEY", "QRS"].forEach((row, r) => [...row].forEach((c, i) => { const x = (i - 1) * 0.76, z = 2.45 - r * 0.76, b = group(mesh(rbox(0.68, 0.34, 0.68, 0.07, 3), lead)); const t = text3(c, k, { size: 0.42, depth: 0.09, bevel: 0.012 }); t.rotation.x = -Math.PI / 2; t.position.y = 0.2; b.add(t); b.position.set(x, 1.72, z); bed.add(b); type.push(b); }));
  const sheets = words.map((t) => { const q = card2(2.5, 1.7, t); q.visible = false; body.add(q); return q; });
  const u = { body, type, lev,
    turn(p) { const q = clamp(p); sp.rotation.y = -0.5 + 1.7 * q; sp.position.y = 3.95 - 0.42 * q; plate.position.set(0, 2.78 - 0.42 * q, 0); },
    /** slides out over the bed, then stands up at its front edge and looks at you */
    sheet(p, i = 0) { const s = sheets[i]; s.visible = p > 0.01; if (!s.visible) return; const a = seg(p, 0, 0.5, E.out2), b = E.back(1.3)(seg(p, 0.45, 1)); s.position.set(0, 2.12 + 0.2 * b, mix(0.2, 2.2, a) + 0.25 * b); s.rotation.x = mix(-Math.PI / 2, -0.12, b); s.scale.setScalar(mix(0.96, 1.12, b)); },
    talk(T, j = 1) { const v = loud("press", T); body.scale.set(1 - 0.012 * v * j, 1 + 0.035 * v * j, 1); lev.rotation.z = 0.07 * v * j; type.forEach((b, i) => { b.position.y = 1.72 + 0.07 * v * j * Math.abs(Math.sin(T * 17 + i * 1.9)); }); return v; } }; g.userData = u; u.turn(0); return g;
}
/** a printed sheet; origin at its lower edge */
function card2(w, h, t) { const k = Math.min(0.92, ((w - 0.4) / em(t, "head")) * cap("head")), f = decal(w, h, (x, a, b) => { print(x, t, a / 2, b / 2 + k / 2 + 0.02, k, { set: "head", color: PAL.black }); x.fillStyle = PAL.black; x.fillRect(0.2, 0.16, a - 0.4, 0.035); x.fillRect(0.2, b - 0.2, a - 0.4, 0.035); }, { ppu: 220 }); f.position.set(0, h / 2, 0.034); f.renderOrder = 4; return group(mesh(rbox(w, h, 0.06, 0.03, 2), mat.white({ emissive: "#FFFFFF", emissiveIntensity: 0.12 }), P(0, h / 2)), f); }
/** a small railway carriage, white with black wheels: open(p) turns its door, the light inside is warm. Origin on the floor, middle; 3.5 wide, 2.75 high, the door is in the middle of its front, 1.05 wide */
export function carriage() {
  const w = mat.white(), k = mat.black(), g = new THREE.Group(), front = roundRect(3.5, 1.95, 0.24), hole = (x, y, a, b, r) => { const s = roundRect(a, b, r).getPoints(8).map((p) => new THREE.Vector2(p.x + x, p.y + y)); front.holes.push(new THREE.Path(s)); }; hole(0, -0.12, 1.0, 1.56, 0.12); hole(-1.13, 0.25, 0.72, 0.66, 0.1); hole(1.13, 0.25, 0.72, 0.66, 0.1);
  g.add(mesh(extrude(front, { depth: 0.16, bevel: 0.04, seg: 3 }), w, P(0, 1.45, 0.7)), mesh(rbox(3.4, 1.85, 0.12, 0.05, 2), w, P(0, 1.45, -0.7)), ...[-1, 1].map((q) => mesh(rbox(0.14, 1.85, 1.4, 0.05, 2), w, P(q * 1.66, 1.45, 0))), mesh(rbox(3.75, 0.24, 1.85, 0.12, 4), k, P(0, 2.55)), mesh(rbox(3.5, 0.2, 1.6, 0.08, 3), k, P(0, 0.5)), mesh(new THREE.PlaneGeometry(3.3, 1.8), mat.flat("#F6D9A8"), P(0, 1.45, -0.6)));
  [-1.05, 1.05].forEach((x) => { const c = wheel(0.42, 7); c.position.set(x, 0.42, 0.86); g.add(c); }); const door = new THREE.Group(); door.position.set(-0.48, 1.33, 0.76); g.add(door); door.add(mesh(rbox(0.96, 1.52, 0.1, 0.06, 3), mat.lav(), P(0.48, 0)), mesh(new THREE.SphereGeometry(0.065, 14, 10), k, P(0.84, -0.05, 0.09)));
  g.userData = { open(p) { door.rotation.y = -2.0 * p; } }; return g;
}
/** both machines small, for a desk or the end: the same objects at about three quarters, so they stand next to the others */
export const miniLoco = () => { const o = loco({ wagon: false }), g = group(o); o.scale.setScalar(0.74); g.userData = { ...o.userData, talk: o.userData.talk }; return g; };
export const miniPress = () => { const o = press(), g = group(o); o.scale.setScalar(0.72); g.userData = { ...o.userData, talk: o.userData.talk }; return g; };
/** a quiz desk: white, a black top, its name and a brick button on the front. It comes out of the floor: high(h) sets how far its top is above it (it's cut off at the floor). 2.25 wide, 1.7 deep. Origin on the floor */
export const FLOOR = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
export function desk(name) {
  const cut = { clippingPlanes: [FLOOR] }, b = new THREE.Group(), g = group(b), c = Math.min(0.27, (1.75 / em(name, "head")) * cap("head")); b.add(mesh(rbox(2.15, 5, 1.6, 0.14, 4), mat.white(cut), P(0, -2.5)), mesh(rbox(2.35, 0.2, 1.8, 0.09, 4), mat.black(cut), P(0, -0.02)));
  const f = decal(2.0, 0.5, (x, a, h) => print(x, name, a / 2, h / 2 + c / 2, c, { set: "head", color: PAL.black }), { ppu: 280 }); f.material.clippingPlanes = [FLOOR]; f.position.set(0, -0.48, 0.812); b.add(f); const rim = mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.1, 40).rotateX(Math.PI / 2), mat.black(cut), P(0, -1.02, 0.82)), btn = mesh(new THREE.SphereGeometry(0.24, 30, 18).scale(1, 1, 0.7), mat.brick(cut), P(0, -1.02, 0.87)); b.add(rim, btn);
  g.userData = { high(h) { b.position.y = h; }, push(p) { btn.position.z = 0.87 - 0.1 * p; } }; g.userData.high(1); return g;
}
/** cuts a thing off at the floor, for when it sinks */
export const cutAtFloor = (o) => { o.traverse((m) => { if (m.isMesh) m.material.clippingPlanes = [FLOOR]; }); return o; };
/** the sign over the quiz: one word on a white board on two strings, a lamp left and right. cross(p) draws the brick line through the word, lamp(p) lights the lamps. Origin in its middle; w wide */
export function forbidden(word = "FASTER") {
  const c = 0.72, w = (em(word, "head") * c) / cap("head") + 0.8, k = mat.black(), g = group(mesh(rbox(w + 0.16, 1.3, 0.2, 0.2, 5), k), mesh(rbox(w, 1.14, 0.22, 0.16, 5), mat.white())), f = decal(w - 0.1, 1.05, (x, a, b) => print(x, word, a / 2, b / 2 + c / 2, c, { set: "head", color: PAL.black }), { ppu: 230 }); f.position.z = 0.125; f.renderOrder = 3; g.add(f);
  const bar = new THREE.Group(), L = w - 0.3; bar.add(mesh(rbox(L, 0.19, 0.12, 0.08, 4), mat.brick(), P(L / 2, 0))); bar.position.set(-L / 2, -0.02, 0.2); bar.rotation.z = 0.0; const lean = group(bar); lean.rotation.z = 0.13; g.add(lean);
  const lamps = [-1, 1].map((q) => { const m = mat.solid("#8E5A54"), d = mesh(new THREE.SphereGeometry(0.3, 28, 16, 0, 7, 0, Math.PI / 2), m, P(q * (w / 2 - 0.45), 0.72)), halo = mesh(new THREE.SphereGeometry(0.62, 28, 18), mat.flat("#D98A7C", { transparent: true, opacity: 0, depthWrite: false }), P(q * (w / 2 - 0.45), 0.82)); g.add(d, mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.1, 28), k, P(q * (w / 2 - 0.45), 0.68)), halo); return { m, halo }; }); const off = new THREE.Color("#8E5A54"), on = new THREE.Color("#C4543F");
  g.userData = { w, cross(p) { bar.visible = p > 0.01; bar.scale.x = Math.max(0.01, p); }, lamp(p) { lamps.forEach(({ m, halo }) => { m.color.copy(off).lerp(on, p); m.emissive.copy(on).multiplyScalar(0.5 * p); halo.material.opacity = 0.45 * p; }); } }; g.userData.cross(0); g.userData.lamp(0); return g;
}
/** a book. Shut (open(0)) it lies in the hand, open(1) it stands with both covers to you and whoever reads is behind it. 1.5 wide a cover, 2.1 high. Origin at the foot of its spine */
export function book() {
  const k = mat.black(), g = new THREE.Group(), half = [-1, 1].map((q) => { const h = new THREE.Group(), f = decal(1.3, 1.9, (x, a, b) => { x.strokeStyle = PAL.white; x.lineWidth = 0.04; x.strokeRect(0.12, 0.12, a - 0.24, b - 0.24); if (q > 0) { x.fillStyle = PAL.white; x.translate(a / 2, b * 0.42); x.beginPath(); for (let i = 0; i < 10; i += 1) { const r = i % 2 ? 0.14 : 0.33, t = -Math.PI / 2 + (i * Math.PI) / 5; x.lineTo(r * Math.cos(t), r * Math.sin(t)); } x.fill(); } }, { ppu: 200 }); f.position.set(q * 0.75, 1.05, 0.062); h.add(mesh(rbox(1.5, 2.1, 0.1, 0.05, 3), k, P(q * 0.75, 1.05)), f, mesh(rbox(1.36, 1.94, 0.2, 0.03, 2), mat.white(), P(q * 0.7, 1.07, -0.16))); g.add(h); return h; }); g.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.1, 14), k, P(0, 1.05, 0)));
  g.userData = { open(p) { half.forEach((h, i) => { h.rotation.y = (i ? 1 : -1) * mix(1.5, 0.28, p); }); } }; g.userData.open(0); return g;
}
