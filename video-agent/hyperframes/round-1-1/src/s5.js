// 23-31 s  THE REVELATION. One phone, opened like a book: the apps in front, the AI behind them, and a bubble nobody ever filled.
import { THREE, PAL, E, seg, mix, kf, spring, ring, clamp, rng, camera, CAM_Z, lightRig, rims, mat, mesh, rbox, roundRect, extrude, flatShape, bubbleShape, text3, glow, group } from "./lib.js";
import { toFilm } from "./script.js";

const PW = 3.7, PH = 7.0;
/** the phone's own parts: a rim, a back, a screen. The screen can fade to glass. */
function phone() {
  const ringShape = roundRect(PW, PH, 0.62); ringShape.holes.push(roundRect(PW - 0.36, PH - 0.36, 0.46));
  const rim = mesh(extrude(ringShape, { depth: 0.44, bevel: 0.065, seg: 5, curve: 18, crease: 1.1 }), mat.gloss("#1B171C", { roughness: 0.2 }));
  const back = mesh(flatShape(roundRect(PW - 0.24, PH - 0.24, 0.52), 18), mat.gloss(PAL.black, { transparent: true }), { z: -0.16, cast: false });
  const screen = mesh(flatShape(roundRect(PW - 0.28, PH - 0.28, 0.5), 18), mat.flat(PAL.white, { transparent: true }), { z: 0.12, cast: false });
  return { g: group(rim, back, screen), rim, back, screen };
}
function mapCard() {
  const g = group(mesh(rbox(3.0, 2.5, 0.14, 0.07, 4), mat.satin(PAL.black)));
  const im = mat.flat(PAL.white), xs = [-1.02, -0.34, 0.34, 1.02], ys = [-0.78, 0, 0.78];
  xs.forEach((x) => ys.forEach((y) => g.add(mesh(rbox(0.54, 0.62, 0.08, 0.04, 2), im, { x, y, z: 0.08 }))));
  const p = new THREE.CurvePath(), pts = [[-0.68, -1.1], [-0.68, -0.39], [0.68, -0.39], [0.68, 0.39], [0.0, 0.39]].map((q) => new THREE.Vector3(q[0], q[1], 0.16));
  for (let i = 0; i < pts.length - 1; i += 1) p.add(new THREE.LineCurve3(pts[i], pts[i + 1]));
  const rt = mat.flat(PAL.brick); g.add(mesh(new THREE.TubeGeometry(p, 90, 0.055, 8), rt, { cast: false }));
  g.add(mesh(new THREE.SphereGeometry(0.15, 24, 16), mat.gloss(PAL.brick), { x: 0, y: 0.39, z: 0.24 }), mesh(new THREE.SphereGeometry(0.1, 20, 14), mat.gloss(PAL.brick), { x: -0.68, y: -1.1, z: 0.18 }));
  return g;
}
function videoCard() {
  const g = group(mesh(rbox(3.0, 1.72, 0.14, 0.07, 4), mat.gloss(PAL.black, { roughness: 0.25 })));
  const d = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 48), mat.gloss(PAL.brick), { y: 0.1, z: 0.1 }); d.rotation.x = Math.PI / 2; g.add(d);
  const s = new THREE.Shape(); s.moveTo(-0.13, -0.19); s.lineTo(0.22, 0); s.lineTo(-0.13, 0.19); s.closePath(); g.add(mesh(flatShape(s), mat.flat(PAL.white), { y: 0.1, z: 0.18, cast: false }));
  g.add(mesh(rbox(2.5, 0.07, 0.04, 0.02, 2), mat.flat("#5B5559"), { y: -0.6, z: 0.08 }), mesh(rbox(1.1, 0.07, 0.05, 0.02, 2), mat.flat(PAL.brick), { x: -0.7, y: -0.6, z: 0.09 }));
  return g;
}
function keysCard() {
  const g = group(mesh(rbox(3.0, 1.62, 0.14, 0.07, 4), mat.gloss(PAL.black, { roughness: 0.3 })));
  const k = mat.flat(PAL.white);
  [8, 7, 6].forEach((n, r) => { for (let i = 0; i < n; i += 1) g.add(mesh(rbox(0.27, 0.29, 0.1, 0.045, 2), k, { x: (i - (n - 1) / 2) * 0.345, y: 0.5 - r * 0.37, z: 0.1 })); });
  g.add(mesh(rbox(1.7, 0.24, 0.1, 0.045, 2), mat.flat(PAL.brick), { y: -0.58, z: 0.1 }));
  return g;
}
/** five sheets of nodes behind the glass; every node talks to its nearest on the next sheet */
function network(scene) {
  const r = rng(42), sheets = 4, cols = 4, rows = 7, N = [], EDG = [];
  for (let s = 0; s < sheets; s += 1) for (let j = 0; j < rows; j += 1) for (let i = 0; i < cols; i += 1) {
    const sp = 1 + s * 0.13;
    N.push({ s, p: new THREE.Vector3(((i - (cols - 1) / 2) * 1.02 + (r() - 0.5) * 0.62) * sp, ((j - (rows - 1) / 2) * 1.0 + (r() - 0.5) * 0.6) * sp, -0.9 - s * 1.25 + (r() - 0.5) * 0.4), r: 0.075 + 0.085 * r(), ph: r() });
  }
  N.forEach((a, ai) => { if (a.s === 0) return; N.map((b, bi) => [bi, b.s === a.s - 1 ? b.p.distanceTo(a.p) : 99]).sort((x, y) => x[1] - y[1]).slice(0, 3).forEach(([bi]) => EDG.push({ a: ai, b: bi, s: a.s, ph: r(), sp: 0.8 + 0.5 * r() })); });
  const g = new THREE.Group(), o = new THREE.Object3D(), Y = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
  const nodes = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 18, 12), mat.flat(PAL.white), N.length);
  const edges = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.013, 0.013, 1, 5), mat.flat(PAL.lav, { transparent: true, opacity: 0.62 }), EDG.length);
  const pulses = new THREE.InstancedMesh(new THREE.SphereGeometry(0.062, 12, 8), mat.flat(PAL.white), EDG.length);
  const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (let i = 0; i <= 8; i += 1) gr.addColorStop(i / 8, `rgba(255,255,255,${(0.75 * Math.pow(1 - i / 8, 2.4)).toFixed(4)})`);
  x.fillStyle = gr; x.fillRect(0, 0, 128, 128);
  const halos = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: PAL.lav, map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), N.length);
  [nodes, edges, pulses, halos].forEach((m) => { m.frustumCulled = false; g.add(m); });
  const a3 = new THREE.Vector3(), b3 = new THREE.Vector3(), q = new THREE.Quaternion(), nc = new THREE.Color(), L = new THREE.Color(PAL.lav), WH = new THREE.Color(PAL.white);
  /** lit(s) 0..1 per sheet, squeeze flattens the sheets into the phone, cq faces the halos to the camera */
  g.userData.run = (t, lit, squeeze, cq) => {
    const pos = (n, v) => v.copy(n.p).setZ(mix(n.p.z, -0.1, squeeze)).multiplyScalar(1);
    N.forEach((n, i) => {
      const l = lit(n.s), beat = 0.5 + 0.5 * Math.sin(2 * Math.PI * (t * 1.1 + n.ph));
      pos(n, o.position); o.quaternion.identity(); o.scale.setScalar(Math.max(0.0001, n.r * l * (0.9 + 0.35 * beat))); o.updateMatrix(); nodes.setMatrixAt(i, o.matrix);
      nodes.setColorAt(i, nc.copy(L).lerp(WH, 0.25 + 0.75 * beat * l));
      o.quaternion.copy(cq); o.scale.setScalar(Math.max(0.0001, l * n.r * (9 + 4 * beat))); o.updateMatrix(); halos.setMatrixAt(i, o.matrix);
    });
    EDG.forEach((e, i) => {
      const A = N[e.a], B = N[e.b], l = Math.min(lit(A.s), lit(B.s)); pos(A, a3); pos(B, b3); d.subVectors(b3, a3); const len = d.length() || 0.001;
      o.position.copy(a3).addScaledVector(d, 0.5 * l); q.setFromUnitVectors(Y, d.clone().divideScalar(len)); o.quaternion.copy(q); o.scale.set(1, Math.max(0.0001, len * l), 1); o.updateMatrix(); edges.setMatrixAt(i, o.matrix);
      const u = (t * e.sp + e.ph) % 1; o.position.copy(a3).addScaledVector(d, u); o.scale.setScalar(l > 0.95 ? Math.sin(Math.PI * u) : 0.0001); o.updateMatrix(); pulses.setMatrixAt(i, o.matrix);
    });
    [nodes, edges, pulses, halos].forEach((m) => { m.instanceMatrix.needsUpdate = true; }); nodes.instanceColor.needsUpdate = true;
  };
  return g;
}

