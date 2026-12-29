// The things of this round: the piano whose twelve keys are the twelve superpowers, the alarm clock, the bed, and everything they meet.
import { THREE, PAL, E, seg, mix, clamp, hash, mat, mesh, group, rbox, extrude, roundRect, decal, card, print, rr, blob, em, cap, text3, tint } from "./lib.js";
import { powerIcon, POWERS } from "./powers.js";
import { loud } from "./voice.js";

const P = (x, y, z = 0) => ({ x, y, z });

// ------------------------------------------------------------------ the piano
/** W = from one white key to the next, L = how long they are, TOP = how high the white ones are, BTOP = the black ones, H = the back rail.
 *  KEYS[i] = [black?, where it stands, which superpower], i = 0 C, 1 C#, 2 D, 3 D#, 4 E, 5 F, 6 F#, 7 G, 8 G#, 9 A, 10 A#, 11 B */
export const PIANO = { W: 2.4, L: 8.2, TOP: 1.6, BTOP: 2.5, BZ: -3.5, H: 3.0,
  KEYS: [[0, -3, 5], [1, -2.5, 0], [0, -2, 6], [1, -1.5, 4], [0, -1, 8], [0, 0, 7], [1, 0.5, 2], [0, 1, 11], [1, 1.5, 3], [0, 2, 9], [1, 2.5, 1], [0, 3, 10]] };
const LAV = new THREE.Color("#A98CC7");
/**
 * One octave, twelve keys, each as big as a car. Origin on the floor, in the middle of its front edge; it goes back to z = -8.9 and is 17.4 wide.
 *   const p = piano(), u = p.userData;   u.press(i, 0..1) lets key i go down, u.light(i, 0..1) makes it glow in lavender,
 *   u.lift(i, 0..1) lifts it at its front edge and light falls out from under it, u.spot(i, z = -1.7) = [x, y, z] on top of key i, measured from the
 *   origin, with its press and lift counted in (so call it after them). i = 0 C to 11 B, the names are in PIANO.KEYS. { plain: true } = without names
 */
