/* The Design for AI cast: object characters with faces, noodle arms, gloves and legs.
   They take the same acting commands as the human figure in engine.js (a.rasa, a.toleh, a.tunjuk, a.lompat …).
   Own designs with name tags; never the official logos. Local units: feet at y 0, y up is negative. */
const F = 1200;                 /* stage floor in world pixels */
const TEAM = { old: '#FFB627', ai: '#3FE0C5', host: '#FF6FB0' };
const CAST = {};

/* a gloved hand from the engine's five-finger poses */
function glove(w, ang, flip, nA, nB, kk, k, col, dark) {
  const A = HP[nA], B = HP[nB], c = cos(ang), q = sin(ang), m = (a, b, s = 1) => a.map((v, n) => lerp(v, b[n], kk) * (n % 2 ? s : 1)), pt = (x, y) => [w[0] + (c * x - q * y) * k, w[1] + (q * x + c * y) * k];
  const p = m(A.p, B.p, flip), L = [pt(2, 17), pt(2, -17)]; for (let i = 0; i < p.length; i += 2) L.push(pt(p[i], p[i + 1]));
  const Q = smooth(L), rf = m(A.rf, B.rf), rj = m(A.rj, B.rj); line(Q, dark, 7); fill(Q, col);
  for (const i of (kk > .5 ? B : A).u) { const a = i > 3 ? m(A.j, B.j, flip) : m(A.f[i], B.f[i], flip), r = i > 3 ? rj : rf, J = jari([0, 1, 2, 3].map(z => pt(a[z * 2], a[z * 2 + 1])), r[0] * k, r[1] * k); line(J, dark, 6); fill(J, col); }
  ctx.save(); ctx.clip(Q); fill(ell(...pt(26, 0), 20 * k, 17 * k), col); ctx.restore();
  fill(ell(...pt(0, 0), 13 * k, 24 * k, ang), dark); fill(ell(...pt(-1, 0), 10 * k, 20 * k, ang), col);
}

/* eyes, brows and mouth shared by every object character */
function face(o, g, t) {
  const fx = o.yaw * 46, fy = o.pitch * 26 + (g.fy || 0), k = g.fs || 1, gap = g.gap || 56, ink = g.ink || '#1C1236', lidC = g.lid;
  ctx.save(); ctx.translate(fx, fy); ctx.scale(k, k);
  if (g.blush) { ctx.globalAlpha = .55; for (const z of [-1, 1]) fill(ell(z * (gap + 38), 50, 24, 15), g.blush); ctx.globalAlpha = 1; }
  for (const z of [-1, 1]) {
    const sx = 1 - max(0, z * o.yaw) * .22, rx = 33 * o.eye * sx, ry = 40 * o.eye; ctx.save(); ctx.translate(z * gap, -8);
    if (o.lid > .9) { const b = o.happy > .5 ? -17 : 13; line(new Path2D(`M${-27 * sx},${b < 0 ? 5 : -4} Q0,${b * 1.7} ${27 * sx},${b < 0 ? 5 : -4}`), ink, 9); ctx.restore(); continue; }
    const E0 = ell(0, 0, rx, ry); if (g.rim) line(E0, g.rim, 7); fill(E0, '#FFFDF6'); ctx.save(); ctx.clip(E0);
    const pr = 17 * o.pup; fill(ell(o.lx * 14 * sx, o.ly * 17, pr * sx, pr * 1.1), ink); fill(ell(o.lx * 14 * sx + 6, o.ly * 17 - 7, 5.5 * o.pup), '#FFF');
    if (o.lid > .02) { const y = -ry + ry * 2 * o.lid; fill(rr(-60, -130, 120, 130 + y, 0), lidC); line(new Path2D(`M-60,${y} L60,${y}`), ink, 7); }
    if (o.happy > .05) fill(ell(0, ry - o.happy * ry * .8 + 60, 70, 62), lidC); ctx.restore(); ctx.restore();
  }
  for (const z of [-1, 1]) at(z * (gap + 2), -68 - o.brow * 21, -z * o.browT * .42, 1, () => { const P = new Path2D(); P.moveTo(-32, 6); P.quadraticCurveTo(0, -11 - o.brow * 5, 32, 6); line(P, g.browC || ink, g.browW || 13); });
  const mY = g.my || 66;
  if (g.nose) g.nose(o, t);
  if (g.mouth) g.mouth(o, t, mY); else at(0, mY, 0, 1, () => {
    const w = o.mw * 1.05, op = o.mo, z = o.ms, P = new Path2D();
    if (op < 4) { P.moveTo(-w, -z * .7); P.bezierCurveTo(-w * .5, z, w * .5, z, w, -z * .7); line(P, ink, 9); return; }
    const up = -z * .2 - op * .16; P.moveTo(-w, -z * .7); P.bezierCurveTo(-w * .7, up, w * .7, up, w, -z * .7); P.bezierCurveTo(w * 1.08, op * 1.18, -w * 1.08, op * 1.18, -w, -z * .7); P.closePath(); fill(P, '#4A0D2C');
    ctx.save(); ctx.clip(P); fill(ell(0, op * 1.12, w * .62, op * .42), '#F0657A'); const Q = new Path2D(); Q.moveTo(-w, -z * .7); Q.bezierCurveTo(-w * .7, up, w * .7, up, w, -z * .7); line(Q, '#FFFDF6', min(26, op * .3)); ctx.restore();
  });
  ctx.restore();
}