export function s5(stage) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.black);
  const cam = camera(), rig = lightRig(scene, stage, { env: "dark", envI: 1.0, key: 2.4, fill: 0.35, dir: [-7, 10, 15], area: 9 }), rim = rims(scene); rim.set(4);
  const halo = glow(scene, PAL.lav, 26, -10);
  const D = new THREE.Group(); scene.add(D);
  const P = phone(); D.add(P.g);
  const year = text3("2018", mat.flat(PAL.black, { transparent: true }), { size: 0.34, set: "mid" }); year.position.set(0, 3.03, 0.14); D.add(year);
  // the year jumps out of the phone the moment Chatriyan says "2022"
  const big = text3("2018", [mat.gloss(PAL.brick, { roughness: 0.28 }), mat.gloss(PAL.white, { roughness: 0.32 })], { size: 1.72, depth: 0.55, bevel: 0.085, set: "wide", curve: 14 }); D.add(big);
  const cards = [mapCard(), videoCard(), keysCard()]; const cy = [1.52, -0.72, -2.52]; cards.forEach((c) => D.add(c));
  const net = network(scene); D.add(net);
  // what each app is fed with: three threads from the network into every card
  const feedM = mat.flat(PAL.white), feeds = []; for (let i = 0; i < 9; i += 1) { const m = mesh(new THREE.SphereGeometry(0.085, 16, 12), feedM, { cast: false }); D.add(m); feeds.push(m); }

  // the bubble nobody filled
  const bs = bubbleShape(6.3, 4.0, 1.25, -1, 0.9).getPoints(), path = new THREE.CatmullRomCurve3(bs.map((p) => new THREE.Vector3(p.x, p.y, 0)), true, "catmullrom", 0.0);
  const bub = new THREE.Group(); bub.add(mesh(new THREE.TubeGeometry(path, 300, 0.075, 12, true), mat.flat(PAL.white), { cast: false }));
  const veil = mesh(flatShape(bubbleShape(6.3, 4.0, 1.25, -1, 0.9)), mat.flat(PAL.black, { transparent: true, opacity: 0.9 }), { z: -0.05, cast: false }); bub.add(veil);
  const caret = mesh(rbox(0.16, 1.15, 0.1, 0.05, 3), mat.flat(PAL.lav), { x: -2.1, z: 0.05, cast: false }); bub.add(caret); scene.add(bub);

  // the two lines, set as one poster
  const wm = mat.gloss(PAL.white, { roughness: 0.32 }), lm = mat.gloss(PAL.lav, { roughness: 0.34, emissive: PAL.lav, emissiveIntensity: 0.3 });
  const rows = [["AI WAS", wm, 1.4, 2.82], ["ALWAYS", wm, 1.146, 1.27], ["THERE.", wm, 1.444, -0.31], ["THE CONVERSATION", lm, 0.8, -1.88, "slim"], ["WASN’T.", lm, 1.125, -3.12]].map(([w, m, size, y, set], i) => { const x = text3(w, m, { size, depth: 0.3, bevel: 0.035, set: set || "wide" }); x.position.y = y; x.userData.t0 = [5.72, 5.9, 6.08, 6.72, 7.0][i]; scene.add(x); return x; });

  const YEAR = 0.9, OPEN = 1.35, SHUT = 3.92, BUB = 4.62, FLY = 5.5;
  function update(t, now) {
    const op = seg(t, OPEN, OPEN + 1.0, E.io3) * (1 - seg(t, SHUT, SHUT + 0.62, E.io3));
    const gone = seg(t, FLY, FLY + 0.55, E.in3);
    D.visible = gone < 1;
    D.position.set(kf(t, [OPEN, 0], [2.4, -0.15, E.io3], [SHUT, -0.45], [SHUT + 0.62, 0, E.io3]), kf(t, [0, -13], [0.75, 0.25, E.out4]) + 0.42 * op - 0.12 * Math.sin(t * 1.4) * (1 - gone), -9 * gone);
    D.rotation.set(kf(t, [0, 0.9], [1.0, 0.0, E.out3], [OPEN, 0], [2.4, 0.2, E.io3], [SHUT, 0.16], [SHUT + 0.62, 0, E.io3]), kf(t, [0, -1.9], [1.1, -0.22, E.out3], [OPEN, -0.16], [2.4, 0.78, E.io3], [SHUT, 0.93, E.sine], [SHUT + 0.62, 0, E.io3]), kf(t, [0, 0.25], [1.0, 0, E.out3]));
    D.scale.setScalar(kf(t, [OPEN, 1], [2.4, 0.93, E.io3], [SHUT, 0.97], [SHUT + 0.62, 1, E.io3]) * (1 - 0.1 * seg(t, BUB, BUB + 0.5, E.io3)));
    P.screen.material.opacity = 1 - 0.93 * op; P.back.material.opacity = 1 - op; P.back.visible = op < 0.98; year.children.forEach((l) => { l.children[0].material.opacity = 1 - op; });
    const dim = 1 - 0.62 * seg(t, BUB, BUB + 0.4); rig.key.intensity = t > FLY ? 3.6 : 2.4 * dim; scene.environmentIntensity = t > FLY ? 1.5 : 1; P.screen.material.color.setScalar(dim);
    cards.forEach((c, i) => {
      const o = seg(t, OPEN + 0.08 * i, OPEN + 0.95 + 0.08 * i, E.io3) * (1 - seg(t, SHUT + 0.05 * (2 - i), SHUT + 0.6, E.io3));
      c.position.set(0, cy[i] + 0.12 * o * (1 - i), 0.22 + o * (1.45 + i * 0.95)); const hit = ring(t, 2.72 + i * 0.36, 0.06, 2.6, 6); c.scale.setScalar(1 + hit * 1.6);
    });
    // sheets light from the far back to the front, as if someone switched a building on
    const lit = (s) => seg(t, 1.75 + (3 - s) * 0.17, 2.15 + (3 - s) * 0.17, E.out3) * (1 - seg(t, SHUT + 0.3, SHUT + 0.62));
    net.visible = op > 0.02; if (net.visible) { D.updateWorldMatrix(true, false); const q = new THREE.Quaternion(); D.getWorldQuaternion(q).invert(); net.userData.run(t, lit, 1 - op, q); }
    feeds.forEach((f, i) => {
      const k = Math.floor(i / 3), j = i % 3, u = ((t - 2.35 - k * 0.36 - j * 0.12) / 0.62); const on = u > 0 && t < SHUT; f.visible = on && op > 0.6;
      const v = u - Math.floor(u), x0 = (j - 1) * 1.05; f.position.set(x0 * (1 - 0.35 * v), cy[k] + 0.5 * (j - 1) * (1 - v), mix(-0.8, 0.2 + 1.45 + k * 0.95, v)); f.scale.setScalar(Math.sin(Math.PI * clamp(v)) * 1.1 + 0.001);
    });
    halo.material.opacity = 0.42 * op + 0.1; halo.position.set(2.2 * op, 0.4, -10);
    // an empty bubble. It waits. Nothing comes.
    const k = spring(t, BUB, 2.3, 0.55), z = seg(t, FLY, FLY + 0.42, E.in4);
    bub.visible = t > BUB && z < 1; bub.position.set(0, 0.55, 2.2 + 26 * z); bub.scale.setScalar(Math.max(0.001, k)); bub.rotation.z = ring(t, BUB, 0.05, 1.8, 4);
    caret.visible = Math.floor((now - toFilm(23 + BUB)) * 3.1) % 2 === 0; veil.material.opacity = 0.9;
    rows.forEach((r) => r.userData.letters.forEach((l, i) => {
      const t0 = r.userData.t0 + i * 0.018, p = seg(t, t0, t0 + 0.42, E.outX); l.visible = t > t0; l.rotation.x = mix(1.5, 0, p); l.position.y = mix(-0.5, 0, p); l.position.z = mix(-1.5, 0, p);
    }));
    const said = toFilm(23 + YEAR), back = seg(t, OPEN, OPEN + 0.24, E.in3), y18 = t < YEAR ? 0 : spring(now, said, 2.5, 0.42) * (1 - back);
    big.visible = y18 > 0.01; big.scale.setScalar(Math.max(0.001, mix(0.2, 1, y18) * (1 - back))); big.position.set(0, mix(3.03, 1.95, y18), mix(0.2, 1.9, y18)); big.rotation.set(-0.05, 0.12 + 0.07 * Math.sin((now - said) * 2.1), 0.035 * y18);
    if (t >= YEAR && t < OPEN + 0.4) { D.rotation.x += 0.07 * ring(now, said, 1, 2.2, 5); D.position.z -= 0.5 * y18; }
    cam.position.set(0, 0, CAM_Z - 1.1 * seg(now, said, said + 1.1, E.out2) * (1 - seg(t, OPEN, OPEN + 0.9, E.io3)) + kf(t, [5.6, 1.6], [8, -0.6, E.out2]) * (t > 5.6 ? 1 : 0));
  }
  return { scene, cam, update, blur: (t) => (t < 0.7 || (t > FLY && t < 6.4)) ? 5 : (t > YEAR && t < YEAR + 0.12) || (t > OPEN && t < 2.3) || (t > SHUT && t < SHUT + 0.6) ? 3 : 1 };
}
