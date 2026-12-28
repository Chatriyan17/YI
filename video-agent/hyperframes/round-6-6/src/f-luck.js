// How it works, from right behind one ball. The board lies down and becomes a slope: at every peg the way splits, a word on each side. It wobbles, falls to one
// side, and the way it took lights up behind it. One peg a second (CUE.luck.PEG).
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, pop } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { CUE } from "./script.js";

const B = [166, 9, -76], TILT = 0.4, ROW = 7.6, SIDE = 2.7, R = 0.72, PR = 0.8, TURN = [-1, 1, -1];
const WORDS = [["LAUGH", "TEA"], ["WAKES", "WARMS"], ["ME", "US"]]; // MOM, YOUR ... laugh, warms, me. Any mix of them is a line for a birthday card
const px = [0]; TURN.forEach((d) => px.push(px[px.length - 1] + d * SIDE)); const rest = (k) => k * ROW - R - PR;
const LAV = "#A083C2";
export function luck(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const { IN, PEG, OUT } = CUE.luck, hill = new THREE.Group(); hill.position.set(...B); hill.rotation.x = -TILT; root.add(hill); const add = (o) => (hill.add(o), o);
  const L = 58, W = 15; add(mesh(new THREE.BoxGeometry(W, 0.6, L), mat.white({ color: "#F8F4F6", emissive: "#FFFFFF", emissiveIntensity: 0.13 }), { x: 0, y: -0.3, z: -L / 2 + 14 })); [-1, 1].forEach((s) => add(mesh(rbox(0.9, 1.5, L, 0.3, 4), mat.lav(), { x: s * W / 2, y: 0.2, z: -L / 2 + 14 })));
  const pegs = []; for (let k = -1; k <= 5; k += 1) for (let i = -3; i <= 3; i += 1) { const x = i * 2 * SIDE + (Math.abs(k) % 2 ? SIDE : 0); if (Math.abs(x) > 6.2) continue; const m = k % 2 ? mat.lav() : mat.white({ color: "#FFFFFF" }), p = group(mesh(new THREE.CylinderGeometry(PR, PR, 1.7, 40), m, { x: 0, y: 0.85, z: 0 }), mesh(new THREE.SphereGeometry(PR, 36, 14).scale(1, 0.35, 1), m, { x: 0, y: 1.7, z: 0 }), mesh(new THREE.CylinderGeometry(PR + 0.22, PR + 0.22, 0.12, 40), k % 2 ? mat.white() : mat.lav(), { x: 0, y: 0.06, z: 0 })); p.position.set(x, 0, -k * ROW); p.userData = { k, x }; add(p); pegs.push(p); }
  const ball = add(mesh(new THREE.SphereGeometry(R, 48, 32), mat.brick({ roughness: 0.4 }))), sign = group(O.decal(0.9, 0.9, (x) => O.print(x, "?", 0.45, 0.72, 0.56, { set: "head" }), { ppu: 260 })); sign.children[0].position.z = R + 0.02; sign.children[0].renderOrder = 6; ball.add(sign); const sh = add(O.blob(2.6, 2.2, 0.45)), trail = add(O.liveLine(120, { r: 0.24, color: LAV, sides: 8 })); trail.scale.y = 0.25;
  const tile = (t, w) => { const p = X.plate([t], { w, h: 1.55, d: 0.3, k: 0.8, m: mat.white() }); p.children.forEach((c) => c.position.setY(0)); const g = group(p); g.userData = p.userData; return g; };
  const words = WORDS.flatMap((ws, k) => ws.map((t, i) => { const o = add(tile(t, 3.0)); return { o, k, side: i ? 1 : -1, on: (i ? 1 : -1) === TURN[k] }; })), first = add(tile("MOM, YOUR", 5.2)); first.userData.skin.color.set(LAV);
  const MOVE = 0.52, T0 = PEG[0], gap = PEG[1] - PEG[0]; // it rests on a peg from PEG[k] on, and leaves it at PEG[k] + MOVE
  /** where the ball is: x across, s down the slope */
  const at = (T) => {
    if (T < T0) { const p = seg(T, IN - 0.1, T0, E.lin); return [0, mix(rest(-1) - 1, rest(0), p * p * 0.4 + 0.6 * p), 0]; }
    const k = Math.min(2, Math.floor((T - T0) / gap)), t = T - PEG[k], v = clamp((t - MOVE) / (gap - MOVE)), wob = t < MOVE ? 0.16 * Math.sin((t / MOVE) * Math.PI * 4) * (1 - 0.4 * t / MOVE) + 0.1 * TURN[k] * (t / MOVE) ** 3 : 0.1 * TURN[k] * (1 - v); const side = E.io2(clamp(v / 0.42));
    return [mix(px[k], px[k + 1], side) + wob, mix(rest(k), rest(k + 1), v ** 1.55), k];
  };
  const v3 = new THREE.Vector3(), W3 = (x, y, s) => { v3.set(x, y, -s).applyEuler(hill.rotation).add(hill.position); return [v3.x, v3.y, v3.z]; };
  const cams = [[IN + 0.42, 0, -0.2], ...PEG.flatMap((t, k) => [[t + MOVE - 0.04, k, 1], ...(k < 2 ? [[t + gap + 0.08, k + 1, 0]] : [[t + gap + 0.1, 3, 0]])]), [OUT, 3, 0.6]];
  const views = cams.map(([t, k, u], i) => ({ t, v: { look: W3(px[k] * 0.96, 0.6, rest(k) + 2.3), d: 27.5 - 1.2 * (u > 0 ? u : 0), yaw: (k % 2 ? 0.07 : -0.07) * (i ? 1 : 2), pitch: 0.98 + (i ? 0 : 0.1), roll: 0 } })).map(({ t, v }, i) => [t, v, i === 0 ? E.io4 : E.io2]);
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: PEG.map((t) => [t, 0.2]), views,
    update(T) {
      scene.userData.grid.visible = false; const go = seg(T, OUT - 0.02, OUT + 0.3, E.in3); hill.position.y = B[1] - 10 * go;
      const [x, s] = at(T); ball.position.set(x, R + 0.02, -s); ball.rotation.set(0, 0, 0); sign.rotation.set(-0.58, 0, -0.4 * Math.sin(x * 1.3)); sh.position.set(x, 0.03, -s + 0.1); const hit = PEG.reduce((q, t) => (T > t ? Math.exp(-9 * (T - t)) * Math.cos(22 * (T - t)) * 0.13 : q), 0); ball.scale.set(1 + hit * 0.5, 1 + hit * 0.5, 1 - hit);
      pegs.forEach((p) => { const { k, x: bx } = p.userData, e = k >= 0 && k < 3 && Math.abs(px[k] - bx) < 0.1 ? T - PEG[k] : -1; p.position.z = -k * ROW - (e > 0 ? 0.22 * Math.exp(-7 * e) * Math.cos(20 * e) : 0); });
      const a = Math.max(IN, T - 3.4); trail.userData.line((u) => { const q = at(mix(a, T, u)); return [q[0], 0.14, -q[1]]; });
      first.position.set(0, 0.16, -(rest(0) - 3.2)); first.rotation.x = -Math.PI / 2;
      words.forEach(({ o, k, side, on }) => { const t0 = PEG[k] + (side < 0 ? 0.02 : 0.12), fell = seg(T, PEG[k] + MOVE + 0.05, PEG[k] + MOVE + 0.22), p = pop(T, t0, on ? 1e9 : PEG[k] + MOVE + 0.2, 0.24); o.visible = p > 0; o.scale.setScalar(Math.max(0.01, p)); o.position.set(px[k] + side * SIDE * 1.04, 0.62 + (on ? -0.1 * fell : -0.3 * fell), -(k * ROW + 2.1)); o.rotation.x = -0.72; if (on) o.userData.skin.color.set("#F3EFF2").lerp(new THREE.Color(LAV), fell); });
    },
  };
}
