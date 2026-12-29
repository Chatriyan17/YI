// The things of this round: a washing machine as big as a house, a train that bends like a noodle, foam, the ticket window with its clock,
// numbered plates and stairs made of piano keys, Mom (a typewriter) in a framed wish, the departure board and a ticket as long as a carpet.
import { THREE, PAL, E, seg, mix, clamp, hash, rng, mat, mesh, group, rbox, extrude, roundRect, decal, print, rr, em, cap, text3, tint, pop, show } from "./lib.js";
import { powerIcon, POWERS } from "./powers.js";
import { loud } from "./voice.js";

const P = (x, y, z = 0) => ({ x, y, z }), HP = Math.PI / 2, TAU = Math.PI * 2;
const word = (t, w, h, k, o = {}) => decal(w, h, (x, a, b) => { const c = Math.min(k, ((a - 0.06) / em(t, o.set || "head", o.track || 0)) * cap(o.set || "head")); print(x, t, a / 2, b / 2 + c / 2, c, { set: "head", color: PAL.black, ...o }); }, { ppu: o.ppu || 220 });
const disc = (r, d, m, p) => mesh(new THREE.CylinderGeometry(r, r, d, 56).rotateX(HP), m, p);

// ------------------------------------------------------------------ the washing machine
/** WM = its measures: W wide, H high, D deep; the door's middle at CY with radius R; the dial at DX, DY. Its front is at z = D / 2, its drum goes BACK behind that */
export const WM = { W: 8.6, H: 8.75, D: 5.6, CY: 3.35, R: 2.5, DX: 2.5, DY: 7.3, BACK: 2.3 };
/**
 * Washing Machine, as big as a house, no face. Origin on the floor, in the middle. A real round tunnel goes into it, so things can stand in the drum (u.drum, its middle).
 *   door(p) 0 = shut, 1 = wide open to the left · dial(p) 0 = WASH, 1 = RINSE, 2 = SPIN, in between too · lamps(a, b, c) 0 to 1 · talk(T) = its voice
 */
export function washer() {
  const { W, H, D, CY, R, DX, DY, BACK } = WM, w = mat.solid("#FBF8FA", { roughness: 0.45, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.07 }), k = mat.black({ roughness: 0.42 }), F = D / 2, s = roundRect(W, H - 0.25, 0.7), body = new THREE.Group(), g = group(body);
  const hole = new THREE.Path(); hole.absarc(0, CY - 0.25 - (H - 0.25) / 2, R, 0, TAU, true); s.holes.push(hole);
  body.add(mesh(extrude(s, { depth: D, bevel: 0.24, seg: 4, curve: 40, crease: 0.9 }), w, P(0, 0.25 + (H - 0.25) / 2)), ...[-1, 1].flatMap((q) => [-1, 1].map((e) => mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.3, 28), k, P(q * 3.4, 0.15, e * 2)))));
  // the drum: a tunnel with soft lavender walls, a dark back
  const wall = mesh(new THREE.CylinderGeometry(R + 0.02, R + 0.02, BACK, 72, 1, true).rotateX(HP), mat.solid("#8F7FA0", { side: THREE.BackSide, roughness: 0.8 }), P(0, CY, F - BACK / 2 - 0.1)), back = mesh(new THREE.CircleGeometry(R + 0.03, 72), mat.solid("#5E5068", { roughness: 0.9 }), P(0, CY, F - BACK));
  const drum = new THREE.Group(); drum.position.set(0, CY, F - 1.0); body.add(wall, back, drum, mesh(new THREE.TorusGeometry(R + 0.12, 0.3, 24, 96), k, P(0, CY, F + 0.05)));
  // the door hangs on the left: a white ring with a black one in it, and glass
  const leaf = new THREE.Group(), glass = mesh(new THREE.CircleGeometry(R - 0.15, 72), mat.flat("#FFFFFF", { transparent: true, opacity: 0.1, depthWrite: false, side: THREE.DoubleSide }), P(R + 0.35, 0, 0.1)), arc = (r, a, b, t) => mesh(new THREE.TorusGeometry(r, t, 8, 40, b - a).rotateZ(a), mat.flat("#FFFFFF", { transparent: true, opacity: 0.6, depthWrite: false }), P(R + 0.35, 0, 0.18)); leaf.position.set(-R - 0.35, CY, F + 0.32); glass.renderOrder = 7;
  leaf.add(mesh(new THREE.TorusGeometry(R + 0.02, 0.27, 24, 96), w, P(R + 0.35, 0, 0.1)), mesh(new THREE.TorusGeometry(R - 0.22, 0.12, 18, 96), k, P(R + 0.35, 0, 0.16)), glass, arc(R - 0.62, 2.0, 2.75, 0.06), arc(R - 0.62, 2.95, 3.1, 0.06), mesh(rbox(0.34, 1.0, 0.36, 0.14, 4), k, P(2 * R + 0.5, 0, 0.3)), mesh(rbox(0.4, 1.3, 0.3, 0.12, 3), k, P(0.05, 0, 0.0))); body.add(leaf);
  // the panel: a drawer, three lamps, the dial with its three steps
  body.add(mesh(rbox(W - 0.7, 0.07, 0.06, 0.03, 2), mat.solid("#D9CFD8"), P(0, 6.25, F)), mesh(rbox(1.9, 1.35, 0.2, 0.16, 4), mat.solid("#F1EAF1"), P(-2.95, DY + 0.05, F + 0.02)), mesh(rbox(1.0, 0.16, 0.16, 0.07, 3), k, P(-2.95, DY - 0.3, F + 0.16)), mesh(rbox(1.3, 0.2, 0.05, 0.08, 3), mat.lav(), P(-2.95, DY + 0.3, F + 0.13)));
  const L = [0, 1, 2].map((i) => { const m = mat.solid("#D8CFD8", { roughness: 0.4 }); body.add(disc(0.25, 0.12, k, P(-1.5 + i * 0.6, DY, F + 0.03)), mesh(new THREE.SphereGeometry(0.19, 24, 16), m, P(-1.5 + i * 0.6, DY, F + 0.08))); return m; });
  const knob = new THREE.Group(); knob.position.set(DX, DY - 0.28, F + 0.1); knob.add(disc(0.62, 0.34, k), disc(0.5, 0.12, mat.solid("#38313A"), P(0, 0, 0.18)), mesh(rbox(0.13, 0.62, 0.1, 0.05, 3), w, P(0, 0.26, 0.24))); body.add(knob);
  [["WASH", -1.2, 0.3], ["RINSE", 0, 0.98], ["SPIN", 1.13, 0.3]].forEach(([t, x, y]) => { const d = word(t, 1.3, 0.5, 0.29); d.position.set(DX + x, DY - 0.28 + y, F + 0.012); body.add(d); });
  g.userData = { body, drum, leaf, glass, TOP: H,
    door(p) { leaf.rotation.y = -1.95 * p; }, dial(p) { knob.rotation.z = 1.3 * (1 - p); }, lamps(...v) { L.forEach((m, i) => { tint(m.color, "#D8CFD8", "#A98CC7", v[i] || 0); m.emissive.set("#A98CC7").multiplyScalar(0.55 * (v[i] || 0)); }); },
    /** it hasn't got a mouth: it swells and its lamps go along */
    talk(T, kk = 1) { const v = loud("washer", T); body.scale.set(1 + 0.012 * v * kk, 1 + 0.03 * v * kk, 1); g.userData.lamps(v, v > 0.45 ? 1 : 0.2 * v, v > 0.7 ? 1 : 0); return v; } };
  g.userData.door(0); g.userData.dial(0); g.userData.lamps(0, 0, 0); return g;
}

