// Things made for this round: the typing machine and its arm, the paper road, the pieces, the cloth, the clouds below, the bar that is cut.
import { THREE, PAL, E, seg, mix, clamp, hash, rng, mat, mesh, group, rbox, decal, print, rr, em, cap, blob, extrude } from "./lib.js";

export const at = (x, y, z = 0) => ({ x, y, z });
export const LAV = "#A083C2";

// ------------------------------------------------------------------ the pieces: a lavender block is always one token
/** one piece of an answer, printed exactly as it is. h = how high the block is. Origin at the bottom, in the middle; W = its width */
export function piece(t, h = 1.35, { d = h * 0.62, m = mat.lav(), ink = PAL.black, pad = 0.42 } = {}) {
  const k = h * 0.5, tw = em(t, "head") * (k / cap("head")), w = Math.max(h * 0.62, tw + h * pad), g = group(mesh(rbox(w, h, d, h * 0.13, 4), m, at(0, h / 2, 0)));
  const f = decal(w - h * 0.1, h - h * 0.06, (x, a, b) => print(x, t, a / 2, b * 0.68, k, { set: "head", color: ink }), { ppu: Math.min(230, 260 / h) }); f.position.set(0, h / 2, d / 2 + 0.012); f.renderOrder = 5; g.add(f); g.userData = { w, h, d, t, skin: m, face: f }; return g;
}
export const ANSWER = [["On", "ion"], ["soup", "."], ["You", "have"], ["forty"], ["onions", "."]], QUESTION = ["What", "'s", "for", "dinner", "?"];
/** the nine pieces as lines of a page: [{ o: block, x, row }], flush left at x = 0 */
export function answer(h, o) { return ANSWER.flatMap((r, row) => { let x = 0; return r.map((t) => { const b = piece(t, h, o), w = b.userData.w, e = { o: b, x: x + w / 2, row }; x += w + h * 0.09; return e; }); }); }

/** steam over something hot. run(T, strength), origin where it rises */
export function steam(n = 9, w = 2) { const r = rng(8), P = Array.from({ length: n }, () => ({ m: mesh(new THREE.SphereGeometry(0.2, 14, 10), mat.flat(PAL.white, { transparent: true, depthWrite: false })), x: (r() - 0.5) * w, p: r(), s: 0.7 + 0.7 * r() })), g = group(...P.map((p) => p.m)); g.userData = { run(T, k = 1) { g.visible = k > 0.01; P.forEach((p) => { const u = (T * 0.8 + p.p) % 1; p.m.position.set(p.x + 0.16 * Math.sin(T * 3 + p.p * 9), 1.7 * u, 0); p.m.scale.setScalar(p.s * (0.45 + 0.9 * u)); p.m.material.opacity = 0.85 * k * Math.sin(Math.PI * u); }); } }; return g; }

// ------------------------------------------------------------------ the paper
/** an endless sheet with holes along both sides. set(length): it lies flat and runs from z = 0 towards the lens. Origin at its back edge, on top */
export function paper(w, { hole = 0.6, th = 0.1 } = {}) {
  const tex = (() => { const c = document.createElement("canvas"); c.width = 768; c.height = 128; const x = c.getContext("2d"), u = 768 / w; x.fillStyle = PAL.white; x.fillRect(0, 0, 768, 128); x.fillStyle = "#EFE6EC"; x.fillRect(0.52 * u, 0, 3, 128); x.fillRect((w - 0.52) * u, 0, 3, 128); x.fillStyle = "#D8C6B4"; [0.26, w - 0.26].forEach((p) => { x.beginPath(); x.ellipse(p * u, 64, 0.09 * u, (0.09 * 128) / hole, 0, 0, 7); x.fill(); }); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; })();
  const top = mesh(new THREE.PlaneGeometry(w, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5), new THREE.MeshBasicMaterial({ map: tex })), body = mesh(new THREE.BoxGeometry(w, th, 1).translate(0, -th / 2 - 0.004, 0.5), mat.flat("#CDB9A6")); const g = group(top, body);
  g.userData = { w, set(l) { g.visible = l > 0.01; top.scale.z = body.scale.z = Math.max(0.01, l); tex.repeat.y = l / hole; tex.offset.y = 0; } }; return g;
}
/** a wide shadow that lies on something: position it 0.012 above */
export const shade = (w, d, o = 0.4) => blob(w, d, o);

// ------------------------------------------------------------------ the machine
/** a typing machine as big as a house, our own: a black body, round white keys, a roll with knobs, two lavender spools, a mouth for the paper.
 *  Origin at the front, on the level of the paper. press(T, beats) = the keys and the carriage; slam(T, hits) = the arm: hits = [[lands at, [x, y, z] of the block's top], ...] */
