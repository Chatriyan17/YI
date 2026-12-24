// The cast and props of "AI vs AI" as physical objects: own designs, no faces, no official logos.
// Personality comes from how they move (see each scene), never from a drawn expression.
import {
  THREE, PAL, E, CAM_Z, seg, mix, clamp, rng, mat, mesh, group, rbox, roundRect, extrude, flatShape, text3, glyphShapes,
} from "./lib.js";

const T = (x, y, z = 0) => ({ x, y, z });

function puffy(w, h, r, depth, bevel, material) {
  return mesh(extrude(roundRect(w, h, r), { depth, bevel, seg: 9, curve: 16, crease: 1.3 }), material);
}
function tail(side, material, s = 1) {
  const sh = new THREE.Shape();
  sh.moveTo(-0.5, 0.35); sh.lineTo(0.62, 0.35);
  sh.quadraticCurveTo(0.34, -0.42, -0.5, -0.78);
  sh.quadraticCurveTo(-0.68, -0.8, -0.62, -0.6);
  sh.quadraticCurveTo(-0.5, -0.2, -0.5, 0.35);
  const m = mesh(extrude(sh, { depth: 0.62, bevel: 0.16, seg: 5, curve: 12, crease: 1.2 }), material);
  m.scale.set(side < 0 ? s : -s, s, s);
  if (side > 0) m.material = material.clone(), (m.material.side = THREE.DoubleSide);
  return m;
}

