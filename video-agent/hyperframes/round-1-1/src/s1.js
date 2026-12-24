// 0-5 s  THE SUPERPOWER. Dark set. The year, the burst, the word, and Claude's quiet shove.
import { THREE, PAL, E, seg, mix, kf, spring, ring, shake, squash, camera, CAM_Z, lightRig, mat, mesh, rbox, text3, glow, shock, burst, tint, group } from "./lib.js";
import { speak } from "./voice.js";
import { chatgpt, claude, pin } from "./objects.js";
import { gptTalk, claudeWrite } from "./acting.js";

export const label = (str, color = PAL.white, size = 0.3) => text3(str, mat.flat(color, { transparent: true }), { size, set: "text", track: 0.012 });

/** the middle of the opening frame: the cursor, the year and the burst all sit on it, and the last frame of the film returns to it */
export const CY = 0.2;

export function s1(stage) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.black);
  const cam = camera();
  const rig = lightRig(scene, stage, { env: "dark", envI: 1, key: 0, fill: 0.05, dir: [-8, 9, 14], area: 11 });
  const rim = new THREE.DirectionalLight(PAL.lav, 5); rim.position.set(5, 9, -9); scene.add(rim);
  const halo = glow(scene, PAL.lav, 30, -14);

  const white = mat.gloss(PAL.white, { roughness: 0.3 });
  const digits = [["2", -1.67, CY + 1.85], ["0", 1.67, CY + 1.85], ["2", -1.67, CY - 1.85], ["2", 1.67, CY - 1.85]].map(([c, x, y], i) => {
    const g = text3(c, white, { size: 3.35, depth: 1.0, bevel: 0.11, curve: 14 }); g.userData.p = [x, y];
    g.userData.v = [[-9.5, 6.2, -0.7, 0.9], [9.2, 6.8, 0.8, -0.8], [-9.4, -5.6, 0.9, 0.7], [9.8, -6.2, -0.8, -0.9]][i];
    scene.add(g); return g;
  });
  const cur = mesh(rbox(0.2, 1.35, 0.2, 0.09, 3), mat.flat(PAL.lav), { y: CY, z: 3, cast: false }); scene.add(cur);
  const curGlow = glow(scene, PAL.lav, 5, 2.7); curGlow.position.y = CY;

  const g = chatgpt(), c = claude();
  const gl = label("ChatGPT"), cl = label("Claude"); gl.position.set(0.1, -2.15, 0.2); cl.position.set(-0.1, -2.15, 0.2);
  const G = group(g, gl), CL = group(c, cl); scene.add(G, CL);
  const wave = shock(scene, PAL.white, { w: 0.035 }), wave2 = shock(scene, PAL.lav, { w: 0.09 }); wave.position.y = wave2.position.y = CY;
  const bits = burst(scene, white, 90, 7, { size: 0.2, speed: 15, gravity: 5, life: 1.25 });

  const lm = mat.gloss(PAL.white, { roughness: 0.3 });
  const words = [["SUPER", -1.13, 1.27], ["POWER", -2.55, 1.125]].map(([w, y, size]) => { const x = text3(w, lm, { size, depth: 0.42, bevel: 0.05 }); x.position.y = y; scene.add(x); return x; });
  const letters = words.flatMap((w) => w.userData.letters);

  const P = pin(); scene.add(P);

  const HIT = 1.42, PUSH = 3.42;
  function update(t, now) {
    // cursor blinks twice, then stretches into the light that finds the year
    const on = t < 0.2 || (t > 0.31 && t < 0.78);
    cur.visible = curGlow.visible = on;
    cur.scale.set(kf(t, [0.52, 1], [0.7, 0.4]), kf(t, [0.52, 1], [0.7, 9, E.in3]), 1);
    curGlow.material.opacity = 0.75;
    rig.key.intensity = kf(t, [0.56, 0], [1.15, 3.5, E.out2]);
    rig.key.position.x = kf(t, [0.56, -26], [1.35, -6, E.out2]);
    scene.environmentIntensity = kf(t, [0, 0.42], [0.56, 0.42], [1.1, 1.15, E.io2]);
    rim.intensity = kf(t, [0, 2.2], [1, 5]);
    // the burst
    const x = Math.max(0, t - HIT), e = 1 - Math.exp(-4.6 * x);
    digits.forEach((d) => {
      d.visible = t < 2.75;
      const [vx, vy, rx, ry] = d.userData.v, [bx, by] = d.userData.p;
      d.position.set(bx + vx * e, by + vy * e - 0.4 * x * x, -9 * e);
      d.rotation.set(rx * (e + x * 0.25), ry * (e + x * 0.25), rx * 0.5 * e);
    });
    tint(white.color, PAL.white, "#4A424D", seg(t, 1.5, 2.2));
    wave.userData.run(t, HIT, 0.8, 1.2, 12); wave2.userData.run(t, HIT + 0.05, 1.0, 0.8, 9, 0.8);
    bits.userData.run(t, HIT - 0.02, [0, CY, 1]);
    halo.material.opacity = kf(t, [HIT - 0.05, 0], [HIT + 0.08, 0.85], [2.3, 0.34, E.out2]);
    halo.position.y = kf(t, [HIT, 0], [2.1, 1.6, E.io2]);
    // ChatGPT: arrives too big, too close, and loves it
    G.visible = t > 1.1;
    G.position.z = kf(t, [1.1, -95], [HIT, 6], [HIT + 0.07, 12, E.out2], [2.05, 0, E.ioX]);
    G.position.y = kf(t, [1.7, CY], [2.15, 2.14, E.io3]);
    g.rotation.y = kf(t, [1.1, -5], [HIT + 0.1, 0.25], [2.2, 0.16, E.io2]) + ring(t, HIT, 0.35, 2.2, 3.5);
    g.rotation.x = ring(t, 2.05, 0.16, 2.2, 4);
    const s0 = kf(t, [HIT, 1], [2.1, 1.16], [3.3, 1.16], [3.9, 0.98, E.io2]);
    const [sx, sy] = squash(t, 2.05, 0.12); g.scale.set(s0 * sx, s0 * sy, s0);
    gptTalk(g, t, 1.5, 2.95); speak(g, "gpt", now);
    // SUPER POWER, letter by letter
    letters.forEach((l, i) => {
      const t0 = 1.88 + i * 0.05, p = seg(t, t0, t0 + 0.4, E.outX); l.visible = t > t0;
      l.position.z = mix(17, 0, p); l.rotation.x = mix(-1.5, 0, p); l.position.y = ring(t, t0 + 0.2, 0.12, 3.2, 8);
      l.position.x = l.userData.x0 * (1 + 0.05 * ring(t, 2.62, 1, 1.6, 4.5));
    });
    // Claude: one smooth slide, no hurry, ChatGPT happens to be in the way
    const cx = kf(t, [2.78, 9], [4.0, 1.86, E.io3]);
    CL.visible = t > 2.7; CL.position.set(cx, 2.14, 0.4);
    c.rotation.y = kf(t, [2.9, -0.55], [4.1, -0.2, E.out2]); c.scale.setScalar(0.98); speak(c, "claude", now, 0.7);
    G.position.x = Math.min(0, cx - 3.35) + kf(t, [3.75, 0], [4.35, -0.34, E.out3]);
    g.rotation.z = -ring(t, PUSH, 0.3, 1.5, 2.8);
    claudeWrite(c, t, 3.35, 0.22);
    gl.children.forEach((l) => l.children[0].material.opacity = seg(t, 2.2, 2.4)); cl.children.forEach((l) => l.children[0].material.opacity = seg(t, 3.9, 4.15));
    // Google Maps, already on its way down
    P.visible = t > 4.74; P.position.set(0, kf(t, [4.74, 13], [5.0, -3.35, E.in2]), 3.2); P.scale.setScalar(1.1);
    const [a, b] = shake(t, HIT, 0.5, 0.42);
    cam.position.set(a, b, CAM_Z + kf(t, [0, 4.5], [1.3, 0, E.out3], [HIT, -1.4], [2.2, 0, E.out3], [5, -1.2]));
  }
  return { scene, cam, update, blur: (t) => (t > 1.1 && t < 1.75) || t > 4.74 ? 8 : t > 1.85 && t < 2.5 ? 6 : 1 };
}