export function piano({ plain = false } = {}) {
  const { W, L, TOP, BTOP, BZ, H, KEYS } = PIANO, g = new THREE.Group(), out = 8.7, body = mat.white({ roughness: 0.5 }), all = [];
  // the case: a floor with a lavender line in front, two cheeks, a rail behind with a strip of felt
  const frame = new THREE.Group(); g.add(frame);
  frame.add(mesh(rbox(out * 2, 0.5, L + 0.7, 0.12, 3), body, P(0, 0.25, -(L + 0.7) / 2)), mesh(rbox(out * 2 - 0.5, 0.2, 0.1, 0.04, 2), mat.lav(), P(0, 0.27, 0.0)));
  [-1, 1].forEach((s) => frame.add(mesh(rbox(0.28, 1.86, L + 0.7, 0.13, 4), body, P(s * (out - 0.13), 0.93, -(L + 0.7) / 2))));
  frame.add(mesh(rbox(out * 2, H, 0.9, 0.2, 4), body, P(0, H / 2, -L - 0.55)), mesh(rbox(out * 2 - 0.7, 0.16, 0.2, 0.06, 2), mat.lav(), P(0, TOP + 0.05, -L + 0.0)));
  const wGeo = rbox(W - 0.07, 1.0, L - 0.25, 0.13, 4), bGeo = rbox(1.46, 1.7, 4.5, 0.17, 4);
  KEYS.forEach(([black, at, pow], i) => {
    const skin = black ? mat.black({ roughness: 0.42 }) : mat.solid("#FBF8FA", { roughness: 0.55 }), base = skin.color.clone(), ink = black ? PAL.white : PAL.black, key = new THREE.Group(), x = at * W, l = black ? 4.5 : L - 0.25, top = black ? BTOP : TOP, front = black ? BZ : -0.12, h = black ? 1.7 : 1.0;
    key.position.set(x, top, -L + 0.05); const z = front + L - 0.05; key.add(mesh(black ? bGeo : wGeo, skin, P(0, -h / 2, z - l / 2)));
    if (!plain) {
      const w = black ? 1.36 : W - 0.27, name = POWERS[pow], c = Math.min(black ? 0.2 : 0.29, ((w - 0.06) / em(name, "head", -0.01)) * cap("head"));
      const word = decal(w, 0.5, (q, a, b) => print(q, name, a / 2, b / 2 + c / 2, c, { set: "head", color: ink, track: -0.01 }), { ppu: 330 }); word.position.set(0, black ? -0.42 : -0.43, z + 0.012); word.renderOrder = 3; key.add(word);
      const r = black ? 0.5 : 0.78, ic = decal(r * 2.3, r * 2.3, (q, a) => powerIcon(q, pow, a / 2, a / 2, r, { ink, paper: black ? "#1D191E" : "#FBF8FA" }), { ppu: 150 }), lit = decal(r * 2.3, r * 2.3, (q, a) => powerIcon(q, pow, a / 2, a / 2, r, { ink, paper: PAL.lav }), { ppu: 150 });
      [ic, lit].forEach((d) => { d.rotation.x = -Math.PI / 2; d.position.set(0, 0.014, z - (black ? 0.95 : 1.75)); d.renderOrder = 3; key.add(d); }); key.userData = { ic, lit, word };
    }
    // what falls out from under a lifted key: a bright slab in its bed, and a fan of light to the front
    const slab = mesh(new THREE.BoxGeometry(W - 0.2, 0.05, L - 0.8), mat.flat("#F4ECFB")), fan = mesh(new THREE.PlaneGeometry(1, 1), mat.flat("#E9DAF8", { transparent: true, depthWrite: false, side: THREE.DoubleSide })); slab.position.set(x, 0.56, -L / 2); fan.visible = slab.visible = false; fan.renderOrder = 4;
    fan.geometry = new THREE.BufferGeometry(); fan.geometry.setAttribute("position", new THREE.Float32BufferAttribute([-1.1, 0, 0, 1.1, 0, 0, 2.3, 0, 4.4, -2.3, 0, 4.4], 3)); fan.geometry.setIndex([0, 3, 2, 0, 2, 1]); fan.position.set(x, 0.03, 0.06);
    g.add(key, slab, fan); all.push({ key, skin, base, x, top, front, slab, fan, press: 0, lift: 0, black });
  });
  const pose = (k) => { k.key.rotation.x = 0.062 * k.press - 0.3 * k.lift; k.slab.visible = k.fan.visible = k.lift > 0.01; k.fan.material.opacity = 0.85 * Math.min(1, k.lift * 1.6); };
  g.userData = { all, frame,
    /** how far key i has grown out of the case, and how far the case has rolled out from key 7 (round 7.6 starts with that key alone) */
    grow(i, p) { const k = all[i]; k.key.visible = p > 0.01; k.key.scale.y = Math.max(0.01, p); k.key.position.y = 0.55 + (k.top - 0.55) * p; /* a hair above the floor of the case: level with it, the icon flickers */ }, unroll(p) { frame.visible = p > 0.01; frame.scale.x = Math.max(0.01, p); frame.position.x = W * (1 - p); },
    press(i, p) { all[i].press = p; pose(all[i]); }, lift(i, p) { all[i].lift = p; pose(all[i]); },
    light(i, p) { const k = all[i], u = k.key.userData; p = clamp(p); k.skin.color.copy(k.base).lerp(LAV, p); k.skin.emissive.copy(LAV).multiplyScalar(0.22 * p); if (u.lit) { u.lit.material.opacity = p; u.lit.visible = p > 0.01; u.ic.material.opacity = 1 - p; u.ic.visible = p < 0.99; } },
    spot(i, z = -1.7) { const k = all[i], a = k.key.rotation.x, d = L - 0.05 + z; return [k.x, k.top - d * Math.sin(a), -L + 0.05 + d * Math.cos(a)]; } };
  KEYS.forEach((_, i) => { g.userData.press(i, 0); g.userData.light(i, 0); }); return g;
}

// ------------------------------------------------------------------ the alarm clock
/** Alarm Clock, as big as a wardrobe: two bells, a hammer, two feet, a big white dial, no face. 3.0 wide, 4.35 high, origin on the floor between its feet.
 *  time(hours) sets the hands (6.5 = half past six); sink(0..1) lets the bells hang; ring(T, 0..1) shakes hammer and bells; walk(T, on) = on tiptoe;
 *  puff(p) = it breathes in; sign(p) lets the sign 1 OF 12 hang on it; snooze(p) presses the button on its head */