/** ChatGPT: a big inflated speech bubble; its three dots do the talking. */
export function chatgpt() {
  const m = mat.gloss(PAL.lav);
  const g = group(puffy(3.3, 2.55, 1.15, 1.25, 0.5, m));
  const tl = tail(-1, m, 1.05); tl.position.set(-0.98, -1.18, 0); g.add(tl);
  const dots = [-0.82, 0, 0.82].map((x) => {
    const d = mesh(new THREE.SphereGeometry(0.27, 32, 24), mat.gloss(PAL.white, { roughness: 0.25 }), T(x, 0.02, 0.6));
    g.add(d); return d;
  });
  g.userData = { dots, body: m };
  return g;
}
/** Claude: a calm, square-shouldered page of a bubble; three lines that write themselves. */
export function claude() {
  const m = mat.gloss("#C9B4E0", { roughness: 0.42, clearcoat: 0.55 });
  const g = group(puffy(3.0, 2.75, 0.72, 1.05, 0.34, m));
  const tl = tail(1, m, 1.0); tl.position.set(0.86, -1.3, 0); g.add(tl);
  const lines = [[1.75, 0.62], [1.75, 0.06], [1.05, -0.5]].map(([w, y], i) => {
    const l = new THREE.Group(); l.position.set(-0.88, y, 0.53);
    const b = mesh(rbox(w, 0.24, 0.2, 0.1, 4), mat.gloss(i === 2 ? PAL.black : PAL.black, { roughness: 0.4 }), T(w / 2, 0, 0));
    l.add(b); g.add(l); return l;
  });
  g.userData = { lines, body: m };
  return g;
}
/** Google Maps: a heavy map pin, origin at the tip. */
export function pin() {
  const R = 1.18, d = 2.6, th = Math.asin(R / d) * 0.86;
  const tp = [R * Math.cos(th), d - R * Math.sin(th)];
  const pts = [new THREE.Vector2(0.0001, 0)];
  const c1 = [0.2, 0.1], c2 = [0.46, 1.0];
  for (let i = 1; i <= 18; i += 1) {
    const u = i / 18, v = 1 - u;
    pts.push(new THREE.Vector2(3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u ** 3 * tp[0], 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u ** 3 * tp[1]));
  }
  for (let i = 1; i <= 26; i += 1) { const a = -th + ((Math.PI / 2 + th) * i) / 26; pts.push(new THREE.Vector2(Math.max(0.0001, R * Math.cos(a)), d + R * Math.sin(a))); }
  const g = group(
    mesh(new THREE.LatheGeometry(pts, 64), mat.gloss(PAL.brick)),
    mesh(new THREE.SphereGeometry(0.56, 40, 28), mat.gloss(PAL.white, { roughness: 0.28 }), T(0, d, 0.76)),
  );
  g.userData = { headY: d };
  return g;
}
/** Keyboard: keys face +z so it can stand up and argue. */
export function keyboard() {
  const g = group(mesh(rbox(4.55, 2.12, 0.5, 0.24, 6), mat.gloss(PAL.black, { roughness: 0.3 })));
  const white = mat.satin(PAL.white, { roughness: 0.42 }), accent = mat.satin(PAL.brick, { roughness: 0.42 });
  const keys = [];
  const add = (x, y, w = 0.35, m = white) => { const k = mesh(rbox(w, 0.35, 0.3, 0.075, 4), m, T(x, y, 0.32)); k.userData = { z: 0.32 }; g.add(k); keys.push(k); };
  [10, 9, 8].forEach((n, r) => { for (let i = 0; i < n; i += 1) add((i - (n - 1) / 2) * 0.415, 0.68 - r * 0.43, 0.35, r === 1 && i === n - 1 ? accent : white); });
  add(-1.68, -0.61, 0.5); add(0, -0.61, 2.55, accent); add(1.68, -0.61, 0.5);
  g.userData = { keys };
  return g;
}
/** YouTube: a video player that wants to be watched. */
export function player() {
  const g = group(mesh(rbox(4.2, 2.75, 0.46, 0.23, 6), mat.gloss(PAL.black, { roughness: 0.22 })));
  const btn = new THREE.Group(); btn.position.set(0, 0.16, 0.24);
  const disc = mesh(new THREE.CylinderGeometry(0.74, 0.74, 0.24, 64), mat.gloss(PAL.brick)); disc.rotation.x = Math.PI / 2;
  const tri = new THREE.Shape(); tri.moveTo(-0.24, -0.34); tri.lineTo(0.4, 0); tri.lineTo(-0.24, 0.34); tri.closePath();
  const t = mesh(extrude(tri, { depth: 0.2, bevel: 0.05, seg: 4, offset: false }), mat.gloss(PAL.white, { roughness: 0.3 }), T(0, 0, 0.17));
  btn.add(disc, t); g.add(btn);
  g.add(mesh(rbox(3.4, 0.13, 0.08, 0.06, 3), mat.satin("#5B5559"), T(0, -0.98, 0.25)));
  const fill = new THREE.Group(); fill.position.set(-1.7, -0.98, 0.27);
  const bar = mesh(rbox(1, 0.13, 0.08, 0.06, 3), mat.gloss(PAL.brick), T(0.5, 0, 0)); fill.add(bar); g.add(fill);
  const knob = mesh(new THREE.SphereGeometry(0.15, 24, 18), mat.gloss(PAL.white), T(0, -0.98, 0.32)); g.add(knob);
  const setProgress = (p) => { fill.scale.x = Math.max(0.001, 3.4 * p); knob.position.x = -1.7 + 3.4 * p; };
  setProgress(0.35);
  g.userData = { btn, setProgress };
  return g;
}
/** Chatriyan: the referee's coin. Black and white stripes, a C, no wobble. */
export function coin() {
  const R = 1.95, D = 0.42;
  const edge = [], n = 10, b = 0.11;
  edge.push(new THREE.Vector2(0.0001, -D / 2));
  for (let i = 0; i <= n; i += 1) { const a = -Math.PI / 2 + (Math.PI / 2) * (i / n); edge.push(new THREE.Vector2(R - b + b * Math.cos(a), -D / 2 + b + b * Math.sin(a))); }
  for (let i = 0; i <= n; i += 1) { const a = (Math.PI / 2) * (i / n); edge.push(new THREE.Vector2(R - b + b * Math.cos(a), D / 2 - b + b * Math.sin(a))); }
  edge.push(new THREE.Vector2(0.0001, D / 2));
  const body = mesh(new THREE.LatheGeometry(edge, 96), mat.gloss(PAL.black, { roughness: 0.25 })); body.rotation.x = Math.PI / 2;
  const g = group(body);
  const white = mat.gloss(PAL.white, { roughness: 0.3 }), r = 1.68, k = 9, bw = (2 * r) / k;
  const face = (sgn) => {
    const f = new THREE.Group();
    for (let i = 0; i < k; i += 2) {
      const x0 = -r + i * bw, x1 = x0 + bw, s = new THREE.Shape(), m = 12;
      for (let j = 0; j <= m; j += 1) { const x = x0 + ((x1 - x0) * j) / m; const y = -Math.sqrt(Math.max(0, r * r - x * x)); if (j) s.lineTo(x, y); else s.moveTo(x, y); }
      for (let j = m; j >= 0; j -= 1) { const x = x0 + ((x1 - x0) * j) / m; s.lineTo(x, Math.sqrt(Math.max(0, r * r - x * x))); }
      f.add(mesh(extrude(s, { depth: 0.07, bevel: 0.02, seg: 2, curve: 4 }), white));
    }
    const hub = mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.12, 72), mat.gloss(PAL.black, { roughness: 0.25 }), T(0, 0, 0.03)); hub.rotation.x = Math.PI / 2; f.add(hub);
    const rim = mesh(new THREE.TorusGeometry(1.08, 0.055, 16, 90), white, T(0, 0, 0.08)); f.add(rim);
    const c = text3("C", white, { size: 1.12, depth: 0.16, bevel: 0.035, set: "wide" }); c.position.set(-0.03, 0, 0.13); f.add(c);
    f.position.z = (sgn * D) / 2; if (sgn < 0) f.rotation.y = Math.PI;
    return f;
  };
  g.add(face(1), face(-1));
  return g;
}
/** A chrome cup, built as two halves so Claude can take one. */
export function trophy() {
  const P = [[0.0001, 0.62], [0.52, 0.62], [0.5, 0.74], [0.24, 0.92], [0.17, 1.25], [0.3, 1.5], [0.82, 1.78], [1.1, 2.25], [1.2, 2.85], [1.24, 3.35], [1.3, 3.42], [1.24, 3.48], [1.12, 3.4], [1.05, 2.85], [0.9, 2.3], [0.5, 1.95], [0.0001, 1.85]];
  const curve = new THREE.SplineCurve(P.map((p) => new THREE.Vector2(p[0], p[1])));
  const prof = curve.getPoints(70).map((p) => new THREE.Vector2(Math.max(0.0001, p.x), p.y));
  const chrome = mat.chrome({ side: THREE.DoubleSide }), base = mat.gloss(PAL.white, { roughness: 0.35 });
  const half = (sgn) => {
    const g = new THREE.Group();
    g.add(mesh(new THREE.LatheGeometry(prof, 48, sgn > 0 ? 0 : Math.PI, Math.PI), chrome));
    const h = mesh(new THREE.TorusGeometry(0.5, 0.1, 18, 40, Math.PI * 1.12), chrome, T(sgn * 1.12, 2.62, 0));
    h.rotation.z = sgn > 0 ? -Math.PI * 0.56 : Math.PI * 0.44; g.add(h);
    const b = mesh(new THREE.CylinderGeometry(0.78, 0.86, 0.5, 48, 1, false, sgn > 0 ? 0 : Math.PI, Math.PI), base, T(0, 0.3, 0)); b.material.side = THREE.DoubleSide; g.add(b);
    const s = new THREE.Shape(); prof.forEach((p, i) => (i ? s.lineTo(p.x, p.y) : s.moveTo(p.x, p.y))); s.closePath();
    const cap = mesh(new THREE.ShapeGeometry(s), chrome); cap.scale.x = sgn; g.add(cap);
    return g;
  };
  const L = half(-1), R = half(1), g = group(L, R);
  g.userData = { L, R };
  return g;
}
/** Mic glyph, white, centred. */
export function micGlyph(m, s = 1) {
  const g = new THREE.Group();
  g.add(mesh(extrude(roundRect(0.66, 1.2, 0.33), { depth: 0.34, bevel: 0.1, seg: 5, curve: 14, crease: 1.2 }), m, T(0, 0.3, 0)));
  const arc = mesh(new THREE.TorusGeometry(0.62, 0.075, 14, 40, Math.PI), m, T(0, 0.16, 0)); arc.rotation.z = Math.PI; g.add(arc);
  g.add(mesh(rbox(0.15, 0.4, 0.15, 0.07, 3), m, T(0, -0.62, 0)), mesh(rbox(0.72, 0.15, 0.15, 0.07, 3), m, T(0, -0.84, 0)));
  g.scale.setScalar(s);
  return g;
}
/** Round push button with a mic on it. userData.cap moves in z when pressed. */
export function micButton() {
  const R = 1.95, D = 0.95, b = 0.3, pts = [new THREE.Vector2(0.0001, -D / 2), new THREE.Vector2(R, -D / 2)];
  for (let i = 0; i <= 12; i += 1) { const a = (Math.PI / 2) * (i / 12); pts.push(new THREE.Vector2(R - b + b * Math.cos(a), D / 2 - b + b * Math.sin(a))); }
  pts.push(new THREE.Vector2(0.0001, D / 2));
  const m = mat.gloss(PAL.lav, { emissive: PAL.lav, emissiveIntensity: 0 });
  const disc = mesh(new THREE.LatheGeometry(pts, 96), m); disc.rotation.x = Math.PI / 2;
  const cap = group(disc); const gl = micGlyph(mat.gloss(PAL.white, { roughness: 0.3 }), 1.05); gl.position.z = D / 2 + 0.06; cap.add(gl);
  const g = group(cap); g.userData = { cap, body: m };
  return g;
}
/** Recommendations by the hundred: they multiply out from behind the player, ring by ring, into a funnel that keeps drifting at the
 *  lens, while a few big ones fly past it. Photosensitive viewers: a stream rushing past the lens strobes, so the funnel moves slowly
 *  enough that any spot on screen sees only a few cards go by in a second. passes = [when it leaves the frame, angle]. userData.run(t, cam) */