export const MW = 8.2, MH = 3.0, MD = 3.8;
export function machine() {
  const k = mat.black(), w = mat.white(), g = new THREE.Group(), keys = []; g.add(mesh(rbox(MW, MH + 0.7, MD, 0.55, 6), k, at(0, MH / 2 - 0.35, -MD / 2)));
  g.add(mesh(rbox(6.5, 0.62, 0.3, 0.2, 4), w, at(0, 0.26, -0.06)), mesh(rbox(6.2, 0.42, 0.34, 0.16, 4), mat.flat("#0B090B"), at(0, 0.22, -0.04)));
  [10, 9, 8].forEach((n, r) => { for (let i = 0; i < n; i += 1) { const c = mesh(new THREE.CylinderGeometry(0.255, 0.275, 0.3, 28).rotateX(Math.PI / 2), w, at((i - (n - 1) / 2) * 0.7, 2.42 - r * 0.64, 0.1)); g.add(c); keys.push(c); } });
  const car = group(mesh(new THREE.CylinderGeometry(0.42, 0.42, MW - 1.2, 40).rotateZ(Math.PI / 2), w), ...[-1, 1].flatMap((s) => [mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.42, 32).rotateZ(Math.PI / 2), k, at(s * (MW / 2 - 0.45), 0, 0)), mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 16).rotateZ(Math.PI / 2), w, at(s * (MW / 2 - 0.05), 0, 0))])); car.position.set(0, MH + 0.25, -3.0); g.add(car);
  const spools = [-1, 1].map((s) => { const q = group(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.3, 40), mat.lav()), mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.36, 6), k), mesh(rbox(0.16, 0.33, 1.0, 0.04, 2), k)); q.position.set(s * 2.95, MH + 0.16, -1.15); g.add(q); return q; });
  const PV = [1.25, MH + 0.4, -1.5]; g.add(...[-0.3, 0.3].map((x) => mesh(rbox(0.2, 0.9, 0.7, 0.1, 3), w, at(PV[0] + x, PV[1] - 0.15, PV[2]))));
  const rod = group(mesh(rbox(0.26, 0.2, 1, 0.05, 2).translate(0, 0, 0.5), mat.solid("#D9CFD6")), mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.5, 20).rotateZ(Math.PI / 2), k)), tip = mesh(rbox(0.7, 0.34, 0.6, 0.1, 3), w); g.add(rod, tip);
  const v = new THREE.Vector3(), REST = Math.PI * 0.94;
  /** where the head of the arm is, p = 0 at rest behind the roof, 1 = on the target */
  const head = (p, t) => { const dx = t[0] - PV[0], dz = t[2] - PV[2], h = Math.hypot(dx, dz), a1 = Math.atan2(t[1] - PV[1], h), a = mix(REST, a1, p), L = mix(2.0, Math.hypot(h, t[1] - PV[1]), seg(p, 0.15, 1)); return [PV[0] + (dx / h) * L * Math.cos(a), PV[1] + L * Math.sin(a), PV[2] + (dz / h) * L * Math.cos(a)]; };
  g.userData = { keys, head,
    press(T, beats) { let b = -9; beats.forEach((t) => { if (T >= t - 0.3) b = t; }); keys.forEach((c, i) => { const n = Math.floor(T * 7), on = hash(n * 5 + i) > 0.9; c.position.z = 0.1 - (on ? 0.13 * Math.sin(Math.PI * (T * 7 - n)) : 0); }); const n = beats.filter((t) => T >= t).length, last = beats[n - 1] ?? -9, q = E.out3(clamp((T - last) / 0.18)); car.position.x = 0.45 - 0.13 * ((Math.max(0, n - 1) + (n ? q : 0)) % 8); car.children[0].rotation.x = -(n - 1 + q) * 0.5; spools.forEach((s, i) => { s.rotation.y = (i ? 1 : -1) * (n - 1 + q) * 0.7 + 0.1 * T; }); },
    /** returns { i, p }: which hit is on its way (block i hangs on the head while p < 1) */
    slam(T, hits, dur = 0.34, back = 0.3, way) { let i = -1, p = 0; hits.forEach(([t], n) => { if (T > t - dur && T < t + back + 0.05) { i = n; p = T < t ? (way ? way(T) : E.in2(seg(T, t - dur, t))) : 1 - E.io2(seg(T, t + 0.05, t + 0.05 + back)); } }); const q = head(p, i < 0 ? [0, 1, 4] : hits[i][1]); tip.position.set(q[0], q[1] + 0.17, q[2]); v.set(...q).sub(rod.position.set(...PV)); const L = v.length(); rod.scale.set(1, 1, 1); rod.children[0].scale.z = L; rod.lookAt(g.localToWorld(v.set(q[0], q[1] + 0.17, q[2]))); return { i, p, tip: q }; } };
  return g;
}
/** a block's place while the arm brings it and after it has landed. m = the machine, H = [t, [x, top, z]] */
export function carried(T, block, m, [t, p], dur = 0.34, way) {
  const h = p[1], x = T - t; block.visible = x > -dur; if (!block.visible) return; let q = [p[0], 0, p[2]], s = 0, r = 0;
  if (x < 0) { const e = way ? way(T) : E.in2(clamp((x + dur) / dur)), u = m.userData.head(e, p); q = [u[0], u[1] - h, u[2]]; r = -1.9 * (1 - e); s = 0.1; } else s = -0.3 * Math.exp(-9 * x) * Math.cos(21 * x);
  block.position.set(...q); block.scale.set(1 - 0.4 * s, 1 + s, 1 - 0.4 * s); block.rotation.set(r, 0, 0);
}
/** a pillar that comes up out of the depth. Origin on its top */
export function pillar(w, d, m = mat.black()) { return group(mesh(rbox(w, 0.5, d, 0.2, 4), m, at(0, -0.25, 0)), mesh(new THREE.BoxGeometry(w - 0.5, 90, d - 0.5), m, at(0, -45.3, 0))); }