/* look: { hw, hh half width and height of the body, legs, limb colour, body(o,t), face } · act2: place after the cut */
function mascot(name, { x: x0, s: s0 = 1, benih = 1, look, awal = {}, act2, cut = 1e9, main }) {
  const { hw, hh, legs = 88, sho = 6 } = look, a = sutradara({ gx: 112, gy: 128, jangkau: 176 }), D = a.D, REACH = 186; main(a);
  for (const f of [1, -1]) D.pose[f].sort((p, q) => p[0] - q[0]);
  const k = D.k, c = (n, v, o) => C(awal[n] ?? v, k[n] || [], o);
  const wv = (s, t) => { for (const [p, q] of D.lambai[s]) if (t > p - .2 && t < q + .2) return seg(t, p - .2, p + .1) * (1 - seg(t, q - .1, q + .15)); return 0; };
  const talk = t => { for (const [p, q] of D.bicara) if (t > p && t < q) return min(1, (t - p) * 14, (q - t) * 14) * pow(max(0, sin(t * TAU * 4.4 + sin(t * 5.3) * 1.2)), .7) * (.45 + .55 * hash(floor(t * 4.4) + benih)); return 0; };
  const busy = t => { for (const [p, q] of D.bicara) if (t > p && t < q) return min(1, (t - p) * 5, (q - t) * 5); return 0; };
  const raw = bake(0, DUR, {
    px: c('px', x0, { f: 2.5, z: .72 }), lean: c('lean', 0, { f: 2.7, z: .42, add: t => wob(t, benih, .5) * .012 + busy(t) * wob(t, benih + 2, 1.6) * .035 }), tilt: c('tilt', 0, { f: 2.8, z: .46 }),
    sq: c('sq', 0, { f: 4, z: .3, add: t => sin(t * 2.3 + benih) * .012 + talk(t) * .03 }), hs: c('hs', 0, { f: 4.4, z: .32 }), naik: c('naik', 0, { f: 4.4, z: .5 }), hy: c('hy', 0, { f: 3.2, z: .42 }),
    yaw: c('yaw', 0, { f: 3.4, z: .55, add: t => busy(t) * wob(t, 5 + benih, .9) * .16 }), pitch: c('pitch', 0, { f: 3.4, z: .55, add: t => busy(t) * wob(t, 7, 1.9) * .14 }),
    lx: c('lx', 0, { f: 9, z: .85 }), ly: c('ly', 0, { f: 9, z: .85 }), lid: c('lid', .06, { f: 11, z: .8 }), happy: c('happy', 0, { f: 9, z: .8 }), eye: c('eye', 1, { f: 6, z: .4 }), pup: c('pup', 1, { f: 6, z: .45 }),
    brow: c('brow', 0, { f: 5.2, z: .42, add: t => talk(t) * .25 }), browT: c('browT', 0, { f: 5.2, z: .45 }), mw: c('mw', 40, { f: 6, z: .5, add: t => talk(t) * -7 }), mo: c('mo', 0, { f: 7, z: .55, add: t => talk(t) * 52 }), ms: c('ms', 8, { f: 5.5, z: .5 }),
    kaX: c('kaX', 112, { f: 3.4, z: .5, add: t => wv(1, t) * sin(t * 13) * 30 }), kaY: c('kaY', 128, { f: 3.4, z: .5, add: t => wob(t, benih + 6, .8) * 4 + busy(t) * wob(t, 3, 2.2) * 9 }),
    kiX: c('kiX', -112, { f: 3.4, z: .5, add: t => wv(-1, t) * sin(t * 13) * 30 }), kiY: c('kiY', 128, { f: 3.4, z: .5, add: t => wob(t, benih + 8, .8) * 4 + busy(t) * wob(t, 6, 2.1) * 9 }),
  }, (S, y, v, dt) => { follow(S, 'lag', clamp(-v.px * .0011 - v.lean * .16 - v.tilt * .1, -1.2, 1.2), 1.9, .2, dt); follow(S, 'bob', clamp(v.sq * .12, -.6, .6), 2.4, .22, dt); S.vx = v.px; });
  const blinks = []; for (let t = .9 + hash(benih) * 1.6, i = 0; t < DUR; i++, t += 2 + hash(benih * 7 + i) * 2.2) blinks.push(t); blinks.push(...D.kedip);
  const X = t => t >= cut && act2 ? act2.x : raw(t).px, FL = t => t >= cut && act2 ? act2.floor : F, SS = t => t >= cut && act2 ? act2.s : s0;
  const H = t => { let h = 0; for (const [t0, m, d] of D.lompat) { const q = (t - t0) / d; if (q > 0 && q < 1) h += 4 * m * q * (1 - q); } for (const [t0, t1, fn] of D.angkat) if (t > t0 && t < t1) h += max(0, fn(t)); return h; };
  let ct = NaN, co; const pose = t => { if (t === ct) return co; const o = raw(t); for (const b of blinks) { const q = abs(t - b); if (q < .075) o.lid = max(o.lid, 1 - q / .075 * .55); } o.lid = clamp(o.lid); if (t >= cut) o.vx = 0; ct = t; return co = o; };
  function arm(o, side, t) {
    const n = side > 0 ? 'ka' : 'ki', sx = side * (hw - 10), sy = sho, L = D.pose[side]; let i = 0; while (i < L.length - 1 && t >= L[i + 1][0]) i++;
    const nB = L[i][1], nA = i ? L[i - 1][1] : nB, oB = L[i][2] || {}, oA = i ? L[i - 1][2] || {} : oB, kk = seg(t, L[i][0], L[i][0] + .15, E.sine);
    let tx = o[n + 'X'] + side * (hw - 92), ty = o[n + 'Y'] + sy; const run = clamp(abs(o.vx) / 700); ty -= run * 40 * (1 + sin(o.px / 60 + side));
    const dx = tx - sx, dy = ty - sy, d = hypot(dx, dy) || 1; if (d > REACH) { tx = sx + dx * REACH / d; ty = sy + dy * REACH / d; }
    const P = limbPts(sx, sy, tx, ty, REACH * .52, REACH * .5, side * clamp((ty - sy) / 40 + .4, -1, 1), .72, 14), f0 = P.ang, up = side > 0 ? 0 : PI;
    const dirOf = (n, q) => q.ang !== undefined ? q.ang : n === 'buka' ? angMix(f0, -PI / 2, .5) + wv(side, t) * sin(t * 13 - .9) * .4 : n === 'jempol' ? angMix(f0, up, .86) : f0;
    const flip = (n, q) => q.fl || (n === 'santai' ? -side : side), fa = flip(nA, oA), fb = flip(nB, oB);
    return () => { line(smooth(P, false), look.limbG, 27); line(smooth(P, false), look.limb, 20); glove([tx, ty], angMix(dirOf(nA, oA), dirOf(nB, oB), kk), kk > .5 ? fb : fa, nA, nB, kk, .88, '#FFFFFF', '#B9B3DA'); };
  }
  const T = {
    X, H, pose, s: s0, get lantai() { return F; }, U: { kaki: legs, badan: hh * 2 }, D,
    /* world position of a point given in body units from the body's centre */
    point: (t, x, y) => { const o = pose(t), s = SS(t), r = o.lean + o.tilt * .5; return [X(t) + (cos(r) * x - sin(r) * (y - hh)) * s, FL(t) - H(t) * s + (-legs + o.naik * .45 + sin(r) * x + cos(r) * (y - hh)) * s]; },
    draw(t, { tag = true, shadow = true } = {}) {
      const o = pose(t), s = SS(t), h = H(t), x = X(t), fl = FL(t), sq = o.sq + o.hs * .5, run = clamp(abs(o.vx) / 260), ph = o.px / 44;
      if (shadow) { ctx.save(); ctx.globalAlpha *= .38 / (1 + h / 240); fill(ell(x, fl + 4, hw * .95 * s / (1 + h / 500), 20 * s), '#0D0626'); ctx.restore(); }
      at(x, fl - h * s, 0, s, () => {
        const hipY = -legs + o.naik * .45 + 14, air = h > 4, cr = cos(o.lean), body = fn => { ctx.save(); ctx.translate(0, -legs + o.naik * .45 + o.hy * .3); ctx.rotate(o.lean + o.tilt * .5); ctx.scale(1 / sqrt(1 + sq), 1 + sq); ctx.translate(0, -hh); fn(); ctx.restore(); };
        if (look.back) body(() => look.back(o, t));
        for (const f of [-1, 1]) { const q = ph + (f > 0 ? PI : 0), lx = f * (look.stance || 58), p = air ? [lx + f * 12, -22 + f * 8] : [lerp(lx, cos(q) * 62, run), -run * max(0, sin(q)) * 44 - 4], L = limbPts(lx * .72, hipY - 26, p[0], p[1] - 14, 52, 52, -(sign(o.vx) || f) * (run > .1 ? 1 : .5), .85, 10); line(smooth(L, false), look.limbG, 28); line(smooth(L, false), look.limb, 21);
          const m = run > .2 ? sign(o.vx) : f, B = smooth([[-24, -2], [-27, -20], [-12, -34], [14, -32], [42, -20], [46, -2]].map(([u, v]) => [p[0] + u * m, p[1] + v + 4]), true, .16); shade(B, look.shoe || '#FFFFFF', look.shoeG || '#B9B3DA', -5, -7); }
        body(() => { look.body(o, t); face(o, look.face, t); if (look.front) look.front(o, t); arm(o, -1, t)(); arm(o, 1, t)(); });
      });
      if (tag) nameTag(look.name, look.team, x, fl + 40, .92, seg(t, look.tagAt || 0, (look.tagAt || 0) + .3, E.back));
    },
  };
  return CAST[name] = T;
}
function nameTag(s, col, x, y, k, pop = 1) { if (pop <= .01) return; at(x, y, 0, k * pop, () => { ctx.font = `800 36px ${FONT}`; const w = ctx.measureText(s).width + 44; fill(rr(-w / 2, -27, w, 54, 27), '#160B38'); line(rr(-w / 2, -27, w, 54, 27), col, 5); text(s, 0, 3, 36, col); }); }