export function clock() {
  const k = mat.black({ roughness: 0.5 }), w = mat.white(), R = 1.42, CY = 2.05, g = new THREE.Group(), b = new THREE.Group(); g.add(b);
  const drum = mesh(new THREE.CylinderGeometry(R, R, 1.25, 72).rotateX(Math.PI / 2), k), rim = mesh(new THREE.TorusGeometry(R - 0.06, 0.13, 16, 80), k, P(0, 0, 0.62)), rim2 = rim.clone(); rim2.position.z = -0.62;
  const D = R - 0.12, dial = decal(D * 2, D * 2, (x) => { x.translate(D, D); x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(0, 0, D - 0.01, 0, 7); x.fill(); for (let i = 0; i < 60; i += 1) { const a = (i / 60) * Math.PI * 2, big = i % 5 === 0; if (!big) { x.fillStyle = "#8E8580"; x.beginPath(); x.arc(Math.sin(a) * 1.17, -Math.cos(a) * 1.17, 0.012, 0, 7); x.fill(); } } for (let n = 1; n <= 12; n += 1) { const a = (n / 12) * Math.PI * 2; print(x, String(n), Math.sin(a) * 1.0, -Math.cos(a) * 1.0 + 0.105, 0.21, { set: "head", color: PAL.black }); } }, { ppu: 260 });
  dial.position.z = 0.66; dial.material.depthWrite = true; dial.material.alphaTest = 0.4;
  const hand = (l, t, z, m = k) => { const h = group(mesh(rbox(t, l + 0.2, 0.07, t * 0.45, 3), m, P(0, l / 2 - 0.1, 0))); h.position.z = z; return h; }, hh = hand(0.6, 0.17, 0.74), mm = hand(0.86, 0.11, 0.81), hub = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.12, 28).rotateX(Math.PI / 2), k, P(0, 0, 0.86));
  const face = group(drum, rim, rim2, dial, hh, mm, hub); face.position.y = CY; b.add(face);
  const tin = mat.solid("#F3EFF2", { roughness: 0.38 }), bells = [-1, 1].map((s) => { const q = new THREE.Group(), dome = mesh(new THREE.SphereGeometry(0.62, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), tin), lip = mesh(new THREE.TorusGeometry(0.6, 0.06, 12, 48).rotateX(Math.PI / 2), tin), under = mesh(new THREE.CircleGeometry(0.6, 40).rotateX(Math.PI / 2), mat.solid("#8E8580")), nut = mesh(new THREE.SphereGeometry(0.13, 18, 12), k, P(0, 0.66, 0)); const top = group(dome, lip, under, nut); top.position.y = 0.32; q.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.45, 14), k, P(0, 0.12, 0)), top); q.userData = { s, top }; b.add(q); return q; });
  const ham = group(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.72, 12), k, P(0, 0.36, 0)), mesh(rbox(0.36, 0.26, 0.3, 0.09, 3), k, P(0, 0.74, 0))); ham.position.set(0, CY + R, -0.1); b.add(ham);
  const btn = group(mesh(rbox(0.86, 0.24, 0.5, 0.11, 4), mat.brick())); btn.position.set(0, CY + R + 0.12, 0.42); b.add(btn);
  const feet = [-1, 1].map((s) => { const f = group(mesh(new THREE.CylinderGeometry(0.1, 0.15, 0.75, 18), k, P(0, 0.42, 0)), mesh(new THREE.SphereGeometry(0.24, 24, 16), k, P(0, 0.2, 0))); f.rotation.z = s * 0.35; f.position.set(s * 0.86, 0, 0.1); g.add(f); return f; });
  // the sign on a string round its neck
  const tag = group(mesh(rbox(2.3, 1.08, 0.14, 0.12, 3), mat.white()), decal(2.16, 0.94, (x, a, c) => { x.strokeStyle = PAL.black; x.lineWidth = 0.05; rr(x, 0.06, 0.06, a - 0.12, c - 0.12, 0.1); x.stroke(); print(x, "1 OF 12", a / 2, c / 2 + 0.2, 0.4, { set: "head", color: PAL.black }); }, { ppu: 260 })); tag.children[1].position.z = 0.078;
  [-1, 1].forEach((s) => { const l = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.35, 8), k, P(s * 0.62, 1.1, -0.02)); l.rotation.z = s * 0.33; tag.add(l); }); const hang = group(tag); hang.position.set(0, CY - 0.35, 1.08); b.add(hang);
  const u = g.userData = { body: b, TOP: CY + R + 1.0, face, btn, hand: { hh, mm },
    time(h) { hh.rotation.z = -(h / 12) * Math.PI * 2; mm.rotation.z = -(h % 1) * Math.PI * 2; },
    sink(p) { bells.forEach((q) => { const { s, top } = q.userData, a = 0.62 + 0.62 * p; q.position.set(Math.sin(a) * (R + 0.02) * s, CY + Math.cos(a) * (R + 0.02), -0.05); q.rotation.z = -s * (0.5 + 0.75 * p); top.rotation.z = -s * 0.25 * p; }); },
    ring(T, on) { ham.rotation.z = 0.5 * on * Math.sin(T * 62); bells.forEach((q, i) => { q.userData.top.rotation.x = 0.13 * on * Math.sin(T * 71 + i * 2); }); face.rotation.z = 0.02 * on * Math.sin(T * 55); },
    hammer(a) { ham.rotation.z = a; }, snooze(p) { btn.position.y = CY + R + 0.12 - 0.13 * p; }, puff(p) { b.scale.set(1 + 0.1 * p, 1 + 0.06 * p, 1 + 0.1 * p); },
    walk(T, on, rate = 12) { feet.forEach((f, i) => { const q = Math.max(0, Math.sin(T * rate + i * Math.PI)); f.position.y = 0.42 * q * on; f.position.z = 0.1 + 0.3 * q * on; }); b.position.y = 0.16 * on + 0.06 * Math.abs(Math.sin(T * rate)) * on; b.rotation.z = 0.05 * Math.sin(T * rate) * on; },
    sign(p, swing = 0) { hang.visible = p > 0.01; hang.scale.setScalar(Math.max(0.01, p)); tag.rotation.z = swing; },
    talk(T, j = 1) { const v = loud("clock", T); b.scale.set(1 + 0.02 * v * j, 1 + 0.05 * v * j, 1); return v; } };
  u.time(7); u.sink(0); u.sign(0); u.ring(0, 0); return g;
}

