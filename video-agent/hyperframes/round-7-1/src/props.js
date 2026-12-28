// This round's own things. First the town on the phone, which post 26 uses too:
//   const town = add(phoneTown()); town.position.set(x, 0, z)
//   town.userData.light("chatgpt", p)   a light goes on in that house: window, door and floor turn warm (p 0 to 1). lights(p) = all of them
//   town.userData.open("chatgpt", p)    its roof opens on the hinge at the back (p 0 shut, 1 wide open)
//   town.userData.day(q)                the wallpaper: 0 at night, 1 in the morning
//   town.userData.at("chatgpt")         where the house stands: [x, y, z] inside the town, on its app tile
// It only needs lib.js. glowTex, halo and pool come from round-4-3, cone from round-4-4, torch from round-4-1.
import { THREE, PAL, E, seg, mix, clamp, hash, rng, mat, mesh, group, rbox, extrude, roundRect, text3, decal, print, rr, card, em, cap, tint, sheet } from "./lib.js";

const at = (x, y, z = 0) => ({ x, y, z }), WARM = "#FFD594", NIGHTPANE = "#2B2330";

// ------------------------------------------------------------------ light
const glowTex = (() => { let t; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); for (let i = 0; i <= 16; i += 1) { const u = i / 16; g.addColorStop(u, `rgba(255,255,255,${((1 - u) ** 2.1).toFixed(4)})`); } x.fillStyle = g; x.fillRect(0, 0, 256, 256); return (t = new THREE.CanvasTexture(c)); }; })();
/** a soft light in the air, always facing the lens. set(v) */
export function halo(s, color = WARM) { const o = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); o.scale.setScalar(s); o.renderOrder = 6; o.userData.set = (v) => { o.visible = v > 0.004; o.material.opacity = v; }; o.userData.set(0); return o; }
/** a pool of light on anything flat. set(v) */
export function pool(R, color = "#FFE3B4") { const m = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, R * 2), new THREE.MeshBasicMaterial({ map: glowTex(), color, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false })); m.rotation.x = -Math.PI / 2; m.userData.set = (v) => { m.visible = v > 0.004; m.material.opacity = v; }; m.userData.set(0); return m; }
/** a cone of light from above, drawn only behind the things in it, so it never washes out a logo. set(p). Origin on the floor, H high, R wide at the floor */
export function cone(H, R, { r = 0.5, o = 0.3 } = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, R, H, 72, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color("#FFF1DC") }, p: { value: 0 } },
    vertexShader: "varying vec3 n, v; varying float h; void main(){ h = uv.y; vec4 q = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = normalize(-q.xyz); gl_Position = projectionMatrix * q; }",
    fragmentShader: "uniform vec3 c; uniform float p; varying vec3 n, v; varying float h; void main(){ float e = pow(abs(dot(normalize(n), normalize(v))), 2.2); float a = e * p * mix(0.9, 0.0, h * h) * smoothstep(0.0, 0.12, h); gl_FragColor = vec4(c * a, 1.0); }" }));
  m.position.y = H / 2; m.renderOrder = 5; const g = group(m), f = pool(R * 1.25, "#FFF1DC"); f.position.y = 0.02; g.add(f); g.userData = { set(p) { m.visible = p > 0.004; m.material.uniforms.p.value = p * o; f.userData.set(p * 0.42); } }; g.userData.set(0); return g;
}

// ------------------------------------------------------------------ the town on the phone
/** what the plain apps have on their gable: shapes of our own, no real logos */
const SIGNS = {
  mail: (x) => { x.beginPath(); x.roundRect(-0.3, -0.2, 0.6, 0.4, 0.06); x.stroke(); x.beginPath(); x.moveTo(-0.28, -0.16); x.lineTo(0, 0.06); x.lineTo(0.28, -0.16); x.stroke(); },
  clock: (x) => { x.beginPath(); x.arc(0, 0, 0.27, 0, 7); x.stroke(); x.beginPath(); x.moveTo(0, -0.15); x.lineTo(0, 0.01); x.lineTo(0.12, 0.08); x.stroke(); },
  note: (x) => { x.beginPath(); x.ellipse(-0.1, 0.18, 0.12, 0.09, -0.3, 0, 7); x.fill(); x.beginPath(); x.moveTo(0, 0.16); x.lineTo(0, -0.28); x.quadraticCurveTo(0.08, -0.1, 0.2, -0.1); x.stroke(); },
};
/** one app as a little house on its tile. roof "old" = black, "new" = lavender; tile "white" or "lav". The front looks along +z. Origin on the screen, under the tile.
 *  light(p), open(p), shadow(x, p) = somebody walks behind the window (x -1 to 1). TILE = where the floor of the house is, WALL = top of the walls, TOP = the ridge */
