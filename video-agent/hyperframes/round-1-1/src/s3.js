// 13-23 s  THE CONFRONTATION, then CHATRIYAN. One set: the argument freezes mid-air and stays frozen until he moves it.
import { THREE, PAL, E, seg, mix, kf, spring, ring, shake, squash, clamp, hash, camera, CAM_Z, lightRig, court, mat, mesh, rbox, text3, extrude, roundRect, glow, shock, burst, tint, group, rims, chromed } from "./lib.js";
import { loud, speak } from "./voice.js";
import { chatgpt, claude, pin, keyboard, player, coin } from "./objects.js";
import { gptTalk, claudeWrite, kbTalk, ytTalk, pinLean } from "./acting.js";

/** a shout: small bubble with a word in it */
function shout(str, old, side) {
  const t = text3(str, mat.flat(PAL.white), { size: 0.4, set: "mid", track: 0.015 }), w = t.userData.width + 0.85, m = mat.gloss(old ? PAL.brick : PAL.black);
  const g = group(mesh(extrude(roundRect(w, 1.02, 0.42), { depth: 0.42, bevel: 0.14, seg: 5, curve: 12, crease: 1.2 }), m), t); t.position.z = 0.225;
  const s = new THREE.Shape(); s.moveTo(-0.26, 0.1); s.lineTo(0.3, 0.1); s.lineTo(-0.2, -0.46); s.closePath();
  const tl = mesh(extrude(s, { depth: 0.24, bevel: 0.05, seg: 3 }), m); tl.scale.x = side; tl.position.set(side * -w * 0.27, -0.46, 0); m.side = THREE.DoubleSide; g.add(tl);
  return g;
}