// ------------------------------------------------------------------ the bedroom
/** the bed, seen from its long side: 9.4 wide, head on the left, 3.3 deep, the mattress is BED.M high. Origin on the floor, in the middle.
 *  cover(T, h, x) lays the blanket: over whoever lies at x it stands h high (0.35 = up to the chin, 1.6 = right over the head) */
export const BED = { W: 9.4, D: 3.3, M: 1.25 };
export function bed() {
  const { W, D, M } = BED, k = mat.black(), w = mat.white(), g = group(mesh(rbox(W, 0.42, D, 0.14, 4), k, P(0, 0.52, 0)), mesh(rbox(W - 0.2, 0.62, D - 0.12, 0.26, 5), w, P(0, 0.95, 0)), mesh(rbox(0.5, 3.1, D + 0.2, 0.22, 5), k, P(-W / 2 - 0.1, 1.75, 0)), mesh(rbox(0.4, 1.7, D + 0.1, 0.18, 4), k, P(W / 2 + 0.1, 1.0, 0)));
  [-1, 1].forEach((a) => [-1, 1].forEach((b) => g.add(mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.4, 16), k, P(a * (W / 2 - 0.4), 0.2, b * (D / 2 - 0.35))))));
  const pil = mesh(rbox(1.5, 0.62, 2.5, 0.3, 6), mat.solid("#FBF8FA")); pil.position.set(-W / 2 + 1.0, M + 0.28, 0); pil.rotation.z = 0.2; g.add(pil);
  const NX = 90, NV = 18, geo = new THREE.PlaneGeometry(1, 1, NX, NV), pos = geo.attributes.position, sheet = new THREE.Mesh(geo, mat.lav({ side: THREE.DoubleSide, roughness: 0.85 })); sheet.frustumCulled = false; g.add(sheet);
  const hem = mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 0, 0)), NX, 0.13, 10, false), mat.solid("#FBF8FA")), hp = hem.geometry.attributes.position; hem.frustumCulled = false; g.add(hem);
  const x0 = -W / 2 + 1.75, x1 = W / 2 - 0.12, bump = (x, c) => { const q = clamp(1 - (Math.abs(x - c) - 1.55) / 0.75); return q * q * (3 - 2 * q); }, RING = Array.from({ length: 10 }, (_, j) => (j / 9) * Math.PI * 2);
  const v = new THREE.Vector3(), curve = new THREE.CatmullRomCurve3(Array.from({ length: 6 }, () => new THREE.Vector3()));
  g.userData = { M, cover(T, h = 0.35, c = -1.6, breath = 0) {
    for (let i = 0; i <= NX; i += 1) {
      const x = mix(x0, x1, i / NX), b = bump(x, c), y = M + 0.12 + 0.05 * Math.sin(x * 2.3) + 0.04 * breath * Math.sin(T * 2.2), f = 0.07 * Math.sin(x * 4.1 + 1) + 0.04 * Math.sin(x * 7.7), ze = mix(-D / 2 + 0.05, 0.62, b), ye = mix(y, M + 0.1 + h, b), q = curve.points;
      q[0].set(0, 0.42, D / 2 + 0.16 + f); q[1].set(0, 0.95, D / 2 + 0.14 + f * 0.7); q[2].set(0, y + 0.02, D / 2 - 0.1); q[3].set(0, mix(y + 0.06, y + 0.12 + 0.12 * h, b), mix(0.5, 1.1, b)); q[4].set(0, mix(y + 0.05, y + 0.55 * h, b), mix(-0.6, 0.76, b)); q[5].set(0, ye + 0.03 * f * 8 * b, ze);
      for (let j = 0; j <= NV; j += 1) { curve.getPoint(j / NV, v); pos.setXYZ(j * (NX + 1) + i, x, v.y, v.z); }
      for (let j = 0; j <= 10; j += 1) { const a = (j / 10) * Math.PI * 2, n = i * 11 + j; if (n < hp.count) hp.setXYZ(n, x, ye + 0.03 * f * 8 * b + 0.12 * Math.sin(a), ze + 0.12 * Math.cos(a)); }
    }
    pos.needsUpdate = hp.needsUpdate = true; geo.computeVertexNormals(); hem.geometry.computeVertexNormals();
  } };
  g.userData.cover(0); return g;
}
/** a calendar page: leaf("SUNDAY"), 2.7 wide, 2.35 high, origin in the middle */
export function leaf(day = "SUNDAY") {
  const w = 2.7, h = 2.35, g = card(w, h, 0.2, (x) => { x.fillStyle = PAL.brick; x.fillRect(0, 0, w, 0.52); [0.6, w - 0.6].forEach((c) => { x.fillStyle = PAL.white; x.beginPath(); x.arc(c, 0.26, 0.12, 0, 7); x.fill(); }); const c = 0.43; print(x, day, w / 2, 1.2, c, { set: "head", color: PAL.black }); x.strokeStyle = x.fillStyle = PAL.lav; x.lineWidth = 0.09; x.lineCap = "round"; x.beginPath(); x.arc(w / 2, 1.78, 0.2, 0, 7); x.fill(); for (let i = 0; i < 8; i += 1) { const a = (i / 8) * Math.PI * 2; x.beginPath(); x.moveTo(w / 2 + Math.cos(a) * 0.3, 1.78 + Math.sin(a) * 0.3); x.lineTo(w / 2 + Math.cos(a) * 0.41, 1.78 + Math.sin(a) * 0.41); x.stroke(); } }, { ppu: 240, edge: 0.07, rim: 0.0001, gap: 0.0001 });
  return g;
}
/** bits of paper from last night, lying about. area = [x0, x1, z0, z1], y = how high the ground is there */
export function confetti(n, [x0, x1, z0, z1], seed = 1, y = 0.02) {
  const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.24, 0.13), mat.flat("#FFFFFF", { side: THREE.DoubleSide }), n), o = new THREE.Object3D(), c = new THREE.Color(), C = [PAL.lav, PAL.white, PAL.brick, "#1D191E", PAL.lav, PAL.white];
  for (let i = 0; i < n; i += 1) { const r = (k) => hash(seed * 17 + i * 7 + k); o.position.set(mix(x0, x1, r(1)), y + 0.03 * r(4), mix(z0, z1, r(2))); o.rotation.set(-Math.PI / 2 + 0.3 * (r(3) - 0.5), 0.3 * (r(5) - 0.5), r(6) * 6.3); o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, c.set(C[Math.floor(r(7) * C.length)])); }
  im.frustumCulled = false; return im;
}

