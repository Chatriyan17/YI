// The twelve superpowers of AI as cards, and the three boxes they live in. Rounds 7.2 to 7.6 share them, so that the same thing looks the
// same in all five films. The pictures are our own. 0 to 4 understand you, 5 to 8 understand the system, 9 to 11 do the work.
import { THREE, PAL, mat, mesh, group, rbox, decal, rr, print, em, cap } from "./lib.js";

const at = (x, y, z = 0) => ({ x, y, z }), TAU = Math.PI * 2;
export const POWERS = ["LANGUAGE", "INTENT", "MEMORY", "MULTIMODAL", "PERSONAL", "DATA", "PATTERNS", "PREDICTION", "SYSTEM", "GENERATION", "TRANSFORMATION", "AUTOMATION"];
/** a small line, the word, and which cards belong inside */
export const GROUPS = [["UNDERSTANDS", "YOU", [0, 1, 2, 3, 4]], ["UNDERSTANDS", "SYSTEM", [5, 6, 7, 8]], ["DOES THE", "WORK", [9, 10, 11]]];

const star = (x, cx, cy, r, w = 0.16) => { x.beginPath(); for (let k = 0; k < 4; k += 1) { const a = (k * TAU) / 4 - TAU / 4, b = a + TAU / 8, c = a + TAU / 4; if (!k) x.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); x.quadraticCurveTo(cx + r * w * Math.cos(b), cy + r * w * Math.sin(b), cx + r * Math.cos(c), cy + r * Math.sin(c)); } x.closePath(); x.fill(); };
const dot = (x, cx, cy, r) => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fill(); };
const poly = (x, ...p) => { x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill(); };
const line = (x, w, ...p) => { x.lineWidth = w; x.beginPath(); p.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); };
/** every picture fits in a circle of radius 1. A = the ink, B = what shows through it */
const ICONS = [
  // a speech bubble
  (x, A, B) => { rr(x, -0.98, -0.8, 1.96, 1.34, 0.36); x.fill(); poly(x, [-0.6, 0.4], [-0.66, 0.98], [0.06, 0.45]); print(x, "Aa", 0, 0.14, 0.62, { set: "head", color: B }); },
  // a target, hit
  (x, A, B) => { x.lineWidth = 0.2; [0.82, 0.42].forEach((r) => { x.beginPath(); x.arc(-0.1, 0.1, r, 0, TAU); x.stroke(); }); x.strokeStyle = B; line(x, 0.42, [-0.1, 0.1], [0.62, -0.62]); x.strokeStyle = A; line(x, 0.17, [-0.1, 0.1], [0.66, -0.66]); poly(x, [0.5, -0.5], [0.52, -0.82], [0.8, -1.02], [0.8, -0.8], [1.02, -0.8], [0.82, -0.52]); dot(x, -0.1, 0.1, 0.14); },
  // a floppy disk: saved
  (x, A, B) => { x.beginPath(); x.moveTo(-0.72, -0.86); x.lineTo(0.5, -0.86); x.lineTo(0.86, -0.5); x.lineTo(0.86, 0.72); x.quadraticCurveTo(0.86, 0.86, 0.72, 0.86); x.lineTo(-0.72, 0.86); x.quadraticCurveTo(-0.86, 0.86, -0.86, 0.72); x.lineTo(-0.86, -0.72); x.quadraticCurveTo(-0.86, -0.86, -0.72, -0.86); x.fill(); x.fillStyle = B; rr(x, -0.56, 0.06, 1.12, 0.8, 0.06); x.fill(); rr(x, -0.46, -0.86, 0.82, 0.56, 0.05); x.fill(); x.fillStyle = A; rr(x, 0.06, -0.76, 0.19, 0.36, 0.04); x.fill(); line(x, 0.11, [-0.36, 0.32], [0.36, 0.32]); line(x, 0.11, [-0.36, 0.58], [0.1, 0.58]); },
  // a picture and a sound
  (x, A, B) => { x.lineWidth = 0.17; rr(x, -0.94, -0.8, 1.56, 1.36, 0.18); x.stroke(); dot(x, 0.22, -0.42, 0.16); poly(x, [-0.8, 0.42], [-0.36, -0.28], [0.08, 0.42]); poly(x, [-0.2, 0.42], [0.12, -0.02], [0.44, 0.42]); x.fillStyle = B; dot(x, 0.5, 0.48, 0.62); x.fillStyle = A; dot(x, 0.5, 0.48, 0.48); x.strokeStyle = B; [[-0.21, 0.1], [0, 0.24], [0.21, 0.13]].forEach(([a, h]) => line(x, 0.12, [0.5 + a, 0.48 - h], [0.5 + a, 0.48 + h])); },
  // somebody with a heart
  (x, A, B) => { dot(x, 0, -0.46, 0.44); x.save(); x.beginPath(); x.rect(-1, 0, 2, 0.92); x.clip(); x.beginPath(); x.ellipse(0, 0.92, 0.86, 0.82, 0, 0, TAU); x.fill(); x.restore(); x.fillStyle = B; x.beginPath(); x.moveTo(0, 0.8); x.bezierCurveTo(-0.44, 0.52, -0.3, 0.24, 0, 0.42); x.bezierCurveTo(0.3, 0.24, 0.44, 0.52, 0, 0.8); x.fill(); },
  // everything in one barrel
  (x, A, B) => { x.beginPath(); x.ellipse(0, -0.62, 0.8, 0.3, 0, Math.PI, TAU); x.lineTo(0.8, 0.62); x.ellipse(0, 0.62, 0.8, 0.3, 0, 0, Math.PI); x.closePath(); x.fill(); x.strokeStyle = B; x.lineWidth = 0.12; [-0.6, -0.18, 0.24].forEach((y) => { x.beginPath(); x.ellipse(0, y, 0.8, 0.3, 0, 0.02, Math.PI - 0.02); x.stroke(); }); },
  // the five that belong together
  (x) => { const p = [[-0.7, 0.7], [-0.7, -0.7], [0, 0], [0.7, 0.7], [0.7, -0.7]]; line(x, 0.14, ...p); p.forEach(([a, b]) => dot(x, a, b, 0.25)); [[0, -0.7], [0, 0.7], [-0.7, 0], [0.7, 0]].forEach(([a, b]) => dot(x, a, b, 0.1)); },
  // a crystal ball
  (x, A, B) => { dot(x, 0, -0.22, 0.74); x.fillStyle = B; star(x, -0.06, -0.24, 0.44); star(x, 0.36, -0.56, 0.17); x.fillStyle = A; poly(x, [-0.5, 0.64], [0.5, 0.64], [0.72, 0.96], [-0.72, 0.96]); x.strokeStyle = B; x.lineWidth = 0.1; x.beginPath(); x.arc(0, -0.22, 0.79, 0.25 * Math.PI, 0.75 * Math.PI); x.stroke(); },
  // the piece that fits
  (x, A, B) => { rr(x, -0.82, -0.5, 1.36, 1.36, 0.1); x.fill(); dot(x, -0.14, -0.64, 0.27); dot(x, 0.68, 0.18, 0.27); x.fillStyle = B; dot(x, -0.72, 0.18, 0.25); dot(x, -0.14, 0.76, 0.25); },
  // something new
  (x) => { star(x, -0.14, 0.14, 0.86); star(x, 0.66, -0.64, 0.36); },
  // a circle turns into a square
  (x) => { x.lineWidth = 0.17; x.beginPath(); x.arc(-0.5, -0.48, 0.38, 0, TAU); x.stroke(); rr(x, 0.06, 0.06, 0.88, 0.88, 0.1); x.fill(); x.lineWidth = 0.15; x.beginPath(); x.moveTo(0.1, -0.74); x.quadraticCurveTo(0.56, -0.74, 0.56, -0.38); x.stroke(); poly(x, [0.28, -0.4], [0.84, -0.4], [0.56, -0.08]); x.beginPath(); x.moveTo(-0.14, 0.72); x.quadraticCurveTo(-0.6, 0.72, -0.6, 0.36); x.stroke(); },
  // a wheel with its own spark
  (x, A, B) => { x.save(); for (let k = 0; k < 8; k += 1) { x.rotate(TAU / 8); rr(x, -0.19, -0.98, 0.38, 0.5, 0.07); x.fill(); } x.restore(); dot(x, 0, 0, 0.75); x.fillStyle = B; dot(x, 0, 0, 0.47); x.fillStyle = A; poly(x, [0.12, -0.38], [-0.24, 0.07], [-0.02, 0.07], [-0.12, 0.38], [0.24, -0.08], [0.02, -0.08]); },
];
/** the picture of superpower i, for a card, a key, a sign: middle cx, cy, radius r */
export function powerIcon(x, i, cx, cy, r, { ink = PAL.white, paper = PAL.lav } = {}) { x.save(); x.translate(cx, cy); x.scale(r, r); x.fillStyle = x.strokeStyle = ink; x.lineJoin = x.lineCap = "round"; ICONS[i](x, ink, paper); x.restore(); }

