// 5-13 s  THE INTERRUPTION. Google Maps drops in and turns the lights on; the city becomes the keyboard; a key becomes the player.
import { THREE, PAL, E, seg, mix, kf, spring, ring, shake, squash, clamp, hash, rng, camera, CAM_Z, lightRig, court, mat, mesh, rbox, text3, shock, burst, tint, group } from "./lib.js";
import { loud, speak } from "./voice.js";
import { pin, player, cardStream } from "./objects.js";
import { ytTalk } from "./acting.js";

const ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
const U = 1.0;                                    // key pitch
export function s2(stage) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.black);
  const cam = camera();
  const rig = lightRig(scene, stage, { dir: [-9, 17, 8], area: 15, soft: 7 });
  const floor = court(scene, { y: -0.02, back: -16 });
  const slab = group(mesh(rbox(11.6, 0.5, 13.7, 0.24, 5), mat.satin(PAL.black, { roughness: 0.62 }), { y: -0.17 })); scene.add(slab);
  { // lane markings
    const D = []; for (const x of [-3.15, -1.05, 1.05, 3.15]) for (let z = -6; z <= 6; z += 1.0) D.push([x, z, 0]);
    for (const z of [-4.2, -2.1, 0, 2.1, 4.2]) for (let x = -5; x <= 5; x += 1.0) D.push([x, z, 1]);
    const im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.02, 0.42), mat.flat("#8C8489"), D.length), o = new THREE.Object3D();
    D.forEach(([x, z, h], i) => { o.position.set(x, 0.085, z); o.rotation.y = h ? Math.PI / 2 : 0; o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); slab.add(im);
  }

  // ---- streets (x or z lines) and 27 buildings that are really keys, plus filler that sinks away
  const white = mat.satin(PAL.white, { roughness: 0.5 }), geo = rbox(1, 1, 1, 0.09, 3);
  const grid = [];
  for (let i = 0; i < 5; i += 1) for (let j = 0; j < 6; j += 1) grid.push([(i - 2) * 2.1, (j - 2.5) * 2.1, i, j]);
  const r = rng(21);
  const order = grid.map((g) => [g, r()]).sort((a, b) => a[1] - b[1]).map((x) => x[0]);
  const keys = [];
  ROWS.forEach((row, ri) => [...row].forEach((ch, i) => keys.push({ ch, kx: (i - (row.length - 1) / 2) * U + [0, -0.12, -0.35][ri], kz: (ri - 1.5) * U, w: 0.86 })));
  keys.push({ ch: " ", kx: -0.35, kz: 1.5 * U, w: 5.0 });
  const blocks = order.map((c, n) => {
    const k = keys[n], h = 0.55 + 1.75 * Math.pow(hash(n + 3), 1.5), bw = 1.25 + 0.2 * hash(n + 50), bd = 1.25 + 0.2 * hash(n + 90);
    const m = mesh(geo, k ? white.clone() : white); scene.add(m);
    let cap = null;
    if (k && k.ch !== " ") { cap = text3(k.ch, mat.flat(PAL.black, { transparent: true, opacity: 0 }), { size: 0.3, set: "text" }); cap.rotation.x = -Math.PI / 2; scene.add(cap); }
    return { m, k, cap, x: c[0], z: c[1], h, bw, bd, d: Math.hypot(c[0], c[1]), i: n };
  });
  const base = mesh(rbox(11.0, 0.62, 5.0, 0.3, 5), mat.gloss(PAL.black, { roughness: 0.3 }), { y: -0.05 }); scene.add(base);

  // ---- the route: along the streets, around the jam
  const S = 1.05, path = [[-S, 6.5], [-S, 2.1], [S * 3, 2.1], [S * 3, -4.2], [S, -4.2], [S, -6.4]];
  const cp = new THREE.CurvePath(), V = (p) => new THREE.Vector3(p[0], 0.16, p[1]);
  for (let i = 0; i < path.length - 1; i += 1) {
    const a = V(path[i]), b = V(path[i + 1]), dir = b.clone().sub(a).normalize(), ra = i ? 0.42 : 0, rb = i < path.length - 2 ? 0.42 : 0;
    cp.add(new THREE.LineCurve3(a.clone().addScaledVector(dir, ra), b.clone().addScaledVector(dir, -rb)));
    if (rb) { const nd = V(path[i + 2]).sub(b).normalize(); cp.add(new THREE.QuadraticBezierCurve3(b.clone().addScaledVector(dir, -rb), b, b.clone().addScaledVector(nd, rb))); }
  }
  const tube = new THREE.TubeGeometry(cp, 260, 0.2, 12), route = mesh(tube, mat.gloss(PAL.brick, { roughness: 0.4 })); scene.add(route);
  const total = tube.index.count;
  // traffic jam straight ahead: small black cars, bumper to bumper
  const carM = mat.gloss(PAL.white), cars = [];
  for (let i = 0; i < 9; i += 1) { const c = group(mesh(rbox(0.42, 0.26, 0.72, 0.1, 3), carM, { y: 0.16 }), mesh(rbox(0.34, 0.2, 0.36, 0.08, 3), carM, { y: 0.36, z: 0.02 })); c.userData.z = 1.1 - i * 0.84; scene.add(c); cars.push(c); }

  const P = pin(), wave = shock(scene, PAL.white, { flat: true, w: 0.1 }), dust = burst(scene, mat.satin(PAL.white), 46, 5, { size: 0.24, speed: 7, up: 5, gravity: 11, spread: [1, 0.3, 1], life: 0.9 });
  wave.position.y = 0.06; scene.add(P);

  // ---- the year wheel: a mechanical counter that spins back from 2022 to 2018
  const years = ["2022", "2021", "2020", "2019", "2018"], wheel = new THREE.Group(), R = 3.1, yearInk = mat.flat(PAL.white), landInk = mat.flat(PAL.white);
  const drum = mesh(new THREE.CylinderGeometry(R * 0.985, R * 0.985, 9.0, 72), mat.gloss(PAL.black, { roughness: 0.3 })); drum.rotation.z = Math.PI / 2; wheel.add(drum);
  years.forEach((y, i) => { const a = i * 0.72, g = text3(y, i === 4 ? landInk : yearInk, { size: 2.05, set: "wide" }); const h = new THREE.Group(); g.position.z = R + 0.02; h.add(g); h.rotation.x = -a; wheel.add(h); });
  scene.add(wheel);

  // ---- typing: a field and three guesses, facing the camera
  const face = new THREE.Group(); scene.add(face);
  face.add(mesh(rbox(8.6, 1.25, 0.42, 0.2, 6), mat.gloss(PAL.white)));
  const line = text3("See you t", mat.flat(PAL.black), { size: 0.46, set: "text", align: "left" }); line.position.set(-3.85, 0, 0.23); face.add(line);
  const done = text3("omorrow", mat.flat(PAL.brick), { size: 0.46, set: "text", align: "left" }); done.position.set(-3.85 + line.userData.width + 0.03, 0, 0.23); face.add(done);
  const caret = mesh(rbox(0.06, 0.74, 0.04, 0.02, 2), mat.flat(PAL.brick), { z: 0.24 }); face.add(caret);
  const chips = ["tomorrow", "today", "there"].map((w, i) => {
    const g = group(mesh(rbox([3.1, 2.3, 2.3][i], 0.92, 0.36, 0.17, 6), mat.gloss(i ? PAL.white : PAL.black))); const l = text3(w, mat.flat(i ? PAL.black : PAL.white), { size: 0.33, set: "text" }); l.position.z = 0.2; g.add(l);
    g.position.set([-2.75, 0.2, 2.75][i], -1.35, 0); face.add(g); return g;
  });

  // ---- YouTube
  const Y = player(), yk = blocks.find((b) => b.k && b.k.ch === "Y"); scene.add(Y);
  const cards = cardStream({ from: 6.24, to: 8, passes: [[7.08, 2.45], [7.28, 0.62], [7.44, 3.3], [7.6, 1.2], [7.76, -0.16], [7.92, 2.0], [8.06, 0.4]] }); scene.add(cards);

  const HIT = 0.0, CITY = 1.15, KEY = 2.72, VID = 5.12, look = new THREE.Vector3();
  const typed = [...("See you t")], tt = (i) => 3.45 + i * 0.12;
  function update(t, now) {
    // the pin lands and the arena lights come on
    tint(floor.userData.floor.color, "#1B1113", PAL.brick, seg(t, HIT, HIT + 0.22, E.out2)); tint(floor.userData.lines.color, "#4A424D", PAL.white, seg(t, HIT, HIT + 0.22, E.out2));
    tint(scene.background, PAL.black, PAL.white, seg(t, HIT, HIT + 0.22, E.out2));
    const cu = seg(t, 1.05, 1.75, E.io3);                  // front view -> model-city view
    const kv = seg(t, KEY, KEY + 0.75, E.io3);             // city view -> over the keyboard
    const vv = seg(t, VID - 0.05, VID + 0.65, E.io3);      // keyboard -> front on the player
    const lit = seg(t, HIT, HIT + 0.2); rig.key.intensity = 0.4 + mix(1.9, 1.25, cu * (1 - vv)) * lit; rig.hemi.intensity = 0.1 + mix(0.85, 0.45, cu * (1 - vv)) * lit; scene.environmentIntensity = 0.35 + mix(0.6, 0.32, cu * (1 - vv)) * lit;
    const pos = [mix(mix(mix(0, 14.5, cu), 0, kv), 0, vv), mix(mix(mix(4.4, 36, cu), 31.5, kv), 2.1, vv), mix(mix(mix(35, 25.5, cu), 27, kv), 33.8, vv)];
    const tgt = [mix(mix(mix(0, 0.2, cu), -0.05, kv), 0, vv), mix(mix(mix(3.7, 0, cu), 0, kv), 2.1, vv), mix(mix(mix(0, 0.2, cu), -1.7, kv), 0, vv)];
    const [a, b] = shake(t, HIT, 0.5, 0.5);
    cam.position.set(pos[0] + a + 0.8 * seg(t, 1.6, 2.7) * (1 - kv), pos[1] + b, pos[2]); cam.lookAt(look.set(tgt[0] + a, tgt[1] + b, tgt[2]));
    slab.visible = t > CITY - 0.1 && t < KEY + 0.6;
    slab.scale.set(kf(t, [CITY - 0.1, 0.05], [CITY + 0.5, 1, E.outX], [KEY, 1], [KEY + 0.4, 0.8, E.in3]), 1, kf(t, [CITY - 0.1, 0.05], [CITY + 0.5, 1, E.outX], [KEY, 1], [KEY + 0.4, 0.3, E.in3]));
    // the pin: heavy, sure, lands on its point, then rides the route like it has done this for years
    const ride = seg(t, 1.75, 2.75, E.io2), at = cp.getPointAt(Math.min(0.999, ride));
    const hop = seg(t, 1.2, 1.7, E.io3);
    P.position.set(mix(0, mix(path[0][0], at.x, clamp(ride * 50)), hop), 2.4 * Math.sin(Math.PI * hop) + (hop >= 1 ? 0.15 : 0), mix(0, ride > 0 ? at.z : path[0][1], hop));
    const [sx, sy] = squash(t, HIT, 0.26), out = kf(t, [KEY - 0.05, 1], [KEY + 0.25, 0.001, E.in3]);
    const ps = mix(1.22, 1.0, hop) * out; P.scale.set(ps * sx, ps * sy, ps * sx); P.rotation.z = ring(t, HIT + 0.3, 0.12, 1.6, 2.6); P.rotation.y = mix(0, 0.42, cu); P.visible = out > 0.01; P.rotation.x = 0.1 * speak(P, "maps", now);
    wave.userData.run(t, HIT, 0.7, 0.6, 9); dust.userData.run(t, HIT, [0, 0.2, 0]);
    // the wheel of years
    const spin = kf(t, [0.3, 0], [0.5, -0.16, E.out2], [1.12, 4 * 0.72 + 0.1, E.io3], [1.3, 4 * 0.72, E.out2]);
    // the years go dim as the wheel spins (white numbers rushing by would strobe) and only the one it lands on lights up
    yearInk.color.set(PAL.white).multiplyScalar(mix(1, 0.085, seg(t, 0.44, 0.6))); landInk.color.set(PAL.white).multiplyScalar(mix(0.085, 1, seg(t, 1.04, 1.2)));
    wheel.rotation.x = spin; wheel.visible = t > HIT + 0.02 && t < 2.3;
    wheel.position.set(0, kf(t, [HIT, 6.15], [1.4, 6.15], [1.95, 24, E.in3]), -7.5);
    // buildings rise from the middle out, then become keys
    blocks.forEach((q) => {
      const rise = spring(t, CITY + 0.05 + q.d * 0.05, 1.7, 0.62), m = q.m;
      if (q.k) {
        const p = seg(t, KEY + 0.012 * q.i, KEY + 0.62 + 0.012 * q.i, E.io3), arc = Math.sin(Math.PI * p) * 1.6;
        const idx = typed.findIndex((c, i) => c.toUpperCase() === q.k.ch && t >= tt(i) - 0.05 && t < tt(i) + 0.12);
        const tp = Math.max(idx >= 0 ? Math.sin(Math.PI * clamp((t - tt(idx) + 0.05) / 0.17)) : 0, q.k.ch === " " ? 1.2 * loud("kb", now) : 0); // the space bar is its mouth
        const h = mix(Math.max(0.02, q.h * rise), 0.62, p), w = mix(q.bw, q.k.w, p), d = mix(q.bd, 0.86, p);
        if (q.k.ch === " ") tint(m.material.color, PAL.white, PAL.brick, seg(p, 0.3, 0.9));
        m.position.set(mix(q.x, q.k.kx, p), h / 2 + mix(0, 0.12, p) + arc - 0.2 * tp, mix(q.z, q.k.kz, p)); m.scale.set(w, h, d);
        const lift = q.k.ch === "Y" ? seg(t, VID - 0.12, VID + 0.02) : 0;
        const away = q.k.ch === "Y" ? 0 : seg(t, VID + 0.03 * hash(q.i), VID + 0.42 + 0.03 * hash(q.i), E.in2);
        m.position.y += lift * 0.5 - away * 9; m.position.x += away * q.k.kx * 1.2; m.position.z += away * q.k.kz * 1.6;
        m.visible = t > CITY && away < 1 && !(q.k.ch === "Y" && t >= VID);
        if (q.cap) { q.cap.position.set(m.position.x, m.position.y + h / 2 + 0.008, m.position.z); q.cap.visible = m.visible && p > 0.9; q.cap.children[0].children[0].material.opacity = seg(p, 0.9, 1); }
      } else {
        const sink = seg(t, KEY - 0.05, KEY + 0.4, E.in2), h = Math.max(0.02, q.h * rise * (1 - sink));
        m.position.set(q.x, h / 2 - sink * 0.6, q.z); m.scale.set(q.bw, h, q.bd); m.visible = t > CITY && sink < 1;
      }
    });
    const bk = seg(t, KEY + 0.1, KEY + 0.6, E.out3), bo = seg(t, VID, VID + 0.4, E.in2);
    base.visible = bk > 0 && bo < 1; base.scale.set(bk, 1, mix(0.2, 1, bk)); base.position.set(-0.05, -0.02 - bo * 9 + 0.05 * ring(t, KEY + 0.65, 1, 3, 6), 0);
    // route and traffic
    const rp = seg(t, 1.55, 2.6, E.io2) * (1 - seg(t, KEY - 0.1, KEY + 0.2)); route.visible = rp > 0; tube.setDrawRange(0, Math.floor((total * rp) / 60) * 60);
    cars.forEach((c, i) => { const s = spring(t, CITY + 0.3 + i * 0.03, 2.4, 0.6) * (1 - seg(t, KEY - 0.1, KEY + 0.15)); c.visible = s > 0.01; c.scale.setScalar(Math.max(0.001, s)); c.position.set(-S, 0.02, c.userData.z - 0.16 * seg(t, 1.4, 2.8)); });
    // the field: you type, it finishes the sentence
    const f = spring(t, 3.12, 2.2, 0.62), fo = seg(t, VID - 0.12, VID + 0.18, E.in3);
    face.visible = f > 0.01 && fo < 1; face.position.set(-0.05, 3.1 + fo * 6, -5.6); face.quaternion.copy(cam.quaternion); face.scale.setScalar(Math.max(0.001, f) * 1.12);
    const letters = line.userData.letters; let nx = 0; const nonspace = [...("See you t")].map((c, i) => [c, i]).filter(([c]) => c !== " ");
    letters.forEach((l, i) => { l.visible = t >= tt(nonspace[i][1]); if (l.visible) nx = l.userData.x0 + l.userData.w / 2; });
    const pick = 4.82; done.visible = t >= pick; done.userData.letters.forEach((l, i) => { const q = seg(t, pick + i * 0.012, pick + 0.12 + i * 0.012, E.outX); l.scale.setScalar(Math.max(0.01, q)); });
    if (t >= pick) nx = line.userData.width + done.userData.width;
    caret.position.x = -3.85 + nx + 0.12; caret.visible = Math.floor(t * 4) % 2 === 0 || t > pick;
    chips.forEach((c, i) => { const s = spring(t, 4.5 + i * 0.06, 2.6, 0.5); c.scale.setScalar(Math.max(0.001, s) * (i === 0 ? 1 + 0.12 * Math.sin(Math.PI * seg(t, pick - 0.08, pick + 0.16)) : 1)); });
    // the Y key rises, turns over and opens into the player
    const v = seg(t, VID, VID + 0.62, E.ioX), kx = yk.k.kx, kz = yk.k.kz, big = kf(t, [VID, 0.2], [VID + 0.62, 1.78, E.ioX], [6.3, 1.66, E.io2], [8, 1.5, E.io2]);
    tint(Y.children[0].material.color, PAL.white, PAL.black, seg(t, VID + 0.02, VID + 0.24));
    Y.visible = t >= VID; Y.position.set(mix(kx, 0, v), mix(1.1, 2.55, v) + 2.2 * Math.sin(Math.PI * v), mix(kz, 0, v)); Y.rotation.set(mix(-Math.PI / 2, 0, v), 0, 0);
    const pump = ytTalk(Y, t, VID + 0.6, 7.75); Y.scale.setScalar(big * (1 + 0.035 * pump)); speak(Y, "yt", now);
    Y.userData.setProgress(kf(t, [VID + 0.5, 0.02], [7.9, 0.97]));
    // recommendations multiply round the player
    cards.userData.run(t, cam);
  }
  return { scene, cam, update, blur: (t) => (t < 0.32 || (t > 0.5 && t < 1.12) || (t > VID && t < VID + 0.65)) ? 8 : (t > KEY && t < KEY + 0.75) ? 5 : t > 6 ? 8 : 1 };
}