// ------------------------------------------------------------------ the three ideas
/** a window with a traffic jam in it, 5.0 wide, 3.5 high, on two legs. Origin on the floor. LOW = where the glass begins. run(T): the cars creep and bump */
export function jam({ low = 3.4 } = {}) {
  const W = 5.0, H = 3.5, w = mat.white(), g = new THREE.Group(), view = decal(W, H, (x) => { x.fillStyle = "#E6DAF2"; x.fillRect(0, 0, W, H); x.fillStyle = "#FFFFFF"; [[0.9, 0.7, 0.3], [1.25, 0.6, 0.38], [1.65, 0.72, 0.28], [3.7, 0.95, 0.24], [4.0, 0.85, 0.32]].forEach(([a, b, r]) => { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }); x.fillStyle = "#CDBBDF"; [[0.2, 1.25, 0.9], [1.2, 0.95, 0.7], [2.0, 1.4, 1.0], [3.1, 1.05, 0.8], [4.0, 1.3, 0.9]].forEach(([a, b, c]) => x.fillRect(a, b, c, 3)); x.fillStyle = "#6D636B"; x.fillRect(0, 1.75, W, 2); x.strokeStyle = "#FFFFFF"; x.lineWidth = 0.05; x.setLineDash([0.4, 0.3]); x.beginPath(); x.moveTo(0, 2.62); x.lineTo(W, 2.62); x.stroke(); }, { ppu: 150 });
  view.material.transparent = false; view.material.depthWrite = true; view.position.set(0, low + H / 2, -0.12); g.add(view);
  [[W + 0.5, 0.3, 0, H / 2 + 0.1], [W + 0.7, 0.34, 0, -H / 2 - 0.1]].forEach(([a, b, x, y]) => g.add(mesh(rbox(a, b, y < 0 ? 0.7 : 0.42, 0.1, 3), w, P(x, low + H / 2 + y, 0.1)))); [-1, 1].forEach((s) => g.add(mesh(rbox(0.3, H + 0.3, 0.42, 0.1, 3), w, P(s * (W / 2 + 0.1), low + H / 2, 0.1)), mesh(rbox(0.24, low, 0.24, 0.08, 3), w, P(s * 1.9, low / 2, 0))));
  const car = (c) => { const m = mat.solid(c, { roughness: 0.5 }), k = mat.black(), q = group(mesh(rbox(1.36, 0.42, 0.34, 0.14, 4), m, P(0, 0.36, 0)), mesh(rbox(0.8, 0.4, 0.3, 0.15, 4), m, P(-0.05, 0.66, 0)), mesh(rbox(0.6, 0.22, 0.32, 0.06, 2), k, P(-0.05, 0.68, 0)), ...[-0.4, 0.4].map((x) => { const t = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.36, 20).rotateX(Math.PI / 2), k, P(x, 0.17, 0)); return t; }), mesh(rbox(0.06, 0.14, 0.36, 0.02, 2), mat.flat(PAL.brick), P(0.67, 0.42, 0))); g.add(q); return q; };
  const rows = [["#F3EFF2", "#A083C2", "#1D191E"], ["#A5443D", "#F3EFF2", "#A083C2"]].map((r) => r.map(car));
  g.userData = { W, H, LOW: low, TOP: low + H + 0.3, run(T) { rows.forEach((r, j) => r.forEach((c, i) => { const q = T * 1.9 + i * 1.3 + j * 2, creep = 0.09 * Math.sin(q); c.position.set((i - 1) * 1.55 + (j ? 0.06 : -0.06) + creep, low + (j ? 0.12 : 1.0) + 0.02 * Math.abs(Math.sin(T * 13 + i * 2)), j ? 0.26 : 0.1); c.scale.setScalar(j ? 1 : 0.86); })); } }; g.userData.run(0); return g;
}
/** three days, three thumps each: a sheet 3.3 wide, 2.6 high; mark(n) = how many strokes are there, 0 to 9. Origin in the middle */
export function days() {
  const w = 3.3, h = 2.6, g = card(w, h, 0.2, (x) => ["MON", "TUE", "WED"].forEach((d, i) => print(x, d, 0.3, 0.72 + i * 0.78, 0.34, { set: "head", align: "left", color: PAL.black })), { ppu: 200, edge: 0.07, rim: 0.0001, gap: 0.0001 });
  const s = Array.from({ length: 9 }, (_, i) => { const m = mesh(rbox(0.17, 0.56, 0.08, 0.05, 2), mat.lav(), P(0.35 + (i % 3) * 0.42, h / 2 - 0.55 - Math.floor(i / 3) * 0.78, 0.06)); m.rotation.z = -0.1; g.add(m); return m; });
  g.userData.mark = (f) => s.forEach((m, i) => { const p = f(i); m.visible = p > 0.01; m.scale.setScalar(Math.max(0.01, p)); }); g.userData.mark(() => 0); return g;
}

