// The things of this round: the magic stage, the plug as big as a car, the four jobs, the tape, the app tiles, the wall switch.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, extrude, decal, print, rr, text3, tint, hash } from "./lib.js";
import * as O from "./objects.js";

const P = (x, y, z = 0) => ({ x, y, z }), DARK = "#3A3140", WARM = "#FFF3DC";
/** a five-pointed star with soft corners, as a solid */
export function star(r, material, depth = 0.16) { const s = new THREE.Shape(); for (let i = 0; i <= 10; i += 1) { const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.52 : r; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } return mesh(extrude(s, { depth, bevel: 0.04, seg: 3, crease: 1 }), material); }

/** the magic stage. TOP = the height of its boards. light(v) 0 to 1; curtain(v) 1 = up, 0 = a heap on the floor; glow(v) = the sign behind it.
 *  Origin on the floor, in the middle */
export const TOP = 0.62;
export function theatre({ sign = true } = {}) {
  const g = new THREE.Group(), W = 6.5, H = 5.0, bk = mat.black(), wall = mat.solid("#2A242E", { roughness: 0.9 });
  g.add(mesh(rbox(W + 0.3, TOP, 3.5, 0.14, 4), bk, P(0, TOP / 2, 0)), mesh(rbox(W + 0.05, 0.1, 3.2, 0.05, 2), mat.white(), P(0, TOP, -0.04)), mesh(rbox(W - 0.5, H - 0.4, 0.22, 0.05, 2), wall, P(0, H / 2, -1.52)));
  [-1, 1].forEach((s) => g.add(mesh(rbox(0.42, H, 0.5, 0.12, 4), bk, P(s * (W / 2 - 0.12), H / 2, -1.2)))); g.add(mesh(rbox(W + 0.5, 0.52, 0.72, 0.16, 4), bk, P(0, H, -1.15)));
  // the row of lamps along the front edge
  const bulb = mat.flat(WARM), geo = new THREE.SphereGeometry(0.105, 18, 12); for (let i = 0; i < 9; i += 1) g.add(mesh(geo, bulb, P((i - 4) * 0.74, TOP - 0.29, 1.76)));
  // the curtain: soft folds, five quiet stars
  const cw = W - 0.7, ch = H - 0.86, cg = new THREE.PlaneGeometry(cw, ch, 120, 10), q = cg.attributes.position; cg.translate(0, ch / 2, 0); for (let i = 0; i < q.count; i += 1) { const x = q.getX(i), y = q.getY(i) / ch; q.setZ(i, 0.1 * Math.sin(x * 7.4 + 0.5 * Math.sin(y * 3)) * (0.6 + 0.4 * (1 - y))); } cg.computeVertexNormals();
  const cm = mat.solid("#A98CC7", { side: THREE.DoubleSide, roughness: 0.85 }), cloth = mesh(cg, cm), sm = mat.solid("#CBB7DF", { roughness: 0.8 }), cur = group(cloth), stars = [[-2.2, 3.3, 0.3], [-1.1, 1.05, 0.2], [2.2, 3.25, 0.32], [2.35, 1.3, 0.2], [0.05, 3.5, 0.18]].map(([x, y, r]) => { const s = star(r, sm); s.position.set(x, y, 0.16); cur.add(s); return s; }); cur.position.set(0, TOP + 0.04, -0.92); g.add(cur);
  // the light: a cone from above and a round spot on the boards
  const cone = mesh(new THREE.CylinderGeometry(0.24, 1.75, H - 0.7, 48, 1, true), mat.flat("#FFFFFF", { transparent: true, depthWrite: false, side: THREE.BackSide })); cone.position.set(0, TOP + (H - 0.7) / 2, 0.1); cone.renderOrder = 3;
  const spot = decal(3.7, 2.2, (x, w, h) => { x.translate(w / 2, h / 2); x.scale(1, h / w); const r = x.createRadialGradient(0, 0, 0, 0, 0, w / 2); r.addColorStop(0, "rgba(203,183,223,1)"); r.addColorStop(0.75, "rgba(203,183,223,.85)"); r.addColorStop(1, "rgba(203,183,223,0)"); x.fillStyle = r; x.fillRect(-w, -w, 2 * w, 2 * w); }); spot.rotation.x = -Math.PI / 2; spot.position.set(0, TOP + 0.062, 0.1); g.add(cone, spot);
  let glow = () => {}, board = null; if (sign) {
    const b = group(mesh(rbox(5.0, 1.62, 0.2, 0.22, 4), bk)), ink = decal(4.8, 1.5, (x, w) => { rr(x, 0.06, 0.06, w - 0.12, 1.38, 0.18); x.lineWidth = 0.055; x.strokeStyle = WARM; x.stroke(); print(x, "I NEED A", w / 2, 0.61, 0.3, { set: "head", color: WARM }); print(x, "PRESENTATION", w / 2, 1.17, 0.365, { set: "head", color: WARM }); }, { ppu: 220 }), halo = decal(6.4, 3.2, (x, w, h) => { x.translate(w / 2, h / 2); x.scale(1, h / w); const r = x.createRadialGradient(0, 0, w * 0.1, 0, 0, w / 2); r.addColorStop(0, "rgba(255,226,178,.95)"); r.addColorStop(1, "rgba(255,226,178,0)"); x.fillStyle = r; x.fillRect(-w, -w, 2 * w, 2 * w); }); // the sign has a light of its own
    ink.position.z = 0.115; halo.position.z = -0.13; b.add(halo, ink); b.position.set(0, 3.72, -1.27); g.add(b); board = b; glow = (v) => { halo.material.opacity = 0.62 * v; ink.material.color.setScalar(mix(0.55, 1, clamp(v))); b.scale.setScalar(1 + 0.03 * Math.max(0, v - 1)); };
  }
  g.userData = { stars, board, light(v) { cone.material.opacity = 0.3 * v; cone.visible = v > 0.01; spot.material.opacity = v; tint(bulb.color, DARK, WARM, v); tint(cm.color, "#75618B", "#A98CC7", v); tint(sm.color, "#83709A", "#CBB7DF", v); },
    /** where the light stands on the stage */ aim(x) { cone.position.x = spot.position.x = x; },
    curtain(v) { cur.scale.set(1, mix(0.085, 1, v), mix(3.2, 1, v)); cur.position.z = mix(-0.7, -0.92, v); stars.forEach((s) => { s.visible = v > 0.35; }); }, glow };
  g.userData.light(1); return g;
}

