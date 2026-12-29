// The piano of the next film: twelve keys as big as cars, one for each superpower. The same code as in round 7.6 (src/props.js there), so both films show the same thing.
import { THREE, PAL, clamp, mat, mesh, group, rbox, decal, print, em, cap } from "./lib.js";
import { powerIcon, POWERS } from "./powers.js";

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
    grow(i, p) { const k = all[i]; k.key.visible = p > 0.01; k.key.scale.y = Math.max(0.01, p); k.key.position.y = 0.5 + (k.top - 0.5) * p; }, unroll(p) { frame.visible = p > 0.01; frame.scale.x = Math.max(0.01, p); frame.position.x = W * (1 - p); },
    press(i, p) { all[i].press = p; pose(all[i]); }, lift(i, p) { all[i].lift = p; pose(all[i]); },
    light(i, p) { const k = all[i], u = k.key.userData; p = clamp(p); k.skin.color.copy(k.base).lerp(LAV, p); k.skin.emissive.copy(LAV).multiplyScalar(0.22 * p); if (u.lit) { u.lit.material.opacity = p; u.lit.visible = p > 0.01; u.ic.material.opacity = 1 - p; u.ic.visible = p < 0.99; } },
    spot(i, z = -1.7) { const k = all[i], a = k.key.rotation.x, d = L - 0.05 + z; return [k.x, k.top - d * Math.sin(a), -L + 0.05 + d * Math.cos(a)]; } };
  KEYS.forEach((_, i) => { g.userData.press(i, 0); g.userData.light(i, 0); }); return g;
}