// ------------------------------------------------------------------ any product
/** a fridge, 3.3 wide, 5.3 high. Origin on the floor, its front at z = 1.1 */
export function fridge() {
  const w = mat.white({ roughness: 0.45 }), k = mat.black(), g = group(mesh(rbox(3.3, 5.2, 2.1, 0.36, 6), w, P(0, 2.7, 0)), mesh(rbox(3.12, 1.62, 0.22, 0.2, 5), mat.solid("#FBF8FA", { roughness: 0.4 }), P(0, 4.32, 1.06)), mesh(rbox(3.12, 3.1, 0.22, 0.2, 5), mat.solid("#FBF8FA", { roughness: 0.4 }), P(0, 1.88, 1.06)), mesh(rbox(0.16, 0.85, 0.2, 0.08, 3), k, P(1.22, 4.1, 1.28)), mesh(rbox(0.16, 1.4, 0.2, 0.08, 3), k, P(1.22, 2.5, 1.28)), mesh(rbox(2.8, 0.2, 1.7, 0.06, 2), k, P(0, 0.1, 0)));
  const note = group(mesh(rbox(0.95, 1.15, 0.03, 0.02, 1), mat.flat("#FFFFFF")), mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 20).rotateX(Math.PI / 2), mat.lav(), P(0, 0.45, 0.05)), ...[0.16, -0.06, -0.28].map((y, i) => mesh(rbox([0.66, 0.5, 0.6][i], 0.08, 0.02, 0.01, 1), mat.flat("#8E8580"), P(0, y, 0.025)))); note.position.set(-0.55, 4.3, 1.2); note.rotation.z = 0.07; g.add(note); g.userData = { TOP: 5.3, note }; return g;
}
/** a doorbell as big as a door, 2.7 wide, 4.7 high: push(p) presses it. Origin on the floor */
export function bellPush() {
  const k = mat.black({ roughness: 0.5 }), w = mat.white(), g = group(mesh(rbox(2.7, 4.7, 0.7, 0.55, 6), k, P(0, 2.35, 0))), ring = mesh(new THREE.TorusGeometry(0.82, 0.13, 16, 56), w, P(0, 1.75, 0.37)), b = mesh(new THREE.CylinderGeometry(0.66, 0.7, 0.4, 48).rotateX(Math.PI / 2), mat.lav(), P(0, 1.75, 0.45));
  const s = new THREE.Shape(); s.moveTo(-0.52, -0.34); s.bezierCurveTo(-0.32, -0.16, -0.38, 0.1, -0.33, 0.24); s.bezierCurveTo(-0.26, 0.56, 0.26, 0.56, 0.33, 0.24); s.bezierCurveTo(0.38, 0.1, 0.32, -0.16, 0.52, -0.34); s.closePath(); const bell = group(mesh(extrude(s, { depth: 0.12, bevel: 0.025, seg: 2 }), w), mesh(new THREE.SphereGeometry(0.12, 18, 12), w, P(0, -0.44, 0)), mesh(new THREE.SphereGeometry(0.08, 16, 10), w, P(0, 0.52, 0))); bell.position.set(0, 3.6, 0.42); g.add(ring, b, bell);
  g.userData = { TOP: 4.7, bell, push(p) { b.position.z = 0.45 - 0.2 * p; } }; return g;
}
/** a washing machine, 3.5 wide, 4.3 high: spin(T) turns what's in the drum. Origin on the floor */
export function washer() {
  const w = mat.white({ roughness: 0.45 }), k = mat.black(), g = group(mesh(rbox(3.5, 4.2, 2.4, 0.3, 6), w, P(0, 2.2, 0)), mesh(rbox(3.1, 0.72, 0.1, 0.1, 3), mat.solid("#FBF8FA"), P(0, 3.72, 1.2)), mesh(rbox(3.0, 0.18, 2.0, 0.06, 2), k, P(0, 0.09, 0))), z = 1.2, rim = mesh(new THREE.TorusGeometry(1.2, 0.17, 18, 72), k, P(0, 1.85, z + 0.06)), back = mesh(new THREE.CircleGeometry(1.16, 56), mat.flat("#3A3038"), P(0, 1.85, z + 0.015)), drum = new THREE.Group(); drum.position.set(0, 1.85, z + 0.04);
  [["#A083C2", 0.55, 0.2, 0.46], ["#F3EFF2", -0.2, -0.55, 0.5], ["#A5443D", -0.6, 0.15, 0.36], ["#F3EFF2", 0.25, 0.62, 0.34], ["#A083C2", 0.5, -0.5, 0.32]].forEach(([c, x, y, r]) => { const m = mesh(new THREE.SphereGeometry(r, 20, 14), mat.solid(c, { roughness: 0.9 }), P(x, y, 0.03)); m.scale.set(1.15, 0.8, 0.22); m.rotation.z = x * 2; drum.add(m); });
  const glass = mesh(new THREE.CircleGeometry(1.1, 56), mat.flat("#FFFFFF", { transparent: true, opacity: 0.12, depthWrite: false }), P(0, 1.85, z + 0.2)), dial = group(mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.14, 32).rotateX(Math.PI / 2), k), mesh(rbox(0.05, 0.2, 0.05, 0.02, 1), w, P(0, 0.1, 0.07))); dial.position.set(1.1, 3.72, z + 0.12);
  g.add(back, drum, rim, glass, dial, ...[0, 1, 2].map((i) => mesh(new THREE.SphereGeometry(0.1, 18, 12), i ? k : mat.lav(), P(-1.2 + i * 0.36, 3.72, z + 0.08)))); g.userData = { TOP: 4.3, drum, spin(T) { drum.rotation.z = -T * 3.2; dial.rotation.z = -T * 0.4; } }; return g;
}

