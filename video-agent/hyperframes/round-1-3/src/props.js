// This round's own things: the COMMAND block, a button that is one, the feed on the phone.
import { THREE, PAL, mat, mesh, group, rbox, decal, print, sheet, rr, em, cap, clamp } from "./lib.js";

const fit = (t, w, h) => Math.min(h, (cap("head") * w) / em(t, "head"));
/** a heavy black block with a word on it, larger letters than a plank. Origin at the bottom edge */
export function block(t, { w = 2.2, h = 0.46, d = 1.5, m = mat.black(), ink = PAL.white, big = 0.52 } = {}) {
  const k = fit(t, w - 0.34, h * big), f = decal(w - 0.1, h - 0.04, (x, a, b) => print(x, t, a / 2, b / 2 + k / 2, k, { set: "head", color: ink }), { ppu: 220 });
  f.position.set(0, h / 2, d / 2 + 0.012); const g = group(mesh(rbox(w, h, d, 0.11, 4), m, { y: h / 2 }), f); g.userData = { w, h, skin: m, face: f }; return g;
}
/** white bow tie. Origin at the knot */
export function bowtie(s = 1) {
  const g = new THREE.Group(), m = mat.white(), wing = (q) => { const p = new THREE.Shape(); p.moveTo(q * 0.05, 0.07); p.quadraticCurveTo(q * 0.3, 0.16, q * 0.5, 0.25); p.quadraticCurveTo(q * 0.57, 0, q * 0.5, -0.25); p.quadraticCurveTo(q * 0.3, -0.16, q * 0.05, -0.07); p.closePath(); const e = mesh(new THREE.ExtrudeGeometry(p, { depth: 0.1, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 10 }), m); return e; };
  g.add(wing(-1), wing(1), mesh(rbox(0.2, 0.24, 0.24, 0.07, 4), m, { z: 0.07 })); g.scale.setScalar(s); return group(g);
}
/** a white button on one side, a COMMAND block on the other. turn(0 to 1) turns it round, tie(scale). Origin at the bottom edge */
export function button2(t, { w = 1.65, h = 1.3 } = {}) {
  const put = (str, ink, y, k, z, back) => { const f = decal(w - 0.12, 0.6, (x, a, b) => print(x, str, a / 2, b / 2 + k / 2, k, { set: "head", color: ink }), { ppu: 240 }); f.position.set(0, y, z); if (back) f.rotation.y = Math.PI; return f; };
  const kc = fit("COMMAND", w - 0.26, 0.4), tie = bowtie(0.95), body = group(mesh(rbox(w, h, 0.5, 0.2, 5), mat.white(), { z: 0.17 }), mesh(rbox(w, h, 0.5, 0.2, 5), mat.black(), { z: -0.17 }), put(t, PAL.black, 0, fit(t, w - 0.5, 0.36), 0.432), put("COMMAND", PAL.white, -0.3, kc, -0.432, true), tie);
  tie.position.set(0, 0.26, -0.44); tie.rotation.y = Math.PI; body.position.y = h / 2; const g = group(body);
  g.userData = { h, turn(p) { body.rotation.y = Math.PI * p; }, tie(s) { tie.visible = s > 0.002; tie.scale.setScalar(Math.max(0.002, s)); } }; return g;
}
/** a phone whose feed can be swiped: scroll(n) = how many posts have gone by. Our own drawing: grey bars, pictures, a heart. Origin at the bottom edge */
export function feedPhone({ w = 2.35, h = 4.2 } = {}) {
  const a = w - 0.24, c = h - 0.24, ph = c * 0.56, N = 6, H = ph * N;
  const art = [
    (x, W, B) => { x.fillStyle = PAL.lav; x.fillRect(0, 0, W, B); x.fillStyle = PAL.white; x.beginPath(); x.arc(W * 0.68, B * 0.34, 0.2, 0, 7); x.fill(); x.fillStyle = PAL.black; x.beginPath(); x.moveTo(0, B); x.lineTo(W * 0.35, B * 0.4); x.lineTo(W * 0.6, B * 0.78); x.lineTo(W * 0.78, B * 0.55); x.lineTo(W, B * 0.85); x.lineTo(W, B); x.fill(); },
    (x, W, B) => { x.fillStyle = "#E9D6BF"; x.fillRect(0, 0, W, B); x.fillStyle = PAL.black; x.beginPath(); x.arc(W / 2, B * 0.62, B * 0.32, 0, 7); x.fill(); x.fillStyle = PAL.white; [-0.13, 0.13].forEach((d) => { x.beginPath(); x.arc(W / 2 + d, B * 0.55, 0.07, 0, 7); x.fill(); }); x.fillStyle = PAL.black; [-1, 1].forEach((q) => { x.beginPath(); x.moveTo(W / 2 + q * 0.1, B * 0.36); x.lineTo(W / 2 + q * 0.33, B * 0.12); x.lineTo(W / 2 + q * 0.38, B * 0.5); x.fill(); }); },
    (x, W, B) => { x.fillStyle = "#1D191E"; x.fillRect(0, 0, W, B); x.fillStyle = PAL.white; x.beginPath(); x.moveTo(W / 2 - 0.2, B / 2 - 0.27); x.lineTo(W / 2 + 0.28, B / 2); x.lineTo(W / 2 - 0.2, B / 2 + 0.27); x.fill(); },
  ];
  const tex = sheet(a, H, (x) => { x.fillStyle = PAL.white; x.fillRect(0, 0, a, H); for (let i = 0; i < N; i += 1) { const y = i * ph; x.fillStyle = PAL.grey; x.beginPath(); x.arc(0.24, y + 0.24, 0.12, 0, 7); x.fill(); rr(x, 0.44, y + 0.18, [0.8, 0.6, 0.95][i % 3], 0.12, 0.06); x.fillStyle = "#CFC4CB"; x.fill(); x.save(); x.translate(0.1, y + 0.44); rr(x, 0, 0, a - 0.2, ph - 0.86, 0.12); x.clip(); art[i % 3](x, a - 0.2, ph - 0.86); x.restore(); x.fillStyle = PAL.black; const hx = 0.27, hy = y + ph - 0.24; x.beginPath(); x.moveTo(hx, hy + 0.12); x.bezierCurveTo(hx - 0.24, hy - 0.06, hx - 0.1, hy - 0.2, hx, hy - 0.07); x.bezierCurveTo(hx + 0.1, hy - 0.2, hx + 0.24, hy - 0.06, hx, hy + 0.12); x.fill(); rr(x, 0.5, y + ph - 0.3, 0.7, 0.12, 0.06); x.fillStyle = "#E3DAE0"; x.fill(); } }, 150);
  tex.wrapT = THREE.RepeatWrapping; tex.repeat.y = c / H; const s = mesh(new THREE.PlaneGeometry(a, c), new THREE.MeshBasicMaterial({ map: tex }), { z: 0.182 });
  const rim = decal(a, c, (x) => { x.fillStyle = "#1D191E"; x.fillRect(0, 0, a, c); x.globalCompositeOperation = "destination-out"; rr(x, 0, 0, a, c, 0.24); x.fill(); x.globalCompositeOperation = "source-over"; rr(x, a / 2 - 0.3, 0.1, 0.6, 0.13, 0.065); x.fillStyle = PAL.black; x.fill(); }, { ppu: 190 }); rim.position.z = 0.19;
  const b = group(mesh(rbox(w, h, 0.34, 0.3, 6), mat.black()), s, rim), g = group(b); b.position.y = h / 2; g.userData = { body: b, H: h, scroll(n) { tex.offset.y = 1 - c / H - ((n % N) * ph) / H; } }; return g;
}