let puffTex;
/** soft white mist: a flat picture that always looks at the lens */
export function mist(w, h = w * 0.6, o = 0.9) {
  if (!puffTex) { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 12; i += 1) { const u = i / 12; g.addColorStop(u, `rgba(255,255,255,${((1 - u * u) ** 1.7).toFixed(4)})`); } x.fillStyle = g; x.fillRect(0, 0, 128, 128); puffTex = new THREE.CanvasTexture(c); }
  const m = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, opacity: o, depthWrite: false, fog: false })); m.userData.o = o; return m;
}
/** a white cloth over something: a soft hill with folds. Origin on the floor, w wide, h high */
export function cloth(w = 2.6, h = 1.9, d = 1.8) {
  const n = 150, k = 30, pos = [], idx = []; for (let j = 0; j <= k; j += 1) for (let i = 0; i <= n; i += 1) {
    const a = (i / n) * Math.PI * 2, u = j / k, ex = 0.5, cx = Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** ex, sz = Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** ex, fold = 0.6 * Math.sin(a * 9 + 1.7 * Math.sin(a * 2 + 1)) + 0.4 * Math.sin(a * 5 + 2), q = clamp((u - 0.34) / 0.66), corner = (Math.abs(Math.cos(a) * Math.sin(a)) * 2) ** 3;
    // the top sags a little between its edges, the sides fall steeply and then spread over the table
    const fall = E.sine(clamp(q / 0.86)), R = u < 0.34 ? (u / 0.34) * 0.72 : 0.72 + 0.1 * Math.sin((clamp(q / 0.3) * Math.PI) / 2) + 0.42 * q ** 2.6 + 0.16 * corner * q ** 2, y = (u < 0.34 ? h * (0.95 + 0.05 * Math.cos(cx * 3 + sz * 2) * (1 - u) + 0.03 * (u / 0.34) ** 2) : h * 0.985 * (1 - fall)) + (q > 0.86 ? 0.03 + 0.05 * Math.abs(fold) : 0);
    const rr2 = R * (1 + 0.13 * fold * q); pos.push((cx * w * rr2) / 2, Math.max(0.02, y), (sz * d * rr2) / 2); }
  for (let j = 0; j < k; j += 1) for (let i = 0; i < n; i += 1) { const a = j * (n + 1) + i, b = a + n + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); return mesh(geo, mat.white({ side: THREE.DoubleSide, roughness: 0.9 }));
}