// ------------------------------------------------------------------ the train as a chain
export const WL = 1.72; // from one wagon to the next
/** The train of round 7.6 as a chain of n wagons, white with a lavender stripe; the first one is its nose. run(fn, head, k): fn(s) = [x, y, z, up x, up y, up z] for any place s along the
 *  way, head = where the nose is, k = its size. see(i) says for each wagon whether it's there (all) */
export function chain(n = 7) {
  const w = mat.solid("#FBF8FA", { roughness: 0.4 }), k = mat.black({ roughness: 0.4 }), l = mat.lav(), body = rbox(1.62, 1.06, 0.98, 0.2, 5), nose = rbox(1.74, 1.06, 0.98, 0.44, 7), band = rbox(1.63, 0.13, 1.0, 0.05, 2), win = rbox(0.36, 0.36, 1.0, 0.1, 3), under = rbox(1.42, 0.22, 0.74, 0.08, 2), wheel = new THREE.CylinderGeometry(0.19, 0.19, 0.84, 24).rotateX(HP), lamp = new THREE.SphereGeometry(0.12, 18, 12), join = rbox(0.34, 0.6, 0.6, 0.1, 2);
  const all = Array.from({ length: n }, (_, i) => { const g = group(mesh(i ? body : nose, w, P(i ? 0 : 0.02, 0)), mesh(band, l, P(i ? 0 : -0.1, -0.2)), mesh(under, k, P(0, -0.52)), mesh(wheel, k, P(-0.45, -0.62)), mesh(wheel, k, P(0.45, -0.62)));
    (i ? [-0.5, 0, 0.5] : [-0.5, 0]).forEach((x) => g.add(mesh(win, k, P(x, 0.16)))); if (!i) g.add(mesh(rbox(0.5, 0.42, 0.86, 0.16, 5), k, P(0.62, 0.17)), ...[-1, 1].flatMap((s) => [mesh(lamp, k, P(0.8, -0.12, s * 0.3)), mesh(new THREE.SphereGeometry(0.1, 16, 10), mat.flat("#FFFFFF"), P(0.86, -0.12, s * 0.33))])); if (i < n - 1) g.add(mesh(join, k, P(-WL / 2, 0))); return g; });
  const g = group(...all), a = new THREE.Vector3(), b = new THREE.Vector3(), u = new THREE.Vector3(), z = new THREE.Vector3(), m = new THREE.Matrix4();
  g.userData = { all, run(fn, head, kk = 1, see = () => true) { all.forEach((o, i) => { const s = head - i * WL * kk, p = fn(s), q = fn(s - 0.35 * kk), r = fn(s + 0.35 * kk); a.set(r[0] - q[0], r[1] - q[1], r[2] - q[2]).normalize(); u.set(p[3], p[4], p[5]); z.crossVectors(a, u).normalize(); b.crossVectors(z, a); m.makeBasis(a, b, z); o.quaternion.setFromRotationMatrix(m); o.position.set((q[0] + r[0]) / 2, (q[1] + r[1]) / 2, (q[2] + r[2]) / 2); o.scale.setScalar(kk); o.visible = see(i, s); }); } }; return g;
}
/** a way through these points for chain().run: s is measured along it, past the last point it goes round and round (circle = [cx, cy, z, r, angle it starts at]), clockwise */
export function track(points, circle) {
  const c = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, "centripetal"); c.arcLengthDivisions = 600; const L = c.getLength(), v = new THREE.Vector3(), t = new THREE.Vector3();
  const f = (s) => { if (s <= L || !circle) { const q = clamp(s / L); c.getPointAt(q, v); if (s < 0) { t.subVectors(new THREE.Vector3(...points[1]), new THREE.Vector3(...points[0])).normalize(); v.addScaledVector(t, s); } const p = circle ? seg(s, L - 3.2, L) : 0; return [v.x, v.y, v.z, p * (circle ? circle[0] - v.x : 0), mix(1, circle ? circle[1] - v.y : 1, p) + 0.0001, 0]; } const [cx, cy, cz, r, a0] = circle, a = a0 - (s - L) / r; return [cx + r * Math.cos(a), cy + r * Math.sin(a), cz, -Math.cos(a), -Math.sin(a), 0]; }; f.L = L; return f;
}
/** rails on the floor from x0 to x1: two dark lines and wide wooden sleepers. Origin on the floor */
export function rails(x0, x1, gap = 1.15, step = 1.5) {
  const n = Math.floor((x1 - x0) / step), im = new THREE.InstancedMesh(rbox(0.5, 0.12, gap + 0.9, 0.05, 2), mat.solid("#CDB59C", { roughness: 0.9 }), n), o = new THREE.Object3D(); for (let i = 0; i < n; i += 1) { o.position.set(x0 + (i + 0.5) * step, 0.05, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.frustumCulled = false;
  return group(im, ...[-1, 1].map((s) => mesh(rbox(x1 - x0, 0.14, 0.13, 0.04, 2), mat.solid("#6B5F68"), P((x0 + x1) / 2, 0.17, (s * gap) / 2))));
}
/** a big solid ticket for you to print on; also the tiny one */
export function ticket(w = 3.4, h = 1.5) { const g = group(mesh(rbox(w, h, 0.12, 0.12, 4), mat.black()), mesh(rbox(w - 0.1, h - 0.1, 0.13, 0.09, 3), mat.white())), f = decal(w - 0.14, h - 0.14, (x, a, b) => ticketPrint(x, a, b), { ppu: 240 }); f.position.z = 0.072; g.add(f); return g; }
function ticketPrint(x, a, b) { x.fillStyle = PAL.lav; x.fillRect(0, 0, a * 0.2, b); print(x, "HOME", a * 0.6, b * 0.56, b * 0.34, { set: "head", color: PAL.black }); print(x, "WINDOW SEAT", a * 0.6, b * 0.83, b * 0.12, { color: PAL.black, track: 0.05 }); x.strokeStyle = PAL.white; x.lineWidth = 0.05; x.setLineDash([0.09, 0.09]); x.beginPath(); x.moveTo(a * 0.2, 0); x.lineTo(a * 0.2, b); x.stroke(); x.setLineDash([]); }

// ------------------------------------------------------------------ foam and steam
/** n soap bubbles that lie on each other: put(i, x, y, z, size), then done() */
export function foam(n) {
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 14), mat.solid("#FFFFFF", { roughness: 0.85, emissive: new THREE.Color("#EDE4F2"), emissiveIntensity: 0.16 }), n), o = new THREE.Object3D(); im.frustumCulled = false;
  im.userData = { n, put(i, x, y, z, s) { o.position.set(x, y, z); o.scale.setScalar(Math.max(0.0001, s)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }, done() { im.instanceMatrix.needsUpdate = true; } }; return im;
}
export function steam(n = 5, r = 0.16) { const m = Array.from({ length: n }, () => mesh(new THREE.SphereGeometry(r, 14, 10), mat.flat("#FFFFFF", { transparent: true, depthWrite: false }))), g = group(...m); g.userData.run = (T, h = 1.2) => m.forEach((p, i) => { const u = (T * 0.7 + i / n) % 1; p.position.set(0.16 * Math.sin(T * 3 + i * 2) + (i % 2 ? 0.12 : -0.12), h * u, 0); p.scale.setScalar(0.5 + 0.9 * u); p.material.opacity = 0.9 * Math.sin(Math.PI * u); }); return g; }

// ------------------------------------------------------------------ said and meant
/** A block as tall as a door. Its front says SAID: a train in a net. Its back says MEANT: Keyboard at the window of that train, going home. Origin at the bottom, turn it with rotation.y.
 *  kb = a small keyboard() to put into the window */
export function saidBlock(kb) {
  const W = 4.3, H = 5.6, D = 1.5, g = group(mesh(rbox(W, H, D, 0.32, 6), mat.solid("#FBF8FA", { roughness: 0.7 }), P(0, H / 2))), k = mat.black(), side = (t, back) => { const s = new THREE.Group(), d = word(t, W - 0.5, 1.2, 0.86, { color: back ? "#7E5FA3" : PAL.black }); d.position.set(0, 4.75, D / 2 + 0.013); s.add(d); if (back) s.rotation.y = Math.PI; g.add(s); return s; }, a = side("SAID", 0), b = side("MEANT", 1);
  // the net: a hoop on a stick, a grid that bulges over the train
  const net = new THREE.Group(); net.position.set(0, 2.25, D / 2 + 0.1); a.add(net); const small = chain(2); small.userData.run((s) => [s, -0.1 + 0.02 * Math.sin(s), 0.55, 0, 1, 0], 0.85, 0.9); net.add(small, mesh(new THREE.TorusGeometry(1.62, 0.1, 14, 64), k), mesh(rbox(0.2, 1.5, 0.2, 0.08, 3), mat.brick(), P(1.35, -1.75, 0)));
  const bulge = (x, y) => 1.3 * Math.sqrt(Math.max(0, 1 - (x * x + y * y) / (1.62 * 1.62))), R = 1.62; for (let i = -3; i <= 3; i += 1) for (const v of [0, 1]) { const c = i * 0.45, m = Math.sqrt(R * R - c * c), pts = Array.from({ length: 17 }, (_, j) => { const t = mix(-m, m, j / 16); return v ? new THREE.Vector3(c, t, bulge(c, t)) : new THREE.Vector3(t, c, bulge(t, c)); }); net.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.03, 6), mat.flat(PAL.black))); }
   net.children[2].rotation.z = 0.65; net.children[2].position.set(1.62, -1.5, 0);
  // the window of the wagon, and who sits in it
  const wag = new THREE.Group(); wag.position.set(0, 2.15, D / 2); b.add(wag); wag.add(mesh(rbox(W - 0.35, 3.1, 0.3, 0.3, 5), mat.solid("#E9DFF1"), P(0, 0, 0.02)), mesh(rbox(W - 0.34, 0.36, 0.34, 0.1, 3), mat.lav(), P(0, -1.12, 0.03)), mesh(rbox(3.2, 1.85, 0.3, 0.32, 5), k, P(0, 0.3, 0.08)), mesh(rbox(2.9, 1.55, 0.3, 0.22, 5), mat.flat("#F7E8D5"), P(0, 0.3, 0.11)));
  kb.scale.setScalar(0.5); kb.position.set(0, -0.5, 0.42); wag.add(kb); g.userData = { W, H, D, kb }; return g;
}