/** the plug, about as big as you'd expect of a car. Its prongs point to +x; origin where they leave the body, in the middle of it. TAIL = where the cable starts */
export const TAIL = [-3.05, 0, 0];
export function plug(word = "AI") {
  const lav = mat.lav(), bk = mat.black(), metal = mat.solid("#CFC8CC", { roughness: 0.35 }), g = group(mesh(rbox(1.9, 1.95, 1.5, 0.42, 7), lav, P(-1.0, 0, 0)), mesh(rbox(0.28, 2.15, 1.7, 0.13, 5), bk, P(-0.12, 0, 0)), mesh(rbox(0.62, 1.35, 1.1, 0.26, 5), lav, P(-2.08, 0, 0)));
  [0, 1, 2].forEach((i) => g.add(mesh(rbox(0.16, 0.98 - 0.13 * i, 0.84 - 0.1 * i, 0.07, 3), bk, P(-2.46 - 0.2 * i, 0, 0)))); [-1, 1].forEach((s) => g.add(mesh(rbox(0.95, 0.24, 0.34, 0.08, 4), metal, P(0.42, s * 0.48, 0))));
  if (word) { const t = text3(word, bk, { size: 0.86, depth: 0.14, bevel: 0.02 }); t.position.set(-1.22, 0, 0.78); g.add(t); } return g;
}
/** the socket, a plate as big as a door. Its face looks to -x. Origin on the floor; MID = the height of the holes */
export const MID = 2.0;
export function socket() {
  const g = group(mesh(rbox(0.5, 4.1, 3.3, 0.24, 6), mat.white(), P(0.25, 2.05, 0)), mesh(rbox(0.2, 4.36, 3.56, 0.1, 5), mat.black(), P(0.52, 2.18, 0))), cup = mesh(new THREE.CylinderGeometry(1.32, 1.32, 0.1, 64), mat.solid("#DDD3DA"), P(-0.03, MID, 0)), rim = mesh(new THREE.TorusGeometry(1.32, 0.07, 12, 72), mat.black(), P(-0.06, MID, 0)); cup.rotation.z = Math.PI / 2; rim.rotation.y = Math.PI / 2; g.add(cup, rim);
  [-1, 1].forEach((s) => g.add(mesh(rbox(0.08, 0.36, 0.48, 0.04, 3), mat.black(), P(-0.07, MID + s * 0.48, 0)))); [[3.72, 0], [0.4, 0]].forEach(([y, z]) => { const c = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.06, 24), mat.black(), P(-0.01, y, z)); c.rotation.z = Math.PI / 2; g.add(c); }); return g;
}
/** a live cable through the points pts(T), plus one whip that runs along it. put(points, wave): wave = null or { u, amp } */
export function cable(r = 0.15) {
  const l = O.liveLine(150, { r, color: "#1D191E", sides: 9 }), beads = [0, 1, 2, 3, 4].map(() => mesh(new THREE.SphereGeometry(r * 1.75, 20, 14), mat.lav())), g = group(l, ...beads), c = new THREE.CatmullRomCurve3([], false, "centripetal"), v = new THREE.Vector3();
  g.userData = { put(points, wave, T = 0, power = 0) { c.points = points.map((p) => new THREE.Vector3(...p)); c.needsUpdate = true; c.updateArcLengths(); const at = (u) => { c.getPoint(clamp(u), v); const e = wave ? wave.amp * Math.exp(-(((u - wave.u) / 0.085) ** 2)) * Math.sin((Math.PI / 2) * clamp(u * 9)) * Math.sin((Math.PI / 2) * clamp((1 - u) * 9)) : 0; return [v.x, v.y + e, v.z + 0.25 * e]; }; l.userData.line(at); beads.forEach((b, i) => { const u = (T * 0.3 + i / 5) % 1; b.position.set(...at(0.03 + 0.94 * u)); b.scale.setScalar(Math.max(0.001, power * Math.min(1, 9 * u, 9 * (1 - u)))); b.visible = power > 0.01; }); } }; return g;
}
/** the four jobs, each wider and heavier than the one before. Origin at the bottom */
export const JOBS = [["LEARN THE TOOL", 2.75, 0.68], ["FIND THE DATA", 3.0, 0.78], ["FIND THE IMAGES", 3.35, 0.88], ["ARRANGE IT ALL", 3.8, 1.04]];
export const job = (i) => { const [t, w, h] = JOBS[i]; return O.plank(t, { w, h, d: 1.2 + 0.18 * i }); };
export const PARTS = ["OUTLINE", "CARDS", "LAYOUTS", "IMAGES", "THEME"];
export const part = (i, w = 2.4, h = 0.5) => O.plank(PARTS[i], { w, h, d: 1.25, m: mat.lav(), ink: PAL.black });

