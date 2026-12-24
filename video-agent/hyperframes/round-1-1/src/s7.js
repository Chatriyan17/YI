// 43.9-51 s  THE WIN. One word seen from above, a scoreboard, a trophy, and Claude's plural.
import { THREE, PAL, E, seg, mix, kf, spring, ring, shake, squash, clamp, camera, CAM_Z, lightRig, court, chromed, mat, mesh, rbox, text3, shock, burst, tint, group } from "./lib.js";
import { speak } from "./voice.js";
import { chatgpt, claude, trophy } from "./objects.js";
import { gptTalk, claudeWrite } from "./acting.js";

/** the scoreboard every episode ends on */
export function scoreboard(round) {
  const g = group(mesh(rbox(7.1, 3.32, 0.5, 0.22, 6), mat.gloss(PAL.black, { roughness: 0.28 }), { y: 0.08 }));
  const head = text3(round, mat.flat(PAL.white), { size: 0.29, set: "mid", track: 0.04 }); head.position.set(0, 1.27, 0.26); g.add(head);
  const col = (x, name, pill, ink, a, b) => {
    const c = new THREE.Group(); c.position.x = x; g.add(c);
    const lit = mesh(rbox(3.1, 2.3, 0.1, 0.05, 4), mat.flat("#1D181E"), { y: -0.26, z: 0.24, cast: false }); c.add(lit);
    const p = mesh(rbox(2.2, 0.5, 0.12, 0.06, 4), mat.flat(pill), { y: 0.56, z: 0.32, cast: false }), t = text3(name, mat.flat(ink), { size: 0.24, set: "mid", track: 0.03 }); t.position.set(0, 0.56, 0.385); c.add(p, t);
    const card = new THREE.Group(); card.position.set(0, -0.57, 0.52); c.add(card); card.add(mesh(rbox(1.75, 1.42, 0.2, 0.1, 5), mat.gloss(PAL.white, { roughness: 0.4 })));
    const f = text3(a, mat.flat(PAL.black), { size: 1.0, set: "mid" }); f.position.z = 0.106; card.add(f);
    if (b) { const k = text3(b, mat.flat(PAL.black), { size: 1.0, set: "mid" }); const h = group(k); k.position.z = 0.106; h.rotation.x = Math.PI; card.add(h); }
    return { c, lit, card };
  };
  g.userData = { L: col(-1.68, "OLD AI", PAL.brick, PAL.white, "0"), R: col(1.68, "NEW AI", PAL.lav, PAL.black, "0", "1") };
  return g;
}

