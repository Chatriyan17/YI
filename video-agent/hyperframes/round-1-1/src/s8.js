// 51-54 s  THE DESIGNER'S JOB. The film becomes an artboard on Chatriyan's canvas, and his components turn into messages.
import { THREE, PAL, W, H, E, seg, mix, kf, spring, ring, clamp, camera, CAM_Z, lightRig, mat, mesh, rbox, roundRect, extrude, flatShape, text3, group } from "./lib.js";
import { s7 } from "./s7.js";

/** arrow cursor with a name tag, like a teammate in a design file */
export function cursor(name) {
  const s = new THREE.Shape(); [[0, 0], [0, -1.18], [0.29, -0.92], [0.5, -1.4], [0.72, -1.3], [0.52, -0.84], [0.9, -0.82]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
  const g = group(mesh(extrude(s, { depth: 0.2, bevel: 0.05, seg: 3, curve: 4, offset: false }), mat.gloss(PAL.black)), mesh(extrude(s, { depth: 0.12, bevel: 0.13, seg: 3, curve: 4, offset: false }), mat.flat(PAL.white), { z: -0.12 }));
  if (name) { const t = text3(name, mat.flat(PAL.white), { size: 0.27, set: "text" }), w = t.userData.width + 0.6, tag = group(mesh(rbox(w, 0.66, 0.16, 0.08, 4), mat.gloss(PAL.black)), t); t.position.z = 0.085; tag.position.set(0.95 + w / 2, -1.5, 0); g.add(tag); }
  return g;
}
/** a chat message as an object: rounded slab, little tail */
export function message(str, mine, size = 0.36) {
  const t = text3(str, mat.flat(mine ? PAL.white : PAL.black), { size, set: "text", track: 0.004 }), w = t.userData.width + 1.05, m = mat.gloss(mine ? PAL.black : PAL.white, { side: THREE.DoubleSide });
  const g = group(mesh(extrude(roundRect(w, 1.24, 0.55), { depth: 0.42, bevel: 0.13, seg: 5, curve: 12, crease: 1.2 }), m), t); t.position.z = 0.22;
  const s = new THREE.Shape(); s.moveTo(-0.1, 0.2); s.lineTo(0.55, 0.2); s.lineTo(-0.28, -0.42); s.closePath(); const tl = mesh(extrude(s, { depth: 0.24, bevel: 0.05, seg: 3 }), m); tl.scale.x = mine ? -1 : 1; tl.position.set((mine ? 1 : -1) * (w / 2 - 0.42), -0.42, 0); g.add(tl);
  g.userData = { w }; return g;
}
const line = mat.flat("#CFC8D2");
function comp(kind, w) {
  const g = new THREE.Group(), slab = (m) => mesh(extrude(roundRect(w, 1.12, kind === 0 ? 0.56 : 0.26), { depth: 0.36, bevel: 0.1, seg: 4, curve: 12, crease: 1.2 }), m);
  if (kind === 0) { g.add(slab(mat.gloss(PAL.black))); const t = text3("Button", mat.flat(PAL.white), { size: 0.36, set: "text" }); t.position.z = 0.19; g.add(t); }
  if (kind === 1) { g.add(slab(mat.gloss(PAL.white))); const t = text3("Toggle", mat.flat(PAL.black), { size: 0.33, set: "text", align: "left" }); t.position.set(-w / 2 + 0.45, 0, 0.19); const p = mesh(rbox(1.15, 0.6, 0.2, 0.1, 5), mat.gloss(PAL.lav), { x: w / 2 - 1.05, z: 0.18 }), k = mesh(new THREE.SphereGeometry(0.25, 28, 20), mat.gloss(PAL.white), { x: w / 2 - 0.78, z: 0.3 }); g.add(t, p, k); }
  if (kind === 2) { g.add(slab(mat.gloss(PAL.white))); const t = text3("Select", mat.flat(PAL.black), { size: 0.33, set: "text", align: "left" }); t.position.set(-w / 2 + 0.45, 0, 0.19); const c = new THREE.Shape(); c.moveTo(-0.22, 0.12); c.lineTo(0, -0.12); c.lineTo(0.22, 0.12); c.lineTo(0.12, 0.2); c.lineTo(0, 0.07); c.lineTo(-0.12, 0.2); c.closePath(); g.add(t, mesh(flatShape(c), mat.flat(PAL.black), { x: w / 2 - 0.6, z: 0.19 })); }
  if (kind === 3) { g.add(slab(mat.gloss(PAL.white))); g.add(mesh(rbox(w - 0.9, 0.12, 0.08, 0.04, 3), line, { z: 0.2 }), mesh(rbox((w - 0.9) * 0.6, 0.12, 0.1, 0.05, 3), mat.flat(PAL.brick), { x: -(w - 0.9) * 0.2, z: 0.21 }), mesh(new THREE.SphereGeometry(0.24, 28, 20), mat.gloss(PAL.brick), { x: (w - 0.9) * 0.1, z: 0.26 })); }
  return g;
}

export function s8(stage) {
  // the last frame of the scene before, as a picture
  const prev = s7(stage); prev.update(7.1 - 1 / 30); stage.renderer.render(prev.scene, prev.cam);
  const cv = document.createElement("canvas"); cv.width = stage.gl.width; cv.height = stage.gl.height; cv.getContext("2d").drawImage(stage.gl, 0, 0);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 4;

  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.lav);
  const cam = camera(), rig = lightRig(scene, stage, { dir: [-6, 14, 18], area: 14, soft: 7 });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), new THREE.ShadowMaterial({ opacity: 0.3, color: "#25142f", depthWrite: false })); wall.position.z = -0.9; wall.receiveShadow = true; scene.add(wall);
  const nx = 48, ny = 30, dots = new THREE.InstancedMesh(new THREE.CircleGeometry(0.055, 12), mat.flat("#C3AEDA"), nx * ny), o = new THREE.Object3D(); for (let i = 0; i < nx; i += 1) for (let j = 0; j < ny; j += 1) { o.position.set((i - 14) * 1.05, (j - 17) * 1.05, -0.95); o.updateMatrix(); dots.setMatrixAt(i * ny + j, o.matrix); } scene.add(dots);

  // the artboard: exactly the frame we were just watching
  const AW = W / 100, AH = H / 100, A = new THREE.Group(); scene.add(A); A.add(new THREE.Mesh(new THREE.PlaneGeometry(AW, AH), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })));
  const sel = new THREE.Group(); A.add(sel); const sm = mat.flat(PAL.white), sk = mat.flat(PAL.black), th = 0.16; [[0, AH / 2, AW + th, th], [0, -AH / 2, AW + th, th], [AW / 2, 0, th, AH + th], [-AW / 2, 0, th, AH + th]].forEach(([x, y, w, h]) => sel.add(mesh(new THREE.PlaneGeometry(w, h), sm, { x, y, z: 0.02, cast: false })));
  [-1, 1].forEach((x) => [-1, 1].forEach((y) => { sel.add(mesh(new THREE.PlaneGeometry(0.78, 0.78), sk, { x: (x * AW) / 2, y: (y * AH) / 2, z: 0.03, cast: false }), mesh(new THREE.PlaneGeometry(0.46, 0.46), mat.flat(PAL.white), { x: (x * AW) / 2, y: (y * AH) / 2, z: 0.04, cast: false })); }));
  const tag = text3("Round 1.1", mat.flat(PAL.black), { size: 0.62, set: "text", align: "left" }); tag.position.set(-AW / 2, AH / 2 + 0.75, 0.02); sel.add(tag);

  // components on one side, messages on the other
  const X = 13, ROW = [["Where to?", 0], ["Somewhere warm.", 1], ["Beach or city?", 0], ["Beach!", 1]].map(([s, mine], i) => {
    const m = message(s, mine, 0.4), w = m.userData.w, c = comp(i, 4.9), g = group(c, m); m.rotation.x = Math.PI; g.userData = { c, m, w, mine, t0: 1.42 + i * 0.32 }; scene.add(g); return g;
  });
  const cur = cursor("Chatriyan"); scene.add(cur);
  function update(t) {
    const z = seg(t, 0.02, 0.62, E.io3), pan = seg(t, 0.8, 1.28, E.io4); A.position.set(-0.95 * z, mix(-3, 0.85, z), 0); A.scale.setScalar(mix(1, 0.29, z)); sel.visible = z > 0.02; A.rotation.z = 0; A.visible = pan < 1;
    rig.key.position.x = -6 + X * pan; rig.key.target.position.x = X * pan; cam.position.set(X * pan, 0, CAM_Z + kf(t, [1.28, 0], [3, -1.6, E.io2]));
    ROW.forEach((g, i) => {
      const { c, m, w, mine, t0 } = g.userData, f = seg(t, t0, t0 + 0.34, E.io3), side = mine ? 3.3 - w / 2 : -4.0 + w / 2, inn = spring(t, 0.86 + i * 0.05, 2.0, 0.7);
      g.position.set(X + mix(-0.35, side, f), 3.0 - i * 1.5, 1.7 * Math.sin(Math.PI * f)); g.rotation.x = -Math.PI * f + ring(t, t0 + 0.34, 0.16, 3, 7); c.visible = f < 0.5; m.visible = f >= 0.5; g.scale.setScalar(Math.max(0.001, inn));
    });
    // the cursor: pulls the corner, walks to the parts, taps each one once
    const taps = ROW.map((g, i) => [g.userData.t0 - 0.05, X + 0.9 - 0.2 * i, 2.72 - i * 1.5]);
    const cx = kf(t, [0.06, 7.5], [0.55, 0.6, E.out3], [0.8, 0.6], [1.3, taps[0][1], E.io3], [taps[1][0], taps[1][1], E.io3], [taps[2][0], taps[2][1], E.io3], [taps[3][0], taps[3][1], E.io3], [2.52, taps[3][1]], [2.9, X + 7.4, E.in2]);
    const cy = kf(t, [0.06, 1.5], [0.55, 3.38, E.out3], [0.8, 3.38], [1.3, taps[0][2], E.io3], [taps[1][0], taps[1][2], E.io3], [taps[2][0], taps[2][2], E.io3], [taps[3][0], taps[3][2], E.io3], [2.52, taps[3][2]], [2.9, 0.6, E.in2]);
    let press = 0; taps.forEach(([a]) => { press += Math.sin(Math.PI * seg(t, a - 0.05, a + 0.13)); }); cur.position.set(cx, cy, 2.6 - 0.5 * press); cur.scale.setScalar(0.92 * (1 - 0.14 * press));
  }
  return { scene, cam, update, blur: (t) => (t < 0.6 || (t > 0.8 && t < 1.28)) ? 5 : t > 1.35 && t < 2.8 ? 3 : 1 };
}