/**
 * One of the twelve cards, 1.12 wide and 1.5 high, origin in the middle. Its front shows the picture and the name, its back (rotation.y = Math.PI)
 * is the blank card of round 7.1's last picture. tone: PAL.lav, or PAL.black where the old team can do it. light(p): 0 = pale and asleep, 1 = awake
 */
export function powerCard(i, { tone = PAL.lav } = {}) {
  const w = 1.12, h = 1.5, W = w - 0.07, H = h - 0.07, name = POWERS[i], ppu = 440;
  const body = group(mesh(rbox(w, h, 0.1, 0.14, 4), mat.black()), mesh(rbox(W, H, 0.11, 0.12, 4), mat.flat("#FFFFFF")));
  const front = decal(W, H, (x) => { rr(x, 0.085, 0.085, W - 0.17, 0.985, 0.075); x.fillStyle = tone; x.fill(); powerIcon(x, i, W / 2, 0.578, 0.34, { paper: tone }); const c = Math.min(0.112, ((W - 0.1) / em(name, "head", -0.01)) * cap("head")); print(x, name, W / 2, 1.246 + c / 2, c, { set: "head", color: PAL.black, track: -0.01 }); }, { ppu });
  const back = decal(w - 0.24, h - 0.24, (x, a, b) => { rr(x, 0, 0, a, b, 0.09); x.fillStyle = PAL.lav; x.fill(); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 0.045; x.beginPath(); x.arc(a / 2, b / 2, 0.2, 0, 7); x.stroke(); });
  const veil = decal(W, H, (x) => { rr(x, 0.05, 0.05, W - 0.1, H - 0.1, 0.1); x.fillStyle = "#FFFFFF"; x.fill(); }); front.position.z = 0.058; veil.position.z = 0.061; back.position.z = -0.058; back.rotation.y = Math.PI; veil.renderOrder = 2; front.renderOrder = back.renderOrder = 1;
  const g = group(body, front, back, veil); g.userData = { i, name, light(p) { veil.material.opacity = 0.62 * (1 - p); veil.visible = p < 0.995; } }; g.userData.light(1); return g;
}

