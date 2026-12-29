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
  g.add(mesh(rbox(out * 2, 0.5, L + 0.7, 0.12, 3), body, P(0, 0.25, -(L + 0.7) / 2)), mesh(rbox(out * 2 - 0.5, 0.2, 0.1, 0.04, 2), mat.lav(), P(0, 0.27, 0.0)));
  [-1, 1].forEach((s) => g.add(mesh(rbox(0.28, 1.86, L + 0.7, 0.13, 4), body, P(s * (out - 0.13), 0.93, -(L + 0.7) / 2))));
  g.add(mesh(rbox(out * 2, H, 0.9, 0.2, 4), body, P(0, H / 2, -L - 0.55)), mesh(rbox(out * 2 - 0.7, 0.16, 0.2, 0.06, 2), mat.lav(), P(0, TOP + 0.05, -L + 0.0)));
  const wGeo = rbox(W - 0.07, 1.0, L - 0.25, 0.13, 4), bGeo = rbox(1.46, 1.7, 4.5, 0.17, 4);
  KEYS.forEach(([black, at, pow], i) => {
    const skin = black ? mat.black({ roughness: 0.42 }) : mat.solid("#FBF8FA", { roughness: 0.55 }), base = skin.color.clone(), ink = black ? PAL.white : PAL.black, key = new THREE.Group(), x = at * W, l = black ? 4.5 : L - 0.25, top = black ? BTOP : TOP, front = black ? BZ : -0.12, h = black ? 1.7 : 1.0;
    key.position.set(x, top, -L + 0.05); const z = front + L - 0.05; key.add(mesh(black ? bGeo : wGeo, skin, P(0, -h / 2, z - l / 2)));
    if (!plain) {
      const w = black ? 1.36 : W - 0.27, name = POWERS[pow], c = Math.min(black ? 0.2 : 0.29, ((w - 0.06) / em(name, "head", -0.01)) * cap("head"));
      const word = decal(w, 0.5, (q, a, b) => print(q, name, a / 2, b / 2 + c / 2, c, { set: "head", color: ink, track: -0.01 }), { ppu: 330 }); word.position.set(0, black ? -0.42 : -0.43, z + 0.012); word.renderOrder = 3; key.add(word);
      const r = black ? 0.5 : 0.78, ic = decal(r * 2.3, r * 2.3, (q, a) => powerIcon(q, pow, a / 2, a / 2, r, { ink, paper: black ? "#1D191E" : "#FBF8FA" }), { ppu: 150 }), lit = decal(r * 2.3, r * 2.3, (q, a) => powerIcon(q, pow, a / 2, a / 2, r, { ink, paper: PAL.lav }), { ppu: 150 });
      [ic, lit].forEach((d) => { d.rotation.x = -Math.PI / 2; d.position.set(0, 0.014, z - (black ? 0.95 : 1.75)); d.renderOrder = 3; key.add(d); }); key.userData = { ic, lit };
    }
    // what falls out from under a lifted key: a bright slab in its bed, and a fan of light to the front
    const slab = mesh(new THREE.BoxGeometry(W - 0.2, 0.05, L - 0.8), mat.flat("#F4ECFB")), fan = mesh(new THREE.PlaneGeometry(1, 1), mat.flat("#E9DAF8", { transparent: true, depthWrite: false, side: THREE.DoubleSide })); slab.position.set(x, 0.56, -L / 2); fan.visible = slab.visible = false; fan.renderOrder = 4;
    fan.geometry = new THREE.BufferGeometry(); fan.geometry.setAttribute("position", new THREE.Float32BufferAttribute([-1.1, 0, 0, 1.1, 0, 0, 2.3, 0, 4.4, -2.3, 0, 4.4], 3)); fan.geometry.setIndex([0, 3, 2, 0, 2, 1]); fan.position.set(x, 0.03, 0.06);
    g.add(key, slab, fan); all.push({ key, skin, base, x, top, front, slab, fan, press: 0, lift: 0, black });
  });
  const pose = (k) => { k.key.rotation.x = 0.062 * k.press - 0.3 * k.lift; k.slab.visible = k.fan.visible = k.lift > 0.01; k.fan.material.opacity = 0.85 * Math.min(1, k.lift * 1.6); };
  g.userData = { all, press(i, p) { all[i].press = p; pose(all[i]); }, lift(i, p) { all[i].lift = p; pose(all[i]); },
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
