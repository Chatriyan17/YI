// The test: a blank slide as big as a wall, seven commands, one thing each. Then a zero as big as the wall, and a sunset nobody asked for.
import { THREE, PAL, E, seg, mix, kf, actor, face, pop, jolt, drop, hop, ring, shock, burst, size, stamp, mesh, group, rbox, mat, card, decal, print, blob } from "./lib.js";
import * as O from "./objects.js";
import { block } from "./props.js";
import { CUE } from "./script.js";

const A = [84, 0, -82], Z = [108, 0, -82], SW = 7.2, SH = 4.05, CX = -0.35, CY = 3.66, CZ = -1; // the slide: how big, and where its middle is
const WORDS = ["LAYOUT", "BOX", "DRAG", "COLOUR", "TEXT", "SIZE", "LINE IT UP"], K = 0.53, PW = 3.7, PH = 0.8;
const LEFT = -3.15, TOP = 0.62, BIG = [5.5, 2.15], SMALL = [0.95, 0.62], OFF = [0.8, -0.08, -0.04]; // the rectangle: where it belongs, large, small, and how far off it is before it's lined up
/** a sunset in its own colours, and a sun that can go down behind the sea. Origin in the middle */
function sunset(w, h) {
  const hz = 0.6, sky = (x) => { const g = x.createLinearGradient(0, 0, 0, h * hz); g.addColorStop(0, "#5B3A7E"); g.addColorStop(0.45, "#D65A6C"); g.addColorStop(0.8, "#F59A52"); g.addColorStop(1, "#FBC86A"); x.fillStyle = g; x.fillRect(0, 0, w, h); };
  const palm = (x, px, py, s, q) => { x.save(); x.translate(px, py); x.scale(s * q, s); x.fillStyle = x.strokeStyle = "#22131F"; x.lineCap = "round"; x.lineWidth = 0.16; x.beginPath(); x.moveTo(0, 0.4); x.quadraticCurveTo(0.12, -1.3, 0.62, -2.3); x.stroke(); [[-1.15, 0.15], [-0.95, -0.55], [-0.2, -0.85], [0.65, -0.7], [1.15, -0.1], [0.85, 0.6]].forEach(([a, b]) => { x.beginPath(); x.moveTo(0.62, -2.3); x.quadraticCurveTo(0.62 + a * 0.5, -2.3 + b * 0.5 - 0.5, 0.62 + a, -2.3 + b + 0.12); x.quadraticCurveTo(0.62 + a * 0.45, -2.3 + b * 0.5 - 0.12, 0.62, -2.3); x.fill(); }); x.restore(); };
  const front = decal(w, h, (x) => { const y = h * hz, g = x.createLinearGradient(0, y, 0, h); g.addColorStop(0, "#C65568"); g.addColorStop(1, "#43264F"); x.fillStyle = g; x.fillRect(0, y, w, h - y); x.fillStyle = "#FBC86A"; [[1.5, 0.14], [1.15, 0.42], [1.3, 0.7], [0.8, 0.98], [0.5, 1.24]].forEach(([l, d]) => { x.beginPath(); x.roundRect(w / 2 - l / 2, y + d, l, 0.09, 0.045); x.fill(); }); palm(x, 0.55, h + 0.1, 1.15, 1); palm(x, w - 0.6, h + 0.15, 0.95, -1); });
  const back = card(w, h, 0.2, (x) => sky(x), { edge: 0.1, rim: 0.0001, gap: 0.0001, depth: 0.3 }), sun = mesh(new THREE.CircleGeometry(0.95, 56), mat.flat("#FFE9A8")); front.position.z = 0.05; sun.position.z = 0.03; front.renderOrder = 3; sun.renderOrder = 2;
  const g = group(back, sun, front); g.userData = { low(p) { sun.position.y = mix(0.75, -1.25, p); } }; return g;
}
const big = (t, k) => (x, w, h) => { x.fillStyle = PAL.black; x.beginPath(); x.roundRect(0, 0, w, h, 0.12); x.fill(); print(x, t, w / 2, h / 2 + k / 2, k, { set: "head" }); };
const dashed = (w, h) => decal(w, h, (x) => { x.strokeStyle = "#A8999F"; x.lineWidth = 0.05; x.setLineDash([0.2, 0.13]); x.strokeRect(0.05, 0.05, w - 0.1, h - 0.1); });
export function wall(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, SLIDE, PP, HITS, DONE, WAVE, COIN, ASK, FLY, ZERO, TOLD, BACK, G, SUN, HOST, FLICK, OUT } = CUE.wall, SNAP = HITS[6] + 0.42;
  // ---- the slide and everything the commands do to it
  const paper = card(SW, SH, 0.16, null, { edge: 0.1, rim: 0.0001, gap: 0.0001, depth: 0.28 }), wallG = add(group(paper, ...[-2.5, 2.5].map((x) => mesh(rbox(0.3, 1.65, 0.3, 0.05, 2), mat.black(), { x, y: -2.83, z: -0.14 })))), wsh = add(blob(9, 2.2, 0.4)); wallG.userData = {};
  const S = new THREE.Group(); wallG.add(S); S.position.z = 0.03;
  const dh = dashed(6.5, 0.86), db = dashed(6.5, 2.5), title = decal(3.4, 0.7, (x) => print(x, "MY SLIDE", 0.02, 0.56, 0.44, { set: "head", align: "left", color: PAL.black }), { ppu: 200 }); dh.position.set(0, 1.37, 0); db.position.set(0, -0.48, 0); title.position.set(LEFT + 1.7, 1.37, 0.01); S.add(dh, db, title);
  const R = new THREE.Group(), line = mesh(rbox(1, 1, 0.12, 0.0001, 1), mat.flat(PAL.black)), body = mesh(new THREE.PlaneGeometry(1, 1), mat.flat(PAL.white)), fill = mesh(new THREE.PlaneGeometry(1, 1), mat.flat(PAL.lav)), hello = decal(5.3, 1.5, (x) => print(x, "HELLO", 2.65, 1.24, 0.98, { set: "head", color: PAL.black }), { ppu: 200 }); R.add(line, body, fill, hello); S.add(R); line.position.z = 0.06; body.position.z = 0.125; fill.position.z = 0.13; hello.position.z = 0.14; [dh, db, title].forEach((o, i) => { o.renderOrder = 2 + i; }); hello.renderOrder = 5;
  const pour = mesh(rbox(0.5, 1, 0.12, 0.06, 3), mat.flat(PAL.lav)), guide = mesh(new THREE.PlaneGeometry(0.06, SH - 0.2), mat.flat(PAL.brick)); S.add(pour, guide); pour.position.z = 0.24; guide.position.set(LEFT, 0, 0.2);
  // ---- the seven blocks, the cast, the zero, the sunset
  const blocks = WORDS.map((t) => add(block(t, { w: PW, h: PH, d: 1.5, big: 0.54 }))), bsh = add(blob(5.2, 1.8, 0.4)), s1 = HITS.map(() => add(shock(PAL.white))), ok = add(O.badge("check", 0.5));
  const ppt = actor(add, O.powerpoint(), { k: 0.42, sh: 2 }), coin = add(O.coin()), csh = add(blob(1.9, 0.8, 0.36)), pc = actor(add, O.computer(), { k: 0.44, sh: 2.5 }), p2 = actor(add, O.computer({ zero: big("0", 1.25), told: big("AS TOLD", 0.42) }), { k: 0.56, sh: 2.7 }), g = actor(add, O.chatgpt(), { k: 0.43, sh: 2.4 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  const zero = add(O.standing("0", 4.2, { depth: 1.1, bevel: 0.1 })), zsh = add(blob(5.4, 2.4, 0.42)), z1 = add(shock(PAL.white)), z2 = add(burst(26, 14, { size: 0.2, speed: 9, up: 4, colors: [PAL.white, PAL.black] })), sun = add(sunset(SW + 0.3, SH + 0.2)), s2 = add(shock(PAL.white, { flat: false }));
  const at = (x, y = 0, z = 0) => [A[0] + x, y, A[2] + z], slot = (i) => [CX + 0.5 + (i === 6 ? 0 : i % 2 ? 1.0 : -1.0), 0.43 * Math.floor(i / 2), 0.7];
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[SLIDE, 0.6], ...HITS.map((t) => [t, 0.42]), [ZERO, 0.7], [SUN, 0.45], [FLICK, 0.4]], quick: [[ZERO - 0.1, ZERO + 0.04, 4], [FLICK, FLICK + 0.3, 3]],
    views: [
      [IN + 0.42, { look: at(CX, 3.3), d: 33, yaw: 0.2, pitch: 0.02 }, E.io4], [HITS[0] - 0.1, { look: at(0, 3.0), d: 36.5, yaw: 0.1, pitch: 0.07 }, E.sine], [HITS[3], { look: at(0, 3.0), d: 35.5, yaw: -0.02, pitch: 0.08 }, E.sine], [DONE, { look: at(0, 3.0), d: 36, yaw: -0.12, pitch: 0.08 }, E.sine],
      [COIN, { look: at(0, 2.85), d: 34.5, yaw: -0.02, pitch: 0.08 }, E.io2], [FLY, { look: at(0, 2.85), d: 33.5, yaw: 0.06, pitch: 0.08 }, E.sine],
      [FLY + 0.4, { look: [Z[0], 2.25, Z[2]], d: 33, yaw: -0.16, pitch: 0.06 }, E.io4], [BACK, { look: [Z[0], 2.25, Z[2]], d: 31, yaw: 0.06, pitch: 0.08 }, E.sine],
      [BACK + 0.42, { look: at(0, 3.0), d: 36, yaw: 0.12, pitch: 0.07 }, E.io4], [SUN + 0.1, { look: at(0, 3.0), d: 35.5, yaw: 0.02, pitch: 0.07 }, E.sine], [HOST, { look: at(0, 3.0), d: 34.6, yaw: 0, pitch: 0.07 }, E.lin], [OUT, { look: at(0, 3.0), d: 36, yaw: -0.1, pitch: 0.08 }, E.sine],
    ],
    update(T) {
      const go = 8 * seg(T, OUT - 0.18, OUT + 0.08, E.in3), hits = (h, dur) => HITS.reduce((v, t) => v + jolt(T, t, h, dur), 0), first = T < FLY + 0.2, H = HITS, away = T > FLY + 0.28 && T < BACK + 0.1;
      // the slide falls into place, and every command lets it tremble
      const d = drop(T, SLIDE, 9, { fall: 0.3, bounce: 0.12, amp: 0.05 }); wallG.visible = wsh.visible = T > SLIDE - 0.3 && !away; wallG.position.set(A[0] + CX, CY + d.y - go, A[2] + CZ); wallG.rotation.set(0, 0, ring(T, SLIDE, 0.02, 2.4, 5) + H.reduce((v, t, i) => v + ring(T, t, i % 2 ? 0.012 : -0.012, 3, 8), 0) + ring(T, SUN, 0.03, 2.4, 5) + ring(T, FLICK, -0.02, 3, 6)); wsh.position.set(A[0] + CX, 0.012, A[2] + CZ - 0.2); wsh.userData.lift(d.y + go);
      const lay = pop(T, H[0] + 0.08, 1e9, 0.3); [dh, db, title].forEach((o) => { size(o, lay); }); db.material.opacity = 1 - seg(T, H[2] + 0.1, H[2] + 0.5); dh.material.opacity = 1 - seg(T, SNAP, SNAP + 0.3); title.material.opacity = mix(0.4, 1, seg(T, SNAP, SNAP + 0.2));
      const p = seg(T, H[2] + 0.08, H[2] + 0.55, E.io3), w = mix(SMALL[0], BIG[0], p), h = mix(SMALL[1], BIG[1], p), snap = seg(T, SNAP - 0.16, SNAP, E.in3), kick = ring(T, SNAP, 0.07, 5, 10), b = pop(T, H[1] + 0.08, 1e9, 0.3), x0 = LEFT + OFF[0] * (1 - snap) - kick, y0 = TOP + OFF[1] * (1 - snap);
      size(R, b); R.position.set(x0 + w / 2, y0 - h / 2, 0); R.rotation.z = OFF[2] * (1 - snap); line.scale.set(w + 0.14, h + 0.14, 1); body.scale.set(w, h, 1);
      const f = seg(T, H[3] + 0.16, H[3] + 0.62, E.io2); fill.visible = f > 0.002; fill.scale.set(w, Math.max(0.002, h * f), 1); fill.position.y = -h / 2 + (h * f) / 2; const p0 = seg(T, H[3] + 0.02, H[3] + 0.16, E.in2), p1 = seg(T, H[3] + 0.46, H[3] + 0.66, E.in2), y1 = SH / 2, y2 = y0 - h + 0.15; pour.visible = p0 > 0 && p1 < 1; { const a = mix(y1, y2, p1), c = mix(y1, y2, p0); pour.scale.y = Math.max(0.01, a - c); pour.position.set(x0 + w / 2, (a + c) / 2, 0.24); }
      size(hello, pop(T, H[4] + 0.1, 1e9, 0.24) * mix(0.3, 1, seg(T, H[5] + 0.08, H[5] + 0.4, E.back(2.6)))); guide.visible = T > H[6] + 0.08 && T < SNAP + 0.55; guide.scale.y = Math.max(0.01, seg(T, H[6] + 0.08, H[6] + 0.26, E.out3) * (1 - seg(T, SNAP + 0.35, SNAP + 0.55, E.in2)));
      size(ok, pop(T, SNAP + 0.08, WAVE + 0.2)); ok.position.set(A[0] + CX + SW / 2 - 0.5, CY + SH / 2 - 0.55, A[2] + 0.2); face(ok, cam);
      // each block slams down in front, then climbs onto the pile when the next one comes
      const sink = 8 * seg(T, FLY - 0.12, FLY + 0.1, E.in3); bsh.visible = T > H[0] && first && sink < 1; bsh.position.set(...at(CX + 0.5, 0.013, 0.9));
      blocks.forEach((o, i) => {
        const t = H[i], leave = i < 6 ? H[i + 1] - 0.34 : DONE - 0.1, on = T > t - 0.24 && first; o.visible = on; if (!on) return; const from = [CX + 0.5, 0.06, 3.0], q = slot(i); let s = 1, P, sq = 0, r = 0;
        if (T < leave) { const e = drop(T, t, 6, { fall: 0.24, bounce: 0.08, amp: 0.3 }); P = [from[0], from[1] + e.y, from[2]]; sq = e.s; } else { const e = hop(T, leave, leave + 0.28, from, q, 0.7); P = [e.x, e.y, e.z]; s = mix(1, K, seg(T, leave, leave + 0.28)); sq = e.s * 0.5; r = i % 2 ? -0.02 : 0.02; }
        const wv = jolt(T, WAVE + 0.09 * i, 0.5, 0.34) + jolt(T, COIN + 0.02 * i, 0.12); o.position.set(...at(P[0], P[1] + wv - sink, P[2])); o.scale.set(s * (1 - 0.3 * sq), s * (1 + sq), s); o.rotation.set(0, r, 0);
      });
      s1.forEach((s, i) => { s.position.set(...at(CX + 0.5, 0.03, 3.0)); s.userData.run(T, H[i], { from: 1.6, to: 4.6, dur: 0.5 }); });
      // PowerPoint calls them out, proud
      if (ppt.show(T > PP - 0.28 && !away)) { ppt.drop(T, PP, at(-3.12, 0, 0.8), 6); ppt.o.position.y += hits(0.14, 0.24) - go - (first ? sink : 0); ppt.o.rotation.set(0, 0.14 + 0.05 * Math.sin(T * 1.8), 0.04 * Math.sin(T * 2.6) + 0.1 * seg(T, SUN, SUN + 0.2)); ppt.u.talk(T, 1); if (sink + go > 1) ppt.s.visible = false; }
      // the zero
      const z = drop(T, ZERO, 9, { fall: 0.3, bounce: 0.1, amp: 0.12 }), zg = 8 * seg(T, BACK - 0.14, BACK + 0.1, E.in3), zon = T > ZERO - 0.3 && T < BACK + 0.12; zero.visible = zon; zsh.visible = zon && zg < 1; zero.position.set(Z[0] - 1.25, z.y - zg, Z[2]); zero.scale.set(1 - z.s * 0.4, 1 + z.s, 1); zero.rotation.y = 0.1 * Math.sin(T * 1.4) + 0.12; zsh.position.set(Z[0] - 1.25, 0.012, Z[2] + 0.2); zsh.userData.lift(z.y); z1.position.set(Z[0] - 1.25, 0.03, Z[2]); z1.userData.run(T, ZERO, { from: 1.5, to: 7 }); z2.userData.run(T, ZERO, [Z[0] - 1.25, 0.2, Z[2] + 1]); if (!zon) z1.visible = z2.visible = false;
      if (p2.show(T > FLY && T < BACK + 0.12)) { p2.at(Z[0] + 1.55, jolt(T, ZERO, 0.6, 0.4) + jolt(T, TOLD, 0.3) - zg, Z[2] + 0.6).sway(T, -0.2); p2.u.show(T > TOLD ? "told" : T > ZERO ? "zero" : "idle"); p2.u.talk(T, 1); if (zg > 1) p2.s.visible = false; }
      if (pc.show(T > BACK)) { pc.at(...at(1.12, jolt(T, SUN, 0.3) - go, 1.0)); pc.o.rotation.set(0, -0.12, 0.02 * Math.sin(T * 2) + 0.06 * seg(T, SUN + 0.3, SUN + 0.6)); pc.u.show("idle"); if (go > 1) pc.s.visible = false; }
      pc.u.talk(T, 1);
      // ChatGPT means well: a sunset, over everything. Then nobody says a word, only the sun goes down
      g.drop(T, G, at(-0.4, 0, 1.0), 7); g.o.position.y += jolt(T, SUN, 0.4) - go; g.o.rotation.set(0, 0.1 * Math.sin(T * 1.7) * (1 - seg(T, SUN + 0.2, SUN + 0.3)) + 0.18, -0.16 * seg(T, FLICK, FLICK + 0.14, E.out3)); g.u.talk(T, 1); g.u.turn(T, [G + 0.3, SUN]); if (go > 1) g.s.visible = false;
      const si = seg(T, SUN - 0.5, SUN, E.in2), off = seg(T, FLICK, FLICK + 0.75), son = si > 0 && off < 1; sun.visible = son; if (son) { sun.position.set(A[0] + CX + 11 * (1 - si) + 13 * off + 0.12 * Math.exp(-7 * Math.max(0, T - SUN)) * Math.sin(20 * Math.max(0, T - SUN)), CY + 0.02 + 5 * off * (1 - off) - 4 * off * off, A[2] + CZ + 0.45 + 2 * off); sun.rotation.set(0, 0.5 * off, 0.025 - 1.5 * off); sun.userData.low(seg(T, SUN + 0.15, FLICK + 0.1, E.io2)); }
      // the host
      if (T < FLY + 0.1) { const q = drop(T, COIN, 6, { fall: 0.28 }), v = T > COIN - 0.28 && sink < 7; coin.visible = v; csh.visible = false; coin.scale.setScalar(0.42); coin.position.set(...at(CX + 0.5, 1.72 + 0.82 + q.y - sink, 0.75)); coin.rotation.set(0, Math.PI * 2 * (1 - seg(T, COIN, COIN + 0.5, E.out3)) + 0.1 * Math.sin(T * 2), 0.1 * Math.sin(T * 3) + 0.12 * seg(T, ASK, ASK + 0.2)); }
      else { const v = T > HOST - 0.1; coin.visible = csh.visible = v; const a = hop(T, HOST - 0.1, HOST + 0.35, at(-6, 0.68, 1.4), at(-1.78, 0.68, 1.4), 1.6), c = kf(T, [FLICK - 0.24, 0], [FLICK, 1, E.in2], [FLICK + 0.1, 1], [FLICK + 0.45, 0, E.io2]), t = at(CX - 1.9, 3.5, 1.0); coin.scale.setScalar(mix(0.33, 0.5, c)); coin.position.set(mix(a.x, t[0], c), mix(a.y, t[1], c) - go, mix(a.z, t[2], c)); coin.rotation.set(0, Math.PI * 4 * (1 - seg(T, HOST - 0.1, HOST + 0.4, E.out2)) + Math.PI * 2 * seg(T, FLICK - 0.24, FLICK + 0.3) + 0.1 * Math.sin(T * 2), -0.3 * c); csh.position.set(a.x, 0.013, a.z); csh.userData.lift(4 * c); if (go > 1) csh.visible = false; }
      coin.userData.talk(T, 1); s2.position.set(...at(CX - 1.2, 3.5, 0.4)); s2.userData.run(T, FLICK, { from: 0.6, to: 3.2 });
      // you: at the edge, then pulling the corner, pushing it straight, sitting in the zero, watching the sun
      const home = at(2.7, 0, 1.6), corner = [A[0] + CX + x0 + w + 0.5, CY + y0 - h - 0.95, A[2] + 0.5], push = [A[0] + CX + x0 + w + 0.55, CY + y0 - h * 0.5 - 0.95, A[2] + 0.5]; you.show(true);
      if (away) { const e = hop(T, ZERO + 0.12, ZERO + 0.52, [Z[0] + 3.6, 0, Z[2] + 2.5], [Z[0] - 0.95, 1.05, Z[2] + 0.15], 2.6); you.at(e.x, e.y - zg, e.z, e.s); you.s.visible = false; }
      else { const a = seg(T, H[2] - 0.3, H[2] - 0.02, E.io2) * (1 - seg(T, H[2] + 0.62, H[2] + 0.9, E.io2)), c = seg(T, H[6] - 0.05, H[6] + 0.2, E.io2) * (1 - seg(T, SNAP + 0.2, SNAP + 0.5, E.io2)); let P = home.map((v, i) => mix(mix(v, corner[i], a), push[i], c)); P[1] += (a + c < 0.01 ? hits(0.2, 0.26) : 0) + jolt(T, SUN, 0.5) - go - (first ? sink : 0); if (T < IN + 0.5) P[0] += 4 * (1 - seg(T, IN + 0.1, IN + 0.5, E.out3)); you.at(...P); if (a + c > 0.02 || go + (first ? sink : 0) > 1) you.s.visible = false; }
      you.u.pose(0, 0.07 * Math.sin(T * 5) * (T > SUN + 0.2 && T < HOST ? 0.2 : 1) + 0.22 * seg(T, SUN + 0.5, SUN + 0.75, E.io2) * (1 - seg(T, FLICK, FLICK + 0.15))); face(you.o, cam);
    },
  };
}