/** a presentation that is built in five steps, one for each of PARTS. show(n): 0 = an empty sheet, 5 = finished. Origin in the middle */
export function screen(w = 3.7, h = 2.55) {
  const bar = (x, a, b, c, d, col) => { rr(x, a, b, c, d, d / 2); x.fillStyle = col; x.fill(); }, C = 4, cw = (w - 0.3 - 0.14 * (C - 1)) / C, rows = 2, rh = (h - 0.36 - 0.16) / rows;
  const cards = (x, n) => { const T = n >= 5 ? { ink: "#0B090B", soft: "#C9B8DA", paper: "#F4EDFA", pic: "#8F6FB3" } : { ink: "#8E8580", soft: "#E1D9DE", paper: "#FFFFFF", pic: "#B9AFB5" }; if (n >= 5) { x.fillStyle = "#A98CC7"; x.fillRect(0, 0, w, h); }
    for (let i = 0; i < 8; i += 1) { const X = 0.15 + (i % C) * (cw + 0.14), Y = 0.18 + Math.floor(i / C) * (rh + 0.16), k = (i * 3 + 1) % 4; x.save(); rr(x, X, Y, cw, rh, 0.09); x.fillStyle = T.paper; x.fill(); x.lineWidth = 0.035; x.strokeStyle = n >= 5 ? "#0B090B" : "#8E8580"; x.stroke(); x.clip();
      if (n === 2) { bar(x, X + 0.1, Y + 0.13, cw * 0.6, 0.1, T.ink); [0, 1, 2].forEach((j) => bar(x, X + 0.1, Y + 0.38 + j * 0.19, cw * [0.74, 0.6, 0.68][j], 0.08, T.soft)); }
      else { const box = [[0.1, 0.12, cw - 0.2, rh * 0.42], [0.1, rh * 0.52, cw - 0.2, rh * 0.38], [0.1, 0.12, cw * 0.42, rh - 0.24], [cw * 0.5, 0.12, cw * 0.42, rh - 0.24]][k], tx = [[0.1, rh * 0.62, cw * 0.74], [0.1, 0.14, cw * 0.74], [cw * 0.58, 0.2, cw * 0.32], [0.1, 0.2, cw * 0.32]][k];
        bar(x, X + tx[0], Y + tx[1], tx[2], 0.1, T.ink); [1, 2].slice(0, k < 2 ? 1 : 2).forEach((j) => bar(x, X + tx[0], Y + tx[1] + 0.18 * j, tx[2] * 0.8, 0.08, T.soft));
        x.save(); rr(x, X + box[0], Y + box[1], box[2], box[3], 0.05); if (n === 3) { x.setLineDash([0.07, 0.05]); x.lineWidth = 0.025; x.strokeStyle = "#8E8580"; x.stroke(); } else { x.fillStyle = T.pic; x.fill(); x.clip(); const [a, b, c, d] = [X + box[0], Y + box[1], box[2], box[3]]; x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(a + c * 0.72, b + d * 0.3, 0.07, 0, 7); x.fill(); x.fillStyle = n >= 5 ? "#0B090B" : "#8E8580"; x.beginPath(); x.moveTo(a, b + d); x.lineTo(a + c * 0.38, b + d * 0.42); x.lineTo(a + c * 0.62, b + d * 0.78); x.lineTo(a + c * 0.78, b + d * 0.58); x.lineTo(a + c, b + d); x.fill(); } x.restore(); }
      x.restore(); } };
  const draw = [() => {}, (x) => { for (let i = 0; i < 8; i += 1) { const y = 0.24 + i * ((h - 0.4) / 8); print(x, String(i + 1), 0.32, y + 0.15, 0.17, { set: "head", color: PAL.black }); bar(x, 0.6, y, (w - 1) * (0.55 + 0.42 * hash(i + 4)), 0.16, i ? "#CDC4CA" : PAL.black); } }, ...[2, 3, 4, 5].map((n) => (x) => cards(x, n))];
  const back = group(mesh(rbox(w + 0.24, h + 0.24, 0.2, 0.16, 5), mat.black(), P(0, 0, -0.12))), S = draw.map((f) => { const d = decal(w, h, (x) => { rr(x, 0, 0, w, h, 0.1); x.fillStyle = PAL.white; x.fill(); x.save(); x.clip(); f(x); x.restore(); }, { ppu: 170 }); d.position.z = 0.02; back.add(d); return d; });
  back.userData = { w, h, show(n) { S.forEach((d, i) => { d.visible = i === n; }); } }; back.userData.show(0); return back;
}
/** a measuring tape that is pulled up out of its case. pull(length). Origin at the bottom of the tape, in the middle */
export function tape(max) {
  const w = 0.52, t = decal(w, max, (x) => { x.fillStyle = PAL.white; x.fillRect(0, 0, w, max); x.fillStyle = PAL.black; x.fillRect(0, 0, 0.035, max); x.fillRect(w - 0.035, 0, 0.035, max); for (let i = 1; i * 0.16 < max; i += 1) { const big = i % 4 === 0; x.fillRect(0, max - i * 0.16 - 0.014, big ? 0.32 : 0.17, big ? 0.04 : 0.026); } }, { ppu: 170 }); t.geometry.translate(0, max / 2, 0);
  const hook = mesh(rbox(w + 0.22, 0.13, 0.26, 0.05, 3), mat.brick()), box = group(mesh(rbox(0.98, 0.86, 0.62, 0.2, 5), mat.black(), P(0, 0.1, -0.12)), mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.06, 32).rotateX(Math.PI / 2), mat.white(), P(0, 0.1, 0.2))), g = group(t, hook, box);
  box.position.set(0, -0.42, 0); g.userData = { pull(l) { const p = clamp(l / max, 0.004, 1); t.scale.y = p; t.material.map.repeat.y = p; t.material.map.offset.y = 0; t.visible = l > 0.01; hook.position.set(0, Math.max(0, l), 0.02); } }; return g;
}
/** an app you could unplug: a white tile whose front is a door, hinged on the side s (-1 left, 1 right), and the AI's work behind it.
 *  open(v) 0 to 1. No real app and no real logo, only a drawing of what it's for */