// ------------------------------------------------------------------ the race
/** an hourglass. fill(p): how much has run down, 0 to 1. Origin at the bottom, h high */
export function hourglass(h = 2.3) {
  const R = h * 0.3, c = h * 0.07, H2 = h / 2 - c, k = mat.black(), prof = []; for (let i = 0; i <= 24; i += 1) { const y = -H2 + (2 * H2 * i) / 24, u = Math.abs(y) / H2; prof.push(new THREE.Vector2(0.045 * h * 0.6 + (R * 0.9 - 0.03 * h) * E.sine(clamp(u * 1.35)), y)); }
  const g = new THREE.Group(), b = new THREE.Group(); b.position.y = h / 2; g.add(b); b.add(...[-1, 1].map((s) => mesh(new THREE.CylinderGeometry(R * 1.12, R * 1.12, c * 1.7, 40), k, at(0, s * (h / 2 - c * 0.6), 0))), ...[0, 1, 2].map((i) => mesh(new THREE.CylinderGeometry(0.035 * h, 0.035 * h, h - c, 12), k, at(Math.sin(i * 2.094 + 0.55) * R, 0, Math.cos(i * 2.094 + 0.55) * R))));
  b.add(mesh(new THREE.LatheGeometry(prof, 40), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.2, transparent: true, opacity: 0.45, depthWrite: false, side: THREE.DoubleSide })));
  const sand = mat.brick(), up = mesh(new THREE.ConeGeometry(R * 0.74, H2 * 0.78, 36).rotateX(Math.PI).translate(0, H2 * 0.39, 0), sand, at(0, 0.02 * h, 0)), dn = mesh(new THREE.ConeGeometry(R * 0.8, H2 * 0.8, 36).translate(0, H2 * 0.4, 0), sand, at(0, -H2, 0)), run = mesh(new THREE.CylinderGeometry(0.014 * h, 0.014 * h, H2, 8), sand, at(0, -H2 / 2, 0)); b.add(up, dn, run);
  g.userData = { body: b, fill(p) { const a = Math.cbrt(clamp(1 - p, 0.0005, 1)), d = clamp(p, 0.001, 1); up.scale.setScalar(a); dn.scale.set(Math.sqrt(d), Math.sqrt(d), Math.sqrt(d)); run.visible = p > 0.01 && p < 0.99; } }; g.userData.fill(0); return g;
}
/** a stopwatch that counts five seconds up: at(s) turns the hand once round in five and shows the full seconds. Origin in the middle, radius 1 */
export function stopwatch() {
  const cyl = (r, d, m, z = 0) => mesh(new THREE.CylinderGeometry(r, r, d, 56).rotateX(Math.PI / 2), m, at(0, 0, z)), g = group(cyl(1, 0.36, mat.black()), cyl(0.86, 0.06, mat.white(), 0.17), mesh(rbox(0.3, 0.34, 0.26, 0.07, 2), mat.black(), at(0, 1.12, 0)), mesh(rbox(0.5, 0.2, 0.3, 0.08, 2), mat.brick(), at(0, 1.33, 0)));
  const arcs = Array.from({ length: 6 }, (_, n) => decal(1.72, 1.72, (x) => { x.translate(0.86, 0.86); x.lineWidth = 0.13; x.strokeStyle = "#E7DEE4"; x.beginPath(); x.arc(0, 0, 0.73, 0, 7); x.stroke(); if (n) { x.strokeStyle = PAL.lav; x.beginPath(); x.arc(0, 0, 0.73, -Math.PI / 2, -Math.PI / 2 + (n / 5) * Math.PI * 2); x.stroke(); } x.strokeStyle = PAL.black; x.lineCap = "round"; x.lineWidth = 0.05; for (let i = 0; i < 5; i += 1) { const a = (i / 5) * Math.PI * 2; x.beginPath(); x.moveTo(Math.sin(a) * 0.68, -Math.cos(a) * 0.68); x.lineTo(Math.sin(a) * 0.79, -Math.cos(a) * 0.79); x.stroke(); } print(x, String(n), 0, 0.3, 0.6, { set: "head", color: PAL.black }); }, { ppu: 220 })), hand = group(mesh(rbox(0.08, 0.26, 0.05, 0.02, 2), mat.brick(), at(0, 0.7, 0))); hand.position.z = 0.24; arcs.forEach((d) => { d.position.z = 0.205; g.add(d); }); g.add(hand);
  g.userData = { at(s) { const n = clamp(Math.floor(s + 1e-4), 0, 5); arcs.forEach((d, i) => { d.visible = i === n; }); hand.rotation.z = -(clamp(s, 0, 5) / 5) * Math.PI * 2; } }; g.userData.at(0); return g;
}
/** three letters z that rise from somebody asleep. run(T, on), origin at the sleeper's head */
export function zzz() { const L = [0, 1, 2].map(() => { const d = decal(0.6, 0.6, (x) => print(x, "z", 0.3, 0.46, 0.46, { set: "head", color: PAL.black }), { ppu: 200 }); d.renderOrder = 9; return d; }), g = group(...L); g.userData = { run(T, k) { g.visible = k > 0.01; L.forEach((d, i) => { const u = (T * 0.55 + i / 3) % 1; d.position.set(0.25 + 0.55 * u + 0.1 * Math.sin(T * 3 + i * 2), 1.5 * u, 0); d.scale.setScalar((0.45 + 0.7 * u) * k); d.material.opacity = Math.min(1, 5 * u, 4 * (1 - u)); }); } }; return g; }
/** the whole answer as one white slab, all lines at once. Origin at the bottom */
export function wholeAnswer(w = 2.9, h = 2.5) { const g = group(mesh(rbox(w, h, 0.6, 0.12, 4), mat.white(), at(0, h / 2, 0))), f = decal(w - 0.1, h - 0.1, (x, a) => ["Onion soup.", "You have", "forty onions."].forEach((t, i) => print(x, t, 0.2, 0.72 + i * 0.7, 0.3, { set: "head", align: "left", color: PAL.black })), { ppu: 220 }); f.position.set(0, h / 2, 0.312); g.add(f); return g; }
