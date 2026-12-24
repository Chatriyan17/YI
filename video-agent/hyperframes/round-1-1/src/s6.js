// 31-43.9 s  THE EXPERIMENT. Four blocks on a scale. A 4 heavy enough to shake the room. One sentence. Then a zero that weighs nothing.
import { THREE, PAL, E, seg, mix, kf, spring, ring, shake, squash, clamp, rng, camera, CAM_Z, lightRig, court, chromed, mat, mesh, rbox, text3, glyphShapes, extrude, outline, bubbleShape, shock, burst, tint, group } from "./lib.js";
import { speak } from "./voice.js";
import { toFilm } from "./script.js";
import { chatgpt, effortBlock, weighScale } from "./objects.js";
import { gptTalk } from "./acting.js";

const CAP = 0.729, ZH = 3.9;
/** the zero, and how it becomes a speech bubble */
export function zeroToBubble(material) {
  const g = glyphShapes("0", "wide"), k = ZH / CAP, sh = g.shapes[0], ctr = (p) => new THREE.Vector2((p.x - g.w / 2) * k, (p.y - CAP / 2) * k);
  const A = outline(sh.getPoints(24).map(ctr)), H = outline(sh.holes[0].getPoints(24).map(ctr), 90), B = outline(bubbleShape(6.0, 3.9, 1.5, -1, 1.0).getPoints().map((p) => new THREE.Vector2(p.x, p.y + 0.25)));
  const m = mesh(new THREE.BufferGeometry(), material); let last = null;
  m.userData.set = (p) => {
    if (p === last) return; last = p;
    const s = new THREE.Shape(A.map((a, i) => a.clone().lerp(B[i], p))), q = clamp(p / 0.62);
    if (q < 0.985) s.holes.push(new THREE.Path(H.map((h) => h.clone().multiplyScalar(1 - q)).reverse()));
    m.geometry.dispose(); m.geometry = extrude(s, { depth: 1.25, bevel: Math.min(0.2, 0.2 * (1 - 0.0 * p)), seg: 6, curve: 1, crease: 0.9 });
  };
  m.userData.set(0); m.userData.shape = { A, H };
  return m;
}
const inside = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i, i += 1) { const a = P[i], b = P[j]; if (a.y > y !== b.y > y && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) c = !c; } return c; };

/** the sign that hangs over every measure: round, and what is being measured */
export function measureSign(a, b) {
  const g = group(mesh(rbox(6.95, 0.84, 0.32, 0.15, 5), mat.gloss(PAL.black, { roughness: 0.28 })));
  const l = text3(a, mat.flat(PAL.white), { size: 0.27, set: "mid", track: 0.02, align: "left" }), r = text3(b, mat.flat(PAL.lav), { size: 0.27, set: "mid", track: 0.02, align: "right" });
  l.position.set(-3.1, 0, 0.17); r.position.set(3.1, 0, 0.17); g.add(l, r);
  [-2.9, 2.9].forEach((x) => g.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, 12, 8), mat.satin(PAL.black), { x, y: 6.3 })));
  return g;
}