// ------------------------------------------------------------------ the train of the last picture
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
/** RING: three arcs beside a bell, side = -1 or 1. on(p) */
export function rays(side = 1, color = PAL.brick) { const g = new THREE.Group(), all = [0, 1, 2].map((i) => { const a = 0.55 - i * 0.5, m = mesh(rbox(0.75 - 0.1 * Math.abs(i - 1), 0.17, 0.12, 0.07, 3), mat.flat(color)); g.add(m); return [m, side > 0 ? a : Math.PI - a]; }); g.userData = { on(p) { g.visible = p > 0.01; all.forEach(([m, a]) => { const r = 0.75 + 0.35 * p; m.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); m.rotation.z = a; m.scale.set(Math.max(0.01, p), Math.max(0.01, p), 1); }); } }; g.userData.on(0); return g; }
/** a small star of light, and a musical note, both for ideas */
export function glint(r = 0.4, color = PAL.white) { const s = new THREE.Shape(), n = 4; for (let k = 0; k < n; k += 1) { const a = (k / n) * Math.PI * 2, b = a + Math.PI / 4, c = a + Math.PI / 2; if (!k) s.moveTo(r * Math.cos(a), r * Math.sin(a)); s.quadraticCurveTo(0.12 * r * Math.cos(b), 0.12 * r * Math.sin(b), r * Math.cos(c), r * Math.sin(c)); } const m = mesh(new THREE.ShapeGeometry(s, 8), mat.flat(color, { transparent: true, depthWrite: false })); m.renderOrder = 6; return m; }
export function tone(two = false) { const l = mat.lav(), head = (x, y) => { const m = mesh(new THREE.SphereGeometry(0.27, 24, 16), l, P(x, y, 0)); m.scale.set(1.2, 0.85, 0.6); m.rotation.z = 0.35; return m; }, g = group(head(0, 0), mesh(rbox(0.11, 1.15, 0.11, 0.05, 2), l, P(0.26, 0.6, 0))); if (two) { g.add(head(0.95, 0.12), mesh(rbox(0.11, 1.15, 0.11, 0.05, 2), l, P(1.21, 0.72, 0))); const b = mesh(rbox(1.06, 0.26, 0.13, 0.06, 2), l, P(0.735, 1.14, 0)); b.rotation.z = 0.12; g.add(b); } else { const f = mesh(rbox(0.5, 0.2, 0.12, 0.09, 3), l, P(0.46, 1.0, 0)); f.rotation.z = -0.65; g.add(f); } return g; }
export const youCup = (trophy) => { const g = trophy(), d = decal(1.6, 0.52, (x, w, h) => print(x, "YOU", w / 2, h / 2 + 0.17, 0.34, { set: "head", color: PAL.brick }), { ppu: 260 }); d.position.set(0, 0.31, 0.89); g.add(d); return g; };
/** a thin post with a cross-bar for the calendar page, and a Z for whoever is asleep */
export const stand = () => { const k = mat.black(); return group(mesh(rbox(0.13, 5.6, 0.13, 0.05, 2), k, P(0, 2.8, 0)), mesh(new THREE.CylinderGeometry(0.75, 0.85, 0.12, 40), k, P(0, 0.06, 0))); };
export const zed = () => text3("z", mat.lav(), { size: 0.55, depth: 0.12, bevel: 0.02 });