const ICON = {
  mail: (x) => { rr(x, -0.52, -0.36, 1.04, 0.72, 0.1); x.stroke(); x.beginPath(); x.moveTo(-0.46, -0.28); x.lineTo(0, 0.08); x.lineTo(0.46, -0.28); x.stroke(); },
  photo: (x) => { rr(x, -0.52, -0.42, 1.04, 0.84, 0.12); x.stroke(); x.beginPath(); x.moveTo(-0.46, 0.3); x.lineTo(-0.14, -0.06); x.lineTo(0.12, 0.2); x.lineTo(0.26, 0.06); x.lineTo(0.46, 0.28); x.stroke(); x.beginPath(); x.arc(0.24, -0.18, 0.09, 0, 7); x.fill(); },
  music: (x) => { x.beginPath(); x.moveTo(-0.24, 0.3); x.lineTo(-0.24, -0.38); x.lineTo(0.36, -0.5); x.lineTo(0.36, 0.18); x.stroke(); [[-0.37, 0.32], [0.23, 0.2]].forEach(([a, b]) => { x.beginPath(); x.ellipse(a, b, 0.17, 0.13, -0.3, 0, 7); x.fill(); }); },
  chat: (x) => { x.beginPath(); x.roundRect(-0.52, -0.44, 1.04, 0.7, 0.2); x.stroke(); x.beginPath(); x.moveTo(-0.28, 0.26); x.lineTo(-0.3, 0.52); x.lineTo(0.0, 0.27); x.fill(); [-0.24, 0, 0.24].forEach((a) => { x.beginPath(); x.arc(a, -0.09, 0.065, 0, 7); x.fill(); }); },
};
export function tile(icon, word, s = -1, w = 2.15) {
  const body = mesh(rbox(w, w, 0.8, 0.3, 6), mat.black()), inside = mesh(rbox(w - 0.26, w - 0.26, 0.1, 0.2, 4), mat.lav(), P(0, 0, 0.42)), t = decal(w - 0.3, w - 0.3, (x, a, b) => { const k = Math.min(0.42, 0.668 * (a - 0.24) / Math.max(1e-3, print(x, word, -99, -99, 0.668, { set: "head" }))); print(x, "THE AI", a / 2, b * 0.36, 0.17, { color: PAL.black, track: 0.05 }); print(x, word, a / 2, b * 0.68, k, { set: "head", color: PAL.black }); }, { ppu: 200 }); t.position.z = 0.482;
  const door = group(mesh(rbox(w + 0.04, w + 0.04, 0.2, 0.28, 6), mat.white(), P((-s * w) / 2, 0, 0.1)), decal(w - 0.4, w - 0.4, (x, a, b) => { x.translate(a / 2, b / 2); x.lineWidth = 0.13; x.lineCap = x.lineJoin = "round"; x.strokeStyle = x.fillStyle = PAL.black; x.scale(1.12, 1.12); ICON[icon](x); }, { ppu: 200 })); door.children[1].position.set((-s * w) / 2, 0, 0.212); door.position.set((s * w) / 2, 0, 0.44);
  const g = group(body, inside, t, door); g.userData = { w, open(v) { door.rotation.y = s * 1.95 * v; } }; return g;
}
/** a wall switch as tall as a house. tilt(v): 0 = off, 1 = on. Origin on the floor */
export function wallSwitch() {
  const W = 3.9, H = 4.7, g = group(mesh(rbox(W + 0.3, H + 0.3, 0.3, 0.42, 6), mat.black(), P(0, H / 2 + 0.05, -0.32)), mesh(rbox(W, H, 0.44, 0.36, 6), mat.white(), P(0, H / 2 + 0.05, -0.1)), mesh(rbox(2.5, 3.5, 0.1, 0.16, 4), mat.black(), P(0, H / 2 + 0.05, 0.12))), r = group(mesh(rbox(2.26, 3.26, 0.62, 0.2, 5), mat.solid("#2A242E"))), say = (t, y, c, k) => { const d = decal(2.1, 1.3, (x, w, h) => print(x, t, w / 2, h / 2 + k / 2, k, { set: "head", color: c }), { ppu: 220 }); d.position.set(0, y, 0.322); r.add(d); return d; };
  say("ON", 0.86, "#766A7C", 0.42); say("OFF", -0.68, PAL.white, 0.66); r.position.set(0, H / 2 + 0.05, 0.3); g.add(r); g.userData = { rocker: r, H, W, tilt(v) { r.rotation.x = mix(0.13, -0.13, v); } }; g.userData.tilt(0); return g;
}