// ------------------------------------------------------------------ the ticket window
export const HALL = { W: 11.6, H: 9.6, X: 3.2, SILL: 4.75, WW: 3.1, WH: 2.15, SHUT: 2.5 };
/** The ticket window, high up in a wall as tall as a house. Origin on the floor in the middle, the wall's front at z = 0.
 *  shutter(p) 0 = down, 1 = up · lit(p) lights OPENS AT 10 · sold(T, t) stamps SOLD OUT on the shutter */
export function hall() {
  const { W, H, X, SILL, WW, WH } = HALL, s = roundRect(W, H, 0.35), h = new THREE.Path(), a = X - WW / 2, b = X + WW / 2, c = SILL - H / 2, d = c + WH; h.moveTo(a, c); h.lineTo(a, d); h.lineTo(b, d); h.lineTo(b, c); h.closePath(); s.holes.push(h);
  const w = mat.solid("#F4EEF3", { roughness: 0.85 }), k = mat.black(), g = group(mesh(extrude(s, { depth: 1.2, bevel: 0.12, seg: 3, curve: 12 }), w, P(0, H / 2, -0.6)), mesh(rbox(W + 0.3, 0.55, 1.6, 0.12, 3), mat.lav(), P(0, 0.27, -0.6)), mesh(new THREE.PlaneGeometry(WW + 0.4, WH + 0.4), mat.flat("#C9B2E0"), P(X, SILL + WH / 2, -1.12)));
  const frame = (x, y, u, v) => mesh(rbox(u, v, 0.34, 0.08, 3), k, P(x, y, 0.06)); g.add(frame(X, SILL + WH + 0.08, WW + 0.42, 0.2), frame(a - 0.11, SILL + WH / 2, 0.2, WH + 0.2), frame(b + 0.11, SILL + WH / 2, 0.2, WH + 0.2), mesh(rbox(WW + 0.9, 0.24, 1.2, 0.09, 3), k, P(X, SILL - 0.06, 0.4)));
  const sh = group(mesh(rbox(WW + 0.1, WH + 0.05, 0.14, 0.04, 2), mat.solid("#DCD2DC", { roughness: 0.6 })), ...[-1, 0, 1].map((i) => mesh(rbox(WW, 0.05, 0.04, 0.02, 1), mat.solid("#B9ABBB"), P(0, i * 0.54, 0.075))), mesh(rbox(0.9, 0.14, 0.14, 0.06, 3), k, P(0, -WH / 2 + 0.16, 0.1))); sh.position.set(X, SILL + WH / 2, -0.28); g.add(sh);
  const sold = group(mesh(rbox(3.0, 0.95, 0.16, 0.16, 4), mat.brick()), ((q) => { q.position.z = 0.09; return q; })(word("SOLD OUT", 2.8, 0.8, 0.5, { color: PAL.white }))); sold.position.set(X, SILL + WH / 2 + 0.05, 0.12); sold.rotation.z = -0.08; g.add(sold);
  const plate = mat.solid("#FFFFFF"), sign = group(mesh(rbox(3.5, 0.72, 0.26, 0.14, 4), k), mesh(rbox(3.34, 0.56, 0.28, 0.1, 3), plate), ((q) => { q.position.z = 0.15; return q; })(word("OPENS AT 10", 3.2, 0.5, 0.3))); sign.position.set(X, SILL + WH + 0.72, 0.12); g.add(sign);
  g.userData = { sign, shutter(p) { sh.position.y = SILL + WH / 2 + WH * 1.02 * p; }, lit(p) { tint(plate.color, "#FFFFFF", "#A98CC7", p); plate.emissive.set("#A98CC7").multiplyScalar(0.45 * p); sign.scale.setScalar(1 + 0.12 * p); }, sold(p) { show(p > 0, sold); sold.scale.setScalar(Math.max(0.01, p)); } }; g.userData.shutter(0); g.userData.sold(0); return g;
}
/** a station clock, 2.7 across. set(minutes after nine, seconds): the brick hand is the second. Origin in the middle, its tip() is where you can hang on to the second hand */
export function clock() {
  const R = 1.35, k = mat.black(), g = group(disc(R, 0.4, k), mesh(new THREE.TorusGeometry(R - 0.03, 0.1, 14, 72), k, P(0, 0, 0.2))), f = decal(2 * R, 2 * R, (x) => { x.translate(R, R); x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(0, 0, R - 0.08, 0, 7); x.fill(); for (let i = 0; i < 60; i += 1) { const a = (i / 60) * TAU, b = i % 5 === 0; x.strokeStyle = PAL.black; x.lineWidth = b ? 0.09 : 0.03; x.beginPath(); x.moveTo(Math.sin(a) * (b ? 0.95 : 1.08), -Math.cos(a) * (b ? 0.95 : 1.08)); x.lineTo(Math.sin(a) * 1.16, -Math.cos(a) * 1.16); x.stroke(); } }, { ppu: 200 }); f.position.z = 0.215; g.add(f);
  const hand = (l, w, m, z) => { const o = group(mesh(rbox(w, l + 0.2, 0.05, 0.02, 1), m, P(0, l / 2 - 0.1, 0))); o.position.z = z; g.add(o); return o; }, hh = hand(0.62, 0.15, k, 0.26), mm = hand(0.98, 0.11, k, 0.31), ss = hand(1.02, 0.05, mat.brick(), 0.36); ss.add(disc(0.13, 0.06, mat.brick()));
  g.userData = { set(m, s = 0) { const t = 540 + m + s / 60; hh.rotation.z = (-t / 720) * TAU; mm.rotation.z = (-(t % 60) / 60) * TAU; ss.rotation.z = (-s / 60) * TAU; }, tip: (s, r = 0.95) => [Math.sin((s / 60) * TAU) * r, Math.cos((s / 60) * TAU) * r] }; return g;
}
/** a numbered plate in the floor, 2.1 wide and 1.7 deep; somebody laid it there before. push(p) presses it in */
export function plate(n) { const m = mat.solid("#FBF8FA"), t = group(mesh(rbox(2.1, 0.34, 1.75, 0.12, 4), mat.black(), P(0, 0.1, 0)), mesh(rbox(1.92, 0.34, 1.57, 0.1, 4), m, P(0, 0.14, 0))), d = word(String(n), 1.8, 1.4, 0.95); d.rotation.x = -HP; d.position.y = 0.322; t.add(d); const g = group(t); g.userData = { TOP: 0.31, push(p) { t.position.y = -0.12 * p; tint(m.color, "#FBF8FA", "#CFC4CE", p); } }; return g; }
/** A stair that is a piano key with its superpower on it. i = its number in POWERS, black = a black key. up(h) = how high its top stands above the floor, light(p). 1.75 wide, origin on the floor */
export function stair(i, black, w = 1.78, d = 2.5) {
  const L = 4.6, m = black ? mat.black({ roughness: 0.42 }) : mat.solid("#FFFFFF", { roughness: 0.5 }), base = m.color.clone(), ink = black ? PAL.white : PAL.black, paper = black ? "#1D191E" : "#FFFFFF", lav = new THREE.Color("#A98CC7"), key = group(mesh(rbox(w, L, d, 0.16, 4), m, P(0, -L / 2))), n = word(POWERS[i], w - 0.1, 0.4, 0.25, { color: ink, track: -0.01, ppu: 300 }), r = 0.36, ic = decal(r * 2.4, r * 2.4, (x, a) => powerIcon(x, i, a / 2, a / 2, r, { ink, paper }), { ppu: 220 }), li = decal(r * 2.4, r * 2.4, (x, a) => powerIcon(x, i, a / 2, a / 2, r, { ink, paper: PAL.lav }), { ppu: 220 });
  n.position.set(0, -0.33, d / 2 + 0.013); [ic, li].forEach((q) => { q.position.set(0, -0.98, d / 2 + 0.013); q.renderOrder = 3; }); key.add(n, ic, li); const g = group(key);
  g.userData = { up(h) { key.position.y = h; g.visible = h > 0.02; const v = h > 1.35; ic.visible = v && g.userData.p < 0.99; li.visible = v && g.userData.p > 0.01; n.visible = h > 0.5; }, p: 0, light(p) { g.userData.p = p; m.color.copy(base).lerp(lav, p); m.emissive.copy(lav).multiplyScalar(0.2 * p); li.material.opacity = p; ic.material.opacity = 1 - p; } }; g.userData.light(0); g.userData.up(0); return g;
}