export function s6(stage) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.white);
  const cam = camera(), rig = lightRig(scene, stage, { dir: [-8, 17, 13], area: 12, soft: 7 }), FL = -3.3, F4 = 2.4;
  court(scene, { y: FL, back: -13 });
  const sign = measureSign("ROUND 1.1", "LEARNING EFFORT"); scene.add(sign);
  const S = weighScale(); chromed(S, stage); S.position.set(0, FL + 0.625, 0); scene.add(S);
  const top = FL + 0.625 + S.userData.top;                       // resting height of the plate
  const B = [0, 1, 2, 3].map((k) => { const b = effortBlock(k); b.userData.at = [(k % 2 ? 1 : -1) * 1.31, top + 0.9 + (k > 1 ? 1.79 : 0)]; scene.add(b); return b; });
  const LANDS = [2.42, 2.98, 3.54, 4.1];

  const four = new THREE.Group(), f = text3("4", [mat.gloss(PAL.brick, { roughness: 0.28 }), mat.gloss(PAL.white, { roughness: 0.32 })], { size: 4.8, depth: 1.4, bevel: 0.13, curve: 14 }); const fw = f.userData.width; f.position.set(fw / 2, 2.4, 0); four.add(f); scene.add(four);
  const G = chatgpt(); scene.add(G);
  const puff = burst(scene, mat.gloss(PAL.white), 44, 31, { size: 0.24, speed: 9, up: 5, gravity: 15, spread: [1, 0.3, 0.8], life: 0.9 }), wave = shock(scene, PAL.white, { flat: true, w: 0.1 }); wave.position.y = FL + 0.03;

  // one input, folded out of four interfaces
  const bar = new THREE.Group(); scene.add(bar);
  const BW = 5.5, full = mesh(rbox(BW, 1.06, 0.4, 0.2, 6), mat.gloss(PAL.white, { roughness: 0.3 })); bar.add(full);
  const msg = text3("Hey, can you help me?", mat.flat(PAL.black), { size: 0.31, set: "text", align: "left" }); msg.position.set(-2.4, 0, 0.215); bar.add(msg);
  const caret = mesh(rbox(0.055, 0.56, 0.03, 0.015, 2), mat.flat(PAL.lav), { z: 0.22, cast: false }); bar.add(caret);
  const leaves = [0, 1, 2, 3].map(() => { const m = mesh(rbox(BW / 4 - 0.05, 1.0, 0.16, 0.08, 4), mat.gloss(PAL.white, { roughness: 0.3 })); scene.add(m); return m; });
  const BAR = [-0.78, 2.1, 2.6];

  // blocks -> cubes -> zero
  const zeroM = mat.gloss(PAL.lav, { roughness: 0.3, emissive: PAL.lav, emissiveIntensity: 0 }), zero = zeroToBubble(zeroM); scene.add(zero);
  const r = rng(77), src = [], dst = [], cs = 0.42;
  B.forEach((b, k) => { for (let x = 0; x < 6; x += 1) for (let y = 0; y < 4; y += 1) for (let z = 0; z < 3; z += 1) src.push([b.userData.at[0] + (x - 2.5) * cs, b.userData.at[1] + (y - 1.5) * cs, (z - 1) * cs, k]); });
  { const { A, H } = zero.userData.shape; let st = 0.5, pts = []; for (let it = 0; it < 40; it += 1) { pts = []; for (let x = -2.6; x <= 2.6; x += st) for (let y = -2.1; y <= 2.1; y += st) if (inside(A, x, y) && !inside(H, x, y)) pts.push([x, y]); if (pts.length >= src.length / 3) break; st *= 0.985; }
    for (let i = 0; i < src.length; i += 1) { const q = pts[Math.floor(((i % (src.length / 3)) * pts.length) / (src.length / 3))]; dst.push([q[0], q[1], (Math.floor(i / (src.length / 3)) - 1) * 0.4]); } }
  { // pair high with high so the paths stay clean
    const so = src.map((p, i) => i).sort((a, b) => src[a][1] - src[b][1]), dn = dst.slice().sort((a, b) => a[1] - b[1]); so.forEach((i, n) => { dst[i] = dn[n]; }); }
  const rnd = src.map(() => [r(), r(), r()]), cubes = new THREE.InstancedMesh(rbox(cs * 0.97, cs * 0.97, cs * 0.97, 0.07, 2), mat.gloss(PAL.white), src.length); cubes.castShadow = true; cubes.receiveShadow = true; cubes.frustumCulled = false; scene.add(cubes);
  const o = new THREE.Object3D(), col = new THREE.Color(), cb = new THREE.Color(PAL.brick), cl = new THREE.Color(PAL.lav);
  const flash = shock(scene, PAL.lav, { w: 0.05 });
  const SCALE = 1.62, ZY = 0.84, FOUR = 5.55, BUMP = 7.12, FOLD = 7.3, SEND = 8.78, ZERO = 9.0, FUSE = 10.45, MORPH = 12.05, FILL = 12.5;

  // the zero that became a bubble is typing: three dots, while Chatriyan sets up the word
  const dotM = mat.gloss(PAL.white, { roughness: 0.3 }), dots = [-1, 0, 1].map((i) => { const d = mesh(new THREE.SphereGeometry(0.44, 40, 28), dotM, { x: i * 1.42, y: 0.25, z: 0.72, cast: false }); zero.add(d); return d; });
  const film = (s) => toFilm(31 + s); // a moment of this scene, on the film's clock

  /** t runs with the voices, now is the film's own clock: what floats, floats on */
  function update(t, now) {
    const rg = (a, ...k) => ring(now, film(a), ...k), sq = (a, k) => squash(now, film(a), k); // what bounces, settles in its own time
    // the sign drops and swings itself still
    const up = seg(t, SCALE - 0.06, SCALE + 0.36, E.outX), sy = kf(t, [0.05, 9], [0.42, 0.95, E.in2]); sign.position.set(0, mix(sy, 3.32, up) + rg(0.42, 0.28, 2.2, 5) - kf(t, [12.3, 0], [12.7, -6, E.in3]), mix(6.4, 0.2, up)); sign.scale.setScalar(mix(1.06, 1, up)); sign.rotation.z = rg(0.42, 0.05, 1.3, 1.7) + rg(SCALE, 0.03, 1.8, 3) + rg(FOUR, 0.035, 1.5, 2.2);
    // the scale lands, then settles under each block
    const n = LANDS.filter((x) => t >= x).length, live = t >= ZERO ? Math.max(0, 4 - Math.floor((t - ZERO) / 0.11)) : n;
    const sc = kf(t, [SCALE - 0.34, 13], [SCALE, 0, E.in2]); const [ax, ay] = sq(SCALE, 0.16); S.visible = t > SCALE - 0.34; S.scale.set(ax, ay, ax); S.position.y = FL + 0.625 * ay + sc;
    let sink = 0; LANDS.forEach((x) => { const s = now - film(x); sink += 0.075 * (t > x ? 1 : 0) * (1 + 1.1 * Math.exp(-7 * s) * Math.cos(s * 26)); }); sink *= 1 - spring(t, ZERO + 0.1, 2.3, 0.3); sink += rg(FOUR, 0.06, 5, 7);
    S.userData.plate.position.y = 0.98 - sink; S.userData.digits.forEach((d, i) => { d.visible = i === live && !(t > SCALE + 0.1 && now < film(SCALE) + 0.62 && Math.floor(now * 16) % 2) && t > SCALE + 0.1; }); S.userData.digits.forEach((d, i) => { d.scale.setScalar(1 + 0.5 * Math.exp(-9 * Math.max(0, now - film(LANDS[i - 1] ?? 9e9))) * (t >= (LANDS[i - 1] ?? 9e9) ? 1 : 0)); });
    // the blocks: four things you had to learn
    const thud = Math.abs(rg(FOUR, 0.42, 1.9, 5.5)), dead = seg(t, FOLD, FOLD + 0.35, E.in2);
    B.forEach((b, i) => {
      const L = LANDS[i], [x, y] = b.userData.at; b.visible = t > L - 0.34 && t < ZERO;
      const [qx, qy] = sq(L, 0.17); let hopy = 0; LANDS.forEach((q, j) => { if (j > i) hopy += Math.abs(rg(q, 0.07, 2.6, 7)); });
      b.position.set(x, kf(t, [L - 0.34, y + 13], [L, y, E.in2]) - sink + hopy + thud * (i > 1 ? 1 : 0.55), 0); b.rotation.z = (i % 2 ? -1 : 1) * (rg(L, 0.035, 3, 7) + rg(FOUR, 0.05, 2.4, 6)); b.rotation.x = 0; b.scale.set(qx, qy, qx);
      const go = t > SEND + 0.08 ? 0.03 * Math.sin(t * 90 + i) : 0; b.position.x += go;
      const a0 = film(L) + [0.16, 0.2, 0.14, 0.14][i]; b.userData.act(i === 1 ? seg(now, a0, a0 + 0.3) : seg(now, a0, a0 + 0.42, E.out2)); b.userData.ui.scale.setScalar(Math.max(0.001, 1 - dead)); b.userData.ui.visible = dead < 1;
    });
    // FOUR.
    const tip = seg(t, BUMP, BUMP + 0.5, E.in2), [wx, wy] = sq(FOUR, 0.13); four.visible = t > FOUR - 0.3 && t < BUMP + 0.62;
    four.position.set(-fw / 2 - 2.6 * tip - 7 * seg(t, BUMP + 0.3, BUMP + 0.62, E.in2), kf(t, [FOUR - 0.3, 15], [FOUR, FL, E.in2]), F4); four.rotation.z = Math.PI * 0.5 * tip; four.scale.set(wx, wy, wx); four.rotation.y = 0.1 * Math.sin((t - FOUR) * 0.9);
    puff.userData.run(t, FOUR, [0, FL + 0.1, F4]); wave.position.z = F4; wave.userData.run(t, FOUR, 0.7, 1, 11);
    // ChatGPT walks through it
    G.visible = t > 6.86 && t < 9.95; const gx = kf(t, [6.86, 12], [BUMP, 1.9, E.in2], [7.6, 2.98, E.out3], [9.35, 2.98], [9.9, 9.5, E.in3]);
    G.position.set(gx, kf(t, [6.86, 0.6], [BUMP, 0.5], [7.6, 2.2, E.io3]) + 0.05 * Math.sin(t * 5), kf(t, [BUMP, 5.0], [7.6, 2.6, E.io3])); G.rotation.z = kf(t, [6.86, 0.32], [BUMP, 0.42], [7.5, 0, E.out3]); G.rotation.y = -0.18;
    const got = 0.36 * Math.exp(-5 * Math.max(0, t - SEND - 0.14)) * (t > SEND + 0.14 ? 1 : 0); const gs = kf(t, [BUMP, 1.25], [7.6, 0.54, E.io3]) * (1 + got * Math.cos((t - SEND) * 16)); G.scale.setScalar(gs); gptTalk(G, t, 7.4, SEND); speak(G, "gpt", now);
    // the four interfaces fold into one line of text
    leaves.forEach((m, i) => {
      const p = seg(t, FOLD + i * 0.06, FOLD + 0.42 + i * 0.06, E.io3), [x, y] = B[i].userData.at; m.visible = p > 0 && t < FOLD + 0.64;
      m.position.set(mix(x, BAR[0] + (i - 1.5) * (BW / 4), p), mix(y, BAR[1], p) + 0.5 * Math.sin(Math.PI * p), mix(0.8, BAR[2], p) + 1.5 * Math.sin(Math.PI * p)); m.rotation.x = Math.PI * 2 * p; m.scale.set(mix(1.5, 1, p), mix(1.4, 1, p), 1);
    });
    const bk = t > FOLD + 0.62 ? 1 + ring(t, FOLD + 0.62, 0.1, 3, 7) : 0, sent = seg(t, SEND, SEND + 0.16, E.in3); bar.visible = bk > 0 && sent < 1; bar.position.set(mix(BAR[0], 2.7, sent), BAR[1], BAR[2]); bar.scale.set(bk * (1 - 0.95 * sent), bk * (1 - 0.7 * sent), 1);
    const T0 = FOLD + 0.74, letters = msg.userData.letters; let cx = -0.12; letters.forEach((l, i) => { l.visible = t > T0 + i * 0.036; if (l.visible) cx = l.userData.x0 + l.userData.w / 2; }); caret.position.x = -2.4 + cx + 0.13; caret.visible = t < T0 || t < T0 + letters.length * 0.036 || Math.floor(t * 5) % 2 === 0;
    // and the weight comes apart
    cubes.visible = t >= ZERO && t < FUSE + 0.3;
    if (cubes.visible) {
      src.forEach((p, i) => {
        const dl = (1.9 - p[1]) * 0.05 + rnd[i][0] * 0.16, u = seg(t, ZERO + dl, ZERO + dl + 1.12, E.io3), th = Math.PI * u, bulge = 1 + (0.7 + rnd[i][1]) * Math.sin(Math.PI * u) * 0.6; // half a turn is enough (a zero is the same from both sides) and keeps the cubes from flickering past each other
        const x = mix(p[0], dst[i][0], u), y = mix(p[1], dst[i][1] + ZY, u), z = mix(p[2], dst[i][2], u), c = Math.cos(th), s = Math.sin(th), R0 = bulge;
        o.position.set((x * c + z * s) * R0, y + Math.sin(Math.PI * u) * (rnd[i][2] - 0.35) * 2.2, (-x * s + z * c) * R0); o.rotation.set(u * (3 + 5 * rnd[i][0]) * Math.sin(Math.PI * u), th * 1.0, u * 4 * Math.sin(Math.PI * u) * rnd[i][1]);
        o.scale.setScalar(mix(1, 0.86, u) * (1 - seg(t, FUSE + 0.02, FUSE + 0.2)) + 0.0001); o.updateMatrix(); cubes.setMatrixAt(i, o.matrix); cubes.setColorAt(i, col.copy(cb).lerp(cl, seg(u, 0.35, 0.85)));
      });
      cubes.instanceMatrix.needsUpdate = true; cubes.instanceColor.needsUpdate = true;
    }
    // ZERO. It floats, because it weighs nothing
    const zk = t < FUSE ? 0 : 1 + 0.16 * Math.exp(-6 * (t - FUSE)) * Math.cos((t - FUSE) * 17), mp = seg(t, MORPH, MORPH + 0.42, E.io3), fl = seg(t, FILL, 12.88, E.in3);
    zero.visible = t >= FUSE; zero.userData.set(mp); const bob = 0.13 * Math.sin((now - film(FUSE)) * 2.6) * (1 - fl), typed = film(MORPH + 0.42);
    dots.forEach((d, i) => { const k = t < MORPH + 0.42 ? 0 : spring(now, typed + 0.1 + i * 0.18, 2.6, 0.5) * (1 - seg(t, FILL, FILL + 0.09)), up = Math.max(0, Math.sin(2 * Math.PI * ((now - typed) * 1.25 - 0.55 - i * 0.16))); d.visible = k > 0.001; d.scale.setScalar(Math.max(0.001, k)); d.position.y = 0.25 + 0.4 * up * clamp((now - typed - 0.75) * 3); });
    zero.position.set(0, mix(ZY + bob, 0.6, fl), 31.2 * fl); zero.scale.setScalar(Math.max(0.001, zk + ring(now, film(MORPH + 0.36), 0.08, 3, 7))); zero.rotation.set(0.03 * Math.sin(t * 1.7) * (1 - mp), (0.34 * Math.sin((t - FUSE) * 1.9)) * (1 - mp) * seg(t, FUSE, FUSE + 0.4), 0); zeroM.emissiveIntensity = 0.55 * fl + 0.5 * Math.exp(-7 * Math.max(0, t - FUSE)) * (t >= FUSE ? 1 : 0);
    flash.position.set(0, ZY, 0.9); flash.userData.run(t, FUSE, 0.7, 2.2, 8.5, 0.8);
    const sh = [[SCALE, 0.3, 0.2], ...LANDS.map((x, i) => [x, 0.26, 0.07 + i * 0.035]), [FOUR, 0.55, 0.62], [BUMP, 0.35, 0.3], [FUSE, 0.3, 0.12]].map(([a, d, m]) => shake(now, film(a), d, m)).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
    cam.position.set(sh[0], sh[1], CAM_Z + kf(t, [0, 1.2], [4.2, -0.8, E.io2], [FOUR, -0.8], [7.0, -1.8, E.out2], [7.6, 0, E.io3], [9, -0.4], [12, -2.0, E.io2]));
  }
  return { scene, cam, update, blur: (t) => (t < 0.45 || (t > SCALE - 0.34 && t < SCALE + 0.2) || (t > 5.26 && t < 5.62) || (t > 6.86 && t < 7.8) || t > FILL) ? 8 : LANDS.some((x) => t > x - 0.34 && t < x + 0.03) || (t > 9.1 && t < 10.3) ? 5 : 1 };
}