/**
 * One of the three boxes, the same as the closed ones at the end of round 7.1: 2.75 wide, 2.7 high, 2.6 deep, origin on the floor. TOP = how high it is with its lid.
 * lid(p) lifts the lid, word(p) lets its name appear. Things that go in simply sink through the top: the box is solid
 */
export function powerBox(i) {
  const w = 2.75, h = 2.7, d = 2.6, [small, big] = GROUPS[i], g = new THREE.Group(), lid = group(mesh(rbox(w + 0.2, 0.62, d + 0.2, 0.1, 4), mat.solid("#FFFFFF", { roughness: 0.8 }))), under = mesh(new THREE.BoxGeometry(w + 0.04, 0.06, d + 0.04), mat.solid("#9C8FA3"));
  const c = Math.min(...GROUPS.map(([, word]) => (2.4 / em(word, "head", -0.015)) * cap("head"))), s = 0.19, // the three names have the same height
     sign = decal(w - 0.1, 1.7, (x, W) => { print(x, small, W / 2, 0.78 - c / 2 - 0.02, s, { set: "mono", color: "#6A5F66", track: 0.04 }); print(x, big, W / 2, 0.98 + c / 2, c, { set: "head", color: PAL.black, track: -0.015 }); }, { ppu: 300 });
  sign.position.set(0, 1.2, d / 2 + 0.012); sign.renderOrder = 1; under.position.y = h - 0.32;
  g.add(mesh(rbox(w, h, d, 0.12, 4), mat.solid("#F6F1F4", { roughness: 0.85, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.12 }), at(0, h / 2, 0)), under, lid, sign);
  g.userData = { TOP: h + 0.3, W: w, H: h, D: d, lid(p) { lid.position.y = h + 2 * p; lid.rotation.z = -0.25 * p; }, word(p) { sign.material.opacity = p; sign.visible = p > 0.005; } }; g.userData.lid(0); return g;
}