// ------------------------------------------------------------------ Mom
/**
 * Keyboard's Mom: a typewriter with round white keys, paper in the roller and a cloth over her shoulders. 4.4 wide, about 4 high with her paper, origin on the floor, she looks at +z.
 * It stands alone, copy it with word() and disc():  type(T, 0..1) = her keys go · carriage(p) -1 to 1 = the roller slides along · she rings at the end of a line (tone-ding-high)
 */
export function typewriter() {
  const k = mat.black({ roughness: 0.4 }), w = mat.white(), l = mat.lav(), s = new THREE.Shape(); [[-1.55, 0.25], [1.65, 0.25], [1.72, 0.7], [0.55, 1.35], [0.3, 2.2], [-1.4, 2.25], [-1.6, 1.9]].forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); s.closePath();
  const body = extrude(s, { depth: 3.9, bevel: 0.2, seg: 4, crease: 0.9 }); body.rotateY(-HP); const g = group(mesh(body, k), ...[-1, 1].flatMap((q) => [-1, 1].map((e) => mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.3, 24), k, P(q * 1.5, 0.15, e * 1.2)))));
  // the keys on their slope, and the space bar
  const slope = new THREE.Group(); slope.position.set(0, 1.06, 1.18); slope.rotation.x = 0.5; g.add(slope); const keys = []; [7, 8, 7].forEach((n, r) => { for (let i = 0; i < n; i += 1) { const q = group(mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.12, 24), w, P(0, 0.12)), mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 10), mat.solid("#8E8580"), P(0, -0.05))); q.position.set((i - (n - 1) / 2) * 0.46, 0.16, -0.42 + r * 0.42); slope.add(q); keys.push(q); } }); slope.add(mesh(rbox(1.9, 0.14, 0.24, 0.07, 3), w, P(0, 0.1, 0.8)));
  // a ribbon cover with her name plate, the basket of types behind it
  g.add(mesh(rbox(2.5, 0.42, 0.12, 0.1, 3), w, P(0, 1.78, 0.62))); const nm = word("MOM", 1.6, 0.36, 0.25); nm.position.set(0, 1.78, 0.69); g.add(nm);
  const car = new THREE.Group(); car.position.set(0, 2.5, -0.6); g.add(car); const roll = mesh(new THREE.CylinderGeometry(0.36, 0.36, 4.5, 36).rotateZ(HP), mat.solid("#38313A")); car.add(roll, ...[-1, 1].map((q) => mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.26, 32).rotateZ(HP), w, P(q * 2.4, 0))), mesh(rbox(0.12, 0.85, 0.12, 0.05, 2), w, P(-2.2, 0.5, 0.25)));
  const paper = decal(2.5, 1.9, (x, a, b) => { x.fillStyle = "#FFFFFF"; x.fillRect(0, 0, a, b); x.fillStyle = "#C9BECb"; [0.5, 0.82, 1.14, 1.46].forEach((y, i) => { rr(x, 0.35, y, [1.7, 1.4, 1.8, 0.9][i], 0.12, 0.06); x.fill(); }); x.strokeStyle = PAL.black; x.lineWidth = 0.05; x.strokeRect(0.025, 0.025, a - 0.05, b - 0.05); }); paper.material.side = THREE.DoubleSide; paper.material.depthWrite = true; paper.position.set(0, 1.05, -0.12); paper.rotation.x = -0.12; car.add(paper);
  // the cloth: round her shoulders, two ends that meet in front in a knot
  const cloth = (q) => { const c = new THREE.Shape(); c.moveTo(0, 0.62); c.quadraticCurveTo(0.5, 0.55, 0.62, 0.05); c.quadraticCurveTo(0.6, -0.9, 0.12, -1.25); c.quadraticCurveTo(-0.22, -0.4, -0.12, 0.5); c.closePath(); const m = mesh(extrude(c, { depth: 0.24, bevel: 0.1, seg: 4 }), l, P(q * 1.86, 1.78, 0.72)); m.scale.x = q; m.rotation.set(-0.3, q * 0.35, q * -0.12); return m; }; g.add(cloth(-1), cloth(1), mesh(rbox(0.5, 0.4, 2.2, 0.2, 5), l, P(-1.95, 2.2, -0.25)), mesh(rbox(0.5, 0.4, 2.2, 0.2, 5), l, P(1.95, 2.2, -0.25)));
  g.userData = { TOP: 4.4, car, type(T, on) { const n = Math.floor(T * 11), f = T * 11 - n; keys.forEach((q) => { q.position.y = 0.16; }); if (on > 0.05) for (let j = 0; j < 2; j += 1) keys[Math.floor(hash(n * 2 + j + 5) * keys.length)].position.y = 0.16 - 0.14 * Math.sin(Math.PI * clamp(f * 1.1)); }, carriage(p) { car.position.x = 0.55 * p; } }; return g;
}
/** Keyboard's wish as a framed scene: a table for two, a steaming pot, and Mom behind it. 4.6 wide, 3.7 high, origin in the middle. Its back is plain paper, or says something: back = "12:00" */
export function wish(back) {
  const W = 4.6, H = 3.7, k = mat.black(), g = new THREE.Group(), bar = (x, y, w, h) => mesh(rbox(w, h, 1.5, 0.1, 3), k, P(x, y, 0)); g.add(bar(0, H / 2 - 0.13, W, 0.26), bar(0, -H / 2 + 0.13, W, 0.26), bar(-W / 2 + 0.13, 0, 0.26, H), bar(W / 2 - 0.13, 0, 0.26, H), mesh(rbox(W - 0.2, H - 0.2, 0.1, 0.03, 2), mat.solid("#D9C6EC", { roughness: 0.9 }), P(0, 0, -0.55)), mesh(rbox(W - 0.24, H - 0.24, 0.1, 0.03, 2), mat.solid("#E9D9C4"), P(0, 0, -0.68)));
  const mom = typewriter(); mom.scale.setScalar(0.6); mom.position.set(0, -0.98, -0.1); g.add(mom);
  const top = group(mesh(rbox(4.0, 0.16, 1.0, 0.06, 3), mat.white(), P(0, 0, 0)), mesh(rbox(4.02, 0.4, 0.06, 0.02, 1), mat.white(), P(0, -0.22, 0.49)), ...[-1, 1].map((s) => mesh(new THREE.CylinderGeometry(0.36, 0.3, 0.07, 32), mat.lav(), P(s * 1.35, 0.13, 0.12)))); top.position.set(0, -1.02, 0.95); g.add(top);
  const pot = group(mesh(new THREE.CylinderGeometry(0.46, 0.4, 0.42, 36), mat.brick(), P(0, 0.3)), mesh(new THREE.TorusGeometry(0.46, 0.05, 10, 36).rotateX(HP), mat.brick(), P(0, 0.5)), ...[-1, 1].map((s) => mesh(rbox(0.2, 0.1, 0.16, 0.04, 2), mat.brick(), P(s * 0.55, 0.38)))), st = steam(5, 0.13); st.position.y = 0.55; pot.add(st); pot.position.set(0, -1.02, 1.1); g.add(pot);
  const paper = word(back || " ", W - 0.5, H - 0.6, 1.0, {}); paper.rotation.y = Math.PI; paper.position.z = -0.74; g.add(paper); g.userData = { W, H, mom, live(T) { st.userData.run(T, 1.0); mom.userData.type(T, Math.sin(T * 2.3) > -0.2 ? 1 : 0); } }; return g;
}

