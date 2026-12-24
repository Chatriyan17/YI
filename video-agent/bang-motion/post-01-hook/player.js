/* Player from bang-motion 1.53.1 (MIT, (c) 2026 Bang Tutorial), section 8. */
/* ===================== 8. PEMUTAR — autoplay + loop, tanpa kontrol =====================
   ?t=3.2 bekukan di detik itu · ?clean=1 tahan (snap.mjs / kanvas.mjs) · ?debug=1 panel geser + kecepatan · R ulang · Spasi jeda */
const butir = (() => { const g = document.createElement('canvas'); g.width = g.height = 256; const x = g.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = 118 + hash(i * .37) * 20; d.data[i + 3] = 20; } x.putImageData(d, 0, 0); return g; })();
/* sentuhan akhir: gelap lembut di tepi + butir film sangat tipis */
function akhir(t, gelap = .4) { ctx.setTransform(SC, 0, 0, SC, 0, 0); const r = hypot(W, H) / 2, g = ctx.createRadialGradient(W / 2, H * .48, r * .48, W / 2, H * .48, r * 1.14); g.addColorStop(0, '#08101E00'); g.addColorStop(1, '#08101E' + round(gelap * 255).toString(16).padStart(2, '0')); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = ctx.createPattern(butir, 'repeat'); const f = floor(t * 12), a = hash(f) * 256, b = hash(f + 5) * 256; ctx.save(); ctx.translate(-a, -b); ctx.fillRect(0, 0, cv.width + 256, cv.height + 256); ctx.restore(); }

const q0 = new URLSearchParams(location.search), au = ['vo', 'sfx'].map(i => document.getElementById(i)).filter(e => e.getAttribute('src')), clean = q0.has('clean') || q0.has('t');
let main = false, T = +q0.get('t') || 0, dulu = 0, laju = 1;
function ukuran(w) { cv.width = w; cv.height = round(w * H / W); SC = w / W; render(T); }
function muat() { const k = min(innerWidth / W, innerHeight / H), w = clamp(round(W * k * min(2, devicePixelRatio || 1)), 480, W); cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px'; if (abs(cv.width - w) > 8) ukuran(w); }
const bunyi = p => au.forEach(e => { if (!p || laju !== 1) return e.pause(); e.currentTime = min(T, e.duration || T); e.play().catch(() => {}); });
function mulai() { T = 0; main = true; bunyi(true); }
function detak(n) { const dt = min(.05, (n - dulu) / 1000); dulu = n; if (main) { T += dt * laju; const e = au[0]; if (e && !e.paused && laju === 1) { const d = e.currentTime - T; T = abs(d) > .3 ? e.currentTime : T + d * .08; } if (T >= DUR) { T = 0; bunyi(true); } render(T); } if (dbg) dbg(); requestAnimationFrame(detak); }
let dbg = null;
if (q0.has('debug')) { const p = document.getElementById('dbg'), [b, r, s, w] = p.children; p.style.display = 'flex'; b.onclick = () => { main = !main; bunyi(main); }; r.oninput = () => { main = false; bunyi(false); T = r.value / 1000 * DUR; render(T); }; s.onclick = () => { laju = laju === 1 ? .5 : laju === .5 ? .25 : 1; s.textContent = laju + 'x'; bunyi(main); }; dbg = () => { b.textContent = main ? 'Pause' : 'Play'; if (main) r.value = T / DUR * 1000; w.textContent = T.toFixed(2) + ' dtk'; }; }
addEventListener('keydown', e => { if (/^r$/i.test(e.key)) mulai(); if (e.code === 'Space') { e.preventDefault(); main = !main; bunyi(main); } const s = e.code === 'ArrowRight' ? 1 : e.code === 'ArrowLeft' ? -1 : 0; if (s && !main) { T = clamp(T + s / 30, 0, DUR); render(T); } });
/* antarmuka untuk snap.mjs, export-frames.mjs, dan kanvas.mjs */
window.OPENER = { W, H, DURATION: DUR, ready: false, seek: t => { main = false; T = t; render(t); }, play: mulai, tl: { pause: () => { main = false; }, time: t => { if (t === undefined) return T; T = t; render(t); } }, CUE, TOKOH, ukuran, layar, kamera: kam };
addEventListener('resize', () => { if (!clean) muat(); });
Promise.all([document.fonts ? document.fonts.ready : 0, typeof muatGambar === 'undefined' ? 0 : muatGambar]).then(() => {
  if (clean) { cv.style.width = W + 'px'; cv.style.height = H + 'px'; document.body.style.placeItems = 'start'; ukuran(W); } else muat();
  if (!clean) for (const u of [.2, .45, .7, .95, 0]) render(u * DUR);   /* pemanasan: frame pertama tidak tersendat */
  window.OPENER.ready = true; if (clean) return; requestAnimationFrame(n => { dulu = n; detak(n); });
  /* ada suara: tahan di frame awal sampai peramban mengizinkan, lalu gambar dan suara mulai bersama */
  if (!au.length) return mulai(); au[0].play().then(mulai).catch(() => { const go = () => { removeEventListener('pointerdown', go); removeEventListener('keydown', go); mulai(); }; addEventListener('pointerdown', go); addEventListener('keydown', go); });
});