export function appHouse({ w = 3.3, d = 2.9, wall = 1.75, rise = 1.35, tile = "white", roof = "old", sign, plate, dark } = {}) {
  const g = new THREE.Group(), T = 0.24, th = 0.14, W = mat.white(), skin = roof === "new" ? mat.lav() : mat.black(), warm = mat.solid("#EFE2D2", { emissive: new THREE.Color(WARM), emissiveIntensity: 0 }), add = (geo, m, x, y, z, to = g) => { const q = mesh(geo, m, at(x, y, z)); to.add(q); return q; };
  const base = mesh(extrude(roundRect(w + 1.15, d + 1.35, 0.85), { depth: T, bevel: 0.06, seg: 3, curve: 14 }), tile === "lav" ? mat.lav() : mat.white(), at(0, T / 2, 0.1)); base.rotation.x = -Math.PI / 2; g.add(base);
  // four walls with a floor: when the roof is up you look into a lit room
  const ph = plate ? 0.62 : 0; add(rbox(w, wall, th, 0.04, 2), W, 0, T + wall / 2, d / 2 - th / 2); [-1, 1].forEach((s) => add(rbox(th, wall, d, 0.04, 2), W, s * (w / 2 - th / 2), T + wall / 2, 0)); add(rbox(w, wall, th, 0.04, 2), W, 0, T + wall / 2, -d / 2 + th / 2);
  add(new THREE.PlaneGeometry(w - 0.3, d - 0.3).rotateX(-Math.PI / 2), warm, 0, T + 0.03, 0); add(new THREE.PlaneGeometry(w - 0.3, wall), warm, 0, T + wall / 2, -d / 2 + th + 0.01);
  // the door and the one window
  const F = d / 2 + 0.005, door = add(rbox(0.72, 1.12, 0.1, 0.05, 2), skin.clone(), -w * 0.25, T + 0.56, F), knob = add(new THREE.SphereGeometry(0.055, 12, 10), W, -w * 0.25 + 0.22, T + 0.56, F + 0.07), pane = mat.flat(NIGHTPANE), ww = w * 0.36, wh = 0.86, wx = w * 0.2, wy = T + 1.0 - ph * 0.12; void door; void knob;
  add(rbox(ww + 0.2, wh + 0.2, 0.08, 0.05, 2), skin, wx, wy, F); add(new THREE.PlaneGeometry(ww, wh), pane, wx, wy, F + 0.045);
  const who = mat.flat("#6B4A38", { transparent: true, opacity: 0 }), sh = group(mesh(new THREE.CircleGeometry(0.2, 24), who, at(0, 0.02, 0)), mesh(new THREE.PlaneGeometry(0.46, 0.32), who, at(0, -0.27, 0))); sh.position.set(wx, wy, F + 0.05); g.add(sh);
  add(rbox(0.07, wh, 0.05, 0.02, 1), skin, wx, wy, F + 0.07); add(rbox(ww, 0.07, 0.05, 0.02, 1), skin, wx, wy, F + 0.07); add(rbox(ww + 0.34, 0.1, 0.26, 0.04, 2), W, wx, wy - wh / 2 - 0.13, F + 0.08);
  // the roof: a hollow gable, hinged at the back edge of the walls
  const lid = new THREE.Group(), half = w / 2 + 0.28, len = Math.hypot(half, rise), a = Math.atan2(rise, half), D = d + 0.44; lid.position.set(0, T + wall, -d / 2); g.add(lid);
  [-1, 1].forEach((s) => { const q = mesh(rbox(len + 0.1, 0.17, D, 0.07, 3), skin, at(s * half / 2, rise / 2 + 0.06, d / 2)); q.rotation.z = -s * a; lid.add(q); const v = mesh(rbox(len + 0.1, 0.2, 0.09, 0.03, 2), W, at(s * half / 2, rise / 2 + 0.06, d / 2 + D / 2 + 0.01)); v.rotation.z = -s * a; lid.add(v); });
  const gs = new THREE.Shape(); gs.moveTo(-w / 2 + 0.03, 0); gs.lineTo(w / 2 - 0.03, 0); gs.lineTo(0, rise * (w / 2 - 0.03) / half); gs.closePath(); [d - th / 2, th / 2].forEach((z) => lid.add(mesh(new THREE.ExtrudeGeometry(gs, { depth: th, bevelEnabled: false }).translate(0, 0, -th / 2), W, at(0, 0, z))));
  const inside = mat.solid("#EBDDCB", { side: THREE.DoubleSide, emissive: new THREE.Color(WARM), emissiveIntensity: 0 }), back = mesh(new THREE.ShapeGeometry(gs), dark ? mat.solid("#4A3B56", { side: THREE.DoubleSide }) : inside, at(0, 0.02, th + 0.02)); lid.add(back);
  const lining = mat.solid(dark ? "#5B4968" : "#E9D9C6", { emissive: new THREE.Color(WARM), emissiveIntensity: 0 }); [-1, 1].forEach((s) => { const q = mesh(new THREE.BoxGeometry(len - 0.25, 0.05, d - 0.35), lining, at(s * (half / 2 - 0.12), rise / 2 - 0.09, d / 2)); q.rotation.z = -s * a; lid.add(q); });
  const chim = group(mesh(rbox(0.5, 0.75, 0.5, 0.06, 2), W), mesh(rbox(0.64, 0.17, 0.64, 0.05, 2), skin, at(0, 0.4, 0))); chim.position.set(w * 0.27, rise * 0.72 + 0.2, d * 0.3); lid.add(chim);
  if (sign) { const s = decal(0.9, 0.9, (x) => { x.translate(0.45, 0.45); x.strokeStyle = x.fillStyle = roof === "new" ? "#7F5FA6" : PAL.black; x.lineWidth = 0.075; x.lineCap = x.lineJoin = "round"; SIGNS[sign](x); }, { ppu: 200 }); s.position.set(0, rise * 0.36, d + 0.02); s.renderOrder = 2; lid.add(s); }
  let name; if (plate) { name = group(mesh(rbox(w * 0.86, ph, 0.14, 0.07, 3), mat.black()), decal(w * 0.86, ph, (x, p, q) => print(x, plate, p / 2, q / 2 + 0.15, 0.3, { set: "head" }), { ppu: 200 })); name.children[1].position.z = 0.08; name.position.set(0, 0.36, d + 0.12); lid.add(name); }
  const spill = pool(w * 1.05), air = halo(w * 1.7); spill.position.set(w * 0.1, T + 0.03, d / 2 + 0.55); air.position.set(wx, wy, F + 0.3); g.add(spill, air); const up = halo(w * 1.9); up.position.set(0, T + wall + 0.5, 0); g.add(up);
  const U = g.userData = { TILE: T, WALL: T + wall, TOP: T + wall + rise, w, d, lid, name, chimney: [w * 0.27, T + wall + rise * 0.72 + 0.7, -d * 0.2], on: 0, up: 0,
    light(p) { U.on = p; tint(pane.color, NIGHTPANE, "#FFDC9E", p); warm.emissiveIntensity = inside.emissiveIntensity = 0.5 * p; lining.emissiveIntensity = dark ? 0 : 0.22 * p; U.paint(); }, open(p) { U.up = p; lid.rotation.x = -2.35 * p; U.paint(); }, dim: 1,
    paint() { spill.userData.set(0.55 * U.on * U.dim); air.userData.set(0.3 * U.on * U.dim); up.userData.set(0.42 * U.on * clamp(U.up * 1.6) * U.dim); },
    shadow(x, p) { who.opacity = 0.75 * p; sh.visible = p > 0.01; sh.position.x = wx + clamp(x, -1, 1) * (ww / 2 - 0.24); } };
  U.light(0); U.open(0); U.shadow(0, 0); return g;
}
/** the phone's measures: W wide, L long, Y = how high its glass lies above the floor */
export const TOWN = { W: 16, L: 27, Y: 0.55 };
/** who lives where: [x, z, how it is turned, what kind of house]. The big dark one stands in the middle, the street runs up to it */
const PLAN = {
  photos: [-4.3, 7.2, 0, { roof: "old", tile: "white" }], torch: [4.3, 7.2, 0, { roof: "old", tile: "lav", plate: "TORCH", dark: true }],
  gemini: [-5.35, -0.6, 0.3, { roof: "new", tile: "white" }], chatgpt: [0, -1.4, 0, { w: 4.2, d: 3.3, wall: 2.15, rise: 1.7, roof: "new", tile: "white" }], claude: [5.35, -0.6, -0.3, { roof: "new", tile: "lav" }],
  mail: [-4.6, -8.6, 0.12, { roof: "old", tile: "lav", sign: "mail" }], clock: [0, -9.0, 0, { roof: "new", tile: "white", sign: "clock" }], note: [4.6, -8.6, -0.12, { roof: "old", tile: "white", sign: "note" }],
};
export const NAMES = Object.keys(PLAN);
/** your phone, as big as a town square, lying on the floor, with eight apps as houses. Origin on the floor, in its middle; its lower end is at +z */
export function phoneTown() {
  const { W, L, Y } = TOWN, g = new THREE.Group(), flat = (o) => { o.rotation.x = -Math.PI / 2; g.add(o); return o; }, body = flat(mesh(extrude(roundRect(W, L, 2.3), { depth: Y, bevel: 0.16, seg: 5, curve: 20 }), mat.black())); body.position.y = Y / 2 - 0.02;
  const ring = roundRect(W - 0.1, L - 0.1, 2.25); ring.holes.push(roundRect(W - 0.42, L - 0.42, 2.09)); const rim = flat(mesh(new THREE.ExtrudeGeometry(ring, { depth: 0.05, bevelEnabled: false, curveSegments: 20 }), mat.solid("#8E7D9C", { roughness: 0.4 }))); rim.position.y = Y - 0.03;
  // the glass with its wallpaper: a night one, and a morning one that fades in over it
  const paper = (a, b, c) => decal(W - 0.8, L - 0.8, (x, w, h) => { rr(x, 0, 0, w, h, 1.9); x.clip(); const q = x.createLinearGradient(0, 0, w * 0.4, h); q.addColorStop(0, a); q.addColorStop(1, b); x.fillStyle = q; x.fillRect(0, 0, w, h); print(x, "23:04", 1.5, 1.35, 0.5, { set: "head", align: "left", color: c }); rr(x, w / 2 - 1.5, 0.75, 3, 0.75, 0.38); x.fillStyle = PAL.black; x.fill(); x.fillStyle = c; rr(x, w - 2.5, 0.88, 1.1, 0.5, 0.14); x.fill(); rr(x, w / 2 - 2.2, h - 0.7, 4.4, 0.2, 0.1); x.fill(); }, { ppu: 50 });
  const night = flat(paper("#5A4769", "#33283B", "#BFAECB")), morning = flat(paper("#E9DDF1", "#C6B1DA", "#3A2F42")); night.position.y = Y + 0.035; morning.position.y = Y + 0.05; [night, morning].forEach((m, i) => { m.renderOrder = -2 + i; });
  const key = mesh(rbox(0.22, 0.32, 2.6, 0.1, 3), mat.black(), at(W / 2 + 0.06, Y / 2, -5)); g.add(key);
  const H = {}; NAMES.forEach((n) => { const [x, z, a, o] = PLAN[n], h = appHouse(o); h.position.set(x, Y, z); h.rotation.y = a; g.add(h); H[n] = h; });
  const U = g.userData = { H, light: (n, p) => H[n].userData.light(p), open: (n, p) => H[n].userData.open(p), lights: (p) => NAMES.forEach((n) => H[n].userData.light(p)), day(q) { morning.visible = q > 0.004; morning.material.opacity = q; NAMES.forEach((n) => { H[n].userData.dim = 1 - 0.85 * q; H[n].userData.paint(); }); }, at: (n) => [PLAN[n][0], Y + H[n].userData.TILE, PLAN[n][1]], turn: (n) => PLAN[n][2] };
  U.day(0); return g;
}
export { text3, card, em, cap, hash, rng, seg, E, mix, sheet };