/* ---------- looks ---------- */
const cape = (hw, hh, c, d) => (o, t) => { const L = o.lag, w = (i, u) => (wob(t, i, 1.5) * 16 + sin(t * 5 + i) * 7) * u, up = o.bob * 60, P = smooth([[-hw * .62, -hh * .5], [-hw - 12 + L * 60, 0 + w(1, .5)], [-hw - 34 + L * 170, hh + 34 - up + w(2, 1)], [-hw * .5 + L * 190, hh + 74 - up + w(3, 1)], [0 + L * 190, hh + 50 - up + w(4, 1)], [hw * .5 + L * 190, hh + 74 - up + w(5, 1)], [hw + 34 + L * 170, hh + 34 - up + w(6, 1)], [hw + 12 + L * 60, w(7, .5)], [hw * .62, -hh * .5]]); shade(P, c, d, -26, -10); };
const bubble = (hw, hh, tail) => { const P = rr(-hw, -hh, hw * 2, hh * 2, 86), Q = new Path2D(); Q.moveTo(tail * hw * .72, hh - 40); Q.quadraticCurveTo(tail * hw * .8, hh + 26, tail * (hw + 24), hh + 44); Q.quadraticCurveTo(tail * hw * .4, hh + 40, tail * hw * .16, hh - 14); Q.closePath(); P.addPath(Q); return P; };
const chat = (tail, rim, rimG, base, baseG, name, blush, tagAt) => { const hw = 172, hh = 132; return { hw, hh, name, team: TEAM.ai, tagAt, limb: rim, limbG: rimG, shoe: '#FFFFFF', shoeG: '#BFD9E6', back: cape(hw, hh, rim, rimG),
  body: () => { const B = bubble(hw, hh, tail); line(B, rimG, 26); line(B, rim, 18); shade(B, base, baseG, -18, -16); fill(smooth([[-hw + 28, -30], [-hw + 36, -74], [-hw + 78, -106], [-hw + 60, -66]]), '#FFFFFF'); },
  face: { gap: 58, my: 62, lid: baseG, blush, fy: -4, rim: baseG } }; };