export function s3(stage) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.white);
  const cam = camera(), rig = lightRig(scene, stage, { dir: [-8, 17, 13], area: 13, soft: 7 });
  const floor = court(scene, { y: -4.0, back: -13, half: PAL.brick });

  // teams, centred on their own middles so they can tilt and jump
  const mid = (o, dy = 0) => { o.position.y = dy; return group(o); };
  const A = {
    maps: { o: pin(), dy: -2.0, s: 0.8, p: [-2.95, 1.1, 0.6], ry: 0.42 },
    kb: { o: keyboard(), dy: 0, s: 0.72, p: [-2.75, -1.2, 1.8], ry: 0.5, rx: -0.12 },
    yt: { o: player(), dy: 0, s: 0.72, p: [-2.75, -2.85, 0.6], ry: 0.42 },
    gpt: { o: chatgpt(), dy: 0.2, s: 0.88, p: [2.8, 1.05, 0.6], ry: -0.45 },
    cl: { o: claude(), dy: 0.2, s: 0.88, p: [2.8, -2.15, 0.6], ry: -0.42 },
  };
  Object.values(A).forEach((a) => { a.g = mid(a.o, a.dy); scene.add(a.g); });
  const teamL = text3("OLD AI", mat.gloss(PAL.brick), { size: 0.6, depth: 0.24, bevel: 0.03, set: "mid", track: 0.04 }), teamR = text3("NEW AI", mat.gloss(PAL.black), { size: 0.6, depth: 0.24, bevel: 0.03, set: "mid", track: 0.04 });
  scene.add(teamL, teamR);
  const vs = text3("VS", mat.chrome({ roughness: 0.08 }), { size: 2.3, depth: 1.0, bevel: 0.13, set: "wide", track: 0.02, curve: 14 }); scene.add(chromed(vs, stage));
  const wave = shock(scene, PAL.white, { flat: true, w: 0.12 }); wave.position.y = -3.95;
  const chips = burst(scene, mat.gloss(PAL.black), 40, 13, { size: 0.2, speed: 8, up: 5, gravity: 13, spread: [1, 0.3, 0.8], life: 0.9 });

  // the argument, faster and faster. Every line is true or a question.
  const SH = [["2018!", 1, -1.2, 1.75], ["2022!", 0, 1.1, 1.85], ["AI FIRST!", 1, -1.35, 0.35], ["SUPERPOWER!", 0, 0.9, -1.0], ["WHO?", 1, -1.45, -2.0], ["TALK TO ME!", 0, 0.95, 0.35], ["WE WERE HERE!", 1, -0.85, 1.35], ["HMM?", 0, 1.35, -2.05], ["FIRST!", 1, -1.3, -1.2], ["NO!", 0, 1.3, 1.7], ["YES!", 1, -1.35, 1.75], ["NO!!", 0, 1.2, -0.7]];
  let acc = 1.75; const sh = SH.map(([w, old, x, y], i) => { const g = shout(w, old, old ? 1 : -1); scene.add(g); const t0 = acc; acc += Math.max(0.17, 0.34 - i * 0.016); return { g, x, y, t0, z: 3.4 + i * 0.16, r: (hash(i + 2) - 0.5) * 0.24 }; });

  // STOP.
  const stop = text3("STOP.", [mat.flat(PAL.white), mat.flat("#7A727D")], { size: 2.35, depth: 0.9, bevel: 0.09, set: "slim", track: 0.05, curve: 14 }); scene.add(stop);

  // his light, his coin
  const spotDisc = mesh(new THREE.CircleGeometry(1, 96), mat.flat(PAL.white), { z: -3.2, cast: false }); spotDisc.receiveShadow = false; scene.add(spotDisc);
  const halo = glow(scene, PAL.white, 26, -5);
  const C = coin(); scene.add(C); const rim = rims(scene, "#FFFFFF", "#FFFFFF");
  const name = text3("CHATRIYAN", mat.flat(PAL.white), { size: 0.82, set: "wide", track: 0.02 }); scene.add(name);
  const role = text3("The Designer  •  The Referee", mat.flat(PAL.white), { size: 0.27, set: "text", track: 0.03 }); scene.add(role);

  const LAND = 1.12, FREEZE = 4.92, SLAM = 5.12, DARK = SLAM, OUT = 6.0, LIT = 6.1, ORB = 6.98, CY = 0.88;
  const slots = { maps: [-3.66, 0.62], kb: [-2.92, 2.7], yt: [0, 4.05], gpt: [2.92, 2.7], cl: [3.66, 0.62] };
  function update(tt, now) {
    const t = Math.min(tt, FREEZE);                         // the argument's own clock stops dead
    const dark = seg(tt, DARK, DARK + 0.07), orb = (i) => seg(tt, ORB + i * 0.07, ORB + 0.95 + i * 0.07, E.ioX);
    // arrivals, each in character
    const jolt = (k) => (t > LAND ? 0.5 * Math.abs(Math.sin(Math.PI * clamp((t - LAND) / 0.42))) * (0.5 + 0.5 * hash(k)) : 0);
    const heat = seg(t, 1.8, 4.6);
    const hop = (k, f = 2.1) => heat * 0.42 * Math.abs(Math.sin(Math.PI * (t * f + hash(k))));
    Object.entries(A).forEach(([id, a], i) => {
      const old = i < 3, [x, y, z] = a.p; let ox = 0, oy = 0, rz = 0, ry = a.ry, sc = a.s;
      if (id === "maps") { const p = seg(t, 0.05, 0.75, E.io2); ox = (1 - p) * -4.5; oy = 1.8 * Math.sin(Math.PI * p); rz = pinLean(t, 0.75) - 0.1 * heat * Math.sin(t * 5.2); }
      if (id === "kb") { const p = Math.floor(seg(t, 0.12, 0.72) * 5) / 5; ox = (1 - p) * -5; rz = kbTalk(a.o, tt < FREEZE ? tt : 0, 2.4, 4.9, 15) * (tt < FREEZE ? 1 : 0) + 0.06 * heat * Math.sign(Math.sin(t * 21)); }
      if (id === "yt") { sc *= spring(t, 0.3, 2.6, 0.38); const pump = ytTalk(a.o, tt < FREEZE ? tt : 0, 0.9, 4.9); sc *= 1 + 0.09 * pump; }
      if (id === "gpt") { sc *= kf(t, [0.1, 0.001], [0.34, 1.5, E.out3], [0.62, 1, E.io2]); gptTalk(a.o, t, 1.9, 5.5); rz = 0.12 * heat * Math.sin(t * 6.1); }
      if (id === "cl") { ox = (1 - seg(t, 0.1, 1.05, E.out4)) * 6; claudeWrite(a.o, t, 1.6, 0.3); rz = 0.02 * Math.sin(t * 1.4); }
      const lean = heat * (old ? 0.28 : -0.28) * (0.6 + 0.4 * Math.sin(t * 4 + i));
      const calm = id === "cl" ? 0.18 : 1;
      const px = x + ox + lean * calm, py = y + oy + jolt(i) + hop(i, 1.6 + 0.4 * hash(i)) * calm, pz = z;
      const o = orb(i), [sx, sy] = slots[id], arc = Math.sin(Math.PI * o);
      a.g.position.set(mix(px, sx, o) + arc * (old ? -0.5 : 0.5), mix(py, sy, o), mix(pz, 0.8, o) + arc * 1.5);
      const settle = tt > 7.95 ? 0.18 * Math.abs(Math.sin(Math.PI * clamp((tt - 8.0 - i * 0.06) / 0.34))) : 0;
      a.g.position.y += settle;
      a.g.rotation.set((a.rx || 0) * (1 - o), mix(ry, id === "maps" || id === "kb" ? 0.32 : id === "yt" ? 0 : -0.32, o), mix(rz, 0, o));
      a.g.scale.setScalar(Math.max(0.001, mix(sc, a.s * (id === "maps" ? 0.8 : 0.74), o))); speak(a.g, id === "cl" ? "claude" : id, now, 1.6);
    });
    const tp = (o, x, t0) => { const k = spring(tt, t0, 2.2, 0.62); o.position.set(x, 3.34, 0.4); o.scale.setScalar(Math.max(0.001, k)); o.visible = k > 0.01 && tt < DARK; };
    tp(teamL, -2.55, 0.3); tp(teamR, 2.35, 0.4);
    // VS drops, the room jumps
    vs.visible = tt > LAND - 0.35 && tt < SLAM; vs.position.set(0, kf(t, [LAND - 0.35, 15], [LAND, -0.35, E.in2]), 2.3);
    const [qx, qy] = squash(t, LAND, 0.2); vs.scale.set(qx, qy, qx); vs.rotation.y = 0.16 * Math.sin((t - LAND) * 1.1); vs.position.y += -1.15 * (1 - qy);
    wave.userData.run(tt, LAND, 0.7, 1, 13); chips.userData.run(tt, LAND, [0, -1.2, 2.3]);
    // shouting
    sh.forEach((s, i) => {
      const k = spring(t, s.t0, 3.2, 0.5), out = seg(t, s.t0 + 0.78, s.t0 + 0.9, E.in2);
      s.g.visible = k * (1 - out) > 0.01 && tt < OUT; s.g.scale.setScalar(Math.max(0.001, k * (1 - out)));
      s.g.position.set(s.x, s.y + 0.14 * k, s.z); s.g.rotation.z = s.r;
    });
    // STOP. One word lands and takes the lights with it; the argument hangs behind it in the dark
    stop.visible = tt > SLAM - 0.16 && tt < OUT + 0.06; stop.position.set(0, -0.1, kf(tt, [SLAM - 0.16, 26], [SLAM, 6.4, E.in2])); stop.rotation.x = -0.03;
    // lights out, one light on
    tint(scene.background, PAL.white, PAL.black, dark); floor.userData.split(kf(tt, [0.14, 11], [0.78, 0, E.io3])); tint(floor.userData.floor.color, PAL.lav, "#0F0B10", dark); tint(floor.userData.half.color, PAL.brick, "#0F0B10", dark); tint(floor.userData.lines.color, PAL.white, "#1A151B", dark); floor.userData.shadow.opacity = 0.3 * (1 - dark); floor.userData.num.opacity = mix(0.2, 0.025, dark);
    const back = seg(tt, ORB - 0.1, ORB + 0.7, E.io2), low = mix(0.2, 0.045, seg(tt, OUT, OUT + 0.08)), lv = mix(1, mix(low, 0.9, back), dark);
    rig.key.intensity = 2.2 * lv; rig.hemi.intensity = 0.95 * lv; scene.environmentIntensity = 0.95 * mix(1, mix(low * 1.1, 0.8, back), dark);
    const r = kf(tt, [LIT, 0.001], [LIT + 0.55, 2.82, E.outX]); const me = tt > LIT ? loud("me", now) : 0; spotDisc.visible = tt > LIT; spotDisc.scale.setScalar(r * (1 + 0.075 * me)); // the light round him is his voice
    spotDisc.position.y = CY;
    halo.material.opacity = tt > LIT ? 0.16 * seg(tt, LIT, LIT + 0.5) : 0; halo.position.y = CY;
    // the coin: thrown once, lands square, does not wobble
    C.visible = tt > LIT + 0.02; const cp = seg(tt, LIT + 0.02, LIT + 1.0, E.out3);
    C.position.set(0, CY + kf(tt, [LIT, -9], [LIT + 0.42, 2.4, E.out3], [LIT + 1.0, 0, E.io2]), 1.4); C.rotation.x = mix(-Math.PI * 7, 0, cp); C.scale.setScalar(1 + 0.045 * me);
    if (C.visible) C.children.forEach((k) => k.traverse((n) => { if (n.material && n.material.emissive) { n.material.emissive.copy(n.material.color); n.material.emissiveIntensity = mix(0.5, 0, back) * dark; } }));
    name.position.set(0, -2.2, 0.8); role.position.set(0, -2.94, 0.8); name.scale.setScalar(0.9);
    name.userData.letters.forEach((l, i) => { const p = seg(tt, LIT + 1.3 + i * 0.035, LIT + 1.55 + i * 0.035, E.outX); l.visible = p > 0; l.scale.set(Math.max(0.01, p), 1, 1); });
    role.userData.letters.forEach((l, i) => { l.visible = tt > LIT + 1.72 + i * 0.012; });
    name.visible = role.visible = tt > LIT + 1.2;
    rim.set(dark * mix(0.5, 5, back));
    const [a1, b1] = shake(tt, LAND, 0.42, 0.34), [a2, b2] = shake(tt, SLAM, 0.36, 0.5);
    cam.position.set(a1 + a2, b1 + b2, CAM_Z + kf(tt, [0, 1.4], [0.9, 0, E.out3], [1.4, 0], [4.9, -1.6, E.lin], [SLAM, -1.6], [OUT, -2.4, E.out2], [OUT + 0.01, 0]));
  }
  return { scene, cam, update, blur: (t) => (t < 0.55 || (t > 0.76 && t < 1.16) || (t > 4.95 && t < 5.16) || (t > 6.1 && t < 7.0)) ? 8 : t > 1.7 && t < 4.92 ? 2 : t > ORB && t < 8.3 ? 4 : 1 };
}