// ------------------------------------------------------------------ forty trains, a ticket, a button
const TO = ["SEA", "LAKE", "HILLS", "BEACH", "RIVER", "FOREST", "ISLAND", "MARKET", "HARBOUR"];
/** A departure board with forty rows in two columns, HOME on two of them. turn(T, t) = they turn once, in one wave from top to bottom; two(p) = thirty-eight go pale. Origin at its foot */
export function board() {
  const W = 5.5, H = 5.1, n = 20, k = mat.black(), g = group(mesh(rbox(W, H, 0.5, 0.2, 5), k, P(0, H / 2 + 0.5)), mesh(rbox(W - 0.4, 0.08, 0.06, 0.03, 1), mat.lav(), P(0, H + 0.02, 0.27)), ...[-1, 1].map((s) => mesh(rbox(0.26, 0.7, 0.3, 0.06, 2), k, P(s * 2, 0.35)))), rw = 2.5, rh = 0.205, all = [], r = rng(12), HOME = [12, 27];
  const clockOf = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); // the two that fit leave at 09:40 and 10:50
  for (let i = 0; i < 40; i += 1) { const home = HOME.includes(i), t = home ? "HOME" : TO[Math.floor(r() * TO.length)], tm = clockOf(i < 12 ? 6 * 60 + i * 15 : i === 12 ? 580 : i < 27 ? 590 + (i - 12) * 4 : i === 27 ? 650 : 655 + (i - 27) * 25), d = decal(rw, rh, (x, a, b) => { if (home) { rr(x, 0, 0.004, a, b - 0.008, 0.05); x.fillStyle = "#1D191E"; x.fill(); } print(x, tm, 0.1, b / 2 + 0.065, 0.13, { align: "left", color: PAL.white }); print(x, t, 0.92, b / 2 + 0.07, 0.14, { set: "head", align: "left", color: PAL.white, track: 0.01 }); }, { ppu: 150 }), o = group(d), c = i < n ? -1 : 1; o.position.set(c * 1.31, H + 0.5 - 0.68 - (i % n) * 0.212, 0.27); g.add(o); const hi = home ? mesh(rbox(rw + 0.06, rh + 0.1, 0.05, 0.05, 2), mat.flat("#A98CC7"), P(o.position.x, o.position.y, 0.262)) : null; if (hi) { g.add(hi); o.position.z = 0.3; } all.push({ o, d, home, hi, i }); }
  g.userData = { W, H, HOME: HOME.map((i) => all[i].o.position), run(T, t, t2) { all.forEach(({ o, d, home, hi, i }) => { const p = seg(T, t + 0.028 * (i % n), t + 0.028 * (i % n) + 0.2, E.out2), q = seg(T, t2, t2 + 0.25); o.rotation.x = -HP * (1 - p); o.visible = p > 0.02; d.material.opacity = home ? 1 : 1 - 0.78 * q; if (hi) { hi.visible = q > 0.01; hi.scale.set(q, 1, 1); o.scale.setScalar(1 + 0.12 * q); } }); } }; return g;
}
/** A ticket as long as a carpet: it unrolls along the way fn(s) = [x, y, z] (width across = the direction x), L units long in all. roll(s) = how much is out. The curl at its end gets smaller */
export function carpet(fn, L, w = 2.0) {
  const N = 90, tex = decal(w, L, (x, a, b) => { x.fillStyle = "#FFFFFF"; x.fillRect(0, 0, a, b); x.fillStyle = PAL.black; x.fillRect(0, 0, 0.07, b); x.fillRect(a - 0.07, 0, 0.07, b); for (let y = 0.35, i = 0; y < b - 0.6; i += 1) { if (i % 3 === 0) { print(x, "HOME", a / 2, y + 0.62, 0.5, { set: "head", color: PAL.black }); y += 0.95; } else if (i % 3 === 1) { x.fillStyle = PAL.lav; x.fillRect(0.07, y, a - 0.14, 0.55); print(x, "WINDOW SEAT", a / 2, y + 0.36, 0.165, { color: PAL.black }); y += 0.85; } else { print(x, "12:00", a / 2, y + 0.36, 0.3, { color: PAL.black }); y += 0.65; } } }, { ppu: 110 }).material.map;
  const geo = new THREE.PlaneGeometry(1, 1, 1, N), pos = geo.attributes.position, uv = geo.attributes.uv, m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })), curl = mesh(new THREE.CylinderGeometry(1, 1, w + 0.04, 36).rotateZ(HP), mat.white()), ends = [-1, 1].map((s) => mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.03, 32).rotateZ(HP), mat.lav(), P(s * (w / 2 + 0.025), 0, 0))); m.frustumCulled = curl.frustumCulled = false; curl.add(...ends);
  const g = group(m, curl); g.userData = { roll(s, T = 0) { g.visible = s > 0.02; if (!g.visible) return null; for (let i = 0; i <= N; i += 1) { const q = (i / N) * s, p = fn(q); for (let e = 0; e < 2; e += 1) { pos.setXYZ(i * 2 + e, p[0] + (e - 0.5) * w, p[1], p[2]); uv.setXY(i * 2 + e, e, 1 - q / L); } } pos.needsUpdate = uv.needsUpdate = true; const r = 0.12 + 0.62 * Math.sqrt(Math.max(0, 1 - s / L)), p = fn(s), b = fn(Math.max(0, s - 0.1)), dy = p[1] - b[1], dz = p[2] - b[2], l = Math.hypot(dy, dz) || 1; curl.position.set(p[0], p[1] + (r * dz) / l, p[2] - (r * dy) / l); ends.forEach((o) => { o.position.x = Math.sign(o.position.x) * (w / 2 + 0.025); }); curl.scale.set(1, r, r); curl.rotation.x = 0; curl.visible = s < L - 0.02; return p; } }; return g;
}
/** a button as big as a table: PAY? on brick (you decide). From round 4.1's yes. press(p); you stand on it at TOP */
export function pay(R = 1.55) {
  const t = "PAY?", c = group(mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.92, 0.55, 64), mat.brick()), mesh(new THREE.TorusGeometry(R * 0.78, 0.09, 12, 64).rotateX(HP), mat.brick(), P(0, 0.24))), f = word(t, R * 1.6, R, R * 0.42, { color: PAL.white }); f.rotation.x = -HP; f.position.y = 0.3; f.renderOrder = 5; c.add(f);
  const base = group(mesh(new THREE.CylinderGeometry(R * 1.1, R * 1.2, 0.5, 64), mat.black()), mesh(new THREE.TorusGeometry(R * 1.02, 0.06, 10, 64).rotateX(HP), mat.white(), P(0, 0.24)), c), g = group(base, mesh(rbox(R * 1.1, 1.0, R * 0.9, 0.2, 4), mat.black(), P(0, 0.4, -0.3))); base.position.set(0, 1.15, 0); base.rotation.x = 0.95; g.userData = { TOP: 2.0, press(d) { c.position.y = 0.42 - 0.27 * d; } }; g.userData.press(0); return g;
}
/** the sticker AGENT, round and as big as a wheel (the peeler of round 4.1). peel(p, dir) rolls it up from one side, 0 = flat, 1 = off */
export function sticker(R = 1.75) {
  const w = 2 * R, h = w, ppu = 190, canvas = (f) => { const c = document.createElement("canvas"); c.width = w * ppu; c.height = h * ppu; const x = c.getContext("2d"); x.scale(ppu, ppu); f(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }, out = (x, e, c) => { x.beginPath(); x.arc(R, R, R - e, 0, 7); x.fillStyle = c; x.fill(); };
  const front = canvas((x) => { out(x, 0.01, PAL.black); out(x, 0.06, PAL.white); out(x, 0.18, PAL.lav); x.strokeStyle = PAL.white; x.lineWidth = 0.05; x.beginPath(); x.arc(R, R, R - 0.34, 0, 7); x.stroke(); print(x, "AGENT", R, R + 0.31, 0.62, { set: "head", color: PAL.black }); [-1, 1].forEach((s) => { print(x, "NEW", R, R + s * 0.85 + 0.1, 0.2, { color: PAL.white, track: 0.12 }); }); }), back = canvas((x) => out(x, 0.01, "#EDE6EE"));
  const g = new THREE.PlaneGeometry(w, h, 56, 40), Q = g.attributes.position, base = Array.from({ length: Q.count }, (_, i) => [Q.getX(i), Q.getY(i)]), C = new THREE.BufferAttribute(new Float32Array(Q.count * 3).fill(1), 3); g.setAttribute("color", C); const mk = (map, side) => new THREE.MeshBasicMaterial({ map, side, transparent: true, alphaTest: 0.35, vertexColors: true }), a = new THREE.Mesh(g, mk(front, THREE.FrontSide)), b = new THREE.Mesh(g, mk(back, THREE.BackSide)); a.frustumCulled = b.frustumCulled = false; a.renderOrder = b.renderOrder = 6;
  const o = group(a, b); o.userData = { R, peel(p, dir = [1, 0.75], r = 0.42) { const l = Math.hypot(...dir), n = [dir[0] / l, dir[1] / l], d0 = mix(R, -R, p); base.forEach(([x, y], i) => { const q = x * n[0] + y * n[1] - d0; if (q <= 0 || p <= 0) { Q.setXYZ(i, x, y, 0); C.setXYZ(i, 1, 1, 1); return; } const f = q / r, c = r * (1 - 0.022 * f), al = c * Math.sin(f), z = r - c * Math.cos(f), s = 0.86 + 0.14 * Math.cos(f); Q.setXYZ(i, x + n[0] * (al - q), y + n[1] * (al - q), z + 0.01); C.setXYZ(i, s, s, s); }); Q.needsUpdate = C.needsUpdate = true; } }; return o;
}
/** a suitcase, lavender with black straps (round 6.5) */
export function suitcase(w = 1.5, h = 1.1) { const k = mat.black(), g = group(mesh(rbox(w, h, 0.62, 0.2, 5), mat.lav(), P(0, h / 2 + 0.08)), ...[-1, 1].flatMap((q) => [mesh(rbox(0.14, h + 0.04, 0.66, 0.05, 2), k, P(q * w * 0.3, h / 2 + 0.08)), mesh(new THREE.SphereGeometry(0.1, 14, 10), k, P(q * w * 0.36, 0.08, 0.12))])); g.add(mesh(new THREE.TorusGeometry(0.24, 0.07, 12, 28, Math.PI), k, P(0, h + 0.08))); return g; }
/** a station lamp: a black pole with an arm, the globe hangs and swings: swing(a). 7.4 high */
export function lamp(H = 7.4) { const k = mat.black(), h = new THREE.Group(); h.position.set(0.95, H - 0.15, 0); h.add(mesh(rbox(0.07, 0.6, 0.07, 0.03, 1), k, P(0, -0.3)), mesh(new THREE.SphereGeometry(0.46, 28, 20), mat.flat("#FFFFFF"), P(0, -0.98)), mesh(new THREE.CylinderGeometry(0.2, 0.42, 0.24, 28), k, P(0, -0.62))); const g = group(mesh(rbox(0.2, H, 0.2, 0.08, 3), k, P(0, H / 2)), mesh(rbox(1.2, 0.16, 0.16, 0.07, 3), k, P(0.5, H - 0.1)), mesh(new THREE.CylinderGeometry(0.4, 0.46, 0.2, 30), k, P(0, 0.1)), h); g.userData = { swing(a) { h.rotation.z = a; } }; return g; }
/** Only the front of a train, as tall as a house: 6.8 wide, 8.6 high, 27 long. White with a lavender stripe, our own, no real railway. Origin on the floor under
 *  its nose, it looks along +z. lamps(p) switches its lights on. Let it come: train.position.z from far behind to where it stops */
export function train() {
  const w = mat.solid("#FBF8FA", { roughness: 0.4 }), k = mat.black({ roughness: 0.35 }), l = mat.lav(), g = new THREE.Group(), B = 6.8;
  g.add(mesh(rbox(B, 7.7, 27, 1.5, 8), w, P(0, 4.75, -14.1)), mesh(rbox(B - 0.5, 3.6, 2.4, 1.15, 8), w, P(0, 2.75, -0.95)), mesh(rbox(B + 0.06, 0.55, 25.6, 0.2, 3), l, P(0, 3.0, -14.3)), mesh(rbox(B - 0.42, 0.5, 2.46, 0.24, 5), l, P(0, 3.0, -0.95)), mesh(rbox(B - 0.9, 1.1, 2.6, 0.3, 4), k, P(0, 0.78, -1.3)), mesh(rbox(B - 0.1, 0.8, 25, 0.2, 3), k, P(0, 0.6, -14.6)));
  for (let i = 0; i < 4; i += 1) [-1, 1].forEach((s) => g.add(mesh(rbox(0.12, 1.7, 3.9, 0.35, 4), k, P(s * (B / 2 + 0.0), 6.0, -5.4 - i * 5.2))));
  const glass = mesh(rbox(5.3, 2.35, 0.3, 0.6, 6), k, P(0, 6.25, -0.62)); glass.rotation.x = -0.06; g.add(glass); const shine = mesh(new THREE.ShapeGeometry(((s) => { s.moveTo(-1.9, -0.9); s.lineTo(-1.1, -0.9); s.lineTo(-0.2, 0.9); s.lineTo(-1.0, 0.9); s.closePath(); return s; })(new THREE.Shape())), mat.flat("#FFFFFF", { transparent: true, opacity: 0.16, depthWrite: false }), P(0, 6.25, -0.45)); shine.rotation.x = -0.06; g.add(shine);
  [-1, 1].forEach((s) => { const a = mesh(rbox(0.07, 1.5, 0.07, 0.03, 2), mat.solid("#8E8580"), P(s * 0.75, 5.85, -0.4)); a.rotation.z = s * 0.7; g.add(a); });
  const lamps = [-1, 1].map((s) => { const q = group(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.2, 36).rotateX(Math.PI / 2), k), mesh(new THREE.CircleGeometry(0.38, 36), mat.flat("#FFFFFF"), P(0, 0, 0.11))); q.position.set(s * 2.05, 3.82, 0.22); q.scale.setScalar(0.85); g.add(q); const halo = decal(3.4, 3.4, (x) => { const r = x.createRadialGradient(1.7, 1.7, 0.2, 1.7, 1.7, 1.7); r.addColorStop(0, "rgba(255,255,255,.9)"); r.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = r; x.fillRect(0, 0, 3.4, 3.4); }, { ppu: 60 }); halo.position.set(s * 2.05, 3.82, 0.4); g.add(halo); return halo; });
  g.userData = { TOP: 8.6, lamps(p) { lamps.forEach((h) => { h.material.opacity = p; h.visible = p > 0.01; }); } }; g.userData.lamps(1); return g;
}
export function dust(n = 12, seed = 3, R = 1.6) { const m = Array.from({ length: n }, () => mesh(new THREE.SphereGeometry(0.2, 14, 10), mat.flat("#E6D9CC", { transparent: true, depthWrite: false }))), g = group(...m); g.userData = { run(T, t0, life = 1.2) { const x = T - t0; g.visible = x > 0 && x < life; if (!g.visible) return; const p = E.out3(x / life); m.forEach((s, i) => { const a = hash(seed + i) * 6.28, r = R * (0.5 + 0.7 * hash(seed + i + 30)); s.position.set(Math.cos(a) * r * p * 1.3, 0.15 + 0.9 * hash(i + seed + 60) * p, Math.sin(a) * r * p * 0.5 + 0.3); s.scale.setScalar(0.6 + 1.5 * p); s.material.opacity = 0.75 * (1 - x / life); }); } }; return g; }