export function s7(stage) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.white);
  const cam = camera(), rig = lightRig(scene, stage, { dir: [-8, 17, 13], area: 13, soft: 7 }), FL = -3.0;
  const ct = court(scene, { y: FL, back: -13 });
  // the word: white faces, black sides, lying on the court
  const word = text3("COMMUNICATION.", [mat.flat(PAL.white), mat.gloss(PAL.black)], { size: 0.93, depth: 0.55, bevel: 0.02, set: "slim", track: 0.012, curve: 10 }); const wg = group(word); word.rotation.x = -Math.PI / 2; wg.position.set(0, FL + 0.02, 0); scene.add(wg);
  const WL = word.userData.letters;

  const board = scoreboard("ROUND 1.1"); board.position.set(0, 2.05, -2.2); scene.add(board);
  const T = chromed(trophy(), stage); scene.add(T);
  const G = chatgpt(), C = claude(); scene.add(G, C);
  const ringT = shock(scene, PAL.white, { flat: true, w: 0.1 }), ringG = shock(scene, PAL.white, { flat: true, w: 0.08 }); ringT.position.y = ringG.position.y = FL + 0.03; const ringW = shock(scene, PAL.white, { flat: true, w: 0.05 }); ringW.position.y = FL + 0.03;
  const puff = burst(scene, mat.gloss(PAL.white), 36, 61, { size: 0.2, speed: 8, up: 5, gravity: 14, spread: [1, 0.3, 0.8], life: 0.85 });
  const conf = burst(scene, mat.gloss(PAL.lav), 64, 19, { size: 0.26, speed: 17, up: 10, gravity: 12, spread: [1, 0.5, 0.12], life: 1.7 });
  const sp = text3("SUPERPOWER", mat.gloss(PAL.black), { size: 0.54, depth: 0.4, bevel: 0.034, set: "mid", track: 0.018 }), SP = group(sp); scene.add(SP); const half = sp.userData.width / 2;
  const S = chromed(text3("S", mat.chrome({ roughness: 0.07 }), { size: 1.36, depth: 0.66, bevel: 0.09, set: "wide", curve: 14 }), stage); scene.add(S); const sh2 = S.userData.width / 2;

  const PULL = 0.92, STOP = 0.82, SWING = 1.82, FLIP = 2.52, DROP = 3.2, LANDG = 3.66, POP = 3.98, PUSH0 = 5.05, PUSH1 = 6.15, SPLIT = 6.12, look = new THREE.Vector3();
  function update(t, now) {
    // the word stands up letter by letter while the camera eases back, slowly enough to read it all the way
    WL.forEach((l, i) => { const t0 = 0.0 + i * 0.058, k = spring(t, t0 - 0.06, 3.1, 0.52), out = seg(t, SWING + 0.1, SWING + 0.42, E.in2); l.visible = k > 0.01 && out < 1; l.scale.set(1, Math.max(0.01, Math.min(1.25, k)), Math.max(0.02, k * (1 - out))); });
    const sw = seg(t, SWING, SWING + 0.62, E.io4);
    const tx = 0, d = mix(mix(27.5, 34.4, seg(t, 0, PULL + 0.42, E.out3)) - 0.7 * seg(t, PULL + 0.42, SWING), CAM_Z, sw), ph = mix(1.5695, 0, sw);
    // the full stop lands: the circle rings out and the word takes the knock
    ringW.userData.run(t, STOP, 0.5, 4.6, 9.5); const kn = 1 + 0.05 * (1 - seg(t, STOP, STOP + 0.36)) ** 2 * (t > STOP ? 1 : 0); wg.scale.set(kn, 1, kn);
    const q = [[STOP, 0.32, 0.1], [DROP, 0.45, 0.34], [LANDG, 0.42, 0.36], [PUSH1 - 0.5, 0.25, 0.08]].map(([a, b, c]) => shake(t, a, b, c)).reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
    look.set(tx + q[0], mix(FL + 0.3, 0, sw) + q[1], 0); cam.position.set(tx + q[0], look.y + d * Math.sin(ph), d * Math.cos(ph) - kf(t, [SWING + 0.62, 0], [4.8, 1.0, E.io2], [7.1, 1.5])); cam.lookAt(look);
    // the board: the card flips, the winner's side lights up
    const fl = seg(t, FLIP, FLIP + 0.34, E.io3); board.visible = t > SWING; board.userData.R.card.rotation.x = Math.PI * fl + ring(t, FLIP + 0.34, 0.22, 3, 7); board.userData.R.card.position.z = 0.52 + 0.75 * Math.sin(Math.PI * fl); tint(board.userData.R.lit.material.color, "#1D181E", PAL.lav, seg(t, FLIP + 0.24, FLIP + 0.42)); board.scale.setScalar(1 + 0.03 * Math.exp(-6 * Math.max(0, t - FLIP - 0.3)) * (t > FLIP + 0.3 ? 1 : 0));
    conf.userData.run(t, FLIP + 0.3, [0.9, 2.2, -3.6]);
    // the trophy, on New AI's side
    const [tx1, ty1] = squash(t, DROP, 0.14), grab = seg(t, 4.35, 4.85, E.io3), sl = seg(t, SPLIT, SPLIT + 0.5, E.io3); T.visible = t > DROP - 0.3; T.scale.set(tx1 * 0.92, ty1 * 0.92, tx1 * 0.92);
    T.position.set(mix(2.1, 0.15, grab), FL + kf(t, [DROP - 0.3, 14], [DROP, 0, E.in2]) + Math.abs(ring(t, LANDG, 0.34, 1.9, 6)) + 0.35 * Math.sin(Math.PI * grab), -0.2); T.rotation.y = 0.3 * Math.sin((t - DROP) * 1.3) * (1 - sl); T.rotation.z = -0.16 * Math.sin(Math.PI * grab);
    T.userData.L.position.set(-0.3 * sl, 0, 0); T.userData.L.rotation.z = 0.09 * sl + ring(t, SPLIT + 0.5, 0.05, 2, 4); T.userData.R.position.set(0.55 * sl, 0.12 * Math.sin(Math.PI * sl), 0); T.userData.R.rotation.z = -0.09 * sl;
    ringT.position.x = 2.1; ringT.userData.run(t, DROP, 0.6, 0.8, 8); puff.userData.run(t, DROP, [2.1, FL + 0.1, 0]);
    // ChatGPT lands like it owns the place
    const [gx, gy] = squash(t, LANDG, 0.34, 2.6, 5.5), lean = 0.13 * seg(t, SPLIT, SPLIT + 0.3, E.out2); G.visible = t > LANDG - 0.3; G.scale.set(0.9 * gx, 0.9 * gy, 0.9 * gx);
    G.position.set(-2.72 + 0.35 * Math.sin(Math.PI * seg(t, 4.3, 4.85)), kf(t, [LANDG - 0.3, 13], [LANDG, FL + 1.9, E.in2]) - 0.9 * (1 - gy) + 0.22 * Math.abs(Math.sin(Math.PI * (t - 4.0) * 1.9)) * (t > 4.0 && t < 5.1 ? 1 : 0), 0.1); G.rotation.set(0, 0.28, kf(t, [4.3, 0], [4.5, -0.16, E.out2], [4.9, 0, E.io2]) + lean + ring(t, SPLIT + 0.1, 0.1, 2.4, 3)); gptTalk(G, t, LANDG + 0.1, 5.1); speak(G, "gpt", now);
    ringG.position.x = -2.72; ringG.userData.run(t, LANDG, 0.6, 0.8, 7);
    // SUPERPOWER, then the S it was missing
    const sx = kf(t, [PUSH0, 9.6], [PUSH1, 2.58, E.io3]), contact = -0.2 + half + sh2 + 0.06, shove = Math.min(0, sx - contact); SP.visible = t > POP; SP.position.set(-0.2 + shove, FL + 0.27, 3.3); SP.rotation.y = 0.0;
    sp.userData.letters.forEach((l, i) => { const t0 = POP + i * 0.04, k = spring(t, t0, 3.0, 0.5); l.visible = k > 0.01; l.scale.set(1, Math.max(0.01, k), 1); l.position.y = -0.27 * (1 - Math.min(1, k)) + Math.abs(ring(t, PUSH1 - 0.62 + (9 - i) * 0.03, 0.16, 2.6, 7)); });
    S.visible = t > PUSH0; S.position.set(sx, FL + 0.68, 3.3); S.rotation.y = -0.32 + 0.3 * seg(t, PUSH1 - 0.1, PUSH1 + 0.4, E.io2) + 0.1 * Math.sin((t - PUSH1) * 1.5) * (t > PUSH1 ? 1 : 0);
    const st = seg(t, PUSH1 - 0.05, PUSH1 + 0.6, E.io3); C.visible = t > PUSH0; C.position.set(mix(sx + 2.35, 2.85, st), mix(FL + 1.72, FL + 1.95, st), mix(2.2, 0.1, st)); C.scale.setScalar(0.88); speak(C, "claude", now, 0.7); C.rotation.y = mix(-0.5, -0.28, st); claudeWrite(C, t, PUSH0 + 0.35, 0.3);
  }
  return { scene, cam, update, blur: (t) => (t > SWING && t < SWING + 0.62) ? 8 : t < 1.35 ? 5 : (t > DROP - 0.3 && t < DROP + 0.03) || (t > LANDG - 0.3 && t < LANDG + 0.03) || (t > FLIP && t < FLIP + 0.36) ? 4 : t > PUSH0 && t < PUSH1 ? 2 : 1 };
}
