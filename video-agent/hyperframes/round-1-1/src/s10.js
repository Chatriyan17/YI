// 57.4-65 s  THE CLIFFHANGER. One glowing button, one finger, one voice note, and next round's question.
import { THREE, PAL, E, seg, mix, kf, spring, ring, clamp, hash, camera, CAM_Z, lightRig, rims, mat, mesh, rbox, roundRect, extrude, text3, glow, shock, group } from "./lib.js";
import { loud } from "./voice.js";
import { micButton, coin } from "./objects.js";
import { CY as CY0 } from "./s1.js";

/** how loud the voice note is at bar i, time t: syllables, not noise */
const voice = (i, t) => { const s = 0.5 + 0.5 * Math.sin(t * 9.2 + Math.sin(t * 3.1) * 2), w = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.55 + t * 5.3) * Math.sin(i * 0.23 - t * 3.7)); return clamp(0.12 + 0.95 * s * w + 0.18 * hash(i * 7 + Math.floor(t * 15))); };

export function s10(stage) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.black);
  const cam = camera(), rig = lightRig(scene, stage, { env: "dark", envI: 1.2, key: 2.6, fill: 0.3, dir: [-6, 11, 14], area: 9 }), rim = rims(scene); rim.set(3);
  const halo = glow(scene, PAL.lav, 24, -3), hot = glow(scene, PAL.lav, 9, -1.2);
  const M = micButton(); scene.add(M); const CY = -0.42, MS = 0.84;
  const waves = [0, 1, 2, 3].map(() => { const s = shock(scene, PAL.lav, { w: 0.03 }); s.position.set(0, CY, -0.6); return s; });
  // a finger: long enough to leave the frame, with a nail so it reads as a finger and not a stick
  const fp = []; for (let i = 0; i <= 14; i += 1) { const a = (Math.PI / 2) * (i / 14); fp.push(new THREE.Vector2(0.0001 + 0.74 * Math.sin(a), -0.82 * (1 - Math.cos(a)))); } [[0.77, -1.6], [0.8, -2.5], [0.88, -3.3], [0.9, -3.8], [0.86, -4.6], [0.88, -6.4], [0.98, -8.2], [1.0, -9], [1.05, -14]].forEach(([r, y]) => fp.push(new THREE.Vector2(r, y)));
  const nail = mesh(extrude(roundRect(0.86, 1.16, 0.4), { depth: 0.2, bevel: 0.08, seg: 5, curve: 14, crease: 1.2 }), mat.gloss("#D9CDE4", { roughness: 0.16 }), { y: -0.84, z: 0.7 }); nail.rotation.x = -0.1;
  const finger = group(mesh(new THREE.LatheGeometry(new THREE.SplineCurve(fp).getPoints(90).reverse(), 48), mat.gloss(PAL.white, { roughness: 0.42 })), nail);
  // the first knuckle: two soft creases
  [[-3.28, 0.86, 0.9], [-3.62, 0.88, 0.8]].forEach(([y, r, a]) => { const c = mesh(new THREE.TorusGeometry(r, 0.022, 8, 40, a), mat.flat("#C9C2CC"), { y, cast: false }); c.rotation.set(Math.PI / 2, 0, Math.PI / 2 - a / 2); c.rotation.order = "XYZ"; finger.add(c); }); scene.add(finger);
  // recording clock
  const clock = ["0:00", "0:01", "0:02"].map((s) => { const g = text3(s, mat.flat(PAL.white), { size: 0.42, set: "text", track: 0.03 }); g.position.set(0.22, 3.4, 0); scene.add(g); return g; }), dot = mesh(new THREE.SphereGeometry(0.15, 24, 16), mat.flat(PAL.brick), { x: -0.86, y: 3.4, cast: false }); scene.add(dot);
  // the waveform: a ring of bars round the button, then the note on its way: a tunnel of long streaks.
  // Photosensitive viewers: nothing here may flash more than three times a second. The streaks have no gaps and the
  // camera doesn't roll, so they hold still on screen; one white dash per streak carries the speed.
  const N = 72, R = 20, LONG = 9, o = new THREE.Object3D(), bars = new THREE.InstancedMesh(rbox(0.1, 1, 0.1, 0.05, 2), mat.flat(PAL.white), N), tun = new THREE.InstancedMesh(new THREE.BoxGeometry(0.15, 1, LONG), mat.flat(PAL.white), N * (R - 1)), col = new THREE.Color(), cw = new THREE.Color(PAL.white), cl = new THREE.Color(PAL.lav); [bars, tun].forEach((b) => { b.frustumCulled = false; scene.add(b); }); scene.fog = new THREE.Fog(PAL.black, 45, 165);

  // end card
  const card = new THREE.Group(); scene.add(card); const wm = mat.gloss(PAL.white, { roughness: 0.3 }), lm = mat.gloss(PAL.lav, { roughness: 0.32, emissive: PAL.lav, emissiveIntensity: 0.25 });
  const rd = text3("ROUND", wm, { size: 1.24, depth: 0.36, bevel: 0.045, set: "wide" }), nm = text3("1.2", lm, { size: 3.3, depth: 0.95, bevel: 0.12, set: "wide", track: 0.06, curve: 14 }); rd.position.y = 2.95; nm.position.y = 0.42;
  const q1 = text3("Why nobody taught them", mat.flat(PAL.white), { size: 0.4, set: "text", track: 0.004 }), q2 = text3("voice notes.", mat.flat(PAL.white), { size: 0.4, set: "text", track: 0.004 }); q1.position.y = -2.0; q2.position.y = -2.72;
  const tb = text3("To be continued.", mat.flat(PAL.lav), { size: 0.3, set: "text", track: 0.01 }); tb.position.y = -3.72; const caret = mesh(rbox(0.07, 0.5, 0.05, 0.025, 2), mat.flat(PAL.lav), { cast: false });
  const C = coin(); C.scale.setScalar(0.34); const b1 = text3("AI vs AI", mat.flat(PAL.white), { size: 0.34, set: "mid", align: "left", track: 0.01 }), b2 = text3("A design series by Chatriyan", mat.flat("#B9B2BC"), { size: 0.235, set: "text", align: "left", track: 0.004 }); C.position.set(-2.76, -5.18, 0); b1.position.set(-1.86, -4.93, 0); b2.position.set(-1.86, -5.45, 0);
  card.add(rd, nm, q1, q2, tb, caret, C, b1, b2);

  const DOWN = 0.98, UP = 3.0, CUT = 3.98, ED = 4.16, END = 7.24;
  function update(t, now) {
    const a = t < CUT; [M, halo, hot, finger, bars, dot].forEach((x) => { x.visible = a; }); tun.visible = a && t > UP - 0.12; clock.forEach((c) => { c.visible = false; }); card.visible = t >= ED; waves.forEach((w) => { w.visible = false; });
    if (a) {
      const on = spring(t, 0.02, 2.0, 0.6), press = seg(t, DOWN - 0.1, DOWN, E.in2) * (1 - seg(t, UP - 0.05, UP + 0.08, E.out2)), hold = t > DOWN && t < UP, go = seg(t, UP + 0.02, CUT, E.in3), pulse = 0.5 + 0.5 * Math.sin(t * 5.2);
      M.position.set(0, CY, -1.2 * go); M.scale.setScalar(MS * Math.max(0.001, on * (1 - 0.06 * press) * (1 - seg(t, UP + 0.06, UP + 0.4, E.in3)))); M.visible = t < UP + 0.4; M.userData.cap.position.z = -0.34 * press; M.userData.body.emissiveIntensity = mix(0.18 + 0.12 * pulse, 0.62, press);
      halo.position.set(0, CY, -3); hot.position.set(0, CY, -1.2); halo.material.opacity = on * mix(0.2 + 0.08 * pulse, 0.62, press) * (1 - go); hot.material.opacity = on * mix(0.25, 0.8, press) * (1 - go);
      // the finger comes in from below, leans on the button and stays
      const f = kf(t, [0.42, 1], [DOWN, 0, E.io3], [UP, 0], [UP + 0.34, 1.1, E.in2]); finger.position.set(0.42 + 3.6 * f, CY + 0.1 - 8.5 * f, 1.28 - 0.3 * press + 1.6 * f); finger.rotation.set(-0.5, 0, 0.44); finger.scale.setScalar(1.12);
      waves.forEach((w, i) => { if (hold) { const c = ((t - DOWN) / 1.0 + i / 4), u = c % 1; if (c >= i / 4 + 0 && t - DOWN > (u) * 0.0) { w.visible = true; w.scale.setScalar(1.7 + 6.0 * u); w.material.opacity = 0.42 * (1 - u) * seg(t, DOWN, DOWN + 0.3); } } });
      const sec = clamp(Math.floor((t - DOWN) / 0.9), 0, 2); clock.forEach((c, i) => { c.visible = t > DOWN && i === sec && t < UP + 0.35; }); dot.visible = t > DOWN && t < UP + 0.35 && Math.floor((t - DOWN) * 3) % 3 !== 2;
      // bars: ring 0 lives round the button and draws what he says, from the top down both sides; the others are the note on its way
      const grow = seg(t, DOWN, DOWN + 0.45, E.out3);
      for (let i = 0; i < N; i += 1) {
        const th = (i / N) * Math.PI * 2, side = Math.abs(((i / N + 0.25) % 1) * 2 - 1), len = grow * (0.1 + 1.3 * loud("me", now - 0.5 * side) * (0.35 + 0.65 * voice(i, Math.min(t, UP) + 1))), rad = 1.98 + len / 2;
        o.position.set(Math.cos(th) * rad, CY + Math.sin(th) * rad, -0.2); o.rotation.set(0, 0, th - Math.PI / 2); o.scale.set(grow > 0 ? 1 : 0, len, grow > 0 ? 1 : 0); o.updateMatrix(); bars.setMatrixAt(i, o.matrix);
      }
      bars.instanceMatrix.needsUpdate = true;
      if (tun.visible) {
        const heat = 0.62 * seg(t, CUT - 0.34, CUT - 0.04, E.in2);                // the streaks brighten just before the cut
        for (let r = 1; r < R; r += 1) for (let i = 0; i < N; i += 1) {
          const th = (i / N) * Math.PI * 2, k = seg(t, UP - 0.12 + r * 0.02, UP + 0.12 + r * 0.02, E.out2), len = k * (0.12 + 1.9 * voice(i, UP - r * 0.09 + 1)), rad = 2.42 + len / 2, n = (r - 1) * N + i;
          o.position.set(Math.cos(th) * rad, CY + Math.sin(th) * rad, -r * LONG - 0.2); o.rotation.set(0, 0, th - Math.PI / 2); o.scale.set(k > 0 ? 1 : 0, len, k > 0 ? 1 : 0); o.updateMatrix(); tun.setMatrixAt(n, o.matrix);
          if (r === 2 + Math.floor(hash(i * 31) * (R - 4))) col.copy(cw); else col.copy(cl).multiplyScalar(r % 2 ? 1 : 0.78).lerp(cw, heat);
          tun.setColorAt(n, col);
        }
        tun.instanceMatrix.needsUpdate = true; tun.instanceColor.needsUpdate = true;
      }
      cam.position.set(0, CY * go, CAM_Z + kf(t, [0, 1.5], [UP, -2.2, E.io2]) - 148 * seg(t, UP + 0.08, CUT, E.in3));
    } else {
      cam.position.set(0, 0, CAM_Z + kf(t, [ED, 1.6], [END, -0.6, E.out2]));
      const pop = (g, t0, st) => g.userData.letters.forEach((l, i) => { const p = seg(t, t0 + i * st, t0 + i * st + 0.4, E.outX); l.visible = t > t0 + i * st; l.rotation.x = mix(1.5, 0, p); l.position.y = mix(-0.5, 0, p); }), type = (g, t0, st) => g.userData.letters.forEach((l, i) => { l.visible = t > t0 + i * st; });
      const bridge = t > END; pop(rd, ED, 0.03); const nk = spring(t, ED + 0.24, 2.1, 0.5); nm.visible = nk > 0.01; nm.scale.setScalar(Math.max(0.001, nk)); nm.rotation.y = 0.16 * Math.sin((t - ED) * 1.3);
      type(q1, ED + 0.62, 0.022); type(q2, ED + 1.05, 0.022); type(tb, ED + 1.72, 0.034); const L = tb.userData.letters, n = L.filter((l) => l.visible).length; caret.position.set(n ? L[n - 1].userData.x0 + L[n - 1].userData.w / 2 + 0.14 : -1.6, -3.72, 0); caret.visible = t > ED + 1.6 && (n < L.length || Math.floor(t * 2.6) % 2 === 0);
      const bk = seg(t, ED + 1.3, ED + 1.7, E.out3); C.visible = b1.visible = b2.visible = bk > 0; C.rotation.x = mix(-Math.PI * 2, 0, bk); C.position.y = mix(-6.2, -5.18, bk); [b1, b2].forEach((b, j) => b.userData.letters.forEach((l, i) => { l.visible = t > ED + 1.45 + j * 0.12 + i * 0.012; }));
      // loop bridge: only the cursor stays, back where the film began
      if (bridge) { [rd, nm, q1, q2, tb, C, b1, b2].forEach((x) => { x.visible = false; }); caret.visible = true; caret.position.set(0, CY0, 0); caret.scale.set(2.95, 2.55, 2); } else caret.scale.set(1, 1, 1);
      rig.key.intensity = 3.4; scene.environmentIntensity = 1.4;
    }
  }
  return { scene, cam, update, blur: (t) => (t > UP + 0.05 && t < CUT) ? 8 : t > 0.42 && t < DOWN ? 6 : t > ED && t < ED + 0.6 ? 3 : 1 };
}