export function cardStream({ from = 0, to = 9, at = [0, 2.55, 0], seed = 9, passes = [] } = {}) {
  const LANES = 14, RINGS = 15, G = 1.19, RHO = 215, F = 100 * CAM_Z, n = LANES * RINGS + passes.length; // RHO = px from the player's centre where ring 0 sits
  const g = new THREE.Group(), r = rng(seed), o = new THREE.Object3D(), col = new THREE.Color(), C = new THREE.Vector3(...at), v = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), tilt = new THREE.Quaternion(), eu = new THREE.Euler();
  const swarm = (geo, material, [x, y, z], count = n) => { const im = new THREE.InstancedMesh(geo.translate(x, y, z), material, count); im.frustumCulled = false; g.add(im); return im; };
  const body = [
    swarm(rbox(2.7, 2.02, 0.14, 0.07, 2), mat.satin(PAL.white, { roughness: 0.5 }), [0, 0, 0]), swarm(rbox(2.46, 1.32, 0.05, 0.02, 1), mat.gloss(PAL.black), [0, 0.23, 0.07]),
    swarm(rbox(1.7, 0.13, 0.04, 0.02, 1), mat.flat(PAL.black), [-0.38, -0.62, 0.06]), swarm(rbox(1.05, 0.1, 0.04, 0.02, 1), mat.flat("#A7A0A3"), [-0.7, -0.83, 0.06]),
  ];
  body[0].castShadow = true;
  const art = [new THREE.SphereGeometry(0.38, 20, 12), rbox(0.72, 0.72, 0.3, 0.1, 2), new THREE.ConeGeometry(0.44, 0.78, 4).rotateY(0.6), new THREE.TorusGeometry(0.32, 0.12, 10, 24)].map((geo) => { const im = swarm(geo, mat.gloss(PAL.white), [0, 0.22, 0.13]); im.setColorAt(0, col.set(PAL.white)); return im; });
  const P = Array.from({ length: LANES * RINGS }, (_, i) => { const j = i % LANES, k = Math.floor(i / LANES); return { a: -0.44 + (Math.PI + 0.88) * ((j + 0.5) / LANES) + (r() - 0.5) * 0.07, s: k - 3 + (j % 2) * 0.5 + (r() - 0.5) * 0.24, k, R: 5, sc: 0.47, rz: (r() - 0.5) * 0.16, look: Math.floor(r() * 12) }; });
  const H = passes.map(([t1, a], i) => ({ t1, a, R: 3.6, sc: 0.66, rz: (i % 2 ? 1 : -1) * 0.12, look: (i * 5 + 2) % 12 }));
  g.userData.run = (t, cam) => {
    g.visible = t > from && t < to; if (!g.visible) return;
    cam.updateMatrixWorld(); cam.matrixWorld.extractBasis(X, Y, Z); const dC = v.copy(cam.position).sub(C).dot(Z); let live = 0; const drawn = [0, 0, 0, 0];
    const flow = 0.8 * (t - from) + 0.7 * seg(t, to - 0.75, to - 0.1, E.in2), front = mix(-1, RINGS + 1, seg(t, from, from + 1.15, E.out2));
    const put = (p, s, extra = 0) => {
      const rho = RHO * G ** s, d = (F * p.R) / rho; if (rho > 2600 || d < 1.5) return;                                    // d = how far from the lens
      v.copy(C).sub(cam.position).multiplyScalar(d / dC).add(cam.position); o.position.copy(v).addScaledVector(X, Math.cos(p.a) * p.R).addScaledVector(Y, Math.sin(p.a) * p.R * 0.94);
      const sc = p.sc * clamp((o.position.y - 1.02 * p.sc) / 0.25); if (sc < 0.01) return;                                 // never through the floor
      o.quaternion.copy(cam.quaternion).multiply(tilt.setFromEuler(eu.set(0.34 * Math.sin(p.a), -0.42 * Math.cos(p.a), p.rz + extra))); o.scale.setScalar(sc); o.updateMatrix();
      const q = p.look % 4, j = drawn[q]; body.forEach((im) => im.setMatrixAt(live, o.matrix)); art[q].setMatrixAt(j, o.matrix); art[q].setColorAt(j, col.set([PAL.brick, PAL.white, PAL.lav][p.look % 3])); live += 1; drawn[q] += 1;
    };
    // each ring rides the front outwards and stays behind at its own place: that is what makes them multiply
    P.forEach((p) => { const a = p.s + flow, b = front - 0.03 * (RINGS - p.k); put(p, -Math.log(Math.exp(-4 * a) + Math.exp(-4 * b)) / 4); });
    H.forEach((p) => { const u = (t - (p.t1 - 0.62)) / 0.62; if (u > 0 && u < 1.25) put(p, mix(0, 13.2, u ** 1.7), p.rz * 2.2 * u); });
    body.forEach((im) => { im.count = live; im.instanceMatrix.needsUpdate = true; }); art.forEach((im, k) => { im.count = drawn[k]; im.instanceMatrix.needsUpdate = im.instanceColor.needsUpdate = true; });
  };
  return g;
}
/** "Learning effort" blocks: an old interface you had to learn, cast in brick. userData.act(p) plays it. */
export function effortBlock(kind) {
  const w = 2.55, h = 1.78, d = 1.35, z = d / 2;
  const g = group(mesh(rbox(w, h, d, 0.26, 6), mat.gloss(PAL.brick)));
  const ui = new THREE.Group(); g.add(ui);
  const white = mat.gloss(PAL.white, { roughness: 0.32 }), ink = mat.flat(PAL.black);
  const names = ["01 MENUS", "02 BUTTONS", "03 COMMANDS", "04 SEQUENCE"];
  const label = text3(names[kind], mat.flat(PAL.white), { size: 0.265, set: "slim", track: 0.04 }); label.position.set(0, -0.52, z + 0.012); ui.add(label);
  let act = () => {};
  if (kind === 0) {
    ui.add(mesh(rbox(1.8, 0.38, 0.2, 0.1), white, T(0, 0.5, z)));
    const chev = new THREE.Shape(); chev.moveTo(-0.13, 0.07); chev.lineTo(0, -0.08); chev.lineTo(0.13, 0.07); chev.lineTo(0.07, 0.11); chev.lineTo(0, 0.03); chev.lineTo(-0.07, 0.11); chev.closePath();
    const c = mesh(flatShape(chev), ink, T(0.64, 0.49, z + 0.105)); ui.add(c, mesh(rbox(0.8, 0.09, 0.02, 0.01, 2), ink, T(-0.35, 0.5, z + 0.1)));
    const opts = [0.17, -0.07].map((y) => { const o = mesh(rbox(1.8, 0.17, 0.12, 0.06), white, T(0, y, z)); ui.add(o); return o; });
    act = (p) => { c.rotation.z = Math.PI * p; opts.forEach((o, i) => { const q = Math.max(0.001, Math.min(1, p * 2 - i)); o.scale.set(1, q, q); o.position.y = 0.42 + ([0.17, -0.07][i] - 0.42) * q; }); };
  } else if (kind === 1) {
    const b = group(mesh(rbox(1.6, 0.7, 0.42, 0.2, 6), white)); const l = text3("OK", ink, { size: 0.26, set: "mid" }); l.position.z = 0.215; b.add(l); b.position.set(0, 0.26, z + 0.1); ui.add(b);
    act = (p) => { b.position.z = z + 0.1 - 0.22 * Math.sin(Math.PI * p); };
  } else if (kind === 2) {
    ui.add(mesh(rbox(1.9, 0.9, 0.12, 0.06), mat.gloss(PAL.black), T(0, 0.26, z)));
    const t = text3(">copy", mat.flat(PAL.white), { size: 0.27, set: "text", align: "left" }); t.position.set(-0.78, 0.27, z + 0.07); ui.add(t);
    const cur = mesh(rbox(0.14, 0.32, 0.02, 0.01, 2), mat.flat(PAL.white), T(0, 0.27, z + 0.07)); ui.add(cur);
    act = (p) => { const L = t.userData.letters, n = Math.round(1 + p * (L.length - 1)); L.forEach((l, i) => { l.visible = i < n; }); const q = L[n - 1]; cur.position.x = -0.78 + q.userData.x0 + q.userData.w / 2 + 0.13; };
  } else {
    const bar = mesh(rbox(1.5, 0.09, 0.06, 0.03), white, T(0, 0.28, z)); ui.add(bar);
    const cs = [1, 2, 3].map((n, i) => {
      const c = new THREE.Group(); c.position.set(-0.75 + i * 0.75, 0.28, z + 0.02); const b = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 40), white); b.rotation.x = Math.PI / 2;
      const t = text3(String(n), ink, { size: 0.27, set: "mid" }); t.position.z = 0.105; c.add(b, t); ui.add(c); return c;
    });
    act = (p) => cs.forEach((c, i) => { const q = Math.max(0.001, Math.min(1, p * 3 - i)); c.scale.setScalar(q * (1 + 0.35 * Math.sin(Math.PI * q))); });
  }
  act(1);
  g.userData = { act, ui, w, h, d };
  return g;
}
/** Digital weighing scale; userData.digits[0..4] toggled by the scene; plate moves in y. */
export function weighScale() {
  const g = group(mesh(rbox(6.1, 1.25, 3.0, 0.3, 6), mat.gloss(PAL.black, { roughness: 0.25 })));
  g.add(mesh(rbox(2.0, 0.86, 0.1, 0.05), mat.satin("#2A2529"), T(0, 0, 1.49)));
  const digits = [0, 1, 2, 3, 4].map((n) => { const t = text3(String(n), mat.flat("#E08A7F"), { size: 0.52, set: "mid" }); t.position.set(0, 0, 1.56); t.visible = n === 0; g.add(t); return t; });
  const plate = group(mesh(rbox(1.3, 0.4, 1.3, 0.1), mat.chrome(), T(0, -0.25, 0)), mesh(rbox(6.4, 0.3, 3.3, 0.15, 6), mat.gloss(PAL.white, { roughness: 0.3 })));
  plate.position.y = 0.98; g.add(plate);
  g.userData = { digits, plate, top: 0.98 + 0.15 };
  return g;
}
/** Phone shell; the scene fills the screen. */
export function phoneShell(w = 3.2, h = 6.6) {
  const g = group(mesh(rbox(w, h, 0.36, 0.18, 8), mat.gloss(PAL.black, { roughness: 0.22 })));
  const outer = mesh(extrude(roundRect(w, h, 0.55), { depth: 0.36, bevel: 0.1, seg: 5, curve: 18, crease: 1.1 }), mat.gloss(PAL.black, { roughness: 0.22 }));
  g.children[0].visible = false; g.add(outer);
  g.userData = { w: w - 0.24, h: h - 0.24, z: 0.185 };
  return g;
}
export const panel = (w, h, r, material, z = 0) => mesh(flatShape(roundRect(w, h, r), 14), material, { z, cast: false });
export { glyphShapes };
