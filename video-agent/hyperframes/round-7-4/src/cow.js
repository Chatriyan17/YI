// The cow. As big as a house, white with black patches, long lashes, calm as a queen. She lies there and chews. Nobody ever explains her.
//   const cow = add(cowBig()); cow.position.set(x, 0, z); in update: cow.userData.run(T, { blink: [t1, t2], ear: [t3], look: 0 })
// 9.4 wide, 7 high to her horns, 5 deep. Origin on the floor under her middle; her head is on the right (+x) and looks at you (+z).
import { THREE, PAL, seg, clamp, mat, mesh, group } from "./lib.js";

const at = (x, y, z = 0) => ({ x, y, z });
/** a soft body: a ball pulled into shape. pow < 1 makes it fuller, bend(p) moves its points. The seam gets the same normals on both sides */
function soft(rx, ry, rz, pow = 0.82, bend, n = 56) {
  const g = new THREE.SphereGeometry(1, n, Math.round(n * 0.7)), p = g.attributes.position, f = (v) => Math.sign(v) * Math.abs(v) ** pow, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 1) { v.set(f(p.getX(i)) * rx, f(p.getY(i)) * ry, f(p.getZ(i)) * rz); if (bend) bend(v); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); const q = g.attributes.normal, w = n + 1; for (let r = 0; r * w < p.count; r += 1) { const a = r * w, b = a + n; v.set(q.getX(a) + q.getX(b), q.getY(a) + q.getY(b), q.getZ(a) + q.getZ(b)).normalize(); q.setXYZ(a, v.x, v.y, v.z); q.setXYZ(b, v.x, v.y, v.z); }
  return g;
}
/** her coat: white, with patches given as [u, v, size, stretch], 0 to 1 across and down. u 0.25 is the middle of her front side */
function coat(patches, tone = "#F6F2F3") {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d"); x.fillStyle = tone; x.fillRect(0, 0, 1024, 512); x.fillStyle = "#211C22";
  patches.forEach(([u, v, r, k = 1, a = 0]) => { x.beginPath(); for (let i = 0; i <= 60; i += 1) { const q = (i / 60) * Math.PI * 2, R = r * 512 * (1 + 0.16 * Math.sin(q * 2 + a) + 0.1 * Math.sin(q * 3 + a * 2.3)); const X = u * 1024 + Math.cos(q) * R * k, Y = v * 512 + Math.sin(q) * R; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); } x.fill(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 });
}
export function cowBig() {
  const g = new THREE.Group(), white = mat.solid("#F6F2F3", { roughness: 0.85 }), ink = mat.solid("#211C22", { roughness: 0.7 }), nose = mat.solid("#DDB9BC", { roughness: 0.7 }), hoof = mat.solid("#5B4F5E"), horn = mat.solid("#E6D3B8"), inside = mat.solid("#E3C6C8");
  // the body, lying down: high hips on the left, the back sinks a little, then the shoulders
  const body = mesh(soft(4.1, 2.35, 2.25, 0.8, (v) => { const u = v.x / 4.1; if (v.y > 0) v.y *= 1 + 0.12 * Math.cos((u + 0.62) * 3.4) - 0.05; if (v.y < -1.2) v.y = -1.2 + (v.y + 1.2) * 0.55; v.z *= 1 + 0.06 * Math.sin(u * 3); }), coat([[0.13, 0.36, 0.19, 0.95, 1], [0.33, 0.44, 0.17, 0.75, 3], [0.235, 0.7, 0.08, 1, 2], [0.62, 0.4, 0.2, 1, 0], [0.86, 0.45, 0.16, 1, 4]])), trunk = group(body); body.position.y = 1.98; g.add(trunk);
  // hind leg: a big thigh, and the shin that pokes out of it. Front legs: tucked in, one stretched towards you
  const thigh = mesh(soft(1.55, 1.42, 0.95, 0.85), coat([[0.3, 0.3, 0.3, 0.7, 2]])); thigh.position.set(-2.35, 1.45, 1.75); thigh.rotation.z = -0.15;
  const leg = (l, r, x, y, z, yaw, w = 0) => { const q = group(mesh(new THREE.CapsuleGeometry(r, l, 8, 24).rotateZ(Math.PI / 2), white), mesh(new THREE.CapsuleGeometry(r * 1.05, 0.22, 8, 24).rotateZ(Math.PI / 2), hoof, at(l / 2 + r * 0.55, -0.02))); q.position.set(x, y, z); q.rotation.set(0, yaw, w); return q; };
  g.add(thigh, leg(1.9, 0.42, -1.0, 0.45, 2.45, -0.1), leg(1.9, 0.46, 2.5, 0.48, 2.5, -0.62), leg(1.5, 0.46, 3.9, 0.48, 1.35, -0.2));
  // neck and chest
  const chest = mesh(soft(1.5, 1.75, 1.6, 0.9), white, at(3.0, 2.1, 0.45)), neck = mesh(soft(1.15, 2.1, 1.12, 0.92), coat([[0.18, 0.42, 0.2, 1.1, 1]]), at(3.55, 3.65, 0.6)); neck.rotation.z = -0.24; neck.rotation.x = 0.1; g.add(chest, neck);
  // the head hangs on one point, so she can turn it
  const head = new THREE.Group(), face = new THREE.Group(); head.position.set(3.95, 5.0, 1.0); head.add(face); g.add(head);
  const skull = mesh(soft(1.12, 1.18, 1.12, 0.86, (v) => { v.x *= 1 - 0.12 * clamp(-v.y / 1.2); }), coat([[0.1, 0.4, 0.23, 0.62, 1], [0.8, 0.5, 0.2, 1, 1]])); face.add(skull);
  const snout = mesh(soft(0.86, 0.78, 0.95, 0.88), white, at(0, -0.55, 0.72)), muzzle = mesh(soft(0.98, 0.62, 0.62, 0.84), nose, at(0, -0.72, 1.42)); face.add(snout, muzzle);
  [-1, 1].forEach((s) => { const n = mesh(new THREE.SphereGeometry(0.15, 20, 14), mat.solid("#7E5A62"), at(s * 0.42, -0.58, 1.95)); n.scale.set(1, 0.72, 0.5); n.rotation.z = s * 0.35; face.add(n); });
  const jaw = group(mesh(soft(0.78, 0.4, 0.62, 0.88), nose, at(0, 0, 0.05)), mesh(new THREE.CapsuleGeometry(0.045, 0.72, 4, 10).rotateZ(Math.PI / 2), mat.solid("#7E5A62"), at(0, 0.29, 0.52))); jaw.position.set(0, -1.2, 1.2); face.add(jaw);
  // what she chews: a white flower on its stalk
  const stalk = mesh(new THREE.CapsuleGeometry(0.05, 0.95, 4, 10), mat.solid("#7C8F6A"), at(0.45, 0, 0)), bloom = group(...Array.from({ length: 7 }, (_, i) => { const p = mesh(new THREE.SphereGeometry(0.17, 14, 10), mat.white(), at(Math.cos(i * 0.898) * 0.22, Math.sin(i * 0.898) * 0.22, 0)); p.scale.z = 0.5; return p; }), mesh(new THREE.SphereGeometry(0.14, 14, 10), mat.lav(), at(0, 0, 0.06))); stalk.rotation.z = Math.PI / 2; bloom.position.x = 1.05; const flower = group(stalk, bloom); flower.position.set(0.62, -1.02, 1.5); flower.rotation.set(0, -0.25, -0.12); face.add(flower);
  // eyes: big and dark, half shut, with lashes. The lid turns over the ball
  const lids = [-1, 1].map((s) => {
    const e = new THREE.Group(); e.position.set(s * 0.66, 0.14, 0.86); e.rotation.y = s * 0.42; const lid = new THREE.Group(), R = 0.33;
    e.add(mesh(new THREE.SphereGeometry(R, 32, 22), mat.solid("#1A151B", { roughness: 0.22 })), mesh(new THREE.SphereGeometry(0.075, 14, 10), mat.flat("#FFFFFF"), at(-0.1, 0.02, R - 0.03)));
    lid.add(mesh(new THREE.SphereGeometry(R + 0.035, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), s < 0 ? ink : white));
    for (let i = 0; i < 5; i += 1) { const a = (i - 2) * 0.36, c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -0.05, 0.16), new THREE.Vector3(0, 0.13, 0.34)), h = mesh(new THREE.TubeGeometry(c, 8, 0.027, 6), ink); h.position.set(Math.sin(a) * (R + 0.03), 0.01, Math.cos(a) * (R + 0.03)); h.rotation.y = a * 1.25; lid.add(h); }
    e.add(lid); face.add(e); return lid;
  });
  // ears, horns, a tuft of hair
  const ears = [-1, 1].map((s) => { const e = new THREE.Group(), leaf = (r, m, z) => { const q = mesh(soft(r, r * 0.52, 0.12, 0.95, undefined, 32), m, at(s * r * 0.95, 0, z)); return q; }; e.add(leaf(0.8, s < 0 ? ink : white, 0), leaf(0.6, inside, 0.06)); e.position.set(s * 0.98, 0.42, 0.02); face.add(e); return e; });
  [-1, 1].forEach((s) => { const c = new THREE.CatmullRomCurve3([[0, 0, 0], [s * 0.3, 0.16, 0], [s * 0.44, 0.55, 0.05]].map((p) => new THREE.Vector3(...p))), h = mesh(new THREE.TubeGeometry(c, 14, 0.15, 14), horn, at(s * 0.5, 0.95, 0)), tip = mesh(new THREE.SphereGeometry(0.15, 16, 12), horn, at(s * 0.94, 1.5, 0.05)); face.add(h, tip); });
  [[0, 0], [-0.26, 0.06], [0.26, 0.05]].forEach(([x, z], i) => { const h = mesh(new THREE.SphereGeometry(0.34, 20, 14), white, at(x, 1.02 - 0.06 * i, 0.42 + z)); h.scale.set(0.85, 0.75, 0.9); face.add(h); });
  // the tail: hangs down over her hips and swings
  const tail = new THREE.Group(), T1 = new THREE.CatmullRomCurve3([[0, 0, 0], [-0.55, 0.12, 0.25], [-0.85, -0.7, 0.5], [-0.75, -1.9, 0.6]].map((p) => new THREE.Vector3(...p))); tail.add(mesh(new THREE.TubeGeometry(T1, 40, 0.13, 12), white)); const tuft = mesh(soft(0.3, 0.6, 0.3, 1, (v) => { if (v.y > 0) { v.x *= 0.7; v.z *= 0.7; } }, 28), ink, at(-0.72, -2.3, 0.6)); tail.add(tuft); tail.position.set(-3.75, 3.35, 0.7); g.add(tail);
  const bell = (t, at0, d = 0.3) => { const x = (t - at0) / d; return x > 0 && x < 1 ? Math.sin(Math.PI * x) : 0; };
  g.userData = { head, TOP: 7.0,
    /** she chews in slow circles, breathes, swings her tail; blink = seconds at which the lids come down, ear = seconds at which one ear twitches, look = where her head turns */
    run(T, { blink = [], ear = [], look = 0, chew = 1 } = {}) {
      const c = T * 6.2, breath = Math.sin(T * 1.6); trunk.scale.set(1, 1 + 0.012 * breath, 1 + 0.01 * breath);
      jaw.position.set(0.2 * Math.sin(c) * chew, -1.2 - 0.13 * (1 + Math.cos(c)) * 0.5 * chew, 1.2); jaw.rotation.z = 0.09 * Math.sin(c) * chew; muzzle.scale.set(1, 1 + 0.03 * Math.cos(c), 1); flower.rotation.z = -0.12 + 0.17 * Math.sin(c + 0.6) * chew; flower.rotation.y = -0.25 + 0.1 * Math.cos(c);
      head.rotation.set(0.05 + 0.02 * Math.sin(T * 1.3), -0.12 + look + 0.05 * Math.sin(T * 0.8), 0.03 * Math.sin(T * 1.1)); neck.position.y = 3.65 + 0.015 * breath;
      const shut = Math.max(0, ...blink.map((t) => bell(T, t, 0.42))); lids.forEach((l) => { l.rotation.x = 0.12 + 1.15 * Math.min(1, shut * 1.35); });
      ears.forEach((e, i) => { const tw = Math.max(0, ...ear.map((t) => (i ? bell(T, t, 0.16) + bell(T, t + 0.2, 0.16) : 0))), s = i ? 1 : -1; e.rotation.set(0.25, s * 0.25, s * (-0.32 + 0.05 * Math.sin(T * 1.9 + i) + 0.55 * tw)); });
      tail.rotation.set(0, 0.22 * Math.sin(T * 1.9), 0.2 + 0.34 * Math.sin(T * 1.9)); tuft.rotation.z = 0.3 * Math.sin(T * 1.9 - 0.7);
    } };
  g.userData.run(0); return g;
}