const LOOK = {
  chatgpt: chat(-1, '#18B695', '#0C7F6C', '#EAFFF8', '#B7EBDD', 'ChatGPT', '#7FE3C8', .1),
  claude: chat(1, '#E57B57', '#AE5135', '#FFF3EA', '#F5CDB8', 'Claude', '#FFB59A', 2.9),
  maps: (() => { const hw = 150, hh = 200; return { hw, hh, sho: 30, stance: 46, name: 'Google Maps', team: TEAM.old, tagAt: 4.7, limb: '#C9362B', limbG: '#8E1F22', shoe: '#FFF1D6', shoeG: '#CDB48C',
    body: () => { const B = smooth([[0, 200], [-22, 176], [-88, 70], [-146, -20], [-154, -84], [-114, -164], [0, -204], [114, -164], [154, -84], [146, -20], [88, 70], [22, 176]], true, .17); shade(B, '#F2503F', '#B92D2C', -20, -16); fill(smooth([[-126, -70], [-116, -118], [-76, -160], [-92, -112], [-106, -66]]), '#FF9A86'); shade(ell(0, -62, 116, 112), '#FFF8EC', '#E9CFAE', -10, -10); },
    face: { gap: 45, fs: .92, fy: -84, my: 82, lid: '#E9CFAE', browC: '#7A5A44', browW: 17, blush: '#FFB9A0',
      nose: (o, t) => { const y = 50 - o.mo * .1, f = wob(t, 4, 2) * 3; for (const z of [-1, 1]) shade(smooth([[0, y - 6], [z * 26, y - 14], [z * 58, y - 2 + f], [z * 78, y - 22 + f - o.happy * 10], [z * 62, y + 18 + f], [z * 26, y + 17], [0, y + 9]]), '#8C6A52', '#6A4C3A', -4, -5); } } }; })(),
  keyboard: (() => { const hw = 205, hh = 140; return { hw, hh, name: 'Keyboard', team: TEAM.old, tagAt: 7.7, limb: '#6B6E93', limbG: '#3F4166', shoe: '#FFB627', shoeG: '#C27C0E',
    body: (o, t) => { shade(rr(-hw, -hh, hw * 2, hh * 2, 44), '#4C4F78', '#2F3156', -16, -16); fill(rr(-hw + 14, -hh + 12, hw * 2 - 28, hh * 2 - 34, 34), '#393B62');
      for (let r = 0; r < 2; r++) for (let i = 0; i < 8 - r; i++) { const hit = pow(max(0, sin(t * 7 + i * 2.3 + r * 4)), 14) * (o.mo > 3 ? 1 : .25), x = -hw + 28 + r * 22 + i * 44, y = -hh + 22 + r * 40; shade(rr(x, y + hit * 5, 37, 33, 8), mix('#E9E7FA', '#FFD36B', hit), '#A9A6CC', 0, -6); }
      for (const z of [-1, 1]) for (let i = 0; i < 2; i++) shade(rr(z * (hw - 44) - 19, 22 + i * 42, 38, 34, 8), '#E9E7FA', '#A9A6CC', 0, -6); },
    face: { gap: 52, fs: .9, fy: 26, my: 66, lid: '#23244A', ink: '#1C1236', browC: '#FFB627', browW: 18,
      mouth: (o, t, y) => { const w = 92, op = max(0, o.mo), b = -o.ms * .35; shade(smooth([[-w, y - 14 + b], [0, y - 16], [w, y - 14 + b], [w, y + 14 + op * .75], [0, y + 18 + op], [-w, y + 14 + op * .75]], true, .1), '#F4F2FF', '#A9A6CC', 0, -7); if (op > 4) { const M = smooth([[-w + 16, y - 2], [0, y - 4], [w - 16, y - 2], [w - 24, y + op * .72], [0, y + 4 + op * .9], [-w + 24, y + op * .72]], true, .13); fill(M, '#4A0D2C'); ctx.save(); ctx.clip(M); fill(ell(0, y + op, 40, op * .4), '#F0657A'); ctx.restore(); } else line(new Path2D(`M${-w + 26},${y + 2 + b * .8} Q0,${y + 2 - b * 1.6} ${w - 26},${y + 2 + b * .8}`), '#8A86B4', 6); } } }; })(),
  youtube: (() => { const hw = 156, hh = 156; return { hw, hh, name: 'YouTube', team: TEAM.old, tagAt: 9.6, limb: '#D91F33', limbG: '#8E1024', shoe: '#FFFFFF', shoeG: '#C9C2DC',
    body: () => { shade(ell(0, 0, 158, 156), '#FF3B47', '#C2182E', -20, -18); fill(smooth([[-128, -46], [-104, -92], [-62, -124], [-82, -82], [-110, -40]]), '#FF9AA0'); },
    front: (o) => { const x = o.yaw * -10; line(new Path2D(`M-164,-10 C-176,-216 176,-216 164,-10`), '#2B2050', 22); for (const z of [-1, 1]) shade(rr(z * 164 - 30 + x * .2, -44, 60, 98, 26), '#FFB627', '#C27C0E', -8, -8); },
    face: { gap: 54, fy: -34, my: 92, lid: '#C2182E', ink: '#2A0A1E', blush: '#FF7E86', nose: () => { const P = new Path2D(); P.moveTo(-19, 22); P.lineTo(-19, 60); P.lineTo(20, 41); P.closePath(); line(P, '#FFFFFF', 14); fill(P, '#FFFFFF'); } } }; })(),
};
